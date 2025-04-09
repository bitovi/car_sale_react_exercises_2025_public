export function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8 absolute bottom-0 w-full">
      <div className="container px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <h3 className="text-xl font-bold">AutoFinder</h3>
            <p className="text-gray-400">
              Your trusted partner in finding the perfect vehicle
            </p>
          </div>
          <div className="text-gray-400">
            © {new Date().getFullYear()} AutoFinder. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
