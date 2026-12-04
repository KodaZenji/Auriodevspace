import { JobCategory } from "@/types";

export const JOB_BOARDS: JobCategory[] = [
  {
    category: "Web3 / Crypto",
    emoji: "⛓️",
    sites: [
      { name: "Crypto Jobs List", url: "https://cryptojobslist.com/web3", tag: "HOT" },
      { name: "Web3.career", url: "https://web3.career/remote-jobs", tag: "HOT" },
      { name: "Cryptocurrency Jobs", url: "https://cryptocurrencyjobs.co/engineering/" },

      { name: "UseWeb3 Jobs", url: "https://www.useweb3.xyz/grants" },
      { name: "Superteam Earn", url: "https://earn.superteam.fun", tag: "BOUNTIES" },
      { name: "Gitcoin grants", url: "https://gitcoin.co/program", tag: "BOUNTIES" },
      { name: "Bankless Jobs", url: "https://bankless.com/jobs" },
    ],
  },
  {
    category: "Remote Dev",
    emoji: "🌍",
    sites: [
      { name: "Wellfound", url: "https://wellfound.com/jobs?remote=true&role=engineer", tag: "HOT" },
      { name: "Remote OK", url: "https://remoteok.com/remote-dev-jobs", tag: "HOT" },
      { name: "We Work Remotely", url: "https://weworkremotely.com/remote-jobs/search?term=react" },
      { name: "Himalayas", url: "https://himalayas.app/jobs/remote" },
      { name: "Otta", url: "https://otta.com" },
      { name: "Contra", url: "https://contra.com/jobs" },
      { name: "Remote.co", url: "https://remote.co/remote-jobs/developer/" },
      { name: "Toptal", url: "https://www.toptal.com/developers" },
      // NEW
      { name: "Jobspresso", url: "https://jobspresso.co" },
      { name: "Hiring Cafe", url: "https://hiring.cafe", tag: "HOT" },
      { name: "EntryLevelJobs", url: "https://entryleveljobs.me" },
    ],
  },
  {
    // NEW CATEGORY: AI annotation, training, evaluation + remote dev work
    category: "AI Platforms",
    emoji: "🤖",
    sites: [
      { name: "micro1", url: "https://refer.micro1.ai/referral/jobs?referralCode=774dbd10-2e82-402a-a87c-f74bf7e4fb17&utm_source=referral&utm_medium=share&utm_campaign=job_referral", tag: "HOT" },
      { name: "Mercor", url: "https://t.mercor.com/B4onC", tag: "HOT" },
      { name: "Begun", url: "https://app.begun.com/refer/3cxw1e3ynj88" },
      { name: "Telus International AI", url: "https://app.telusinternational.ai/" },
      { name: "OpenTrain AI", url: "https://www.opentrain.ai" },
      { name: "Cohere Careers", url: "https://cohere.com/careers" },
      { name: "Welo Data", url: "https://welodata.ai" },
      { name: "Luel AI", url: "https://app.luel.ai" },
      { name: "Appen Experts (CrowdGen)", url: "https://appenexperts.com" },
      { name: "Corpshore AI (Nigeria)", url: "https://platform.corpshore.ai/nigeria" },
      { name: "YPAI Freelancer", url: "https://freelancer.ypai.ai/jobs/openings/" },
      { name: "Digivante Testers", url: "https://www.digivante.com/crowdtesting-community/become-a-tester/" },
      { name: "DataLens Africa", url: "https://datalens.africa/careers" },
      { name: "LeanGoogs AI", url: "https://leangoogsai.org" },
      { name: "Equalyz Crowd", url: "https://www.crowd.equalyz.ai" },
    ],
  },
  {
    category: "African + International",
    emoji: "🌱",
    sites: [
      { name: "Andela Talent", url: "https://andela.com/", tag: "HOT" },
      { name: "Talent500", url: "https://talent500.co" },
      { name: "Jobberman Tech", url: "https://www.jobberman.com/it-software" },

    ],
  },
  {
  category: "Hackathons",
  emoji: "🏆",
  sites: [
    { name: "HackList", url: "https://hacklist.io", tag: "HOT" },

    { name: "Devpost", url: "https://devpost.com/hackathons", tag: "HOT" },
    { name: "DoraHacks", url: "https://dorahacks.io/hackathon", tag: "WEB3" },
    { name: "Superteam Earn", url: "https://earn.superteam.fun", tag: "WEB3" },
    { name: "Encode Club", url: "https://www.encodeclub.com/programmes/", tag: "WEB3" },
  ],
},
];

export const OUTREACH_SCRIPT = `Hi [Name],

I'm (Your Name), a Web3/frontend developer based in West Africa. I built BaseMatch (basematch.app) — a Web3 dating protocol on Base L2 using Next.js, RainbowKit, Wagmi, OnchainKit, and Coinbase Paymaster, with a Farcaster Mini App integration. I also deployed a government document automation system currently in active institutional use at the Edo State House of Assembly, Nigeria. (Replace these with your projects and pitch)

I'm actively looking for remote opportunities at emtry to mid-level frontend or Web3 roles. I ship real things, I work independently, and I'm deeply embedded into the crypto Twitter community.

Would you be open to a quick chat, or know someone who might be hiring?

GitHub: github.com/KodaZenji
Portfolio: kemjeelabs.xyz

Thanks,
( Your Name )`;

export const ROBERT_SUN_SCRIPT = `Hey (their name), hope you're doing well. I've been building more in the Base ecosystem since our session and I'm actively looking for remote opportunities — frontend or Web3 roles. I know you're well connected there. Would you be open to pointing me toward anyone who might be hiring or worth talking to? Even one intro would mean a lot. Thanks.`;

export const STATUSES = ["All", "Saved", "Applied", "Interviewing", "Offer", "Rejected"] as const;

export const STATUS_STYLES: Record<string, { bg: string; text: string; border: string; dot: string }> = {
  Saved:       { bg: "bg-zinc-900",    text: "text-zinc-400",   border: "border-zinc-700",  dot: "bg-zinc-500" },
  Applied:     { bg: "bg-green-950",   text: "text-green-400",  border: "border-green-800", dot: "bg-green-400" },
  Interviewing:{ bg: "bg-indigo-950",  text: "text-indigo-400", border: "border-indigo-800",dot: "bg-indigo-400" },
  Offer:       { bg: "bg-orange-950",  text: "text-orange-400", border: "border-orange-800",dot: "bg-orange-400" },
  Rejected:    { bg: "bg-red-950",     text: "text-red-400",    border: "border-red-900",   dot: "bg-red-500" },
};
