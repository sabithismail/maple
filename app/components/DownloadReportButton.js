'use client';

export default function DownloadReportButton({ count, totalLines, confidenceScore, riskLabel, items = [] }) {
  async function handleDownload() {
    const { jsPDF } = await import('jspdf');
    const pdf = new jsPDF();
    let y = 20;

    pdf.setFontSize(24);
    pdf.text('Maple', 20, y);
    y += 10;

    pdf.setFontSize(13);
    pdf.text('Dead Code Intelligence Report', 20, y);
    y += 8;

    pdf.setFontSize(9);
    pdf.setTextColor(120, 120, 120);
    pdf.text(new Date().toLocaleString(), 20, y);
    pdf.setTextColor(0, 0, 0);
    y += 15;

    pdf.setFontSize(12);
    pdf.text(`Total lines analyzed: ${totalLines?.toLocaleString() ?? '0'}`, 20, y);
    y += 8;
    pdf.text(`Dead code items detected: ${count}`, 20, y);
    y += 8;
    pdf.text(`Average confidence: ${confidenceScore}%`, 20, y);
    y += 8;
    pdf.text(`Overall risk level: ${riskLabel}`, 20, y);
    y += 16;

    pdf.setFontSize(16);
    pdf.text('Flagged Items', 20, y);
    y += 12;

    pdf.setFontSize(11);

    if (items.length === 0) {
      pdf.text('No flagged items.', 20, y);
    } else {
      items.forEach((item, index) => {
        const line = `${index + 1}. ${item.name} (${item.type}) - ${item.path}`;
        const detail = `   ${item.confidence}% confidence`;

        const wrapped = pdf.splitTextToSize(line, 170);
        if (y + wrapped.length * 7 + 14 > 275) {
          pdf.addPage();
          y = 20;
        }

        pdf.text(wrapped, 20, y);
        y += wrapped.length * 7;
        pdf.setTextColor(100, 100, 100);
        pdf.text(detail, 20, y);
        pdf.setTextColor(0, 0, 0);
        y += 10;
      });
    }

    pdf.save('Maple_Dead_Code_Report.pdf');
  }

  return (
    <button
      onClick={handleDownload}
      className="font-code text-xs px-3 py-1.5 rounded-sm border"
      style={{ borderColor: 'rgba(255,255,255,0.1)', color: '#bdc8d1' }}
    >
      Download PDF
    </button>
  );
}
