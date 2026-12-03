import { initTRPC } from '@trpc/server'
import { speakersRouter } from './speakers'

const t = initTRPC.create()

export const appRouter = t.router({ speakers: speakersRouter })
