// Single source of truth for the profile shown on the site.
import type { Lang } from '../lib/i18n';

export const profile = {
  name: 'Alexander Rondón',
  /** Username shown as @handle; the same one as on GitHub. */
  handle: 'alexkander',
  email: 'me@alexkander.dev',
  links: {
    github: 'https://github.com/alexkander',
    linkedin: 'https://www.linkedin.com/in/arondn2/',
  },
  employer: { name: 'intive', url: 'https://www.intive.com/' },
};

/** The texts of the profile, in each language of the site (docs/content.md → Languages). */
export const profileText = {
  en: {
    title: 'Software Engineer',
    tagline: 'Software engineer building scalable backend systems, with a soft spot for home labs, AI, and hardware.',
    /** Description of the photo on the home page (`src/assets/profile.jpg`). */
    photoAlt: 'Alexander smiling, leaning against a stone doorway in Inca ruins, with a mountain behind him.',
    /** Introduction of the home page, one string per paragraph. */
    intro: [
      "Hi everyone, I'm a developer. I like taking an idea from start to finish: turning it into code that works and learning along the way.",
      'I spend a huge amount of time working with AI coding agents, which in turn have given me the time and support to organize many ideas I had pending.',
      "Here I'll publish apps, demos, proofs of concept, and experiments from my ongoing learning about software, AI, home labs, and self-hosting, along with other things I want to keep a record of. Many of them will be improved or made directly with agents: I decide what to do, and I review and test the result. Publishing them is my way of giving each idea a proper ending, getting it out of my head, and making room for new ones. I hope they help someone else.",
    ],
    /** Sections of the about page. The employer link goes between `text` and `textEnd`. */
    about: {
      title: 'A bit more about me',
      text: "I decided to study computing when the first computer arrived at home, and before starting university I was already building systems for my school. I've been working as a developer for more than 15 years: first at other people's companies and then, for many years, at a couple that friends from university invited me to start with them, where we worked in small, self-managed teams. For the last 4 years I've been working at",
      textEnd: 'with a great team.',
    },
    offWork: {
      title: "When I'm not coding",
      text: "I'm usually in the middle of some DIY project: hardware, CAD parts to 3D print, or things made of wood. Yes, you can buy almost all of it ready-made, but I like to overcomplicate things, just for fun. I also enjoy film, photography (including the night sky), and learning to play instruments. And yes, that's too many hobbies.",
    },
  },
  es: {
    title: 'Ingeniero de software',
    tagline: 'Ingeniero de software que construye sistemas backend escalables, con debilidad por los home labs, la IA y el hardware.',
    photoAlt: 'Alexander sonriendo, apoyado en una puerta de piedra en unas ruinas incas, con una montaña detrás.',
    intro: [
      'Hola a todos, soy desarrollador. Me gusta llevar una idea de principio a fin: convertirla en código que funcione y aprender por el camino.',
      'Paso muchísimo tiempo trabajando con agentes de IA para programar, que a su vez me han dado el tiempo y el apoyo para ordenar muchas ideas que tenía pendientes.',
      'Aquí publicaré apps, demos, pruebas de concepto y experimentos de lo que voy aprendiendo sobre software, IA, home labs y self-hosting, junto con otras cosas de las que quiero dejar constancia. Muchas las mejoraré o las haré directamente con agentes: yo decido qué hacer, y reviso y pruebo el resultado. Publicarlas es mi forma de darle a cada idea un buen final, sacarla de mi cabeza y hacer sitio para ideas nuevas. Espero que le sirvan a alguien más.',
    ],
    about: {
      title: 'Un poco más sobre mí',
      text: 'Decidí estudiar informática cuando llegó la primera computadora a casa, y antes de entrar en la universidad ya hacía sistemas para mi colegio. Llevo más de 15 años trabajando como desarrollador: primero en empresas de otros y después, durante muchos años, en un par de empresas que unos amigos de la universidad me invitaron a fundar con ellos, donde trabajábamos en equipos pequeños y autogestionados. Desde hace 4 años trabajo en',
      textEnd: 'con un gran equipo.',
    },
    offWork: {
      title: 'Cuando no estoy programando',
      text: 'Casi siempre estoy metido en algún proyecto de bricolaje: hardware, piezas en CAD para imprimir en 3D o cosas de madera. Sí, casi todo se puede comprar hecho, pero me gusta complicarme, solo por diversión. También disfruto del cine, la fotografía (incluido el cielo nocturno) y de aprender a tocar instrumentos. Y sí, son demasiados hobbies.',
    },
  },
} satisfies Record<Lang, unknown>;
