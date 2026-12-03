import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetFaceLivenessSessionResultsRequestSchema,
  GetFaceLivenessSessionResultsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceGetFaceLivenessSessionResultsRouter = t.router({
  postXAmzTargetRekognitionServiceGetFaceLivenessSessionResults: t.procedure
    .input(Schema.toStandardSchemaV1(GetFaceLivenessSessionResultsRequestSchema))
    .output(Schema.toStandardSchemaV1(GetFaceLivenessSessionResultsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
