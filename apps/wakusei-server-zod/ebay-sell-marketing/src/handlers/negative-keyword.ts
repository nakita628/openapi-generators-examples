import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreateNegativeKeywordRequestSchema,
  NegativeKeywordPagedCollectionResponseSchema,
  NegativeKeywordSchema,
} from '../components'

export const getNegativeKeyword = os
  .route({
    method: 'GET',
    path: '/negative_keyword',
    tags: ['negative_keyword'],
    description:
      '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method can be used to retrieve all of the negative keywords for ad groups in PLA campaigns that use the Cost Per Click (CPC) funding model.<br /><br />The results can be filtered using the <b>campaign_ids</b>, <b>ad_group_ids</b>, and <b>negative_keyword_status</b> query parameters.<br /><br />Call the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> method to retrieve a list of current campaign IDs for a seller.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ad_group_ids: z.string().exactOptional(),
      campaign_ids: z.string().exactOptional(),
      limit: z.string().exactOptional(),
      negative_keyword_status: z.string().exactOptional(),
      offset: z.string().exactOptional(),
    }),
  )
  .output(NegativeKeywordPagedCollectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNegativeKeyword = os
  .route({
    method: 'POST',
    path: '/negative_keyword',
    tags: ['negative_keyword'],
    description:
      '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method adds a negative keyword to an existing ad group in a PLA campaign that uses the Cost Per Click (CPC) funding model.<br /><br />Specify the <b>campaignId</b> and <b>adGroupId</b> in the request body, along with the <b>negativeKeywordText</b> and <b>negativeKeywordMatchType</b>.<br /><br />Call the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> method to retrieve a list of current campaign IDs for a specified seller.',
    successStatus: 201,
  })
  .input(CreateNegativeKeywordRequestSchema)
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNegativeKeywordNegativeKeywordId = os
  .route({
    method: 'GET',
    path: '/negative_keyword/{negative_keyword_id}',
    tags: ['negative_keyword'],
    description:
      '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method retrieves details on a specific negative keyword.<br /><br />In the request, specify the <b>negative_keyword_id</b> as a path parameter.',
    successDescription: 'Success',
  })
  .input(z.object({ negative_keyword_id: z.string() }))
  .output(NegativeKeywordSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNegativeKeywordNegativeKeywordId = os
  .route({
    method: 'PUT',
    path: '/negative_keyword/{negative_keyword_id}',
    tags: ['negative_keyword'],
    description:
      '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method updates the status of an existing negative keyword.<br /><br />Specify the <b>negative_keyword_id</b> as a path parameter, and specify the <b>negativeKeywordStatus</b> in the request body.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      negative_keyword_id: z.string(),
      negativeKeywordStatus: z
        .string()
        .meta({
          description:
            "A field that defines the status of the negative keyword. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/marketing/types/pls:NegativeKeywordStatusEnum'>eBay API documentation</a>",
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
