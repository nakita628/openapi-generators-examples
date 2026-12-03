import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SummarizedTaskViewSchema } from '../components'

const t = initTRPC.create()

export const snapshotsRouter = t.router({
  postSnapshots: t.procedure
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
