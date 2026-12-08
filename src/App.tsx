import "./App.css";
import { useCallback, useEffect, useState } from "react";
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

    const [, setPostcodeResults] = useState<ValidatedPostcode[]>([]);

    const [crimeResults, setCrimeResults] = useState<CrimeSearchResult[]>([]);

    const postcodeQuery = searchParams.get("postcodes") ?? "";
    const monthQuery = searchParams.get("month") ?? "";

    const handleSearch = useCallback(
        (postcodes: string[], month: string) => {
            const cleanedPostcodes = postcodes
                .map((postcode) => postcode.trim())
                .filter(Boolean);

            if (cleanedPostcodes.length === 0) {
                setSearchParams({});
                return;
            }

            setSearchParams({
                postcodes: cleanedPostcodes.join(","),
                month,
            });
        },
        [setSearchParams]
    );

    useEffect(() => {
        const postcodes = postcodeQuery
            .split(",")
            .map((postcode) => postcode.trim())
            .filter(Boolean);

        let cancelled = false;

        const runSearch = async () => {
            if (postcodes.length === 0) {
                setPostcodeResults([]);
                setCrimeResults([]);
                setLoading(false);
                return;
            }

            setLoading(true);

            try {
                const validatedPostcodes = await validatePostcodes(postcodes);

                if (cancelled) return;

                const validPostcodes = validatedPostcodes.filter(
                    (postcode) =>
                        postcode.valid &&
                        postcode.latitude != null &&
                        postcode.longitude != null
                );

                const results = await Promise.all(
                    validPostcodes.map(async (postcode) => {
                        const crimes = await fetchCrimes(
                            postcode.latitude!,
                            postcode.longitude!,
                            monthQuery
                        );

                        return {
                            postcode: postcode.postcode,
                            crimes: crimes.flat(),
                        };
                    })
                );

                if (cancelled) return;

                setPostcodeResults(validatedPostcodes);
                setCrimeResults(results);
            } catch (error) {
                if (!cancelled) {
                    console.error("Search failed:", error);
                    setPostcodeResults([]);
                    setCrimeResults([]);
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
    }, [postcodeQuery, monthQuery]);

    return (
        <div className="w-full px-10 mt-8 flex flex-col gap-4">
            <h1 className="text-xl font-semibold text-gray-900">
                Crime Data Search
            </h1>
            <PostcodeSearch
                onSearch={handleSearch}
                initialPostcodeValue={postcodeQuery}
                initialDateValue={monthQuery}
            />
            <Overview results={crimeResults} loading={loading} />
            <ResultsTable results={crimeResults} loading={loading} />
        </div>
    );
}

export default App;
