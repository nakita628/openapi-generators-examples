import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DistrictListSchema } from '../components'

const t = initTRPC.create()

export const districtsRouter = t.router({
  getDistrictsYear: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ year: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(DistrictListSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
