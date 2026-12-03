import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteSchemaRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeDeleteSchemaRouter = t.router({
  postXAmzTargetAmazonPersonalizeDeleteSchema: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteSchemaRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
