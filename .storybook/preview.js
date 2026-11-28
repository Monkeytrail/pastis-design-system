import '../src/tokens/index.css';

export const parameters = {
  backgrounds: { disable: true },
  actions: { argTypesRegex: '^on.*' },
  controls: { matchers: { color: /(background|color)$/i, date: /Date$/i } },
  options: { storySort: { order: ['Introduction', 'Theming', 'Foundations', 'Basics'] } },
};

export const globalTypes = {
  theme: {
    name: 'Theme',
    description: 'Light or dark',
    defaultValue: 'dark',
    toolbar: {
      icon: 'circlehollow',
      items: [
        { value: 'dark',  title: 'Dark',  icon: 'moon' },
        { value: 'light', title: 'Light', icon: 'sun' },
      ],
      dynamicTitle: true,
    },
  },
  look: {
    name: 'Look',
    description: 'Pastis (the default) or the calm theme (data-pastis-theme="calm")',
    defaultValue: 'pastis',
    toolbar: {
      icon: 'paintbrush',
      items: [
        { value: 'pastis', title: 'Pastis' },
        { value: 'calm',   title: 'Calm' },
      ],
      dynamicTitle: true,
    },
  },
};

const bgMap = {
  pastis: { dark: '#0d0d0d', light: '#f7f7f7' },
  calm:   { dark: '#18191b', light: '#f5f6f6' },
};

const withTheme = (Story, context) => {
  const theme = context.globals.theme || 'dark';
  const look = context.globals.look === 'calm' ? 'calm' : 'pastis';
  const root = document.documentElement;
  root.setAttribute('data-theme', theme);
  if (look === 'calm') root.setAttribute('data-pastis-theme', 'calm');
  else root.removeAttribute('data-pastis-theme');
  document.body.style.background = bgMap[look][theme] || bgMap[look].dark;
  return Story();
};

export const decorators = [withTheme];
