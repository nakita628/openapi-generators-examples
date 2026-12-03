import { os } from '@orpc/server'
import * as v from 'valibot'
import { ArnSchema, ListCampaignsResponseSchema } from '../components'

export const postXAmzTargetAmazonPersonalizeListCampaigns = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.ListCampaigns',
    description:
      'Returns a list of campaigns that use the given solution. When a solution is not specified, all the campaigns associated with the account are listed. The response provides the properties for each campaign, including the Amazon Resource Name (ARN). For more information on campaigns, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateCampaign.html">CreateCampaign</a>.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      solutionArn: v.optional(
        v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the solution to list the campaigns for. When a solution is not specified, all the campaigns associated with the account are listed.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListCampaignsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
