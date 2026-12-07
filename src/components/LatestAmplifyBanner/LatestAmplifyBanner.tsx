import { LATEST_AMPLIFY_DOCS_URL } from '@/data/latestAmplify';

export const LatestAmplifyBanner = () => {
  return (
    <div className="latest-amplify-banner">
      <span className="latest-amplify-banner__badge">New</span>
      <span className="latest-amplify-banner__text">
        For new web apps, use AWS Amplify Gen 3 for one-command deploys in under
        a minute, built-in support for 15+ frameworks, and managed PostgreSQL
        and auth.{' '}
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
