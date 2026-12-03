import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ConfigRuleNameSchema,
  DescribeRemediationExceptionsResponseSchema,
  RemediationExceptionResourceKeysSchema,
} from '../components'

export const postXAmzTargetStarlingDoveServiceDescribeRemediationExceptions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.DescribeRemediationExceptions',
    description:
      '<p>Returns the details of one or more remediation exceptions. A detailed view of a remediation exception for a set of resources that includes an explanation of an exception and the time when the exception will be deleted. When you specify the limit and the next token, you receive a paginated response. </p> <note> <p>Config generates a remediation exception when a problem occurs executing a remediation action to a specific resource. Remediation exceptions blocks auto-remediation until the exception is cleared.</p> <p>When you specify the limit and the next token, you receive a paginated response. </p> <p>Limit and next token are not applicable if you request resources in batch. It is only applicable, when you request all resources.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Limit: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ConfigRuleName: z.intersection(
        ConfigRuleNameSchema,
        z.any().meta({ description: 'The name of the Config rule.' }),
      ),
      ResourceKeys: z
        .intersection(
          RemediationExceptionResourceKeysSchema,
          z
            .any()
            .meta({
              description:
                'An exception list of resource exception keys to be processed with the current request. Config adds exception for each resource key. For example, Config adds 3 exceptions for 3 resource keys. ',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeRemediationExceptionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
