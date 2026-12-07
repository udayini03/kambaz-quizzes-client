export default function TrueFalseEditor({
  name,
  value,
  setValue,
}: {
  name: string;
  value: boolean;
  setValue: (value: boolean) => void;
}) {
  const option = (optionValue: boolean, text: string) => (
    <div
      className={`mb-2 flex items-center gap-2 rounded border p-2 text-sm ${
        value === optionValue
          ? "border-green-600 bg-green-50 font-semibold text-green-700"
          : "border-neutral-200"
      }`}
    >
      <input
        type="radio"
        id={`${name}-${text.toLowerCase()}`}
        name={`${name}-true-false`}
        checked={value === optionValue}
        onChange={() => setValue(optionValue)}
      />
      <label htmlFor={`${name}-${text.toLowerCase()}`}>{text}</label>
    </div>
  );

  return (
    <div className="wd-true-false-editor max-w-xs">
      {option(true, "True")}
      {option(false, "False")}
    </div>
  );
}
