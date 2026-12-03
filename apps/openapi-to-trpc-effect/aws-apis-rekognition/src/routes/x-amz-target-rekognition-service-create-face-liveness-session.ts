import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateFaceLivenessSessionRequestSchema,
  CreateFaceLivenessSessionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceCreateFaceLivenessSessionRouter = t.router({
  postXAmzTargetRekognitionServiceCreateFaceLivenessSession: t.procedure
    .input(Schema.toStandardSchemaV1(CreateFaceLivenessSessionRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateFaceLivenessSessionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
