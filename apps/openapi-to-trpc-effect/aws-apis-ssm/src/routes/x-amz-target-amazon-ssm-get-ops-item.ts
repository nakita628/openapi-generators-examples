import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetOpsItemRequestSchema, GetOpsItemResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMGetOpsItemRouter = t.router({
  postXAmzTargetAmazonSSMGetOpsItem: t.procedure
    .input(Schema.toStandardSchemaV1(GetOpsItemRequestSchema))
    .output(Schema.toStandardSchemaV1(GetOpsItemResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
