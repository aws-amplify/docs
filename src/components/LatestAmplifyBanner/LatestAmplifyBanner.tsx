import { LATEST_AMPLIFY_DOCS_URL } from '@/data/latestAmplify';

export const LatestAmplifyBanner = () => {
  return (
    <div className="latest-amplify-banner">
      <span className="latest-amplify-banner__badge">New</span>
      <span className="latest-amplify-banner__text">
        As of December 2026, a new version of AWS Amplify is available. For new
        applications, use Amplify Gen 3 for one-command deploys in under a
        minute, built-in support for 15+ frameworks, and a single command to
        initialize a backend with managed PostgreSQL and auth powered by Better
        Auth. Flat-rate plans start at $0 per month on Basic and $20 on Pro.{' '}
        <a
          href={LATEST_AMPLIFY_DOCS_URL}
          className="latest-amplify-banner__link"
        >
          Learn more about the new Amplify
        </a>
        .
      </span>
    </div>
  );
};
