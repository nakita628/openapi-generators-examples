import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeAccountHealthResponseSchema,
  DescribeAccountOverviewResponseSchema,
  DescribeResourceCollectionHealthResponseSchema,
} from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  getAccountsHealth: t.procedure.output(DescribeAccountHealthResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAccountsOverview: t.procedure
    .input(
      z.object({
        FromTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              ' The start of the time range passed in. The start time granularity is at the day level. The floor of the start time is used. Returned information occurred after this day. ',
          }),
        ToTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              ' The end of the time range passed in. The start time granularity is at the day level. The floor of the start time is used. Returned information occurred before this day. If this is not specified, then the current day is used. ',
          })
          .exactOptional(),
      }),
    )
    .output(DescribeAccountOverviewResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsHealthResourceCollectionResourceCollectionType: t.procedure
    .input(
      z.object({
        ResourceCollectionType: z.enum(['AWS_CLOUD_FORMATION', 'AWS_SERVICE', 'AWS_TAGS']),
        NextToken: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .length(36)
          .exactOptional(),
      }),
    )
    .output(DescribeResourceCollectionHealthResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
