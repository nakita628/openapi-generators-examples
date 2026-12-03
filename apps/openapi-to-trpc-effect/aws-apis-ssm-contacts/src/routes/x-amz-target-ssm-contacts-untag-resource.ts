import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UntagResourceRequestSchema, UntagResourceResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsUntagResourceRouter = t.router({
  postXAmzTargetSSMContactsUntagResource: t.procedure
    .input(Schema.toStandardSchemaV1(UntagResourceRequestSchema))
    .output(Schema.toStandardSchemaV1(UntagResourceResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
