const platforms = {
  Facebook: "https://www.facebook.com/search/top?q=Brampton%20Laser%20Clinic",
  X: "https://x.com/search?q=Brampton%20Laser%20Clinic",
  Instagram: "https://www.instagram.com/explore/search/keyword/?q=Brampton%20Laser%20Clinic",
};

export default function SocialLink({ platform }: { platform: keyof typeof platforms }) {
  return (
    <a href={platforms[platform]} target="_blank" rel="noopener noreferrer" aria-label={`Find Brampton Laser Clinic on ${platform}`}>
      {platform === "Instagram" ? (
        <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
          <circle cx="12" cy="12" r="4.2" />
          <circle cx="18" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      ) : (
        <span className={platform === "Facebook" ? "social-facebook" : "social-twitter"} aria-hidden="true">
          {platform === "Facebook" ? "f" : "𝕏"}
        </span>
      )}
    </a>
  );
}
