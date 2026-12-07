import { formatLabel } from "../utils/formatting";
import type { BreakdownItem } from "../utils/summaries";

interface BreakdownListProps {
    title: string;
    items: BreakdownItem[];
}

export const BreakdownList = ({ title, items }: BreakdownListProps) => {
    return (
        <div>
            <h4 className="mb-3 text-sm font-semibold text-gray-800">
                {title}
            </h4>

            {items.length === 0 ? (
                <p className="text-sm text-gray-400">No data available</p>
            ) : (
                <div className="space-y-3">
                    {items.map((item) => {
                        return (
                            <div key={item.name}>
                                <div className="mb-1 flex items-center justify-between gap-3">
                                    <span className="text-sm text-gray-600">
                                        {formatLabel(item.name)}
                                    </span>

                                    <span className="text-sm font-semibold tabular-nums text-gray-900">
                                        {item.count.toLocaleString("en-GB")}
                                    </span>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
};
