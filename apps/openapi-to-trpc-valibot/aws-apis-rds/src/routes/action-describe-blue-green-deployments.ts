import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeBlueGreenDeploymentsRouter = t.router({
  getActionDescribeBlueGreenDeployments: t.procedure
    .input(
      v.object({
        BlueGreenDeploymentIdentifier: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[A-Za-z][0-9A-Za-z-:._]*/),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
        ),
        Filters: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        Marker: v.optional(v.string()),
        MaxRecords: v.optional(v.pipe(v.number(), v.integer(), v.minValue(20), v.maxValue(100))),
        Action: v.literal('DescribeBlueGreenDeployments'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeBlueGreenDeployments: t.procedure
    .input(
      v.object({
        MaxRecords: v.optional(v.string()),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeBlueGreenDeployments'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
