import { Text } from '@aws-amplify/ui-react';
import { LATEST_AMPLIFY_DOCS_URL } from '@/data/latestAmplify';

export const LatestAmplifyRecommendation = ({
  generation,
  className
}: {
  generation: 'Gen 1' | 'Gen 2';
  className?: string;
}) => {
  return (
    <Text className={className}>
      These docs cover Amplify {generation}. For new web apps, we recommend
      Amplify Gen 3 for managed hosting, database, and auth.{' '}
      <a href={LATEST_AMPLIFY_DOCS_URL}>Get started with Amplify Gen 3</a>.
    </Text>
  );
};
