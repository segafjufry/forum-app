import CategoryFilter from './CategoryFilter';

export default {
  title: 'Components/CategoryFilter',
  component: CategoryFilter,
  args: {
    categories: ['general', 'react', 'redux', 'testing'],
    selected: '',
    onSelect: () => {},
  },
};

export const AllCategories = {};

export const CategorySelected = {
  args: { selected: 'react' },
};
