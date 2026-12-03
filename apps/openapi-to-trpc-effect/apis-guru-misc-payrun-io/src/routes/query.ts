import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { QuerySchema } from '../components'

const t = initTRPC.create()

export const QueryRouter = t.router({
  postQuery: t.procedure
    .input(Schema.toStandardSchemaV1(QuerySchema))
    .output(Schema.toStandardSchemaV1(Schema.instanceOf(File)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
