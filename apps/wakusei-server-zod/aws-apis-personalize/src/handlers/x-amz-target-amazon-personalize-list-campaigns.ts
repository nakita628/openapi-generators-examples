import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      solutionArn: z
        .intersection(
          ArnSchema,
          z
            .any()
            .meta({
              description:
                'The Amazon Resource Name (ARN) of the solution to list the campaigns for. When a solution is not specified, all the campaigns associated with the account are listed.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListCampaignsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
