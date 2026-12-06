export default function ApplicationLogo({ className = "", ...props }) {
    return (
        <img
            src="/images/Bank.png"
            alt="Bank Logo"
            className={`h-10 w-10 sm:h-12 sm:w-12 rounded-full object-cover bg-white p-1 border-2 border-orange-500 shadow-lg ${className}`}
            {...props}
        />
    );
}
