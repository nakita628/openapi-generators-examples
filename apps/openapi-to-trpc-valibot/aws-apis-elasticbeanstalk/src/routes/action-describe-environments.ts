import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EnvironmentIdSchema, EnvironmentNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeEnvironmentsRouter = t.router({
  getActionDescribeEnvironments: t.procedure
    .input(
      v.object({
        ApplicationName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
        VersionLabel: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
        EnvironmentIds: v.optional(v.array(EnvironmentIdSchema)),
        EnvironmentNames: v.optional(v.array(EnvironmentNameSchema)),
        IncludeDeleted: v.optional(v.boolean()),
        IncludedDeletedBackTo: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        MaxRecords: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeEnvironments'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeEnvironments: t.procedure
    .input(
      v.object({ Action: v.literal('DescribeEnvironments'), Version: v.literal('2010-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
