import { initTRPC } from '@trpc/server'
import { petsRouter } from './pets'

const t = initTRPC.create()

export const appRouter = t.router({ pets: petsRouter })
