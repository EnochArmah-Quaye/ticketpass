
export default function FormDivider() {
  return (
    <div className="relative flex items-center justify-center">
      <div className="flex-grow border-t border-surface-container-high"></div>
      <span className="px-3 bg-surface-container-lowest text-on-surface-variant font-label-md text-xs uppercase tracking-wider">
        Or continue with phone / email
      </span>
      <div className="flex-grow border-t border-surface-container-high"></div>
    </div>
  );
}