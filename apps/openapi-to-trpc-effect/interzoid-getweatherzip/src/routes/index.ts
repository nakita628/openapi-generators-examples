import { initTRPC } from '@trpc/server'
import { getweatherzipcodeRouter } from './getweatherzipcode'

const t = initTRPC.create()

export const appRouter = t.router({ getweatherzipcode: getweatherzipcodeRouter })
