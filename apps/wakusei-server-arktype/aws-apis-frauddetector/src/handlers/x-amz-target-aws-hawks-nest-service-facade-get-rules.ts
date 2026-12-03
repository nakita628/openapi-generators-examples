import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  GetRulesResultSchema,
  IdentifierSchema,
  WholeNumberVersionStringSchema,
} from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeGetRules = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.GetRules',
    description:
      '<p>Get all rules for a detector (paginated) if <code>ruleId</code> and <code>ruleVersion</code> are not specified. Gets all rules for the detector and the <code>ruleId</code> if present (paginated). Gets a specific rule if both the <code>ruleId</code> and the <code>ruleVersion</code> are specified.</p> <p>This is a paginated API. Providing null maxResults results in retrieving maximum of 100 records per page. If you provide maxResults the value must be between 50 and 100. To get the next page result, a provide a pagination token from GetRulesResult as part of your request. Null pagination token fetches the records from the beginning.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'ruleId?': type(IdentifierSchema).and(type('unknown').describe('The rule ID.')),
      detectorId: type(IdentifierSchema).and(type('unknown').describe('The detector ID.')),
      'ruleVersion?': type(WholeNumberVersionStringSchema).and(
        type('unknown').describe('The rule version.'),
      ),
    }),
  )
  .output(GetRulesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
