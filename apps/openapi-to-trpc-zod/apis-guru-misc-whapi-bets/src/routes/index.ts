import { initTRPC } from '@trpc/server'
import { betRouter } from './bet'
import { betslipsRouter } from './betslips'
import { freebetsRouter } from './freebets'
import { historyRouter } from './history'
import { rootRouter } from './root'

const t = initTRPC.create()

export const appRouter = t.router({
  bet: betRouter,
  betslips: betslipsRouter,
  freebets: freebetsRouter,
  history: historyRouter,
  root: rootRouter,
})
