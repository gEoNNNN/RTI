import cafeRo from './horeca_pages/solutii-horeca-cafenea.json';
import barRo from './horeca_pages/solutii-horeca-bar.json';
import fastFoodRo from './horeca_pages/solutii-automatizare-fast-food.json';
import salaRo from './horeca_pages/solutii-horeca-sala-de-evenimente.json';
import livrareRo from './horeca_pages/solutii-horeca-livrare.json';
import cafeRu from './ru/horeca_pages/solutii-horeca-cafenea.json';
import barRu from './ru/horeca_pages/solutii-horeca-bar.json';
import fastFoodRu from './ru/horeca_pages/solutii-automatizare-fast-food.json';
import salaRu from './ru/horeca_pages/solutii-horeca-sala-de-evenimente.json';
import livrareRu from './ru/horeca_pages/solutii-horeca-livrare.json';
import cafeEn from './en/horeca_pages/solutii-horeca-cafenea.json';
import barEn from './en/horeca_pages/solutii-horeca-bar.json';
import fastFoodEn from './en/horeca_pages/solutii-automatizare-fast-food.json';
import salaEn from './en/horeca_pages/solutii-horeca-sala-de-evenimente.json';
import livrareEn from './en/horeca_pages/solutii-horeca-livrare.json';

// One entry per solution tab: the page slug is also the tab's URL.
export const HORECA_PAGES = {
  '/solutii-horeca-cafenea': { ro: cafeRo, ru: cafeRu, en: cafeEn },
  '/solutii-horeca-bar': { ro: barRo, ru: barRu, en: barEn },
  '/solutii-automatizare-fast-food': { ro: fastFoodRo, ru: fastFoodRu, en: fastFoodEn },
  '/solutii-horeca-sala-de-evenimente': { ro: salaRo, ru: salaRu, en: salaEn },
  '/solutii-horeca-livrare': { ro: livrareRo, ru: livrareRu, en: livrareEn },
};
