import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CityListSchema } from '../components'

const t = initTRPC.create()

export const citiesRouter = t.router({
  getCitiesDrillers: t.procedure.output(z.array(CityListSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCitiesInstallers: t.procedure.output(z.array(CityListSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
