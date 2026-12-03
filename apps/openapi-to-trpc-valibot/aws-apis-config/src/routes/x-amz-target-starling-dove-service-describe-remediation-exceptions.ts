import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ConfigRuleNameSchema,
  DescribeRemediationExceptionsResponseSchema,
  RemediationExceptionResourceKeysSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeRemediationExceptionsRouter = t.router({
  postXAmzTargetStarlingDoveServiceDescribeRemediationExceptions: t.procedure
    .input(
      v.object({
        Limit: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ConfigRuleName: v.intersect([
          ConfigRuleNameSchema,
          v.pipe(v.any(), v.description('The name of the Config rule.')),
        ]),
        ResourceKeys: v.optional(
          v.intersect([
            RemediationExceptionResourceKeysSchema,
            v.pipe(
              v.any(),
              v.description(
                'An exception list of resource exception keys to be processed with the current request. Config adds exception for each resource key. For example, Config adds 3 exceptions for 3 resource keys. ',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(DescribeRemediationExceptionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
