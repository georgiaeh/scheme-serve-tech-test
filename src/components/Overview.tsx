import type { CrimeSearchResult } from "../types/crime";
import { getBreakdown, getPostcodeSummary } from "../utils/summaries";
import { BreakdownList } from "./BreakdownList";

interface OverviewProps {
    results: CrimeSearchResult[];
    loading?: boolean;
}

export const Overview: React.FC<OverviewProps> = ({
    results,
    loading = false,
}) => {
    const summaries = results.map(getPostcodeSummary);

    const allCrimes = results.flatMap((result) => result.crimes);

    const overallCategories = getBreakdown(
        allCrimes.map((crime) => crime.category)
    );

    const overallOutcomes = getBreakdown(
        allCrimes.map(
            (crime) => crime.outcome_status?.category ?? "no-outcome-recorded"
        )
    );

    const totalCrimes = allCrimes.length;

    if (loading) {
        return (
            <div className="rounded-xl border border-gray-200 bg-white p-8 text-center">
                <p className="text-sm text-gray-500">
                    Loading crime overview...
                </p>
            </div>
        );
    }

    if (results.length === 0) {
        return (
            <div className="rounded-xl border border-gray-200 bg-white p-8 text-center">
                <h3 className="font-semibold text-gray-900">
                    No overview available
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                    Search for postcodes to see crime statistics.
                </p>
            </div>
        );
    }

    return (
        <section className="w-full space-y-6">
            <div>
                <div className="mb-4">
                    <h2 className="text-xl font-semibold text-gray-900">
                        Crime Overview
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Crime statistics across all searched postcodes.
                    </p>
                </div>

                <div className="rounded-xl border border-gray-200 bg-white p-6">
                    <div className="mb-6 border-b border-gray-100 pb-5">
                        <p className="text-sm font-medium text-gray-500">
                            Total crimes across all postcodes
                        </p>

                        <p className="mt-2 text-4xl font-bold tracking-tight text-gray-900">
                            {totalCrimes.toLocaleString("en-GB")}
                        </p>

                        <p className="mt-2 text-xs text-gray-500">
                            Across {results.length} postcode
                            {results.length === 1 ? "" : "s"}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                        <BreakdownList
                            title="Crimes by category"
                            items={overallCategories}
                        />

                        <BreakdownList
                            title="Crimes by outcome status"
                            items={overallOutcomes}
                        />
                    </div>
                </div>
            </div>

            {summaries.length > 1 && (
                <div>
                    <div className="mb-4">
                        <h3 className="text-lg font-semibold text-gray-900">
                            Postcode Breakdown
                        </h3>
                        <p className="mt-1 text-sm text-gray-500">
                            Individual crime statistics for each postcode.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
                        {summaries.map((summary) => (
                            <div
                                key={summary.postcode}
                                className="rounded-xl border border-gray-200 bg-white p-6"
                            >
                                <div className="mb-6 flex items-center justify-between border-b border-gray-100 pb-4">
                                    <div>
                                        <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                                            Postcode
                                        </p>
                                        <h4 className="mt-1 text-lg font-semibold text-gray-900">
                                            {summary.postcode}
                                        </h4>
                                    </div>

                                    <div className="rounded-lg bg-blue-50 px-4 py-2 text-right">
                                        <p className="text-xs font-medium text-blue-600">
                                            Total crimes
                                        </p>
                                        <p className="text-2xl font-bold text-blue-700">
                                            {summary.total.toLocaleString(
                                                "en-GB"
                                            )}
                                        </p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 gap-6">
                                    <BreakdownList
                                        title="Crimes by category"
                                        items={summary.categories}
                                    />

                                    <div className="border-t border-gray-100 pt-5">
                                        <BreakdownList
                                            title="Crimes by outcome status"
                                            items={summary.outcomes}
                                        />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </section>
    );
};
