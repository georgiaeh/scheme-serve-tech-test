import dayjs from "dayjs";
import { useState } from "react";

interface PostcodeSearchProps {
    onSearch: (postcodes: string[], month: string) => void;
    initialPostcodeValue: string;
    initialDateValue: string;
    loading?: boolean;
}

export function PostcodeSearch({
    onSearch,
    initialPostcodeValue = "",
    initialDateValue,
    loading = false,
}: PostcodeSearchProps) {
    const [postcodeInput, setPostcodeInput] = useState(initialPostcodeValue);
    const [month, setMonth] = useState(
        initialDateValue || dayjs().format("YYYY-MM")
    );

    const postcodes = postcodeInput
        .split(",")
        .map((postcode) => postcode.trim())
        .filter(Boolean);

    const canSearch = postcodes.length > 0 && !loading;

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!canSearch) return;

        onSearch(postcodes, month);
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="w-full max-w-3xl rounded-xl border border-gray-200 bg-white p-6"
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

                <div className="flex flex-col gap-2">
                    <label
                        htmlFor="month"
                        className="text-sm font-semibold text-gray-700"
                    >
                        Month
                    </label>

                    <input
                        id="month"
                        type="month"
                        value={month}
                        onChange={(event) => setMonth(event.target.value)}
                        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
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
