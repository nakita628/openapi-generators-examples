import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ComplianceTypesSchema,
  ConfigRuleNamesSchema,
  DescribeComplianceByConfigRuleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeComplianceByConfigRuleRouter = t.router({
  postXAmzTargetStarlingDoveServiceDescribeComplianceByConfigRule: t.procedure
    .input(
      v.partial(
        v.object({
          NextToken: v.string(),
          ConfigRuleNames: v.intersect([
            ConfigRuleNamesSchema,
            v.pipe(
              v.any(),
              v.description('Specify one or more Config rule names to filter the results by rule.'),
            ),
          ]),
          ComplianceTypes: v.intersect([
            ComplianceTypesSchema,
            v.pipe(v.any(), v.description('Filters the results by compliance.')),
          ]),
        }),
      ),
    )
    .output(DescribeComplianceByConfigRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
