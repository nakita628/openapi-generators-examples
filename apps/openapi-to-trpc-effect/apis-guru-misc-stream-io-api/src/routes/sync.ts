import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SyncRequestSchema, SyncResponseSchema } from '../components'

const t = initTRPC.create()

export const syncRouter = t.router({
  postSync: t.procedure
    .input(Schema.toStandardSchemaV1(SyncRequestSchema))
    .output(Schema.toStandardSchemaV1(SyncResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
