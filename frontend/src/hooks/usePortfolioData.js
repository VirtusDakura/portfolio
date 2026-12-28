import { useQuery } from '@tanstack/react-query';
import { getPortfolioData } from '../utils/sanity';

export const DEFAULT_CONTACT = {
  name: 'Virtus Dakura',
  email: 'dakuravirtus@gmail.com',
  whatsapp: '233596621148',
  location: 'Accra, Ghana',
  github: 'https://github.com/VirtusDakura',
  linkedin: 'https://linkedin.com/in/virtus-dakura',
};

export function usePortfolioData() {
  return useQuery({
    queryKey: ['portfolio'],
    queryFn: getPortfolioData,
  });
}
