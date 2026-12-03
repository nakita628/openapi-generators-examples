import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateManagedRuleSetVersionExpiryDateRequestSchema,
  UpdateManagedRuleSetVersionExpiryDateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729UpdateManagedRuleSetVersionExpiryDateRouter = t.router({
  postXAmzTargetAWSWAF20190729UpdateManagedRuleSetVersionExpiryDate: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateManagedRuleSetVersionExpiryDateRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateManagedRuleSetVersionExpiryDateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
