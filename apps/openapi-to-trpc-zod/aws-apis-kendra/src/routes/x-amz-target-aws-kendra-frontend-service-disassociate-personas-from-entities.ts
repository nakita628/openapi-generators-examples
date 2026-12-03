import { initTRPC, TRPCError } from '@trpc/server'
import {
  DisassociatePersonasFromEntitiesRequestSchema,
  DisassociatePersonasFromEntitiesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceDisassociatePersonasFromEntitiesRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceDisassociatePersonasFromEntities: t.procedure
    .input(DisassociatePersonasFromEntitiesRequestSchema)
    .output(DisassociatePersonasFromEntitiesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
