interface FilterButtonProps {
    value: string;
    active: boolean;
    onClick: () => void;
}

export const FilterButton: React.FC<FilterButtonProps> = ({
    value,
    active,
    onClick,
}) => {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-pressed={active}
            className={`rounded px-2 py-1 text-left transition-colors ${
                active
                    ? "bg-blue-100 text-blue-800 font-semibold"
                    : "hover:bg-gray-100 hover:text-blue-700"
            }`}
        >
            {value}
        </button>
    );
};
