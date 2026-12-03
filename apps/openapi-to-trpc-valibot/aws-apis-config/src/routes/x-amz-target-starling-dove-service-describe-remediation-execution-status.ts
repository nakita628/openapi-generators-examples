import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ConfigRuleNameSchema,
  DescribeRemediationExecutionStatusResponseSchema,
  ResourceKeysSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeRemediationExecutionStatusRouter = t.router({
  postXAmzTargetStarlingDoveServiceDescribeRemediationExecutionStatus: t.procedure
    .input(
      v.object({
        Limit: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ConfigRuleName: v.intersect([
          ConfigRuleNameSchema,
          v.pipe(v.any(), v.description('A list of Config rule names.')),
        ]),
        ResourceKeys: v.optional(
          v.intersect([
            ResourceKeysSchema,
            v.pipe(
              v.any(),
              v.description(
                'A list of resource keys to be processed with the current request. Each element in the list consists of the resource type and resource ID. ',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(DescribeRemediationExecutionStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
