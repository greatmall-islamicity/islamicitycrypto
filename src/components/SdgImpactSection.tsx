import React, { useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell
} from 'recharts';
import {
  Globe2,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Scale,
  ArrowRight,
  Users,
  Coins,
  Layers,
  Target,
  ExternalLink
} from 'lucide-react';
import { Campaign, SdgGoalItem } from '../types';
import { sdgGoalsData, sdgStrategicPillars } from '../data/sdgData';
import { formatIdr, playSoundCue } from '../utils/cryptoSim';

interface SdgImpactSectionProps {
  campaigns: Campaign[];
  onNavigateToTab?: (tab: string) => void;
  onOpenDonationModal?: (campaignId?: string) => void;
}

export const SdgImpactSection: React.FC<SdgImpactSectionProps> = ({
  campaigns,
  onNavigateToTab,
  onOpenDonationModal
}) => {
  const [selectedSdgId, setSelectedSdgId] = useState<string>(sdgGoalsData[0].id);

  const activeSdg: SdgGoalItem =
    sdgGoalsData.find((g) => g.id === selectedSdgId) || sdgGoalsData[0];

  const chartData = sdgGoalsData.map((g) => ({
    name: `SDG ${g.number}`,
    titleId: g.titleId,
    allocatedJuta: Math.round(g.allocatedIdr / 1000000),
    beneficiaries: g.beneficiariesImpacted,
    colorHex: g.colorHex,
    id: g.id
  }));

  const linkedCampaigns = campaigns.filter((c) =>
    activeSdg.linkedCampaignIds.includes(c.id)
  );

  return (
    <div className="space-y-6">
      {/* Strategic Role Banner */}
      <section className="bg-gradient-to-r from-emerald-950 via-neutral-900 to-teal-950 text-white rounded-2xl p-6 sm:p-8 shadow-lg border border-emerald-800/80 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-semibold">
            <Globe2 className="w-4 h-4" />
            <span>Integrasi UN Sustainable Development Goals (SDGs) & Maqashid Syariah</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white">
            Peranan SDGs dalam Pengembangan Islamicity Cripto
          </h2>
          <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
            Kerangka Sustainable Development Goals (SDGs) berperan sebagai jembatan standar pengukuran dampak global bagi ekonomi syariah modern. Dalam arsitektur Islamicity Cripto, SDGs menyelaraskan prinsip suci <strong>Maqashid Syariah</strong> dengan transparansi <strong>blockchain on-chain</strong> agar setiap dana zakat, wakaf, dan staking kripto menghasilkan dampak kemanusiaan serta ekologi yang terukur secara objektif.
          </p>
        </div>

        {/* 4 Core Strategic Roles Grid */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6 pt-6 border-t border-emerald-800/60">
          {sdgStrategicPillars.map((pillar) => (
            <div
              key={pillar.id}
              className="bg-white/5 backdrop-blur-xs border border-emerald-700/40 rounded-xl p-4 flex flex-col justify-between space-y-2.5"
            >
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-mono text-xs font-bold text-emerald-300 bg-emerald-900/80 px-2 py-0.5 rounded">
                    Peran #{pillar.number}
                  </span>
                  <Target className="w-4 h-4 text-emerald-400" />
                </div>
                <h3 className="text-xs sm:text-sm font-bold text-white leading-snug">
                  {pillar.title}
                </h3>
                <p className="text-[11px] text-emerald-300/90 font-medium mt-0.5">
                  {pillar.subtitle}
                </p>
                <p className="text-[11px] text-neutral-300 leading-relaxed mt-2">
                  {pillar.description}
                </p>
              </div>
              <div className="pt-2 border-t border-emerald-800/40 text-[10px] font-mono text-emerald-200">
                {pillar.synergyPoint}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Chart + Active SDG Detail Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Recharts SDG Allocation Visualization */}
        <div className="lg:col-span-6 bg-white border border-neutral-200 rounded-2xl p-5 shadow-xs flex flex-col justify-between space-y-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="text-sm font-bold text-neutral-900 flex items-center gap-2">
                <Layers className="w-4 h-4 text-emerald-700" />
                <span>Peta Alokasi Dana ZISWAF per Target SDGs</span>
              </h3>
              <p className="text-xs text-neutral-500 mt-0.5">
                Klik batang grafik atau kartu SDG untuk menginspeksi peran dan korelasi syariahnya (dalam Juta IDR)
              </p>
            </div>
            <span className="text-[11px] font-mono bg-emerald-50 text-emerald-800 px-2.5 py-1 rounded font-semibold shrink-0">
              8 Pilar Aktif
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={chartData}
                margin={{ top: 10, right: 12, left: -10, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 11, fill: '#475569', fontWeight: 600 }}
                  axisLine={{ stroke: '#e2e8f0' }}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 10, fill: '#64748b' }}
                  axisLine={{ stroke: '#e2e8f0' }}
                  tickLine={false}
                  tickFormatter={(v) => `${v}Jt`}
                />
                <Tooltip
                  cursor={{ fill: '#f8fafc' }}
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const d = payload[0].payload;
                      return (
                        <div className="bg-neutral-900 text-white p-3 rounded-xl shadow-lg border border-neutral-700 text-xs space-y-1">
                          <div className="font-bold text-emerald-300">
                            {d.name}: {d.titleId}
                          </div>
                          <div className="font-mono text-[11px]">
                            Alokasi Terkait: <strong>Rp {d.allocatedJuta.toLocaleString('id-ID')} Juta</strong>
                          </div>
                          <div className="font-mono text-[11px] text-neutral-300">
                            Mustahiq Terdampak: <strong>{d.beneficiaries.toLocaleString('id-ID')} Jiwa</strong>
                          </div>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Bar
                  dataKey="allocatedJuta"
                  radius={[6, 6, 0, 0]}
                  cursor="pointer"
                  onClick={(data) => {
                    if (data && data.id) {
                      playSoundCue('click');
                      setSelectedSdgId(data.id);
                    }
                  }}
                >
                  {chartData.map((entry) => (
                    <Cell
                      key={entry.id}
                      fill={entry.colorHex}
                      fillOpacity={entry.id === selectedSdgId ? 1 : 0.68}
                      stroke={entry.id === selectedSdgId ? '#0f172a' : 'none'}
                      strokeWidth={entry.id === selectedSdgId ? 2 : 0}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Interactive Quick SDG Selector Pills */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-neutral-100">
            {sdgGoalsData.map((goal) => {
              const isSelected = goal.id === selectedSdgId;
              return (
                <button
                  key={goal.id}
                  type="button"
                  onClick={() => {
                    playSoundCue('click');
                    setSelectedSdgId(goal.id);
                  }}
                  className={`p-2 rounded-xl border text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'border-emerald-700 bg-emerald-50 shadow-xs ring-1 ring-emerald-600/30'
                      : 'border-neutral-200 bg-white hover:border-neutral-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span
                      className="text-[10px] font-extrabold px-1.5 py-0.5 rounded text-white font-mono"
                      style={{ backgroundColor: goal.colorHex }}
                    >
                      SDG {goal.number}
                    </span>
                    {isSelected && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                    )}
                  </div>
                  <span className="text-[11px] font-bold text-neutral-900 line-clamp-1 block">
                    {goal.titleId}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Selected SDG Deep-Dive Panel */}
        <div className="lg:col-span-6 bg-white border border-neutral-200 rounded-2xl p-5 sm:p-6 shadow-xs flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            {/* SDG Header */}
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-neutral-100">
              <div className="flex items-center gap-3">
                <div
                  className="w-12 h-12 rounded-xl text-white font-extrabold flex flex-col items-center justify-center shrink-0 shadow-xs"
                  style={{ backgroundColor: activeSdg.colorHex }}
                >
                  <span className="text-[9px] uppercase tracking-wider opacity-90">SDG</span>
                  <span className="text-lg leading-none font-mono">{activeSdg.number}</span>
                </div>
                <div>
                  <h3 className="text-base font-bold text-neutral-900">
                    {activeSdg.titleId} ({activeSdg.title})
                  </h3>
                  <p className="text-xs text-emerald-800 font-semibold flex items-center gap-1 mt-0.5">
                    <Scale className="w-3.5 h-3.5" />
                    <span>{activeSdg.maqashidLink}</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Metrics Strip */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-neutral-50 rounded-xl border border-neutral-200">
                <span className="text-neutral-500 text-[11px] block">Akumulasi Dana Terkait:</span>
                <span className="text-base font-extrabold font-mono text-neutral-900">
                  {formatIdr(activeSdg.allocatedIdr)}
                </span>
              </div>
              <div className="p-3 bg-emerald-50/70 rounded-xl border border-emerald-200">
                <span className="text-emerald-800 text-[11px] font-semibold block">Penerima Manfaat Terdampak:</span>
                <span className="text-base font-extrabold font-mono text-emerald-900 flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-emerald-700" />
                  <span>{activeSdg.beneficiariesImpacted.toLocaleString('id-ID')} Jiwa</span>
                </span>
              </div>
            </div>

            {/* Role in Islamicity Cripto */}
            <div className="space-y-2.5 text-xs">
              <div className="p-3.5 bg-neutral-50 rounded-xl border border-neutral-200">
                <span className="font-bold text-neutral-900 block mb-1 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
                  Peranan dalam Pengembangan Islamicity Cripto:
                </span>
                <p className="text-neutral-700 leading-relaxed">
                  {activeSdg.roleInIslamicityCripto}
                </p>
              </div>

              <div className="p-3.5 bg-emerald-50/60 rounded-xl border border-emerald-200">
                <span className="font-bold text-emerald-950 block mb-1 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                  Implementasi Fitur & Smart Contract:
                </span>
                <p className="text-emerald-900 leading-relaxed font-medium">
                  {activeSdg.platformImplementation}
                </p>
              </div>

              <div className="p-3 bg-white rounded-xl border border-neutral-200 flex items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wide text-neutral-500 block">
                    Indikator Kinerja Utama (KPI On-Chain):
                  </span>
                  <span className="text-xs font-semibold text-neutral-800">
                    {activeSdg.kpiMetric}
                  </span>
                </div>
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              </div>
            </div>

            {/* Linked Campaigns Preview */}
            {linkedCampaigns.length > 0 && (
              <div className="space-y-1.5">
                <span className="text-[11px] font-bold text-neutral-600 block">
                  Program Zakat & Wakaf Terhubung ({linkedCampaigns.length}):
                </span>
                <div className="space-y-1.5">
                  {linkedCampaigns.map((cmp) => (
                    <div
                      key={cmp.id}
                      className="flex items-center justify-between gap-2 p-2.5 rounded-lg border border-neutral-200 bg-neutral-50 text-xs"
                    >
                      <div className="min-w-0">
                        <span className="font-semibold text-neutral-900 truncate block">
                          {cmp.title}
                        </span>
                        <span className="text-[10px] font-mono text-neutral-500">
                          Terkumpul: {formatIdr(cmp.raisedAmount)} · {cmp.beneficiaryCount.toLocaleString('id-ID')} Mustahiq
                        </span>
                      </div>
                      {onOpenDonationModal && (
                        <button
                          type="button"
                          onClick={() => {
                            playSoundCue('click');
                            onOpenDonationModal(cmp.id);
                          }}
                          className="px-2.5 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-md text-[11px] font-semibold shrink-0 cursor-pointer flex items-center gap-1"
                        >
                          <Coins className="w-3 h-3" />
                          <span>Salurkan</span>
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Bottom Cross-Module Navigation Actions */}
          <div className="pt-3 border-t border-neutral-100 flex items-center justify-between gap-2 flex-wrap">
            {onNavigateToTab && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    playSoundCue('click');
                    onNavigateToTab('staking');
                  }}
                  className="px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 rounded-lg text-xs font-semibold cursor-pointer flex items-center gap-1.5"
                >
                  <span>Buka Staking Wakaf SDGs</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playSoundCue('click');
                    onNavigateToTab('explorer');
                  }}
                  className="px-3 py-1.5 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 rounded-lg text-xs font-semibold cursor-pointer flex items-center gap-1.5"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Verifikasi Ledger On-Chain</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
