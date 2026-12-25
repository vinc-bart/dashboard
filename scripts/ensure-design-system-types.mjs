import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";

const require = createRequire(import.meta.url);

const SELECT_DTS = `export type SelectPlacement = "top" | "bottom" | "left" | "right";
export interface SelectOption {
    value: string;
    label: string;
    disabled?: boolean;
}
export interface SelectProps {
    options: readonly SelectOption[];
    value?: string | null;
    defaultValue?: string | null;
    onValueChange?: (value: string | null) => void;
    placeholder?: string;
    label?: string;
    disabled?: boolean;
    readOnly?: boolean;
    invalid?: boolean;
    placement?: SelectPlacement;
    className?: string;
    name?: string;
}
export declare function Select({ options, value, defaultValue, onValueChange, placeholder, label, disabled, readOnly, invalid, placement, className, name, }: SelectProps): import('react').JSX.Element;
`;

const SELECT_INDEX_DTS = `export { Select } from './Select';
export type { SelectProps, SelectOption, SelectPlacement } from './Select';
`;

function packageRoot() {
  try {
    // The package exports map exposes styles.css, not package.json.
    return join(dirname(require.resolve("design-system/styles.css")), "..");
  } catch {
    return null;
  }
}

function hasSelectTypes(file) {
  if (!existsSync(file)) return false;
  const source = readFileSync(file, "utf8");
  return source.includes("onValueChange") && source.includes("SelectProps");
}

const root = packageRoot();
if (!root) {
  process.exit(0);
}

const selectDir = join(root, "dist/components/Select");
const selectDts = join(selectDir, "Select.d.ts");
const selectIndex = join(selectDir, "index.d.ts");

if (!hasSelectTypes(selectDts)) {
  mkdirSync(selectDir, { recursive: true });
  writeFileSync(selectDts, SELECT_DTS);
  writeFileSync(selectIndex, SELECT_INDEX_DTS);
  console.log("Restored design-system Select types after an incomplete package build.");
}
