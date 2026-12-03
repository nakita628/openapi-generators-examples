import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ConfigRuleNameSchema,
  DescribeRemediationExecutionStatusResponseSchema,
  ResourceKeysSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeRemediationExecutionStatusRouter = t.router({
  postXAmzTargetStarlingDoveServiceDescribeRemediationExecutionStatus: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
