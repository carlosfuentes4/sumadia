/**
 * Sample content for the product mockups. None of it is real: no event,
 * business, person or figure below exists. Keep names generic.
 */
import type { ImageMetadata } from 'astro';
import type { Lang } from '@/config/site';
import dinner from '@/assets/images/benefit-dinner.jpg';
import run from '@/assets/images/community-run.jpg';
import coffee from '@/assets/images/neighborhood-coffee.jpg';

interface Examples {
  events: { title: string; date: string; place: string; price: string; image: ImageMetadata }[];
  catalog: { nav: string[]; heading: string; search: string; filters: string[] };
  event: {
    cause: string;
    includesLabel: string;
    includes: string;
    ticket: string;
    quantity: string;
    action: string;
    note: string;
  };
  venue: {
    name: string;
    kind: string;
    month: string;
    weekdays: string[];
    /** Empty cells before day 1. */
    offset: number;
    days: number;
    available: number[];
    selected: number;
    legend: string;
    action: string;
  };
  organizer: {
    stats: { label: string; value: string }[];
    payments: { label: string; value: string }[];
    progress: string;
    progressValue: number;
    tableTitle: string;
    columns: [string, string, string];
    rows: { name: string; sold: number; cash: string }[];
  };
  impact: {
    badge: string;
    title: string;
    body: string;
    facts: { label: string; value: string }[];
  };
  ticket: { label: string; code: string };
}

export const examples: Record<Lang, Examples> = {
  en: {
    events: [
      { title: 'A dinner for a cause', date: 'Fri, Mar 12, 7:00 PM', place: 'Neighborhood restaurant', price: 'L 250', image: dinner },
      { title: 'Running for a better future', date: 'Sun, Mar 21, 6:00 AM', place: 'City center', price: 'L 300', image: run },
      { title: 'Coffee for a community', date: 'Sat, Mar 27, 9:00 AM', place: 'Corner café', price: 'L 80', image: coffee },
    ],
    catalog: {
      nav: ['Explore', 'Impact'],
      heading: 'There are many ways to make a difference.',
      search: 'Search causes or events',
      filters: ['All', 'Dinners', 'Runs', 'Cafés'],
    },
    event: {
      cause: 'To help a student finish their degree.',
      includesLabel: 'Your ticket includes',
      includes: 'Main course and a drink',
      ticket: 'Dinner ticket',
      quantity: '2',
      action: 'Get tickets',
      note: 'No account needed',
    },
    venue: {
      name: 'Neighborhood restaurant',
      kind: 'Restaurant, up to 80 guests',
      month: 'March',
      weekdays: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
      offset: 0,
      days: 31,
      available: [4, 5, 11, 12, 18, 19, 25],
      selected: 12,
      legend: 'Available',
      action: 'Request this date',
    },
    organizer: {
      stats: [
        { label: 'Tickets sold', value: '84 of 120' },
        { label: 'Confirmed', value: 'L 19,500' },
        { label: 'Cash to hand over', value: 'L 1,500' },
      ],
      payments: [
        { label: 'Bank transfer', value: '78 tickets' },
        { label: 'Cash', value: '6 tickets' },
      ],
      progress: '70% of tickets sold',
      progressValue: 70,
      tableTitle: 'Collaborators',
      columns: ['Name', 'Sold', 'Cash held'],
      rows: [
        { name: 'Collaborator A', sold: 32, cash: 'L 750' },
        { name: 'Collaborator B', sold: 28, cash: 'L 500' },
        { name: 'Collaborator C', sold: 24, cash: 'L 250' },
      ],
    },
    impact: {
      badge: 'Impact verified',
      title: 'The community made it possible.',
      body: 'Thank you to everyone who came to dinner, shared the link or sold a ticket. The semester is paid.',
      facts: [
        { label: 'Tickets', value: '120' },
        { label: 'Net contribution', value: 'L 18,000' },
        { label: 'Delivery', value: 'Reviewed' },
      ],
    },
    ticket: { label: 'Digital ticket', code: 'EXAMPLE' },
  },
  es: {
    events: [
      { title: 'Una cena por una causa', date: 'Vie 12 mar, 7:00 p. m.', place: 'Restaurante del barrio', price: 'L 250', image: dinner },
      { title: 'Corremos por un futuro mejor', date: 'Dom 21 mar, 6:00 a. m.', place: 'Centro de la ciudad', price: 'L 300', image: run },
      { title: 'Un café por la comunidad', date: 'Sáb 27 mar, 9:00 a. m.', place: 'Café de la esquina', price: 'L 80', image: coffee },
    ],
    catalog: {
      nav: ['Explorar', 'Impacto'],
      heading: 'Hay muchas formas de marcar la diferencia.',
      search: 'Buscar causas o eventos',
      filters: ['Todos', 'Cenas', 'Carreras', 'Cafés'],
    },
    event: {
      cause: 'Para que un estudiante termine su carrera.',
      includesLabel: 'Tu boleto incluye',
      includes: 'Plato fuerte y bebida',
      ticket: 'Boleto de cena',
      quantity: '2',
      action: 'Obtener boletos',
      note: 'Sin crear una cuenta',
    },
    venue: {
      name: 'Restaurante del barrio',
      kind: 'Restaurante, hasta 80 personas',
      month: 'Marzo',
      weekdays: ['L', 'M', 'X', 'J', 'V', 'S', 'D'],
      offset: 0,
      days: 31,
      available: [4, 5, 11, 12, 18, 19, 25],
      selected: 12,
      legend: 'Disponible',
      action: 'Solicitar esta fecha',
    },
    organizer: {
      stats: [
        { label: 'Boletos vendidos', value: '84 de 120' },
        { label: 'Confirmado', value: 'L 19,500' },
        { label: 'Efectivo por entregar', value: 'L 1,500' },
      ],
      payments: [
        { label: 'Transferencia', value: '78 boletos' },
        { label: 'Efectivo', value: '6 boletos' },
      ],
      progress: '70% de los boletos vendidos',
      progressValue: 70,
      tableTitle: 'Colaboradores',
      columns: ['Nombre', 'Vendidos', 'Efectivo'],
      rows: [
        { name: 'Colaborador A', sold: 32, cash: 'L 750' },
        { name: 'Colaborador B', sold: 28, cash: 'L 500' },
        { name: 'Colaborador C', sold: 24, cash: 'L 250' },
      ],
    },
    impact: {
      badge: 'Impacto verificado',
      title: 'La comunidad lo hizo posible.',
      body: 'Gracias a quienes vinieron a cenar, compartieron el enlace o vendieron un boleto. El semestre está pagado.',
      facts: [
        { label: 'Boletos', value: '120' },
        { label: 'Aporte neto', value: 'L 18,000' },
        { label: 'Entrega', value: 'Revisada' },
      ],
    },
    ticket: { label: 'Boleto digital', code: 'EJEMPLO' },
  },
};
