import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListSubscribedWorkteamsResponseSchema, WorkteamNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListSubscribedWorkteamsRouter = t.router({
  postXAmzTargetSageMakerListSubscribedWorkteams: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          NameContains: v.intersect([
            WorkteamNameSchema,
            v.pipe(
              v.any(),
              v.description(
                'A string in the work team name. This filter returns only work teams whose name contains the specified string.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListSubscribedWorkteamsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
