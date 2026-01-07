import { cn } from "../utils";

interface NumericKeypadProps {
  value: string;
  onChange: (value: string) => void;
  onConfirm: () => void;
  maxDecimals?: number;
  confirmText?: string;
}

export const NumericKeypad = ({
  value,
  onChange,
  onConfirm,
  maxDecimals = 2,
  confirmText = "Confirm",
}: NumericKeypadProps) => {
  const handleKeyPress = (key: string) => {
    if (key === "backspace") {
      onChange(value.slice(0, -1));
    } else if (key === "00") {
      onChange(value + "00");
    } else if (key === ".") {
      if (!value.includes(".") && maxDecimals > 0) {
        onChange(value + ".");
      }
    } else if (key === "confirm") {
      onConfirm();
    } else {
      const decimalIndex = value.indexOf(".");
      if (decimalIndex !== -1) {
        const decimalPlaces = value.length - decimalIndex - 1;
        if (decimalPlaces >= maxDecimals) return;
      }
      onChange(value + key);
    }
  };

  const keys = [
    ["1", "2", "3"],
    ["4", "5", "6"],
    ["7", "8", "9"],
    [".", "0", "backspace"],
  ];

  return (
    <div className="mx-auto w-full max-w-sm space-y-4">
      <div className="rounded-xl border-2 border-primary-200 bg-gray-50 p-6 text-center dark:border-primary-700 dark:bg-gray-800">
        <div className="mb-2 text-sm text-gray-500 dark:text-gray-400">
          Amount
        </div>
        <div className="text-4xl font-bold text-gray-900 dark:text-white">
          {value || "0.00"}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {keys.flat().map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => handleKeyPress(key)}
            className={cn(
              "btn min-h-[64px] text-2xl",
              key === "backspace"
                ? "btn-ghost"
                : key === "."
                  ? "btn-ghost"
                  : "btn-secondary",
            )}
          >
            {key === "backspace" ? "⌫" : key === "." ? "." : key}
          </button>
        ))}
        <button
          type="button"
          onClick={() => handleKeyPress("00")}
          className="btn min-h-[64px] text-xl btn-secondary"
        >
          00
        </button>
        <button
          type="button"
          onClick={onConfirm}
          className="btn min-h-[64px] text-xl btn-success col-span-2"
          disabled={!value || parseFloat(value) <= 0}
        >
          {confirmText}
        </button>
      </div>
    </div>
  );
};
