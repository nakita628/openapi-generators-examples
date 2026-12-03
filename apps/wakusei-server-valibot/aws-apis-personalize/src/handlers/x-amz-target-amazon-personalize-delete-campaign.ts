import { os } from '@orpc/server'
import { DeleteCampaignRequestSchema } from '../components'

export const postXAmzTargetAmazonPersonalizeDeleteCampaign = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.DeleteCampaign',
    description:
      'Removes a campaign by deleting the solution deployment. The solution that the campaign is based on is not deleted and can be redeployed when needed. A deleted campaign can no longer be specified in a <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_RS_GetRecommendations.html">GetRecommendations</a> request. For information on creating campaigns, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateCampaign.html">CreateCampaign</a>.',
    successDescription: 'Success',
  })
  .input(DeleteCampaignRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
