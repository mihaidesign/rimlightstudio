const descriptionKey = "description";
const constructionKey = "construction";
const menuKey = "menu";

export const Translation = {
  Description: {
    'we-are': `${descriptionKey}.we-are`,
  },
  Construction: {
    title: `${constructionKey}.title`,
    description: `${constructionKey}.description`,
  },
  Menu: {
    home: `${menuKey}.home`,
    about: `${menuKey}.about`,
    contact: `${menuKey}.contact`,
    portfolio: `${menuKey}.portfolio`,
  },
} as const;
