import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DisablePolicyTypeRequestSchema, DisablePolicyTypeResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128DisablePolicyTypeRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128DisablePolicyType: t.procedure
    .input(Schema.toStandardSchemaV1(DisablePolicyTypeRequestSchema))
    .output(Schema.toStandardSchemaV1(DisablePolicyTypeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
