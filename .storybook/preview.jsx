import { MemoryRouter } from 'react-router-dom';
import '../src/styles.css';

const preview = {
  // Beberapa komponen memakai <Link>, jadi semua story dibungkus router.
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
  parameters: {
    layout: 'padded',
  },
};

export default preview;
