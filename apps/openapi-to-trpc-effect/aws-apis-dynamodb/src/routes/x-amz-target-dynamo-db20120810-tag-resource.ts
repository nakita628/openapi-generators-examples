import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TagResourceInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810TagResourceRouter = t.router({
  postXAmzTargetDynamoDB20120810TagResource: t.procedure
    .input(Schema.toStandardSchemaV1(TagResourceInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
