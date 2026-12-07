import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import PostcodeSearch from "./PostcodeSearch";
import { validatePostcodes } from "../services/postcodeApi";
import { fetchCrimes } from "../services/crimeApi";
import type { ValidatedPostcode } from "../types/postcode";
import type { CrimeSearchResult } from "../types/crime";

export const SearchBar = () => {
    const [searchParams, setSearchParams] = useSearchParams();

    const [loading, setLoading] = useState(false);

    const [postcodeResults, setPostcodeResults] = useState<ValidatedPostcode[]>(
        []
    );

    const [crimeResults, setCrimeResults] = useState<
        {
            postcode: string;
            crimes: CrimeSearchResult[];
        }[]
    >([]);

    const postcodeQuery = searchParams.get("postcodes") ?? "";

    const handleSearch = (postcodes: string[]) => {
        const cleanedPostcodes = postcodes
            .map((postcode) => postcode.trim())
            .filter(Boolean);

        if (cleanedPostcodes.length === 0) {
            setSearchParams({});
            return;
        }

        setSearchParams({
            postcodes: cleanedPostcodes.join(","),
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
                    (postcode) => postcode.valid
                );

                const results = await Promise.all(
                    validPostcodes.map(async (postcode) => {
                        if (postcode.latitude && postcode.longitude) {
                            const crimes = await fetchCrimes(
                                postcode.latitude,
                                postcode.longitude
                            );

                            return {
                                postcode: postcode.postcode,
                                crimes,
                            };
                        }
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
    }, [postcodeQuery]);

    console.log(crimeResults);

    return (
        <div className="w-full bg-gray-50">
            <p className="text-gray-500">
                Enter one or more UK postcodes, separated by commas.
            </p>

            <PostcodeSearch onSearch={handleSearch} loading={loading} />

            {/* Temporary debugging output */}
            {postcodeResults.length > 0 && (
                <p>
                    Valid postcodes:{" "}
                    {
                        postcodeResults.filter((postcode) => postcode.valid)
                            .length
                    }
                </p>
            )}

            {crimeResults.length > 0 && (
                <p>
                    Total crimes:{" "}
                    {crimeResults.reduce(
                        (total, result) => total + result.crimes.length,
                        0
                    )}
                </p>
            )}
        </div>
    );
};
