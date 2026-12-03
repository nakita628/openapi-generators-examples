import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetFaceLivenessSessionResultsRequestSchema,
  GetFaceLivenessSessionResultsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceGetFaceLivenessSessionResultsRouter = t.router({
  postXAmzTargetRekognitionServiceGetFaceLivenessSessionResults: t.procedure
    .input(GetFaceLivenessSessionResultsRequestSchema)
    .output(GetFaceLivenessSessionResultsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
