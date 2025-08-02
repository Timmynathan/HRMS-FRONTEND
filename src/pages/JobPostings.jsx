import React, { useState, useEffect } from "react";
import { Dialog } from "@headlessui/react";
import { X } from "lucide-react";

const JobPostings = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedJobIndex, setSelectedJobIndex] = useState(null);
  const [currentDateTime, setCurrentDateTime] = useState("");
  const [viewApplicants, setViewApplicants] = useState(false);
  const [selectedApplicant, setSelectedApplicant] = useState(null);

  const jobPostings = [
    {
      title: "Marketing Manager",
      location: "Lekki phase 1, Lagos, Nigeria",
      type: "Remote",
      schedule: "Full time",
      posted: "Posted Yesterday",
      description: "Supports medium sized clients/customers with periodic supervision.",
      applicants: [
        { name: "Ada Eze", email: "adaeze@example.com" },
        { name: "John Doe", email: "john.doe@example.com" }
      ]
    },
    {
      title: "Software Engineer",
      location: "Lekki phase 1, Lagos, Nigeria",
      type: "Remote",
      schedule: "Full time",
      posted: "Posted 2 days ago",
      description: "Placeholder description for software engineer.",
      applicants: [{ name: "Jane Smith", email: "jane.smith@example.com" }]
    },
    {
      title: "Accounting Senior Analyst",
      location: "Lekki phase 1, Lagos, Nigeria",
      type: "Remote",
      schedule: "Full time",
      posted: "Posted Yesterday",
      description: "Placeholder description for accounting senior analyst.",
      applicants: []
    }
  ];

  useEffect(() => {
    const now = new Date();
    const formatted = now.toLocaleString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
    setCurrentDateTime(formatted);
  }, []);

  return (
    <div className="flex w-full h-screen font-montserrat">
      {/* Sidebar */}
      <div className="w-[300px] bg-[#1180DA] text-white p-6 pt-10 flex-shrink-0">
        <h1 className="text-[24px] font-bold text-white">
          247<span className="text-black">hr</span>
        </h1>
        <ul className="space-y-4 pt-20 text-[16px] font-bold">
          <li>Organisations</li>
          <li className="bg-white text-[#1180DA] py-2 px-3 rounded-r-full">
            Recruitment & Onboarding
          </li>
          <li>Task Management</li>
          <li>Reporting</li>
          <li>Learning & Certifications</li>
          <li>Leave & Attendance</li>
          <li>Payroll & Compensation</li>
          <li>Staff Loans & Benefits</li>
          <li>Performance & Appraisals</li>
          <li>Off-Boarding</li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="flex flex-col flex-1 bg-white">
        {/* Top bar */}
        <div className="h-[69px] shadow-md flex items-center justify-end px-10 bg-white">
          <p className="text-sm text-[#898282] font-bold">{currentDateTime}</p>
        </div>

        {/* Content */}
        <div className="flex-1 p-8 overflow-y-auto">
          <h2 className="text-[24px] font-bold text-black mb-4">Recruitment & Onboarding</h2>

          {/* Tabs */}
          <div className="flex space-x-10 text-[16px] font-bold text-[#898282] border-b border-[#F0E9E9] pb-2 mb-6">
            <span className="text-[#1180DA] border-b-2 border-[#1180DA]">Job Postings</span>
            <span>Onboarding Progress</span>
            <span>Applications Pipeline</span>
            <span>Rejected Applications</span>
          </div>

          {/* Filters and Create */}
          <div className="flex justify-between flex-wrap mb-6 gap-4">
            <div className="flex gap-4 flex-wrap">
              {["Location", "Full/Part-time", "Job Type"].map((label) => (
                <div key={label} className="flex flex-col">
                  <label className="text-[#898282] text-sm font-bold">{label}</label>
                  <input className="border border-[#898282] w-[172px] h-[36px] px-2" />
                </div>
              ))}
              <button className="bg-[#1180DA] text-white px-6 h-[36px] self-end">Filter</button>
            </div>
            <button
              onClick={() => setIsOpen(true)}
              className="bg-[#1180DA] text-white font-bold px-6 h-[36px] self-end"
            >
              Create New Posting
            </button>
          </div>

          {/* Job Listings */}
          <div className="flex gap-6 flex-wrap lg:flex-nowrap">
            {/* Job List */}
            <div className="flex-1 space-y-4 min-w-[300px]">
              {jobPostings.map((job, index) => (
                <div
                  key={index}
                  className={`cursor-pointer border border-[#898282] p-4 rounded ${
                    selectedJobIndex === index
                      ? "bg-[#f0f8ff] border-[#1180DA]"
                      : ""
                  }`}
                  onClick={() => {
                    setSelectedJobIndex(index);
                    setViewApplicants(false);
                  }}
                >
                  <p className="text-[#1180DA] underline font-bold text-[16px]">{job.title}</p>
                  <p className="text-[#898282] text-[16px]">{job.location}</p>
                  <p className="text-[#898282] text-[16px]">{job.schedule}</p>
                  <p className="text-[#898282] text-[16px]">{job.posted}</p>
                </div>
              ))}
            </div>

            {/* Preview Panel */}
            {selectedJobIndex !== null && (
              <div className="flex-1 border border-[#898282] p-6 bg-white rounded">
                <h3 className="text-[#1180DA] font-bold text-[24px] mb-2">
                  {jobPostings[selectedJobIndex].title}
                </h3>
                <p className="text-[#898282]">{jobPostings[selectedJobIndex].location}</p>
                <p className="text-[#898282]">{jobPostings[selectedJobIndex].schedule}</p>
                <p className="text-[#898282]">{jobPostings[selectedJobIndex].posted}</p>
                <p className="text-[#898282] mt-4">{jobPostings[selectedJobIndex].description}</p>

                <button
                  onClick={() => setViewApplicants(!viewApplicants)}
                  className="mt-6 bg-[#1180DA] text-white px-4 py-2 rounded"
                >
                  {viewApplicants ? "Hide Applicants" : "View Applicants"}
                </button>

                {viewApplicants && (
                  <div className="mt-4">
                    {jobPostings[selectedJobIndex].applicants.length === 0 ? (
                      <p className="text-[#898282] italic">No applicants yet.</p>
                    ) : (
                      <ul className="space-y-2">
                        {jobPostings[selectedJobIndex].applicants.map((applicant, i) => (
                          <li key={i} className="border px-4 py-2 text-sm text-[#333] rounded flex justify-between items-center">
                            <div>
                              <strong>{applicant.name}</strong> — {applicant.email}
                            </div>
                            <button
                              onClick={() => setSelectedApplicant(applicant)}
                              className="text-sm text-[#1180DA] underline"
                            >
                              Preview Info
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Applicant Preview Modal */}
      <Dialog open={!!selectedApplicant} onClose={() => setSelectedApplicant(null)} className="relative z-50">
        <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="bg-white w-[300px] p-4 rounded-md shadow-lg">
            <div className="flex justify-between items-center mb-2">
              <Dialog.Title className="text-lg font-bold">Applicant Info</Dialog.Title>
              <button onClick={() => setSelectedApplicant(null)}><X size={18} /></button>
            </div>
            {selectedApplicant && (
              <div className="space-y-2 text-sm text-[#333]">
                <p><strong>Name:</strong> {selectedApplicant.name}</p>
                <p><strong>Email:</strong> {selectedApplicant.email}</p>
              </div>
            )}
          </Dialog.Panel>
        </div>
      </Dialog>

      {/* Modal */}
      <Dialog open={isOpen} onClose={() => setIsOpen(false)} className="relative z-50">
        <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="bg-white w-[500px] p-6 rounded-md shadow-lg">
            <div className="flex justify-between items-center mb-4">
              <Dialog.Title className="text-lg font-bold">Create Job Posting</Dialog.Title>
              <button onClick={() => setIsOpen(false)}><X /></button>
            </div>
            <form className="space-y-4">
              <input placeholder="Job Title" className="w-full border border-[#ccc] p-2" />
              <input placeholder="Location" className="w-full border border-[#ccc] p-2" />
              <input placeholder="Job Type" className="w-full border border-[#ccc] p-2" />
              <input placeholder="Full/Part-time" className="w-full border border-[#ccc] p-2" />
              <textarea placeholder="Job Description" rows="5" className="w-full border border-[#ccc] p-2" />
              <button type="submit" className="bg-[#1180DA] text-white px-4 py-2 rounded w-full">
                Post Job
              </button>
            </form>
          </Dialog.Panel>
        </div>
      </Dialog>
    </div>
  );
};

export default JobPostings;