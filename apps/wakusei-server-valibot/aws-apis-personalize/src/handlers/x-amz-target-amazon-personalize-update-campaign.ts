import { os } from '@orpc/server'
import { UpdateCampaignRequestSchema, UpdateCampaignResponseSchema } from '../components'

export const postXAmzTargetAmazonPersonalizeUpdateCampaign = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.UpdateCampaign',
    description:
      '<p>Updates a campaign by either deploying a new solution or changing the value of the campaign\'s <code>minProvisionedTPS</code> parameter.</p> <p>To update a campaign, the campaign status must be ACTIVE or CREATE FAILED. Check the campaign status using the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_DescribeCampaign.html">DescribeCampaign</a> operation.</p> <note> <p>You can still get recommendations from a campaign while an update is in progress. The campaign will use the previous solution version and campaign configuration to generate recommendations until the latest campaign update status is <code>Active</code>. </p> </note> <p>For more information on campaigns, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateCampaign.html">CreateCampaign</a>.</p>',
    successDescription: 'Success',
  })
  .input(UpdateCampaignRequestSchema)
  .output(UpdateCampaignResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
