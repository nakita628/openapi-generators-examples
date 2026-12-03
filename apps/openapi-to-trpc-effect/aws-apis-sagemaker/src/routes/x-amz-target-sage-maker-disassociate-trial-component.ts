import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DisassociateTrialComponentRequestSchema,
  DisassociateTrialComponentResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDisassociateTrialComponentRouter = t.router({
  postXAmzTargetSageMakerDisassociateTrialComponent: t.procedure
    .input(Schema.toStandardSchemaV1(DisassociateTrialComponentRequestSchema))
    .output(Schema.toStandardSchemaV1(DisassociateTrialComponentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
