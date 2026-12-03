import { initTRPC } from '@trpc/server'
import { notetakerRouter } from './notetaker'

const t = initTRPC.create()

export const appRouter = t.router({ notetaker: notetakerRouter })
