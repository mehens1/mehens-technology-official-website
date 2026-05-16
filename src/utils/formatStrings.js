// format string to title case
export const formatTitleCase = (str) => {
  return str
    .toLowerCase()
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

// format string to sentence case
export const formatSentenceCase = (str) => {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

// format string to camel case
export const formatCamelCase = (str) => {
  return str
    .toLowerCase()
    .split(" ")
    .map((word, index) =>
      index === 0 ? word : word.charAt(0).toUpperCase() + word.slice(1),
    )
    .join("");
};

// format string to snake case
export const formatSnakeCase = (str) => {
  return str.trim().toLowerCase().replace(/\s+/g, "_");
};

// format string to kebab case
export const formatKebabCase = (str) => {
  return str.trim().toLowerCase().replace(/\s+/g, "-");
};

// format string to pascal case
export const formatPascalCase = (str) => {
  return str
    .toLowerCase()
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join("");
};

// format string to constant case
export const formatConstantCase = (str) => {
  return str.trim().toUpperCase().replace(/\s+/g, "_");
};

// format string to dot case
export const formatDotCase = (str) => {
  return str.trim().toLowerCase().replace(/\s+/g, ".");
};
