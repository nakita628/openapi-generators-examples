import { initTRPC, TRPCError } from '@trpc/server'
import {
  DisassociateTrialComponentRequestSchema,
  DisassociateTrialComponentResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDisassociateTrialComponentRouter = t.router({
  postXAmzTargetSageMakerDisassociateTrialComponent: t.procedure
    .input(DisassociateTrialComponentRequestSchema)
    .output(DisassociateTrialComponentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
