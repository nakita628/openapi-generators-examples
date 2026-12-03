import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetOutcomesResultSchema, IdentifierSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeGetOutcomesRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeGetOutcomes: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        name: z
          .intersection(
            IdentifierSchema,
            z.any().meta({ description: 'The name of the outcome or outcomes to get.' }),
          )
          .exactOptional(),
      }),
    )
    .output(GetOutcomesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
