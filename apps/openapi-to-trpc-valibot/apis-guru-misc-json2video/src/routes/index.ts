import { initTRPC } from '@trpc/server'
import { moviesRouter } from './movies'

const t = initTRPC.create()

export const appRouter = t.router({ movies: moviesRouter })
