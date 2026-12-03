import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetCountries200ResponseSchema } from '../components'

const t = initTRPC.create()

export const countriesRouter = t.router({
  getCountries: t.procedure
    .output(Schema.toStandardSchemaV1(GetCountries200ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
