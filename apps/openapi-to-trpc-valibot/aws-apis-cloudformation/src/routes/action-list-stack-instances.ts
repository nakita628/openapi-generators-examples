import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StackInstanceFilterSchema } from '../components'

const t = initTRPC.create()

export const ActionListStackInstancesRouter = t.router({
  getActionListStackInstances: t.procedure
    .input(
      v.object({
        StackSetName: v.string(),
        NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        Filters: v.optional(v.pipe(v.array(StackInstanceFilterSchema), v.maxLength(3))),
        StackInstanceAccount: v.optional(v.pipe(v.string(), v.regex(/^[0-9]{12}$/))),
        StackInstanceRegion: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,128}$/))),
        CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
        Action: v.literal('ListStackInstances'),
        Version: v.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListStackInstances: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('ListStackInstances'),
        Version: v.literal('2010-05-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
