import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetDetectorsResultSchema, IdentifierSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeGetDetectorsRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeGetDetectors: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        detectorId: z
          .intersection(IdentifierSchema, z.any().meta({ description: 'The detector ID.' }))
          .exactOptional(),
      }),
    )
    .output(GetDetectorsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
