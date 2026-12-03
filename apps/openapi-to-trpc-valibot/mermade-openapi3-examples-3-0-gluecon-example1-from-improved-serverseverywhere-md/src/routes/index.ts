import { initTRPC } from '@trpc/server'
import { passportsRouter } from './passports'
import { imagesRouter } from './images'

const t = initTRPC.create()

export const appRouter = t.router({ passports: passportsRouter, images: imagesRouter })
