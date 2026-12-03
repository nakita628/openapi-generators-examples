import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PagedListResponseWithTimeSchema, SearchRequestSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  postSearch: t.procedure
    .input(Schema.toStandardSchemaV1(SearchRequestSchema))
    .output(Schema.toStandardSchemaV1(PagedListResponseWithTimeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
