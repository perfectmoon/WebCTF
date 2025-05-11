function Footer() {
  return (
    <footer className="bg-dark-200 border-t border-dark-100 mt-12">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <span className="text-terminal font-mono text-xl font-bold">
              Cyber<span className="text-cyberblue">CTF</span>
            </span>
            <p className="text-light text-opacity-70 mt-2">© 2023 CyberCTF. All rights reserved.</p>
          </div>
          <div className="flex space-x-6">
            <a href="#" className="text-light hover:text-terminal transition-colors">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="#" className="text-light hover:text-terminal transition-colors">
              <i className="fab fa-discord"></i>
            </a>
            <a href="#" className="text-light hover:text-terminal transition-colors">
              <i className="fab fa-github"></i>
            </a>
            <a href="#" className="text-light hover:text-terminal transition-colors">
              <i className="fab fa-linkedin"></i>
            </a>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-dark-100 flex flex-col md:flex-row justify-between">
          <div className="flex flex-wrap gap-4 mb-4 md:mb-0">
            <a href="#" className="text-light text-opacity-70 hover:text-terminal text-sm">Rules</a>
            <a href="#" className="text-light text-opacity-70 hover:text-terminal text-sm">Privacy Policy</a>
            <a href="#" className="text-light text-opacity-70 hover:text-terminal text-sm">Terms of Service</a>
            <a href="#" className="text-light text-opacity-70 hover:text-terminal text-sm">Contact</a>
          </div>
          <div>
            <p className="text-light text-opacity-70 text-sm">Developed for educational purposes only.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
