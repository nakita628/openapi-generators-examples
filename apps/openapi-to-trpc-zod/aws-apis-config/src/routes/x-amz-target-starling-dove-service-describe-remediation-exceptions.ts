import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ConfigRuleNameSchema,
  DescribeRemediationExceptionsResponseSchema,
  RemediationExceptionResourceKeysSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeRemediationExceptionsRouter = t.router({
  postXAmzTargetStarlingDoveServiceDescribeRemediationExceptions: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
