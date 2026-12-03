import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      Limit: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ConfigRuleName: z.intersection(
        ConfigRuleNameSchema,
        z.any().meta({ description: 'A list of Config rule names.' }),
      ),
      ResourceKeys: z
        .intersection(
          ResourceKeysSchema,
          z
            .any()
            .meta({
              description:
                'A list of resource keys to be processed with the current request. Each element in the list consists of the resource type and resource ID. ',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeRemediationExecutionStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
