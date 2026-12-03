import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteKnownHostKeysRequestSchema, DeleteKnownHostKeysResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128DeleteKnownHostKeysRouter = t.router({
  postXAmzTargetLightsail20161128DeleteKnownHostKeys: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteKnownHostKeysRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteKnownHostKeysResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
