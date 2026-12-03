import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateFilterRequestSchema, CreateFilterResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeCreateFilterRouter = t.router({
  postXAmzTargetAmazonPersonalizeCreateFilter: t.procedure
    .input(Schema.toStandardSchemaV1(CreateFilterRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateFilterResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
