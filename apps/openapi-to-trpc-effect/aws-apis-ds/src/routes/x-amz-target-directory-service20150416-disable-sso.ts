import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DisableSsoRequestSchema, DisableSsoResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416DisableSsoRouter = t.router({
  postXAmzTargetDirectoryService20150416DisableSso: t.procedure
    .input(Schema.toStandardSchemaV1(DisableSsoRequestSchema))
    .output(Schema.toStandardSchemaV1(DisableSsoResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
