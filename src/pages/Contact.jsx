import React, { useRef, useState } from "react";
import { toast } from "react-toastify";
import NewsletterBox from "../components/NewsletterBox";

const FALLBACK_CONTACT =
  "https://placehold.co/800x600/f3f4f6/374151?text=Contact+Forever";

const openPositions = [
  {
    id: "JOB-01",
    title: "Frontend React Developer",
    department: "Engineering",
    location: "Remote / Washington, USA",
    type: "Full-Time",
    description:
      "Build responsive e-commerce storefronts using React, Tailwind CSS, and modern UI patterns.",
  },
  {
    id: "JOB-02",
    title: "Fashion Merchandising Associate",
    department: "Operations",
    location: "Washington, USA",
    type: "Full-Time",
    description:
      "Curate seasonal men, women, and kids collections and coordinate inventory launches.",
  },
  {
    id: "JOB-03",
    title: "Customer Experience Specialist",
    department: "Support",
    location: "Remote",
    type: "Part-Time",
    description:
      "Assist online shoppers with sizing advice, order tracking, and hassle-free exchanges.",
  },
  {
    id: "JOB-04",
    title: "UI/UX Product Designer",
    department: "Design",
    location: "Hybrid / Washington, USA",
    type: "Full-Time",
    description:
      "Design clean shopping flows, product galleries, and mobile-first checkout experiences.",
  },
];

const Contact = () => {
  const [showJobs, setShowJobs] = useState(false);
  const [selectedDept, setSelectedDept] = useState("All");
  const [selectedJob, setSelectedJob] = useState(null);
  const [applicantName, setApplicantName] = useState("");
  const [applicantEmail, setApplicantEmail] = useState("");
  const [portfolioLink, setPortfolioLink] = useState("");
  const [coverNote, setCoverNote] = useState("");

  const jobsSectionRef = useRef(null);

  const handleExploreJobs = () => {
    setShowJobs(true);
    setTimeout(() => {
      jobsSectionRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const filteredJobs =
    selectedDept === "All"
      ? openPositions
      : openPositions.filter((job) => job.department === selectedDept);

  const handleApplicationSubmit = (e) => {
    e.preventDefault();
    if (!applicantName.trim() || !applicantEmail.trim()) return;
    toast.success(`Application submitted for ${selectedJob.title}!`);
    setSelectedJob(null);
    setApplicantName("");
    setApplicantEmail("");
    setPortfolioLink("");
    setCoverNote("");
  };

  return (
    <div>
      {/* Top Heading */}
      <div className="text-center text-2xl pt-10 border-t">
        <div className="inline-flex gap-2 items-center">
          <p className="text-gray-500">
            CONTACT <span className="text-gray-700 font-medium">US</span>
          </p>
          <span className="w-8 sm:w-12 h-[1.5px] bg-gray-700"></span>
        </div>
      </div>

      {/* Main Contact Section */}
      <div className="my-10 flex flex-col justify-center md:flex-row gap-10 mb-20 items-center">
        <div className="w-full md:max-w-[480px] bg-gray-100 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=800&q=80"
            alt="Forever Workspace"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = FALLBACK_CONTACT;
            }}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-center items-start gap-6">
          <p className="font-semibold text-xl text-gray-600">Our Store</p>
          <p className="text-gray-500 text-sm leading-relaxed">
            54709 Willms Station <br />
            Suite 350, Washington, USA
          </p>

          <p className="text-gray-500 text-sm leading-relaxed">
            Tel: (415) 555-0132 <br />
            Email: admin@forever.com
          </p>

          <p className="font-semibold text-xl text-gray-600">
            Careers at Forever
          </p>
          <p className="text-gray-500 text-sm">
            Learn more about our teams and job openings.
          </p>

          <button
            type="button"
            onClick={handleExploreJobs}
            className="border border-black px-8 py-4 text-sm hover:bg-black hover:text-white transition-all duration-300 cursor-pointer"
          >
            Explore Jobs
          </button>
        </div>
      </div>

      {/* Interactive Explore Jobs Section */}
      {showJobs && (
        <section
          ref={jobsSectionRef}
          className="border border-gray-200 bg-gray-50 p-6 sm:p-10 mb-20"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-gray-200">
            <div>
              <div className="inline-flex gap-2 items-center text-xl">
                <p className="text-gray-500">
                  OPEN <span className="text-gray-800 font-medium">POSITIONS</span>
                </p>
                <span className="w-8 h-[1.5px] bg-gray-700"></span>
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Join our growing team — select a role below to apply directly.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {["All", "Engineering", "Design", "Operations", "Support"].map(
                (dept) => (
                  <button
                    key={dept}
                    type="button"
                    onClick={() => setSelectedDept(dept)}
                    className={`px-3 py-1.5 text-xs border cursor-pointer transition ${
                      selectedDept === dept
                        ? "bg-black text-white border-black"
                        : "bg-white text-gray-700 border-gray-300 hover:border-black"
                    }`}
                  >
                    {dept}
                  </button>
                )
              )}

              <button
                type="button"
                onClick={() => setShowJobs(false)}
                className="ml-2 text-xs text-gray-500 hover:text-black underline cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6">
            {filteredJobs.map((job) => (
              <div
                key={job.id}
                className="bg-white border border-gray-200 p-6 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] uppercase tracking-wider px-2.5 py-0.5 bg-gray-100 text-gray-700">
                      {job.department}
                    </span>
                    <span className="text-xs text-gray-500">{job.type}</span>
                  </div>

                  <h3 className="text-base font-semibold text-gray-900 mt-3">
                    {job.title}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">
                    <i className="fa-solid fa-location-dot mr-1.5"></i>
                    {job.location}
                  </p>
                  <p className="text-xs text-gray-600 mt-3 leading-relaxed">
                    {job.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedJob(job)}
                  className="self-start border border-gray-800 px-5 py-2 text-xs font-medium hover:bg-black hover:text-white transition cursor-pointer"
                >
                  Apply Now
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Job Application Modal */}
      {selectedJob && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white w-full max-w-md p-6 sm:p-8 border border-gray-200 relative">
            <button
              type="button"
              onClick={() => setSelectedJob(null)}
              aria-label="Close modal"
              className="absolute top-4 right-4 text-gray-500 hover:text-black cursor-pointer"
            >
              <i className="fa-solid fa-xmark text-lg"></i>
            </button>

            <p className="text-xs uppercase tracking-wider text-gray-400">
              {selectedJob.department} • {selectedJob.type}
            </p>
            <h3 className="text-xl font-serif text-gray-900 mt-1 mb-4">
              Apply for {selectedJob.title}
            </h3>

            <form onSubmit={handleApplicationSubmit} className="flex flex-col gap-3">
              <input
                type="text"
                value={applicantName}
                onChange={(e) => setApplicantName(e.target.value)}
                placeholder="Full Name"
                required
                className="border border-gray-300 px-3 py-2 text-sm outline-none focus:border-black"
              />
              <input
                type="email"
                value={applicantEmail}
                onChange={(e) => setApplicantEmail(e.target.value)}
                placeholder="Email Address"
                required
                className="border border-gray-300 px-3 py-2 text-sm outline-none focus:border-black"
              />
              <input
                type="url"
                value={portfolioLink}
                onChange={(e) => setPortfolioLink(e.target.value)}
                placeholder="Portfolio / LinkedIn / GitHub URL (optional)"
                className="border border-gray-300 px-3 py-2 text-sm outline-none focus:border-black"
              />
              <textarea
                rows="3"
                value={coverNote}
                onChange={(e) => setCoverNote(e.target.value)}
                placeholder="Why would you like to join Forever?"
                required
                className="border border-gray-300 px-3 py-2 text-sm outline-none focus:border-black"
              ></textarea>

              <div className="flex justify-end gap-3 mt-2">
                <button
                  type="button"
                  onClick={() => setSelectedJob(null)}
                  className="px-4 py-2 text-xs border border-gray-300 text-gray-600 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-black text-white px-6 py-2 text-xs tracking-wider cursor-pointer hover:bg-gray-900"
                >
                  SUBMIT APPLICATION
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Newsletter Section */}
      <NewsletterBox />
    </div>
  );
};

export default Contact;