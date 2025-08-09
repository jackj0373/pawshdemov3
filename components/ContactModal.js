import { useState } from 'react';

const ContactModal = ({ recipientName, triggerText = 'Contact' }) => {
  const [open, setOpen] = useState(false);
  const [messageSent, setMessageSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessageSent(true);
    setTimeout(() => {
      setOpen(false);
      setMessageSent(false);
    }, 2000);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded-lg border border-pawshPink px-4 py-2 text-sm font-medium text-pawshPink hover:bg-pawshPink hover:text-white"
      >
        {triggerText}
      </button>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="max-w-md rounded-lg bg-white p-6 shadow-lg">
            {!messageSent ? (
              <>
                <h2 className="mb-4 text-xl font-semibold text-gray-900">
                  Send a message to {recipientName}
                </h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Your name</label>
                    <input type="text" required className="mt-1 w-full rounded border-gray-300 p-2 focus:border-pawshPink focus:ring-pawshPink" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Your email</label>
                    <input type="email" required className="mt-1 w-full rounded border-gray-300 p-2 focus:border-pawshPink focus:ring-pawshPink" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Message</label>
                    <textarea required rows={4} className="mt-1 w-full rounded border-gray-300 p-2 focus:border-pawshPink focus:ring-pawshPink"></textarea>
                  </div>
                  <div className="flex justify-end gap-2">
                    <button type="button" onClick={() => setOpen(false)} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50">
                      Cancel
                    </button>
                    <button type="submit" className="rounded-lg bg-pawshPink px-4 py-2 text-sm font-medium text-white hover:bg-pawshBlue">
                      Send
                    </button>
                  </div>
                </form>
              </>
            ) : (
              <div className="text-center">
                <p className="text-lg font-medium text-gray-700">Thank you! Your message has been sent.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default ContactModal;
