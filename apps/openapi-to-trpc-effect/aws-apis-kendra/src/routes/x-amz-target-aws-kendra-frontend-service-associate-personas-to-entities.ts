import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AssociatePersonasToEntitiesRequestSchema,
  AssociatePersonasToEntitiesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceAssociatePersonasToEntitiesRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceAssociatePersonasToEntities: t.procedure
    .input(Schema.toStandardSchemaV1(AssociatePersonasToEntitiesRequestSchema))
    .output(Schema.toStandardSchemaV1(AssociatePersonasToEntitiesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
