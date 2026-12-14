import React, { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  CheckCircle2, 
  Download, 
  Globe2,
  PieChart,
  FileSpreadsheet,
  FileText,
  Eye
} from 'lucide-react';
import { BlockchainTransaction, Campaign } from '../types';
import { formatIdr, formatUsdt, playSoundCue } from '../utils/cryptoSim';
import { SdgImpactSection } from './SdgImpactSection';
import {
  exportAnalyticsCsv,
  exportAnalyticsPdf,
  ReportExportScope
} from '../utils/reportExport';

interface AnalyticsDashboardProps {
  campaigns: Campaign[];
  transactions?: BlockchainTransaction[];
  onOpenReportModal: () => void;
  onNavigateToTab?: (tab: string) => void;
  onOpenDonationModal?: (campaignId?: string) => void;
}

export const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({
  campaigns,
  transactions = [],
  onOpenReportModal,
  onNavigateToTab,
  onOpenDonationModal
}) => {
  const [viewMode, setViewMode] = useState<'all' | 'sdgs' | 'asnaf'>('all');
  const [exportScope, setExportScope] = useState<ReportExportScope>('all');
  const [exportFeedback, setExportFeedback] = useState<string | null>(null);

  const handleDirectCsvExport = () => {
    playSoundCue('click');
    const fileName = exportAnalyticsCsv({
      campaigns,
      transactions,
      scope: exportScope,
    });
    playSoundCue('success');
    setExportFeedback(`Laporan CSV berhasil diunduh: ${fileName}`);
    setTimeout(() => setExportFeedback(null), 5000);
  };

  const handleDirectPdfExport = () => {
    playSoundCue('click');
    const fileName = exportAnalyticsPdf({
      campaigns,
      transactions,
      scope: exportScope,
    });
    playSoundCue('success');
    setExportFeedback(`Laporan PDF berhasil diunduh: ${fileName}`);
    setTimeout(() => setExportFeedback(null), 5000);
  };

  const totalRaised = campaigns.reduce((acc, c) => acc + c.raisedAmount, 0);
  const totalDistributed = campaigns.reduce((acc, c) => acc + c.distributedAmount, 0);
  const totalBiometrics = campaigns.reduce((acc, c) => acc + c.biometricVerifiedCount, 0);

  const distributionVelocity = ((totalDistributed / totalRaised) * 100).toFixed(1);

  const asnafBreakdown = [
    { name: 'Fakir (Sangat Membutuhkan)', percent: 36, amount: totalDistributed * 0.36, color: 'bg-emerald-600' },
    { name: 'Miskin (Penghasilan Tidak Mencukupi)', percent: 32, amount: totalDistributed * 0.32, color: 'bg-emerald-500' },
    { name: 'Gharimin (Terlilit Hutang Pokok Bebas Riba)', percent: 14, amount: totalDistributed * 0.14, color: 'bg-teal-600' },
    { name: 'Ibnu Sabil (Musafir / Krisis Air & Sanitasi)', percent: 10, amount: totalDistributed * 0.10, color: 'bg-sky-600' },
    { name: 'Fisabilillah & Pendidikan Syariah', percent: 5, amount: totalDistributed * 0.05, color: 'bg-indigo-600' },
    { name: 'Amil (Operasional Transparan - Di Bawah Regulasi)', percent: 3, amount: totalDistributed * 0.03, color: 'bg-neutral-600' },
  ];

  const monthlyHistory = [
    { month: 'Mei', in: 620, out: 580 },
    { month: 'Jun', in: 840, out: 810 },
    { month: 'Jul', in: 950, out: 890 },
    { month: 'Ags', in: 1100, out: 1050 },
    { month: 'Sep', in: 1350, out: 1290 },
    { month: 'Okt (Berjalan)', in: 1540, out: 1480 },
  ];

  return (
    <div className="space-y-6">
      
      {/* Top Banner & Direct Export Actions */}
      <div className="bg-white border border-neutral-200 rounded-xl p-5 shadow-xs space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-neutral-900 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-emerald-700" />
              <span>Dasbor Analitik Real-Time & Dampak SDGs</span>
            </h2>
            <p className="text-xs text-neutral-500 mt-0.5">
              Audit transparansi berkala tervalidasi konsensus blockchain, akuntan publik syariah, dan kerangka UN SDGs
            </p>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <div className="flex items-center gap-1 p-1 bg-neutral-100 rounded-lg">
              <button
                type="button"
                onClick={() => {
                  playSoundCue('click');
                  setViewMode('all');
                }}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  viewMode === 'all'
                    ? 'bg-white text-emerald-900 shadow-xs font-semibold'
                    : 'text-neutral-600 hover:text-neutral-900'
                }`}
              >
                Semua Analitik
              </button>
              <button
                type="button"
                onClick={() => {
                  playSoundCue('click');
                  setViewMode('sdgs');
                }}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer flex items-center gap-1.5 ${
                  viewMode === 'sdgs'
                    ? 'bg-white text-emerald-900 shadow-xs font-semibold'
                    : 'text-neutral-600 hover:text-neutral-900'
                }`}
              >
                <Globe2 className="w-3.5 h-3.5 text-emerald-700" />
                <span>Peran & Dampak SDGs</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  playSoundCue('click');
                  setViewMode('asnaf');
                }}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer flex items-center gap-1.5 ${
                  viewMode === 'asnaf'
                    ? 'bg-white text-emerald-900 shadow-xs font-semibold'
                    : 'text-neutral-600 hover:text-neutral-900'
                }`}
              >
                <PieChart className="w-3.5 h-3.5 text-emerald-700" />
                <span>8 Asnaf & Tren</span>
              </button>
            </div>
          </div>
        </div>

        {/* Direct CSV / PDF Export Bar */}
        <div className="pt-3.5 border-t border-neutral-100 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-semibold text-neutral-700">
              Cakupan Ekspor Laporan:
            </span>
            <select
              aria-label="Pilih cakupan ekspor laporan"
              value={exportScope}
              onChange={(e) => {
                playSoundCue('click');
                setExportScope(e.target.value as ReportExportScope);
              }}
              className="px-2.5 py-1.5 bg-neutral-50 border border-neutral-200 rounded-lg text-xs font-medium text-neutral-800 focus:outline-none focus:ring-2 focus:ring-emerald-600/30 cursor-pointer"
            >
              <option value="all">
                Lengkap ({campaigns.length} Kampanye & {transactions.length} Transaksi)
              </option>
              <option value="campaigns">
                Analitik Kampanye & SDGs ({campaigns.length} Program)
              </option>
              <option value="transactions">
                Riwayat Transaksi Blockchain ({transactions.length} Tx)
              </option>
            </select>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={handleDirectCsvExport}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 border border-neutral-200 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
            >
              <FileSpreadsheet className="w-4 h-4 text-emerald-700" />
              <span>Ekspor CSV</span>
            </button>

            <button
              type="button"
              onClick={handleDirectPdfExport}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg text-xs font-bold shadow-xs transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Unduh Laporan PDF</span>
            </button>

            <button
              type="button"
              onClick={() => {
                playSoundCue('click');
                onOpenReportModal();
              }}
              className="flex items-center gap-1.5 px-3 py-2 bg-white hover:bg-neutral-50 text-neutral-700 border border-neutral-200 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
              title="Pratinjau Dokumen Audit Akuntabilitas"
            >
              <Eye className="w-4 h-4 text-neutral-500" />
              <span>Pratinjau</span>
            </button>
          </div>
        </div>

        {exportFeedback && (
          <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-between gap-2 text-xs text-emerald-900">
            <div className="flex items-center gap-2 font-medium">
              <FileText className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>{exportFeedback}</span>
            </div>
            <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
          </div>
        )}
      </div>

      {/* KPI 4-Card Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-neutral-200 rounded-xl p-4 shadow-xs">
          <span className="text-xs font-medium text-neutral-500 block mb-1">Total Dana Terhimpun</span>
          <div className="text-xl font-extrabold text-neutral-900 font-mono tabular-nums">
            {formatIdr(totalRaised)}
          </div>
          <span className="text-[11px] font-mono text-emerald-700 mt-1 block">
            ≈ {formatUsdt(totalRaised / 15600)}
          </span>
        </div>

        <div className="bg-white border border-neutral-200 rounded-xl p-4 shadow-xs">
          <span className="text-xs font-medium text-neutral-500 block mb-1">Tersalurkan ke Mustahiq</span>
          <div className="text-xl font-extrabold text-emerald-800 font-mono tabular-nums">
            {formatIdr(totalDistributed)}
          </div>
          <span className="text-[11px] font-mono text-emerald-700 mt-1 block">
            ≈ {formatUsdt(totalDistributed / 15600)}
          </span>
        </div>

        <div className="bg-white border border-neutral-200 rounded-xl p-4 shadow-xs">
          <span className="text-xs font-medium text-neutral-500 block mb-1">Rasio Distribusi Cepat</span>
          <div className="text-xl font-extrabold text-neutral-900 font-mono tabular-nums flex items-baseline gap-1">
            <span>{distributionVelocity}%</span>
            <span className="text-xs font-semibold text-emerald-700 font-sans">Sesuai Syariah</span>
          </div>
          <span className="text-[11px] text-neutral-500 mt-1 block">
            Target SLA distribusi &lt; 14 hari
          </span>
        </div>

        <div className="bg-white border border-neutral-200 rounded-xl p-4 shadow-xs">
          <span className="text-xs font-medium text-neutral-500 block mb-1">Penerima Terverifikasi Biometrik</span>
          <div className="text-xl font-extrabold text-neutral-900 font-mono tabular-nums">
            {totalBiometrics.toLocaleString('id-ID')}
          </div>
          <span className="text-[11px] text-emerald-700 mt-1 block flex items-center gap-1 font-semibold">
            <CheckCircle2 className="w-3.5 h-3.5" />
            100% Anti-Duplikasi
          </span>
        </div>
      </div>

      {/* SDGs Role & Maqashid Impact Matrix */}
      {(viewMode === 'all' || viewMode === 'sdgs') && (
        <SdgImpactSection
          campaigns={campaigns}
          onNavigateToTab={onNavigateToTab}
          onOpenDonationModal={onOpenDonationModal}
        />
      )}

      {/* Grid: Asnaf Allocation & Monthly Trend */}
      {(viewMode === 'all' || viewMode === 'asnaf') && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Asnaf Allocation Card */}
          <div className="bg-white border border-neutral-200 rounded-xl p-5 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-bold text-neutral-900">
                  Alokasi Penyaluran Sesuai 8 Asnaf
                </h3>
                <p className="text-xs text-neutral-500">
                  Memastikan hak asnaf terpenuhi proporsional sesuai kaidah Fiqh Zakat
                </p>
              </div>
              <span className="text-xs font-mono font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded">
                Surah At-Taubah: 60
              </span>
            </div>

            <div className="space-y-3.5">
              {asnafBreakdown.map((item, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-neutral-800">{item.name}</span>
                    <div className="flex items-center gap-2 font-mono">
                      <span className="text-neutral-500">{formatIdr(item.amount)}</span>
                      <span className="font-bold text-neutral-900">{item.percent}%</span>
                    </div>
                  </div>
                  <div className="w-full bg-neutral-100 rounded-full h-2 overflow-hidden">
                    <div 
                      className={`${item.color} h-2 rounded-full transition-all duration-500`}
                      style={{ width: `${item.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 pt-3 border-t border-neutral-100 text-[11px] text-neutral-500">
              * Alokasi bagian amil dijaga minimal (3%), jauh di bawah batas maksimum regulasi (12.5%), guna memaksimalkan maslahat mustahiq dhuafa.
            </div>
          </div>

          {/* Monthly Trend Chart */}
          <div className="bg-white border border-neutral-200 rounded-xl p-5 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-sm font-bold text-neutral-900">
                    Perbandingan Penghimpunan vs Penyaluran (Juta Rp)
                  </h3>
                  <p className="text-xs text-neutral-500">
                    Konsistensi penyerapan amanah per bulan 2026
                  </p>
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-xs bg-emerald-700" />
                    <span className="text-neutral-600">Penghimpunan</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-xs bg-emerald-400" />
                    <span className="text-neutral-600">Penyaluran</span>
                  </div>
                </div>
              </div>

              {/* Visual Bar Chart */}
              <div className="h-48 flex items-end justify-between gap-3 pt-6 pb-2 border-b border-neutral-200">
                {monthlyHistory.map((m, idx) => (
                  <div key={idx} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                    <div className="w-full flex items-end justify-center gap-1 h-36">
                      {/* Inflow bar */}
                      <div 
                        className="w-1/2 bg-emerald-700 rounded-t-xs transition-all hover:bg-emerald-800"
                        style={{ height: `${(m.in / 1600) * 100}%` }}
                        title={`Penghimpunan: Rp ${m.in} Juta`}
                      />
                      {/* Outflow bar */}
                      <div 
                        className="w-1/2 bg-emerald-400 rounded-t-xs transition-all hover:bg-emerald-500"
                        style={{ height: `${(m.out / 1600) * 100}%` }}
                        title={`Penyaluran: Rp ${m.out} Juta`}
                      />
                    </div>
                    <span className="text-[11px] font-mono text-neutral-600 mt-1">{m.month}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 p-3 bg-neutral-50 rounded-lg border border-neutral-100 flex items-center justify-between text-xs">
              <span className="text-neutral-600">Pertumbuhan Muzakki Baru Bulan Ini:</span>
              <span className="font-bold text-emerald-800 font-mono flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5" />
                +28.4% MoM
              </span>
            </div>
          </div>

        </div>
      )}

    </div>
  );
};
