import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ConfigRuleNamesSchema,
  DescribeConfigRuleEvaluationStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeConfigRuleEvaluationStatusRouter = t.router({
  postXAmzTargetStarlingDoveServiceDescribeConfigRuleEvaluationStatus: t.procedure
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ConfigRuleNames: z
          .intersection(
            ConfigRuleNamesSchema,
            z
              .any()
              .meta({
                description:
                  'The name of the Config managed rules for which you want status information. If you do not specify any names, Config returns status information for all Config managed rules that you use.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeConfigRuleEvaluationStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
