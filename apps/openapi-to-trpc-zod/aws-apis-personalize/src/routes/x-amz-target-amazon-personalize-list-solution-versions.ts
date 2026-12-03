import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ArnSchema, ListSolutionVersionsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeListSolutionVersionsRouter = t.router({
  postXAmzTargetAmazonPersonalizeListSolutionVersions: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        solutionArn: z
          .intersection(
            ArnSchema,
            z.any().meta({ description: 'The Amazon Resource Name (ARN) of the solution.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListSolutionVersionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
