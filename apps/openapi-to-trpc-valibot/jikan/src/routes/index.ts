import { initTRPC } from '@trpc/server'
import { animeRouter } from './anime'
import { charactersRouter } from './characters'
import { clubsRouter } from './clubs'
import { genresRouter } from './genres'
import { magazinesRouter } from './magazines'
import { mangaRouter } from './manga'
import { peopleRouter } from './people'
import { producersRouter } from './producers'
import { randomRouter } from './random'
import { recommendationsRouter } from './recommendations'
import { reviewsRouter } from './reviews'
import { schedulesRouter } from './schedules'
import { usersRouter } from './users'
import { seasonsRouter } from './seasons'
import { topRouter } from './top'
import { watchRouter } from './watch'

const t = initTRPC.create()

export const appRouter = t.router({
  anime: animeRouter,
  characters: charactersRouter,
  clubs: clubsRouter,
  genres: genresRouter,
  magazines: magazinesRouter,
  manga: mangaRouter,
  people: peopleRouter,
  producers: producersRouter,
  random: randomRouter,
  recommendations: recommendationsRouter,
  reviews: reviewsRouter,
  schedules: schedulesRouter,
  users: usersRouter,
  seasons: seasonsRouter,
  top: topRouter,
  watch: watchRouter,
})
