import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GetRulesResultSchema,
  IdentifierSchema,
  WholeNumberVersionStringSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeGetRulesRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeGetRules: t.procedure
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        ruleId: v.optional(
          v.intersect([IdentifierSchema, v.pipe(v.any(), v.description('The rule ID.'))]),
        ),
        detectorId: v.intersect([
          IdentifierSchema,
          v.pipe(v.any(), v.description('The detector ID.')),
        ]),
        ruleVersion: v.optional(
          v.intersect([
            WholeNumberVersionStringSchema,
            v.pipe(v.any(), v.description('The rule version.')),
          ]),
        ),
      }),
    )
    .output(GetRulesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
