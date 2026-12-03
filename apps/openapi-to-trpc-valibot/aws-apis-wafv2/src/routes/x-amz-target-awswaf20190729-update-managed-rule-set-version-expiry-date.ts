import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateManagedRuleSetVersionExpiryDateRequestSchema,
  UpdateManagedRuleSetVersionExpiryDateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729UpdateManagedRuleSetVersionExpiryDateRouter = t.router({
  postXAmzTargetAWSWAF20190729UpdateManagedRuleSetVersionExpiryDate: t.procedure
    .input(UpdateManagedRuleSetVersionExpiryDateRequestSchema)
    .output(UpdateManagedRuleSetVersionExpiryDateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
