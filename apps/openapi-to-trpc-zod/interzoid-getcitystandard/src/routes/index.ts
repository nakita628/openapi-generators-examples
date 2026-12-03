import { initTRPC } from '@trpc/server'
import { getcitystandardRouter } from './getcitystandard'

const t = initTRPC.create()

export const appRouter = t.router({ getcitystandard: getcitystandardRouter })
