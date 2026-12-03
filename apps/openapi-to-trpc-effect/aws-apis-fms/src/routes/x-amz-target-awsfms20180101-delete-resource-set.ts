import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteResourceSetRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101DeleteResourceSetRouter = t.router({
  postXAmzTargetAWSFMS20180101DeleteResourceSet: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteResourceSetRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
