import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CityListSchema } from '../components'

const t = initTRPC.create()

export const citiesRouter = t.router({
  getCitiesDrillers: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(CityListSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCitiesInstallers: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(CityListSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
