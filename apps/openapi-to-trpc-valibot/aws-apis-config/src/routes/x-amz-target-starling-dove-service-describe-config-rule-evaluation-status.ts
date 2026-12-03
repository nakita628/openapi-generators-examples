import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ConfigRuleNamesSchema,
  DescribeConfigRuleEvaluationStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeConfigRuleEvaluationStatusRouter = t.router({
  postXAmzTargetStarlingDoveServiceDescribeConfigRuleEvaluationStatus: t.procedure
    .input(
      v.partial(
        v.object({
          Limit: v.string(),
          NextToken: v.string(),
          ConfigRuleNames: v.intersect([
            ConfigRuleNamesSchema,
            v.pipe(
              v.any(),
              v.description(
                'The name of the Config managed rules for which you want status information. If you do not specify any names, Config returns status information for all Config managed rules that you use.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(DescribeConfigRuleEvaluationStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
