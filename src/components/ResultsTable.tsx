import { useState } from "react";
import type { CrimeSearchResult } from "../types/crime";
import { formatCrimeType, formatDate, formatLabel } from "../utils/formatting";
import { FilterButton } from "./FilterButton";

interface ResultsTableProps {
    results: CrimeSearchResult[];
    loading?: boolean;
}

type FilterField = "postcode" | "crimeType" | "outcome";

interface ActiveFilter {
    field: FilterField;
    value: string;
}

interface TableRow {
    id: string;
    postcode: string;
    date: string;
    street: string;
    crimeType: string;
    outcome: string;
}

export const ResultsTable: React.FC<ResultsTableProps> = ({
    results,
    loading = false,
}) => {
    const [activeFilter, setActiveFilter] = useState<ActiveFilter | null>(null);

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

    const filteredRows = activeFilter
        ? rows.filter((row) => row[activeFilter.field] === activeFilter.value)
        : rows;

    const handleFilter = (field: FilterField, value: string) => {
        if (activeFilter?.field === field && activeFilter.value === value) {
            setActiveFilter(null);
        } else {
            setActiveFilter({ field, value });
        }
    };

    // Reusable clickable table value.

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
        <div className="mt-6 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-gray-200 p-4">
                <div>
                    <h2 className="text-lg font-semibold text-gray-900">
                        Crime records
                    </h2>
                    <p className="text-sm text-gray-500">
                        Showing {filteredRows.length} of {rows.length} crime
                        records
                    </p>
                </div>

                {activeFilter && (
                    <button
                        type="button"
                        onClick={() => setActiveFilter(null)}
                        className="text-sm font-medium text-blue-600 hover:text-blue-800"
                    >
                        Clear filter
                    </button>
                )}
            </div>

            {activeFilter && (
                <div className="border-b border-gray-200 bg-blue-50 px-4 py-2 text-sm">
                    Filtering by{" "}
                    <strong>{formatLabel(activeFilter.field)}</strong>:{" "}
                    <strong>{activeFilter.value}</strong>
                </div>
            )}

            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                    <thead className="bg-gray-50 text-gray-600">
                        <tr>
                            <th className="px-4 py-3">Postcode</th>
                            <th className="px-4 py-3">Date</th>
                            <th className="px-4 py-3">Street</th>
                            <th className="px-4 py-3">Crime type</th>
                            <th className="px-4 py-3">Outcome</th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-200">
                        {filteredRows.map((row) => (
                            <tr
                                key={`${row.postcode}-${row.id}`}
                                className="hover:bg-gray-50"
                            >
                                <td className="px-4 py-3">
                                    <FilterButton
                                        value={row.postcode}
                                        active={
                                            activeFilter?.field ===
                                                "postcode" &&
                                            activeFilter.value === row.postcode
                                        }
                                        onClick={() =>
                                            handleFilter(
                                                "postcode",
                                                row.postcode
                                            )
                                        }
                                    />
                                </td>

                                <td className="px-4 py-3">
                                    {formatDate(row.date)}
                                </td>

                                <td className="px-4 py-3">{row.street}</td>

                                <td className="px-4 py-3">
                                    <FilterButton
                                        value={row.crimeType}
                                        active={
                                            activeFilter?.field ===
                                                "crimeType" &&
                                            activeFilter.value === row.crimeType
                                        }
                                        onClick={() =>
                                            handleFilter(
                                                "crimeType",
                                                row.crimeType
                                            )
                                        }
                                    />
                                </td>

                                <td className="px-4 py-3">
                                    <FilterButton
                                        value={row.outcome}
                                        active={
                                            activeFilter?.field === "outcome" &&
                                            activeFilter.value === row.outcome
                                        }
                                        onClick={() =>
                                            handleFilter("outcome", row.outcome)
                                        }
                                    />
                                </td>
                            </tr>
                        ))}

                        {filteredRows.length === 0 && (
                            <tr>
                                <td
                                    colSpan={5}
                                    className="px-4 py-8 text-center text-gray-500"
                                >
                                    No crime records match this filter.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
