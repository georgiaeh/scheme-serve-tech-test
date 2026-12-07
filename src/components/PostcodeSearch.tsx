import dayjs from "dayjs";
import { useState } from "react";

interface PostcodeSearchProps {
    onSearch: (postcodes: string[], from: string, to: string) => void;
    initialPostcodeValue: string;
    initialFrom: string;
    initialTo: string;
    loading?: boolean;
}

export function PostcodeSearch({
    onSearch,
    initialPostcodeValue = "",
    initialFrom,
    initialTo,
    loading = false,
}: PostcodeSearchProps) {
    const [postcodeInput, setPostcodeInput] = useState(initialPostcodeValue);
    const [from, setFrom] = useState(initialFrom || dayjs().format("YYYY-MM"));
    const [to, setTo] = useState(initialTo || dayjs().format("YYYY-MM"));

    const postcodes = postcodeInput
        .split(",")
        .map((postcode) => postcode.trim())
        .filter(Boolean);

    const canSearch = postcodes.length > 0 && !loading;

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!canSearch) return;

        onSearch(postcodes, from, to);
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="w-full max-w-3xl rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
        >
            <div className="mb-6">
                <h2 className="text-lg font-semibold text-gray-900">
                    Search crime data
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                    Enter one or more postcodes and select a date range to
                    explore reported crime.
                </p>
            </div>

            <div className="space-y-5">
                <div className="flex flex-col gap-2">
                    <label
                        htmlFor="postcodes"
                        className="text-sm font-semibold text-gray-700"
                    >
                        Postcodes
                    </label>

                    <input
                        id="postcodes"
                        type="text"
                        value={postcodeInput}
                        onChange={(event) =>
                            setPostcodeInput(event.target.value.toUpperCase())
                        }
                        placeholder="e.g. SW1A 1AA, EC1A 1BB"
                        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />

                    <p className="text-xs text-gray-500">
                        Separate multiple postcodes with commas.
                    </p>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">
                        Date range
                    </label>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="flex flex-col gap-2">
                            <label
                                htmlFor="from"
                                className="text-xs font-medium text-gray-600"
                            >
                                From
                            </label>

                            <input
                                id="from"
                                type="month"
                                value={from}
                                onChange={(event) =>
                                    setFrom(event.target.value)
                                }
                                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label
                                htmlFor="to"
                                className="text-xs font-medium text-gray-600"
                            >
                                To
                            </label>

                            <input
                                id="to"
                                type="month"
                                value={to}
                                onChange={(event) => setTo(event.target.value)}
                                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />
                        </div>
                    </div>
                </div>

                <div className="flex justify-end border-t border-gray-100 pt-4">
                    <button
                        type="submit"
                        disabled={!canSearch || loading}
                        className="w-full rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-gray-300 sm:w-auto"
                    >
                        {loading ? "Searching..." : "Search crime data"}
                    </button>
                </div>
            </div>
        </form>
    );
}
