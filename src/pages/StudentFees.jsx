import StudentSidebar from "../components/StudentSidebar";

export default function StudentFees() {
  const feesData = [
    {
      semester: "Semester 1",
      tuitionFee: 25000,
      examFee: 1500,
      additionalFee: 2500,
      total: 29000,
      paid: 29000,
      pending: 0,
      status: "Paid",
      receiptNo: "REC-SEM1-001",
    },
    {
      semester: "Semester 2",
      tuitionFee: 25000,
      examFee: 1500,
      additionalFee: 2000,
      total: 28500,
      paid: 28500,
      pending: 0,
      status: "Paid",
      receiptNo: "REC-SEM2-002",
    },
    {
      semester: "Semester 3",
      tuitionFee: 27000,
      examFee: 1800,
      additionalFee: 2500,
      total: 31300,
      paid: 31300,
      pending: 0,
      status: "Paid",
      receiptNo: "REC-SEM3-003",
    },
    {
      semester: "Semester 4",
      tuitionFee: 27000,
      examFee: 1800,
      additionalFee: 3000,
      total: 31800,
      paid: 20000,
      pending: 11800,
      status: "Partial",
      receiptNo: "REC-SEM4-004",
    },
    {
      semester: "Semester 5",
      tuitionFee: 30000,
      examFee: 2000,
      additionalFee: 3500,
      total: 35500,
      paid: 0,
      pending: 35500,
      status: "Pending",
      receiptNo: "-",
    },
  ];

  const totalAmount = feesData.reduce((sum, item) => sum + item.total, 0);
  const totalPaid = feesData.reduce((sum, item) => sum + item.paid, 0);
  const totalPending = feesData.reduce((sum, item) => sum + item.pending, 0);

  const formatCurrency = (amount) => {
    return `₹${amount.toLocaleString("en-IN")}`;
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100">
      <StudentSidebar />

      <main className="flex-1 p-4 md:p-8 md:ml-64">
        {/* Header */}
        <section className="bg-white/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 shadow-xl border border-white mb-8 animate-slideDown">
          <h1 className="text-3xl md:text-5xl font-bold text-blue-950">
            Fees Structure
          </h1>
          <p className="text-gray-500 mt-2">
            View semester-wise tuition fees, exam fees and additional fees.
          </p>
        </section>

        {/* Summary Cards */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <SummaryCard
            title="Total Fees"
            value={formatCurrency(totalAmount)}
            color="text-blue-700"
          />

          <SummaryCard
            title="Total Paid"
            value={formatCurrency(totalPaid)}
            color="text-green-700"
          />

          <SummaryCard
            title="Pending Amount"
            value={formatCurrency(totalPending)}
            color="text-red-600"
          />
        </section>

        {/* Pending Alert */}
        {totalPending > 0 && (
          <section className="bg-red-50 border border-red-200 rounded-3xl p-6 mb-8 shadow-lg animate-fadeIn">
            <h2 className="text-2xl font-bold text-red-700 mb-2">
              Pending Fees Alert
            </h2>
            <p className="text-gray-600">
              You have pending fees of{" "}
              <span className="font-bold text-red-700">
                {formatCurrency(totalPending)}
              </span>
              . Please complete the payment before the due date.
            </p>

            <button className="mt-5 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl font-semibold shadow-lg transition duration-300">
              Pay Now
            </button>
          </section>
        )}

        {/* Desktop Table */}
        <section className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl border border-white p-6 animate-slideUp">
          <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-blue-950">
                Semester-wise Fee Details
              </h2>
              <p className="text-gray-500">
                Includes tuition, exam and additional fee details.
              </p>
            </div>

            <button className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-xl font-semibold shadow-lg transition duration-300">
              Download Statement
            </button>
          </div>

          <div className="hidden md:block overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-blue-950 text-white">
                  <th className="p-4 text-left rounded-l-xl">Semester</th>
                  <th className="p-4 text-left">Tuition Fee</th>
                  <th className="p-4 text-left">Exam Fee</th>
                  <th className="p-4 text-left">Additional Fee</th>
                  <th className="p-4 text-left">Total</th>
                  <th className="p-4 text-left">Paid</th>
                  <th className="p-4 text-left">Pending</th>
                  <th className="p-4 text-left">Status</th>
                  <th className="p-4 text-left rounded-r-xl">Receipt</th>
                </tr>
              </thead>

              <tbody>
                {feesData.map((fee, index) => (
                  <tr
                    key={index}
                    className="border-b hover:bg-blue-50 transition duration-300"
                  >
                    <td className="p-4 font-semibold text-blue-950">
                      {fee.semester}
                    </td>
                    <td className="p-4">{formatCurrency(fee.tuitionFee)}</td>
                    <td className="p-4">{formatCurrency(fee.examFee)}</td>
                    <td className="p-4">{formatCurrency(fee.additionalFee)}</td>
                    <td className="p-4 font-bold">
                      {formatCurrency(fee.total)}
                    </td>
                    <td className="p-4 text-green-700 font-semibold">
                      {formatCurrency(fee.paid)}
                    </td>
                    <td className="p-4 text-red-600 font-semibold">
                      {formatCurrency(fee.pending)}
                    </td>
                    <td className="p-4">
                      <StatusBadge status={fee.status} />
                    </td>
                    <td className="p-4 text-sm text-gray-600">
                      {fee.receiptNo}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden space-y-4">
            {feesData.map((fee, index) => (
              <div
                key={index}
                className="bg-blue-50 p-5 rounded-2xl border border-blue-100 shadow-md"
              >
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-bold text-blue-950">
                    {fee.semester}
                  </h3>
                  <StatusBadge status={fee.status} />
                </div>

                <FeeRow label="Tuition Fee" value={formatCurrency(fee.tuitionFee)} />
                <FeeRow label="Exam Fee" value={formatCurrency(fee.examFee)} />
                <FeeRow label="Additional Fee" value={formatCurrency(fee.additionalFee)} />
                <FeeRow label="Total" value={formatCurrency(fee.total)} bold />
                <FeeRow label="Paid" value={formatCurrency(fee.paid)} green />
                <FeeRow label="Pending" value={formatCurrency(fee.pending)} red />

                <p className="text-sm text-gray-500 mt-3">
                  Receipt: {fee.receiptNo}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

function SummaryCard({ title, value, color }) {
  return (
    <div className="bg-white p-6 rounded-3xl shadow-xl border border-white hover:-translate-y-2 transition duration-300 animate-fadeIn">
      <p className="text-gray-500 font-medium">{title}</p>
      <h2 className={`text-3xl md:text-4xl font-bold mt-3 ${color}`}>
        {value}
      </h2>
    </div>
  );
}

function StatusBadge({ status }) {
  const className =
    status === "Paid"
      ? "bg-green-100 text-green-700"
      : status === "Partial"
      ? "bg-yellow-100 text-yellow-700"
      : "bg-red-100 text-red-700";

  return (
    <span className={`px-4 py-2 rounded-full text-sm font-semibold ${className}`}>
      {status}
    </span>
  );
}

function FeeRow({ label, value, bold, green, red }) {
  return (
    <div className="flex justify-between border-b border-blue-100 py-2">
      <span className="text-gray-600">{label}</span>
      <span
        className={`${
          bold
            ? "font-bold text-blue-950"
            : green
            ? "font-semibold text-green-700"
            : red
            ? "font-semibold text-red-600"
            : "text-gray-700"
        }`}
      >
        {value}
      </span>
    </div>
  );
}