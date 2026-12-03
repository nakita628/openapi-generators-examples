import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ArnSchema, ListCampaignsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeListCampaignsRouter = t.router({
  postXAmzTargetAmazonPersonalizeListCampaigns: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          solutionArn: v.intersect([
            ArnSchema,
            v.pipe(
              v.any(),
              v.description(
                'The Amazon Resource Name (ARN) of the solution to list the campaigns for. When a solution is not specified, all the campaigns associated with the account are listed.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListCampaignsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
