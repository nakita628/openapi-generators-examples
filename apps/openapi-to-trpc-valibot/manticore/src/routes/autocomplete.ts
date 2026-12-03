import { initTRPC, TRPCError } from '@trpc/server'
import { AutocompleteRequestSchema, SqlRawResponseSchema } from '../components'

const t = initTRPC.create()

export const autocompleteRouter = t.router({
  postAutocomplete: t.procedure
    .input(AutocompleteRequestSchema)
    .output(SqlRawResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
