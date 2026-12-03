import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GetRulesResultSchema,
  IdentifierSchema,
  WholeNumberVersionStringSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeGetRulesRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeGetRules: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        ruleId: z
          .intersection(IdentifierSchema, z.any().meta({ description: 'The rule ID.' }))
          .exactOptional(),
        detectorId: z.intersection(
          IdentifierSchema,
          z.any().meta({ description: 'The detector ID.' }),
        ),
        ruleVersion: z
          .intersection(
            WholeNumberVersionStringSchema,
            z.any().meta({ description: 'The rule version.' }),
          )
          .exactOptional(),
      }),
    )
    .output(GetRulesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
