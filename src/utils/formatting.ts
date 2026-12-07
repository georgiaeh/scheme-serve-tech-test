import dayjs from "dayjs";

export const formatCrimeType = (category: string) => {
    return category
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
};

export const formatDate = (date: string) => {
    return dayjs(date, "YYYY-MM").format("MMMM YYYY");
};

export const formatLabel = (value: string) => {
    return value
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
};
