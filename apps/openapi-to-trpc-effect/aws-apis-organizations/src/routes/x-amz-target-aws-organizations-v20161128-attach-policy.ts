import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AttachPolicyRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128AttachPolicyRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128AttachPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(AttachPolicyRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
