import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DisassociatePersonasFromEntitiesRequestSchema,
  DisassociatePersonasFromEntitiesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceDisassociatePersonasFromEntitiesRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceDisassociatePersonasFromEntities: t.procedure
    .input(Schema.toStandardSchemaV1(DisassociatePersonasFromEntitiesRequestSchema))
    .output(Schema.toStandardSchemaV1(DisassociatePersonasFromEntitiesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
