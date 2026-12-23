import type { NextConfig } from "next";

const config: NextConfig = {
  agentRules: false,
  experimental: { agentUpgrade: false },
  devIndicators: false,
  headers: async () => [
    {
      // The current CV shows age, gender and roll number. Remove this rule once a corrected PDF is in place.
      source: "/Shivam-Mangal-CV.pdf",
      headers: [{ key: "X-Robots-Tag", value: "noindex" }],
    },
  ],
};
export default config;
