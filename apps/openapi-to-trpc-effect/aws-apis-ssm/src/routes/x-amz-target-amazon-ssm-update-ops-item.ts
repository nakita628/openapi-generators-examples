import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateOpsItemRequestSchema, UpdateOpsItemResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMUpdateOpsItemRouter = t.router({
  postXAmzTargetAmazonSSMUpdateOpsItem: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateOpsItemRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateOpsItemResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
