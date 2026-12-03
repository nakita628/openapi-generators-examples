import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeletePolicyRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128DeletePolicyRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128DeletePolicy: t.procedure
    .input(Schema.toStandardSchemaV1(DeletePolicyRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
