// Site-wide settings. Empty strings mean "hide it".

export const siteConfig = {
  name: "Prajjwal Mishra",
  title: "Prajjwal Mishra, backend-focused full-stack developer",
  description:
    "Final-year engineering student at BIT Mesra and open source contributor who builds backends that are secure, tested and real-time.",

  // The address the site will live at once it's deployed, e.g. "https://prajjwalmishra.dev".
  url: "https://prajjwal-mishra-portfolio.vercel.app",

  // ▼ RESUME: paste your Google Drive link here. In Drive, set the file's sharing to
  // "Anyone with the link" first. While this is empty, the resume buttons stay hidden.
  resumeUrl: "https://drive.google.com/file/d/161ozahUIvbPIiBIFfhJsP-z0BDn_oT-a/view?usp=drive_link",

  // ▼ LEETCODE: paste your profile link, e.g. "https://leetcode.com/u/your-name/". Empty hides the link.
  leetcode: "https://leetcode.com/u/prajjwalmishra_2005",

  email: "mishraprajjwal428@gmail.com",
  location: "Lucknow, India",
  github: "https://github.com/prajjwal-005",
  linkedin: "https://www.linkedin.com/in/prajjwalmishra2005/",
};

export const hasResume = siteConfig.resumeUrl.trim().length > 0;
