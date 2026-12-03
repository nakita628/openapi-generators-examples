import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetEntityTypesResultSchema, IdentifierSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeGetEntityTypesRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeGetEntityTypes: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        name: z
          .intersection(IdentifierSchema, z.any().meta({ description: 'The name.' }))
          .exactOptional(),
      }),
    )
    .output(GetEntityTypesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
