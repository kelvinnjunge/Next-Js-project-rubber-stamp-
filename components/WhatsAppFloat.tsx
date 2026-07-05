import { whatsappLink } from "@/lib/site-config";

export default function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink("Hello, I'd like to enquire about a rubber stamp / company seal.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-success shadow-lg transition-transform hover:scale-105 focus-visible:scale-105"
    >
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden
      >
        <path
          d="M12 2C6.477 2 2 6.477 2 12c0 1.86.504 3.6 1.382 5.094L2 22l5.094-1.382A9.953 9.953 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z"
          fill="white"
          opacity="0.001"
        />
        <path
          d="M17.6 14.2c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-1.76-.88-2.91-1.57-4.06-3.56-.31-.53.31-.49.88-1.63.1-.2.05-.37-.05-.52-.1-.15-.6-1.45-.82-1.99-.22-.53-.44-.46-.6-.47-.16-.01-.34-.01-.52-.01-.18 0-.47.07-.72.34-.25.27-.97.95-.97 2.3 0 1.36.99 2.67 1.13 2.86.14.18 1.86 2.83 4.51 3.86 2.18.85 2.62.68 3.1.64.48-.05 1.55-.63 1.77-1.24.22-.6.22-1.12.15-1.24-.07-.12-.27-.19-.57-.34z"
          fill="white"
        />
        <path
          d="M12 2C6.477 2 2 6.477 2 12c0 1.86.504 3.6 1.382 5.094L2 22l5.094-1.382A9.953 9.953 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18.13c-1.62 0-3.13-.43-4.44-1.18l-.32-.19-3.3.89.89-3.22-.21-.33A8.13 8.13 0 013.87 12c0-4.48 3.65-8.13 8.13-8.13S20.13 7.52 20.13 12 16.48 20.13 12 20.13z"
          fill="white"
        />
      </svg>
      <span className="sr-only">Chat with us on WhatsApp</span>
    </a>
  );
}
