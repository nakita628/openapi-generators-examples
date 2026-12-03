import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CountryDefinitionSchema, MetaSchema } from '../components'

const t = initTRPC.create()

export const countriesRouter = t.router({
  getCountries: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.Array(CountryDefinitionSchema), meta: MetaSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
