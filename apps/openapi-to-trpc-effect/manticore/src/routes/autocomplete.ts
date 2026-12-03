import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AutocompleteRequestSchema, SqlRawResponseSchema } from '../components'

const t = initTRPC.create()

export const autocompleteRouter = t.router({
  postAutocomplete: t.procedure
    .input(Schema.toStandardSchemaV1(AutocompleteRequestSchema))
    .output(Schema.toStandardSchemaV1(SqlRawResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
