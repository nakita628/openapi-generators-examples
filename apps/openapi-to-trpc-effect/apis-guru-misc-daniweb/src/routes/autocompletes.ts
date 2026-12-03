import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EndpointGetAutocompletesSchema } from '../components'

const t = initTRPC.create()

export const autocompletesRouter = t.router({
  getAutocompletes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(EndpointGetAutocompletesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
