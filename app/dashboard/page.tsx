'use client';

import React, { useEffect, useState } from 'react';
import { Card } from '@/components/common/Card';
import { Loading } from '@/components/common/Loading';
import { Error } from '@/components/common/Error';
import { memberService } from '@/services/memberService';
import { useFetch } from '@/hooks/useFetch';
import { Users, ShoppingCart, BarChart3, Package } from 'lucide-react';
import { formatCurrency } from '@/utils/formatCurrency';

const StatCard = ({
  icon: Icon,
  label,
  value,
}: {
  icon: any;
  label: string;
  value: string;
}) => (
  <Card className="flex items-center gap-4">
    <Icon className="w-12 h-12 text-blue-600" />
    <div>
      <p className="text-gray-600 text-sm">{label}</p>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
    </div>
  </Card>
);

export default function DashboardPage() {
  const { data, isLoading } = useFetch(() => memberService.getMembers(1, 5));

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard icon={Users} label="Nasabah" value="3" />
        <StatCard icon={ShoppingCart} label="Transaksi POS" value="0" />
        <StatCard icon={Package} label="Produk" value="5" />
        <StatCard icon={BarChart3} label="Total Simpanan" value={formatCurrency(12700000)} />
      </div>

      {/* Members List */}
      <Card title="Daftar Nasabah Terbaru">
        {isLoading ? (
          <Loading />
        ) : data?.data && data.data.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-4 py-2 text-left">Kode</th>
                  <th className="px-4 py-2 text-left">Nama</th>
                  <th className="px-4 py-2 text-left">Email</th>
                  <th className="px-4 py-2 text-left">Status</th>
                </tr>
              </thead>
              <tbody>
                {data.data.map((member) => (
                  <tr key={member.id} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-2 font-medium">{member.member_code}</td>
                    <td className="px-4 py-2">{member.name}</td>
                    <td className="px-4 py-2">{member.email}</td>
                    <td className="px-4 py-2">
                      <span className="inline-block px-2 py-1 text-xs font-semibold bg-green-100 text-green-800 rounded">
                        {member.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-gray-600">Tidak ada data nasabah</p>
        )}
      </Card>
    </div>
  );
}
