export const Footer = () => {
  return (
    <footer className="bg-blue-700 text-white text-center py-4 mt-auto">
      <div className="container mx-auto">
        <p className="text-sm">
          © {new Date().getFullYear()} Campus Helpdesk Portal. All rights reserved.
        </p>
      </div>
    </footer>
  );
};