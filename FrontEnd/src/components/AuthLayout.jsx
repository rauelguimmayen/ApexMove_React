export default function AuthLayout({ icon: Icon, title, subtitle, footer, children }) {
  return (
    <div className="min-h-screen flex items-center justify-center px-3 bg-brand-gradient">
      <div className="w-full max-w-[440px]">
        {/* Header */}
        <div className="text-center mb-5">
          <div className="inline-flex items-center justify-center rounded-xl mb-3 w-14 h-14 bg-white/20 backdrop-blur-md">
            <Icon color="white" size={28} aria-hidden="true" />
          </div>
          <h1 className="font-black text-white text-3xl mb-0">{title}</h1>
          {subtitle && <p className="text-white/70 mt-1 mb-0">{subtitle}</p>}
        </div>

        {/* Card */}
        <div className="bg-white rounded-[1.5rem] shadow-lg">
          <div className="p-4 sm:p-8">{children}</div>
        </div>

        {/* Footer */}
        {footer && (
          <p className="text-center text-white/70 text-sm mt-4">{footer}</p>
        )}
      </div>
    </div>
  );
}
