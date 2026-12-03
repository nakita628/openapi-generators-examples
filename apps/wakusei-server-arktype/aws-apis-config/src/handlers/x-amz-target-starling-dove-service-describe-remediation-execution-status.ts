import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ConfigRuleNameSchema,
  DescribeRemediationExecutionStatusResponseSchema,
  ResourceKeysSchema,
} from '../components'

export const postXAmzTargetStarlingDoveServiceDescribeRemediationExecutionStatus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.DescribeRemediationExecutionStatus',
    description:
      'Provides a detailed view of a Remediation Execution for a set of resources including state, timestamps for when steps for the remediation execution occur, and any error messages for steps that have failed. When you specify the limit and the next token, you receive a paginated response.',
    successDescription: 'Success',
  })
  .input(
    type({
      'Limit?': type('string'),
      'NextToken?': type('string'),
      ConfigRuleName: type(ConfigRuleNameSchema).and(
        type('unknown').describe('A list of Config rule names.'),
      ),
      'ResourceKeys?': type(ResourceKeysSchema).and(
        type('unknown').describe(
          'A list of resource keys to be processed with the current request. Each element in the list consists of the resource type and resource ID. ',
        ),
      ),
    }),
  )
  .output(DescribeRemediationExecutionStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
