import { useState } from "react";

interface PostcodeSearchProps {
    onSearch: (postcodes: string[]) => void;
    initialPostcodeValue?: string;
    initialFrom?: string;
    initialTo?: string;
    loading?: boolean;
}

export default function PostcodeSearch({
    onSearch,
    initialPostcodeValue = "",
    initialFrom,
    initialTo,
    loading = false,
}: PostcodeSearchProps) {
    const [postcodeInput, setPostcodeInput] = useState(initialPostcodeValue);
    const [from, setFrom] = useState(initialFrom);
    const [to, setTo] = useState(initialTo);

    const postcodes = postcodeInput
        .split(",")
        .map((postcode) => postcode.trim())
        .filter(Boolean);

    const canSearch = postcodes.length > 0 && !loading;

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!canSearch) return;

        onSearch(postcodes);
    };

    return (
        <form onSubmit={handleSubmit} className="w-full max-w-2xl">
            <div className="flex flex-col gap-2">
                <label
                    htmlFor="postcodes"
                    className="font-semibold text-gray-700"
                >
                    Search by postcode
                </label>

                <div className="flex flex-col gap-2 p-3">
                    <input
                        id="postcodes"
                        type="text"
                        value={postcodeInput}
                        onChange={(event) =>
                            setPostcodeInput(event.target.value)
                        }
                        placeholder="e.g. SW1A 1AA, EC1A 1BB"
                        className="min-w-0 flex-1 rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 text-upper"
                    />

                    <input
                        id="from"
                        type="date"
                        value={from}
                        onChange={(event) => setFrom(event.target.value)}
                        className="min-w-0 flex-1 rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                    <input
                        id="to"
                        type="date"
                        value={to}
                        onChange={(event) => setTo(event.target.value)}

                        className="min-w-0 flex-1 rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />

                    <button
                        type="submit"
                        disabled={!canSearch}
                        className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-gray-300"
                    >
                        {loading ? "Searching..." : "Search"}
                    </button>
                </div>
            </div>
        </form>
    );
}
