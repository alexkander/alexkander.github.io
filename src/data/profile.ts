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
    bluesky: 'https://bsky.app/profile/alexkander.dev',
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
      "Hi everyone, I'm a developer, and I have a problem: I spend quite a lot of time building my own versions of things that already exist, just because it's fun.",
      'Lately I spend a lot of time coding with AI agents, which in turn have given me the time to organize many ideas I had pending.',
      "Here I'll publish apps, demos, proofs of concept, and experiments that I'm working on and learning from. They'll cover a range of topics: software, AI, home labs, and self-hosting, along with other things I want to keep a record of. Many of them will be improved or made directly with agents: I decide what to do, and I review and test the result. Publishing them is my way of giving each idea a proper ending, getting it out of my head, and making room for new ones. I hope they help someone else.",
    ],
    /** Sections of the about page. The employer link goes between `text` and `textEnd`. */
    about: {
      title: 'A bit more about me',
      text: "I decided to study computing when the first computer arrived at home, and before starting university I was already building systems for my school; they never used them, but, again, it was fun. I've been working as a developer for more than 15 years: first at other companies and then, for many years, at a couple that friends from university invited me to run with them. There we worked in small, self-managed teams. And for the last 4 years I've been working at",
      textEnd: 'with a great team.',
    },
    offWork: {
      title: "When I'm not coding",
      text: "I usually work on DIY projects: hardware, CAD parts to 3D print, or things made of wood. Yes, you can buy almost all of it ready-made, but I like to overcomplicate things. I also enjoy film, photography (including the night sky), and learning to play instruments. Too many hobbies.",
    },
  },
  es: {
    title: 'Ingeniero de software',
    tagline: 'Ingeniero de software que construye sistemas backend escalables, con debilidad por los home labs, la IA y el hardware.',
    photoAlt: 'Alexander sonriendo, apoyado en una puerta de piedra en unas ruinas incas, con una montaña detrás.',
    intro: [
      'Hola a todos, soy desarrollador y tengo un problema: paso bastante tiempo implementando a mi medida cosas que ya existen, solo porque es divertido.',
      'Últimamente paso mucho tiempo programando con agentes de IA, que a su vez me han dado el tiempo para ordenar muchas ideas que tenía pendientes.',
      'Aquí publicaré apps, demos, pruebas de concepto y experimentos en los que voy trabajando y de los que voy aprendiendo. Serán temas variados: software, IA, home labs y self-hosting, junto con otras cosas de las que quiero dejar registro. Muchas las mejoraré o las haré directamente con agentes: decido qué hacer, y reviso y pruebo el resultado. Publicarlas es mi forma de darle a cada idea un buen final, sacarla de mi cabeza y hacer sitio para ideas nuevas. Espero que le sirvan a alguien más.',
    ],
    about: {
      title: 'Un poco más sobre mí',
      text: 'Decidí estudiar informática cuando llegó la primera computadora a casa, y antes de entrar en la universidad ya hacía sistemas para mi colegio; nunca los usaron, pero, de nuevo, era divertido. Llevo más de 15 años trabajando como desarrollador: primero en empresas de terceros y después, durante muchos años, en un par de empresas que amigos de la universidad me invitaron a llevar con ellos. Allí trabajábamos en equipos pequeños y autogestionados. Y desde hace 4 años trabajo en',
      textEnd: 'con un gran equipo.',
    },
    offWork: {
      title: 'Cuando no estoy programando',
      text: 'Suelo hacer proyectos de bricolaje: hardware, piezas en CAD para imprimir en 3D o cosas de madera. Sí, casi todo se puede comprar hecho, pero me gusta complicarme. También disfruto del cine, de la fotografía (incluido el cielo nocturno) y de aprender a tocar instrumentos. Demasiados hobbies.',
    },
  },
} satisfies Record<Lang, unknown>;
