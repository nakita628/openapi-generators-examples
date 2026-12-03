import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListSubscribedWorkteamsResponseSchema, WorkteamNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListSubscribedWorkteamsRouter = t.router({
  postXAmzTargetSageMakerListSubscribedWorkteams: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        NameContains: z
          .intersection(
            WorkteamNameSchema,
            z
              .any()
              .meta({
                description:
                  'A string in the work team name. This filter returns only work teams whose name contains the specified string.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListSubscribedWorkteamsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
