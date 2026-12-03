import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ComplianceTypesSchema,
  ConfigRuleNamesSchema,
  DescribeComplianceByConfigRuleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeComplianceByConfigRuleRouter = t.router({
  postXAmzTargetStarlingDoveServiceDescribeComplianceByConfigRule: t.procedure
    .input(
      z.object({
        NextToken: z.string().exactOptional(),
        ConfigRuleNames: z
          .intersection(
            ConfigRuleNamesSchema,
            z
              .any()
              .meta({
                description: 'Specify one or more Config rule names to filter the results by rule.',
              }),
          )
          .exactOptional(),
        ComplianceTypes: z
          .intersection(
            ComplianceTypesSchema,
            z.any().meta({ description: 'Filters the results by compliance.' }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeComplianceByConfigRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
