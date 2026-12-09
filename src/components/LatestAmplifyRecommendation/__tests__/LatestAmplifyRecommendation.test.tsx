import * as React from 'react';
import { render, screen } from '@testing-library/react';
import HomePage from '../../../pages/index';
import PlatformHomePage from '../../../pages/[platform]/index';

const routerState: { platform: string } = { platform: 'react' };

jest.mock('next/router', () => ({
  __esModule: true,
  useRouter: () => ({
    query: { platform: routerState.platform },
    pathname: '/[platform]',
    asPath: `/${routerState.platform}/`
  })
}));

beforeAll(() => {
  // The home pages render <Video>, which reads prefers-reduced-motion.
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: jest.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
      dispatchEvent: jest.fn()
    }))
  });
});

const expectRecommendationAfterHeading = () => {
  const recommendations = screen.getAllByText(
    /These docs cover Amplify Gen 2\./
  );
  expect(recommendations).toHaveLength(1);

  const [recommendation] = recommendations;
  const heading = screen.getByRole('heading', { level: 1 });
  expect(heading.nextElementSibling).toBe(recommendation);
  expect(recommendation).toHaveClass('home-intro__recommendation');
  expect(
    screen.getByRole('link', { name: 'Get started with Amplify Gen 3' })
  ).toHaveAttribute(
    'href',
    'https://docs.aws.amazon.com/amplify/latest/userguide/welcome.html'
  );
};

describe('LatestAmplifyRecommendation on home pages', () => {
  it('renders once after the H1 on /', () => {
    render(<HomePage />);
    expectRecommendationAfterHeading();
  });

  it.each(['angular', 'javascript', 'nextjs', 'react', 'vue'])(
    'renders once after the H1 on the %s home page',
    (platform) => {
      routerState.platform = platform;
      render(<PlatformHomePage />);
      expectRecommendationAfterHeading();
    }
  );

  it.each(['android', 'flutter', 'react-native', 'swift'])(
    'is not rendered on the %s home page',
    (platform) => {
      routerState.platform = platform;
      render(<PlatformHomePage />);
      expect(
        screen.queryByText(/These docs cover Amplify/)
      ).not.toBeInTheDocument();
    }
  );
});
