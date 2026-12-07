import "./App.css";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import { PostcodeSearch } from "./components/PostcodeSearch";
import { ResultsTable } from "./components/ResultsTable";
import { fetchCrimes } from "./services/crimeApi";
import { validatePostcodes } from "./services/postcodeApi";
import type { CrimeSearchResult } from "./types/crime";
import type { ValidatedPostcode } from "./types/postcode";
import { Overview } from "./components/Overview";

function App() {
    const [searchParams, setSearchParams] = useSearchParams();

    const [loading, setLoading] = useState(false);

    const [postcodeResults, setPostcodeResults] = useState<ValidatedPostcode[]>(
        []
    );

    const [crimeResults, setCrimeResults] = useState<CrimeSearchResult[]>([]);

    const postcodeQuery = searchParams.get("postcodes") ?? "";
    const fromQuery = searchParams.get("from") ?? "";
    const toQuery = searchParams.get("to") ?? "";

    const handleSearch = (postcodes: string[], from: string, to: string) => {
        const cleanedPostcodes = postcodes
            .map((postcode) => postcode.trim())
            .filter(Boolean);

        if (cleanedPostcodes.length === 0) {
            setSearchParams({});
            return;
        }

        setSearchParams({
            postcodes: cleanedPostcodes.join(","),
            from,
            to,
        });
    };

    useEffect(() => {
        const postcodes = postcodeQuery
            .split(",")
            .map((postcode) => postcode.trim())
            .filter(Boolean);

        if (postcodes.length === 0) {
            setPostcodeResults([]);
            setCrimeResults([]);
            setLoading(false);
            return;
        }

        let cancelled = false;

        const runSearch = async () => {
            setLoading(true);
            setPostcodeResults([]);
            setCrimeResults([]);

            try {
                const validatedPostcodes = await validatePostcodes(postcodes);

                if (cancelled) return;

                setPostcodeResults(validatedPostcodes);

                const validPostcodes = validatedPostcodes.filter(
                    (postcode) =>
                        postcode.valid &&
                        postcode.latitude != null &&
                        postcode.longitude != null
                );

                // Convert selected dates into API month parameters.
                const months: string[] = [];

                if (fromQuery && toQuery) {
                    const start = new Date(`${fromQuery}T00:00:00`);
                    const end = new Date(`${toQuery}T00:00:00`);

                    if (
                        !Number.isNaN(start.getTime()) &&
                        !Number.isNaN(end.getTime()) &&
                        start <= end
                    ) {
                        const current = new Date(
                            start.getFullYear(),
                            start.getMonth(),
                            1
                        );

                        while (current <= end) {
                            months.push(
                                `${current.getFullYear()}-${String(
                                    current.getMonth() + 1
                                ).padStart(2, "0")}`
                            );

                            current.setMonth(current.getMonth() + 1);
                        }
                    }
                }

                console.log(validPostcodes);

                const results = await Promise.all(
                    validPostcodes.map(async (postcode) => {
                        const crimeRequests = await Promise.all(
                            months.map((month) =>
                                fetchCrimes(
                                    postcode.latitude!,
                                    postcode.longitude!,
                                    month
                                )
                            )
                        );

                        return {
                            postcode: postcode.postcode,
                            crimes: crimeRequests.flat(),
                        };
                    })
                );

                if (cancelled) return;

                setCrimeResults(results);
            } catch (error) {
                if (!cancelled) {
                    console.error("Search failed:", error);
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        };

        runSearch();

        return () => {
            cancelled = true;
        };
    }, [postcodeQuery, fromQuery, toQuery]);

    return (
        <div className="w-full px-10 mt-8 flex flex-col gap-4">
            <h1 className="text-xl font-semibold text-gray-900">
                Crime Data Search
            </h1>
            <PostcodeSearch
                onSearch={handleSearch}
                loading={loading}
                initialPostcodeValue={postcodeQuery}
                initialFrom={fromQuery}
                initialTo={toQuery}
            />
            <Overview results={crimeResults} loading={loading} />
            <ResultsTable results={crimeResults} loading={loading} />
        </div>
    );
}

export default App;
