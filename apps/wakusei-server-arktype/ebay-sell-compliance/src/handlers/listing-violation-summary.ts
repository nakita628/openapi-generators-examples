import { os } from '@orpc/server'
import { type } from 'arktype'

export const getListingViolationSummary = os
  .route({
    method: 'GET',
    path: '/listing_violation_summary',
    tags: ['listing_violation_summary'],
    description:
      'This call returns listing violation counts for a seller. A user can pass in one or more compliance types through the compliance_type query parameter. See ComplianceTypeEnum for more information on the supported listing compliance types. Listing violations are returned for multiple marketplaces if the seller sells on multiple eBay marketplaces. Note: Only a canned response, with counts for all listing compliance types, is returned in the Sandbox environment. Due to this limitation, the compliance_type query parameter (if used) will not have an effect on the response.',
    successDescription: 'Success',
  })
  .input(type({ 'compliance_type?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
