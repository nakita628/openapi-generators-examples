import { initTRPC } from '@trpc/server'
import { amazonclouddirectoryRouter } from './amazonclouddirectory'

const t = initTRPC.create()

export const appRouter = t.router({ amazonclouddirectory: amazonclouddirectoryRouter })
