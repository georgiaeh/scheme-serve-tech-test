import dayjs from "dayjs";
import { useEffect, useRef, useState } from "react";

interface PostcodeSearchProps {
    onSearch: (postcodes: string[], month: string) => void;
    initialPostcodeValue: string;
    initialDateValue: string;
}

export function PostcodeSearch({
    onSearch,
    initialPostcodeValue = "",
    initialDateValue,
}: PostcodeSearchProps) {
    const [postcodeInput, setPostcodeInput] = useState(initialPostcodeValue);
    const [month, setMonth] = useState(
        initialDateValue || dayjs().format("YYYY-MM")
    );

    const isFirstRender = useRef(true);

    const postcodes = postcodeInput
        .split(",")
        .map((postcode) => postcode.trim())
        .filter(Boolean);

    useEffect(() => {
        if (isFirstRender.current) {
            isFirstRender.current = false;
            return;
        }

        const timeoutId = setTimeout(() => {
            onSearch(postcodes, month);
        }, 600);

        return () => clearTimeout(timeoutId);
    }, [postcodeInput, month, onSearch, postcodes]);

    return (
        <div className="w-full max-w-3xl rounded-xl border border-gray-200 bg-white p-6">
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
            </div>
        </div>
    );
}
