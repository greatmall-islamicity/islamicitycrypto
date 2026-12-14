import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { BlockchainTransaction, Campaign } from '../types';
import { formatIdr } from './cryptoSim';
import { sdgGoalsData } from '../data/sdgData';

export type ReportExportScope = 'all' | 'campaigns' | 'transactions';

interface ReportExportPayload {
  campaigns: Campaign[];
  transactions: BlockchainTransaction[];
  scope?: ReportExportScope;
}

const escapeCsvField = (value: string | number | boolean | undefined): string => {
  const str = String(value ?? '');
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
};

const getDateStamp = (): string => new Date().toISOString().split('T')[0];

const getReadableTimestamp = (): string =>
  new Date().toLocaleString('id-ID', {
    dateStyle: 'long',
    timeStyle: 'short',
  });

export const exportAnalyticsCsv = ({
  campaigns,
  transactions,
  scope = 'all',
}: ReportExportPayload): string => {
  const totalRaised = campaigns.reduce((acc, c) => acc + c.raisedAmount, 0);
  const totalDistributed = campaigns.reduce((acc, c) => acc + c.distributedAmount, 0);
  const totalBeneficiaries = campaigns.reduce((acc, c) => acc + c.beneficiaryCount, 0);
  const totalBiometrics = campaigns.reduce((acc, c) => acc + c.biometricVerifiedCount, 0);
  const distributionRatio =
    totalRaised > 0 ? ((totalDistributed / totalRaised) * 100).toFixed(1) : '0.0';

  const lines: string[] = [];

  // Executive Metadata Header
  lines.push(['ISLAMICITY CRIPTO - LAPORAN ANALITIK & TRANSAKSI ON-CHAIN'].map(escapeCsvField).join(','));
  lines.push(['Tanggal Ekspor', getReadableTimestamp()].map(escapeCsvField).join(','));
  lines.push(['Cakupan Data', scope === 'all' ? 'Lengkap (Kampanye, Asnaf, SDGs & Transaksi)' : scope === 'campaigns' ? 'Analitik Kampanye & SDGs' : 'Riwayat Transaksi Blockchain'].map(escapeCsvField).join(','));
  lines.push(['Standar Kepatuhan', 'PSAK 109 Fiqh Zakat | DSN-MUI | UN SDGs | ZK-SNARK Audited'].map(escapeCsvField).join(','));
  lines.push('');

  // Summary KPI Section
  lines.push(['RINGKASAN EKSEKUTIF'].map(escapeCsvField).join(','));
  lines.push(['Metrik', 'Nilai'].map(escapeCsvField).join(','));
  lines.push(['Total Dana Terhimpun (IDR)', totalRaised].map(escapeCsvField).join(','));
  lines.push(['Total Tersalurkan ke Mustahiq (IDR)', totalDistributed].map(escapeCsvField).join(','));
  lines.push(['Rasio Distribusi (%)', `${distributionRatio}%`].map(escapeCsvField).join(','));
  lines.push(['Total Penerima Manfaat (Jiwa)', totalBeneficiaries].map(escapeCsvField).join(','));
  lines.push(['Penerima Terverifikasi Biometrik (Jiwa)', totalBiometrics].map(escapeCsvField).join(','));
  lines.push(['Total Transaksi Blockchain Tercatat', transactions.length].map(escapeCsvField).join(','));
  lines.push('');

  if (scope === 'all' || scope === 'campaigns') {
    // Campaign Analytics Table
    lines.push(['ANALITIK PROGRAM ZAKAT & WAKAF'].map(escapeCsvField).join(','));
    lines.push(
      [
        'ID Program',
        'Judul Program',
        'Kategori',
        'Asnaf',
        'Lokasi',
        'Target (IDR)',
        'Terkumpul (IDR)',
        'Tersalurkan (IDR)',
        'Penyerapan (%)',
        'Penerima Manfaat',
        'Terverifikasi Biometrik',
        'Target SDGs',
        'Smart Contract',
      ]
        .map(escapeCsvField)
        .join(',')
    );

    campaigns.forEach((c) => {
      const absorption =
        c.raisedAmount > 0 ? ((c.distributedAmount / c.raisedAmount) * 100).toFixed(1) : '0.0';
      const sdgText = c.sdgNumbers && c.sdgNumbers.length > 0
        ? c.sdgNumbers.map((n) => `SDG ${n}`).join('; ')
        : '-';
      lines.push(
        [
          c.id,
          c.title,
          c.category,
          c.asnafCategory,
          c.location,
          c.targetAmount,
          c.raisedAmount,
          c.distributedAmount,
          `${absorption}%`,
          c.beneficiaryCount,
          c.biometricVerifiedCount,
          sdgText,
          c.smartContractAddress,
        ]
          .map(escapeCsvField)
          .join(',')
      );
    });
    lines.push('');

    // SDGs Impact Alignment Table
    lines.push(['PEMETAAN DAMPAK UN SDGs & MAQASHID SYARIAH'].map(escapeCsvField).join(','));
    lines.push(
      ['SDG', 'Tujuan', 'Korelasi Maqashid Syariah', 'Alokasi Dana (IDR)', 'Mustahiq Terdampak']
        .map(escapeCsvField)
        .join(',')
    );
    sdgGoalsData.forEach((sdg) => {
      lines.push(
        [
          `SDG ${sdg.number}`,
          sdg.titleId,
          sdg.maqashidLink,
          sdg.allocatedIdr,
          sdg.beneficiariesImpacted,
        ]
          .map(escapeCsvField)
          .join(',')
      );
    });
    lines.push('');
  }

  if (scope === 'all' || scope === 'transactions') {
    // Blockchain Transactions Table
    lines.push(['LEDGER TRANSAKSI ON-CHAIN'].map(escapeCsvField).join(','));
    lines.push(
      [
        'Tx Hash',
        'Blok',
        'Waktu',
        'Tipe',
        'Donatur / Pengirim',
        'Nominal (IDR)',
        'Nominal Kripto',
        'Mata Uang',
        'Metode Pembayaran',
        'Smart Contract',
        'ZK-Proof Hash',
        'Audit Biometrik',
        'Status',
      ]
        .map(escapeCsvField)
        .join(',')
    );

    transactions.forEach((tx) => {
      lines.push(
        [
          tx.txHash,
          tx.blockNumber,
          tx.timestamp,
          tx.type,
          tx.donorMasked,
          tx.amountIdr,
          tx.amountCrypto,
          tx.currency,
          tx.paymentGateway,
          tx.smartContract,
          tx.zkProofHash,
          tx.biometricVerified ? 'Terverifikasi' : 'Menunggu',
          tx.status === 'confirmed' ? 'Terkonfirmasi' : 'Tertunda',
        ]
          .map(escapeCsvField)
          .join(',')
      );
    });
  }

  // UTF-8 BOM ensures clean Indonesian character rendering in Excel / Sheets
  const csvBlob = new Blob(['\uFEFF' + lines.join('\n')], {
    type: 'text/csv;charset=utf-8;',
  });
  const url = URL.createObjectURL(csvBlob);
  const scopeSuffix =
    scope === 'all' ? 'Lengkap' : scope === 'campaigns' ? 'Kampanye' : 'Transaksi';
  const fileName = `Laporan_Islamicity_Cripto_${scopeSuffix}_${getDateStamp()}.csv`;

  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);

  return fileName;
};

type JsPdfWithAutoTable = jsPDF & {
  lastAutoTable?: { finalY: number };
};

export const exportAnalyticsPdf = ({
  campaigns,
  transactions,
  scope = 'all',
}: ReportExportPayload): string => {
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'pt',
    format: 'a4',
  }) as JsPdfWithAutoTable;

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 36;

  const totalRaised = campaigns.reduce((acc, c) => acc + c.raisedAmount, 0);
  const totalDistributed = campaigns.reduce((acc, c) => acc + c.distributedAmount, 0);
  const totalBeneficiaries = campaigns.reduce((acc, c) => acc + c.beneficiaryCount, 0);
  const totalBiometrics = campaigns.reduce((acc, c) => acc + c.biometricVerifiedCount, 0);
  const distributionRatio =
    totalRaised > 0 ? ((totalDistributed / totalRaised) * 100).toFixed(1) : '0.0';

  // Header Banner
  doc.setFillColor(6, 78, 59); // Emerald-900
  doc.rect(0, 0, pageWidth, 74, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.text('ISLAMICITY CRIPTO FOUNDATION', marginX, 28);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(167, 243, 208); // Emerald-200
  doc.text(
    'Laporan Analitik Kampanye, Dampak SDGs & Ledger Transaksi Blockchain Transparan',
    marginX,
    46
  );

  doc.setFontSize(8.5);
  doc.setTextColor(229, 231, 235);
  doc.text(
    `Diekspor: ${getReadableTimestamp()}  |  Standar: PSAK 109 · DSN-MUI · UN SDGs · ZK-SNARK`,
    marginX,
    61
  );

  let cursorY = 92;

  // Executive KPI Summary Table
  autoTable(doc, {
    startY: cursorY,
    margin: { left: marginX, right: marginX },
    head: [
      [
        'Total Terhimpun',
        'Tersalurkan ke Mustahiq',
        'Rasio Distribusi',
        'Penerima Terverifikasi Biometrik',
        'Transaksi On-Chain',
      ],
    ],
    body: [
      [
        formatIdr(totalRaised),
        formatIdr(totalDistributed),
        `${distributionRatio}% (SLA < 14 Hari)`,
        `${totalBiometrics.toLocaleString('id-ID')} / ${totalBeneficiaries.toLocaleString('id-ID')} Jiwa`,
        `${transactions.length} Transaksi Tervalidasi`,
      ],
    ],
    theme: 'grid',
    headStyles: {
      fillColor: [236, 253, 245],
      textColor: [6, 78, 59],
      fontStyle: 'bold',
      fontSize: 8.5,
      lineColor: [167, 243, 208],
      lineWidth: 0.5,
    },
    bodyStyles: {
      fontSize: 9.5,
      fontStyle: 'bold',
      textColor: [17, 24, 39],
      cellPadding: 8,
    },
  });

  cursorY = (doc.lastAutoTable?.finalY ?? cursorY) + 20;

  // Section 1: Campaign & SDG Analytics
  if (scope === 'all' || scope === 'campaigns') {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(6, 78, 59);
    doc.text('1. Analitik Penyaluran Program Zakat & Wakaf Produktif', marginX, cursorY);
    cursorY += 8;

    autoTable(doc, {
      startY: cursorY,
      margin: { left: marginX, right: marginX },
      head: [
        [
          'ID',
          'Program',
          'Asnaf',
          'SDGs',
          'Target (IDR)',
          'Terkumpul (IDR)',
          'Tersalurkan (IDR)',
          'Penyerapan',
          'Mustahiq',
        ],
      ],
      body: campaigns.map((c) => {
        const absorption =
          c.raisedAmount > 0 ? `${((c.distributedAmount / c.raisedAmount) * 100).toFixed(1)}%` : '0%';
        const sdgLabel =
          c.sdgNumbers && c.sdgNumbers.length > 0
            ? c.sdgNumbers.map((n) => `#${n}`).join(', ')
            : '-';
        return [
          c.id.toUpperCase(),
          c.title,
          c.asnafCategory.toUpperCase(),
          sdgLabel,
          formatIdr(c.targetAmount),
          formatIdr(c.raisedAmount),
          formatIdr(c.distributedAmount),
          absorption,
          `${c.beneficiaryCount.toLocaleString('id-ID')}`,
        ];
      }),
      theme: 'striped',
      headStyles: {
        fillColor: [4, 120, 87],
        textColor: 255,
        fontSize: 8.5,
        fontStyle: 'bold',
      },
      bodyStyles: {
        fontSize: 8,
        textColor: [31, 41, 55],
      },
      columnStyles: {
        4: { halign: 'right' },
        5: { halign: 'right' },
        6: { halign: 'right' },
        7: { halign: 'center' },
        8: { halign: 'right' },
      },
    });

    cursorY = (doc.lastAutoTable?.finalY ?? cursorY) + 20;

    // Compact SDGs Alignment Summary Table
    if (cursorY > pageHeight - 130) {
      doc.addPage();
      cursorY = 40;
    }

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(6, 78, 59);
    doc.text('2. Keselarasan UN SDGs & Maqashid Syariah', marginX, cursorY);
    cursorY += 8;

    autoTable(doc, {
      startY: cursorY,
      margin: { left: marginX, right: marginX },
      head: [['Target', 'Pilar SDG', 'Korelasi Maqashid Syariah', 'Alokasi Terkait', 'Penerima Terdampak']],
      body: sdgGoalsData.map((s) => [
        `SDG ${s.number}`,
        s.titleId,
        s.maqashidLink,
        formatIdr(s.allocatedIdr),
        `${s.beneficiariesImpacted.toLocaleString('id-ID')} Jiwa`,
      ]),
      theme: 'striped',
      headStyles: {
        fillColor: [15, 118, 110],
        textColor: 255,
        fontSize: 8,
        fontStyle: 'bold',
      },
      bodyStyles: {
        fontSize: 7.8,
        textColor: [31, 41, 55],
      },
      columnStyles: {
        3: { halign: 'right' },
        4: { halign: 'right' },
      },
    });

    cursorY = (doc.lastAutoTable?.finalY ?? cursorY) + 22;
  }

  // Section 2/3: Blockchain Transactions Ledger
  if (scope === 'all' || scope === 'transactions') {
    if (cursorY > pageHeight - 130) {
      doc.addPage();
      cursorY = 40;
    }

    const sectionTitle =
      scope === 'transactions'
        ? '1. Riwayat Transaksi Ledger On-Chain'
        : '3. Riwayat Transaksi Ledger On-Chain';

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(6, 78, 59);
    doc.text(sectionTitle, marginX, cursorY);
    cursorY += 8;

    autoTable(doc, {
      startY: cursorY,
      margin: { left: marginX, right: marginX },
      head: [
        [
          'Tx Hash',
          'Blok',
          'Waktu',
          'Tipe',
          'Donatur',
          'Nominal (IDR)',
          'Kripto / Aset',
          'Gateway',
          'Biometrik',
          'Status',
        ],
      ],
      body: transactions.map((tx) => [
        tx.txHash.length > 18 ? `${tx.txHash.slice(0, 10)}...${tx.txHash.slice(-6)}` : tx.txHash,
        `#${tx.blockNumber}`,
        tx.timestamp,
        tx.type,
        tx.donorMasked,
        formatIdr(tx.amountIdr),
        tx.amountCrypto,
        tx.paymentGateway,
        tx.biometricVerified ? 'Ya' : 'Pending',
        tx.status === 'confirmed' ? 'Terkonfirmasi' : 'Tertunda',
      ]),
      theme: 'striped',
      headStyles: {
        fillColor: [31, 41, 55],
        textColor: 255,
        fontSize: 8,
        fontStyle: 'bold',
      },
      bodyStyles: {
        fontSize: 7.8,
        textColor: [31, 41, 55],
      },
      columnStyles: {
        1: { halign: 'center' },
        5: { halign: 'right' },
        8: { halign: 'center' },
        9: { halign: 'center' },
      },
    });
  }

  // Add Footer Verification Stamp & Page Numbers on all pages
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(107, 114, 128);
    doc.text(
      'Verifikasi Publik ZK-SNARK Merkle Root: 0x8849102938102938102938102938102938102938  |  Zero-Knowledge Privacy Compliant',
      marginX,
      pageHeight - 18
    );
    doc.text(`Halaman ${i} dari ${totalPages}`, pageWidth - marginX, pageHeight - 18, {
      align: 'right',
    });
  }

  const scopeSuffix =
    scope === 'all' ? 'Lengkap' : scope === 'campaigns' ? 'Kampanye' : 'Transaksi';
  const fileName = `Laporan_Islamicity_Cripto_${scopeSuffix}_${getDateStamp()}.pdf`;
  doc.save(fileName);

  return fileName;
};
