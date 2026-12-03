import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateOpsItemRequestSchema, CreateOpsItemResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMCreateOpsItemRouter = t.router({
  postXAmzTargetAmazonSSMCreateOpsItem: t.procedure
    .input(Schema.toStandardSchemaV1(CreateOpsItemRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateOpsItemResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
