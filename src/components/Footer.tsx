import { Link } from "react-router-dom";

const Footer = () => {
  const footerSections = [
    {
      title: "Get to Know Us",
      links: [
        { name: "About Amazon", url: "#" },
        { name: "Careers", url: "#" },
        { name: "Press Releases", url: "#" },
        { name: "Amazon Science", url: "#" },
      ],
    },
    {
      title: "Connect with Us",
      links: [
        { name: "Facebook", url: "#" },
        { name: "Twitter", url: "#" },
        { name: "Instagram", url: "#" },
      ],
    },
    {
      title: "Make Money with Us",
      links: [
        { name: "Sell on Amazon", url: "#" },
        { name: "Sell under Amazon Accelerator", url: "#" },
        { name: "Protect and Build Your Brand", url: "#" },
        { name: "Amazon Global Selling", url: "#" },
      ],
    },
    {
      title: "Let Us Help You",
      links: [
        { name: "Your Account", url: "#" },
        { name: "Returns Centre", url: "#" },
        { name: "100% Purchase Protection", url: "#" },
        { name: "Amazon App Download", url: "#" },
        { name: "Help", url: "#" },
      ],
    },
  ];

  return (
    <footer className="bg-amazon-dark text-nav-foreground">
      {/* Back to top */}
      <div className="bg-amazon-dark-hover">
        <div className="amazon-container">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="w-full py-4 text-sm hover:bg-amazon-dark transition-colors"
          >
            Back to top
          </button>
        </div>
      </div>

      {/* Main footer content */}
      <div className="amazon-container py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {footerSections.map((section, index) => (
            <div key={index}>
              <h3 className="font-bold text-base mb-4">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link
                      to={link.url}
                      className="text-sm text-muted-light hover:underline transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom section */}
      <div className="border-t border-amazon-dark-hover">
        <div className="amazon-container py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <img 
                src="/White-Amazon-Logo.png" 
                alt="Amazon" 
                className="h-8 w-auto hover:opacity-90 transition-opacity"
              />
            </div>
            <div className="flex flex-wrap items-center gap-6 text-sm text-muted-light">
              <Link to="#" className="hover:underline">Conditions of Use & Sale</Link>
              <Link to="#" className="hover:underline">Privacy Notice</Link>
              <Link to="#" className="hover:underline">Interest-Based Ads</Link>
            </div>
          </div>
          <div className="text-center mt-4 text-xs text-muted-light">
            © 1996-2024, Amazon.com, Inc. or its affiliates
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;