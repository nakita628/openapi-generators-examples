import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SearchRequestSchema, SearchResponseSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  postSearch: t.procedure
    .input(Schema.toStandardSchemaV1(SearchRequestSchema))
    .output(Schema.toStandardSchemaV1(SearchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
