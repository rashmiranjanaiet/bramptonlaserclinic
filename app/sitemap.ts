import {site} from '@/data/clinic';
export default function sitemap(){return ['', 'treatments','clinical-studies','price-list','dermaloca-facials','gallery','testimonials','location'].map(path=>({url:site+'/'+path}))}
