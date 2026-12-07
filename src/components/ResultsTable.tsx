import type { CrimeRecord } from "../types/crime";

interface CrimeSearchResult {
    postcode: string;
    crimes: CrimeRecord[];
}

interface ResultsTableProps {
    results: CrimeSearchResult[];
    loading?: boolean;
}

interface TableRow {
    id: string;
    postcode: string;
    date: string;
    street: string;
    crimeType: string;
    outcome: string;
}

const formatCrimeType = (category: string) => {
    return category
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
};

const formatDate = (date: string) => {
    const [year, month] = date.split("-");

    return new Date(Number(year), Number(month) - 1).toLocaleDateString(
        "en-GB",
        {
            month: "long",
            year: "numeric",
        }
    );
};

const ResultsTable: React.FC<ResultsTableProps> = ({
    results,
    loading = false,
}) => {
    const rows: TableRow[] = results.flatMap((result) =>
        result.crimes.map((crime) => ({
            id: `${result.postcode}-${crime.id}`,
            postcode: result.postcode,
            date: crime.month,
            street: crime.location.street.name,
            crimeType: formatCrimeType(crime.category),
            outcome: crime.outcome_status?.category ?? "No outcome recorded",
        }))
    );

    if (loading) {
        return (
            <div className="rounded-lg border border-gray-200 bg-white p-8 text-center">
                <p className="text-gray-500">Loading crime results...</p>
            </div>
        );
    }

    if (rows.length === 0) {
        return (
            <div className="rounded-lg border border-gray-200 bg-white p-8 text-center">
                <p className="font-medium text-gray-700">
                    No crime results to display
                </p>
                <p className="mt-1 text-sm text-gray-500">
                    Search for one or more postcodes to see crime data.
                </p>
            </div>
        );
    }

    return (
        <div className="w-full overflow-hidden rounded-lg border border-gray-200 bg-white">
            <div className="border-b border-gray-200 px-6 py-4">
                <h2 className="text-lg font-semibold text-gray-900">
                    Crime Results
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                    {rows.length} crime records found
                </p>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                    <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                        <tr>
                            <th className="px-6 py-3 font-semibold">
                                Postcode
                            </th>
                            <th className="px-6 py-3 font-semibold">
                                Date of Crime
                            </th>
                            <th className="px-6 py-3 font-semibold">
                                Approximate Street
                            </th>
                            <th className="px-6 py-3 font-semibold">
                                Crime Type
                            </th>
                            <th className="px-6 py-3 font-semibold">
                                Outcome Status
                            </th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-100">
                        {rows.map((row) => (
                            <tr
                                key={row.id}
                                className="transition-colors hover:bg-gray-50"
                            >
                                <td className="whitespace-nowrap px-6 py-4 font-medium text-gray-900">
                                    {row.postcode}
                                </td>

                                <td className="whitespace-nowrap px-6 py-4 text-gray-600">
                                    {formatDate(row.date)}
                                </td>

                                <td className="px-6 py-4 text-gray-600">
                                    {row.street}
                                </td>

                                <td className="whitespace-nowrap px-6 py-4 text-gray-600">
                                    {row.crimeType}
                                </td>

                                <td className="px-6 py-4 text-gray-600">
                                    {row.outcome}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ResultsTable;
