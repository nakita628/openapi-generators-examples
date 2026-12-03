import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AssociateTrialComponentRequestSchema,
  AssociateTrialComponentResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerAssociateTrialComponentRouter = t.router({
  postXAmzTargetSageMakerAssociateTrialComponent: t.procedure
    .input(Schema.toStandardSchemaV1(AssociateTrialComponentRequestSchema))
    .output(Schema.toStandardSchemaV1(AssociateTrialComponentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
