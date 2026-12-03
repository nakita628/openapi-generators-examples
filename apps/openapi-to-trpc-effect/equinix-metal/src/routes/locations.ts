import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { MetroListSchema, MetroSchema } from '../components'

const t = initTRPC.create()

export const locationsRouter = t.router({
  getLocationsMetros: t.procedure.output(Schema.toStandardSchemaV1(MetroListSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLocationsMetrosId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(MetroSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
