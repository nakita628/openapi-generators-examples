import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CityListSchema } from '../components'

const t = initTRPC.create()

export const citiesRouter = t.router({
  getCitiesDrillers: t.procedure.output(v.array(CityListSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCitiesInstallers: t.procedure.output(v.array(CityListSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
