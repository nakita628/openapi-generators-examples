import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BgDescriptionSchema,
  BgIdSchema,
  BillingGroupEditableSchema,
  DateFilterSchema,
  NameSchema,
} from '../components'

const t = initTRPC.create()

export const billingGroupsRouter = t.router({
  getBillingGroupsBgId: t.procedure.input(v.object({ bg_id: BgIdSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postBillingGroupsBgId: t.procedure
    .input(
      v.object({
        bg_id: BgIdSchema,
        description: v.optional(BgDescriptionSchema),
        name: v.optional(NameSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingGroups: t.procedure
    .input(
      v.object({
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
          v.metadata({ examples: [10] }),
        ),
        offset: v.optional(v.pipe(v.number(), v.integer()), 0),
        include: v.optional(v.array(v.string())),
        date_created: v.optional(DateFilterSchema),
        date_modified: v.optional(DateFilterSchema),
        sort_by: v.optional(
          v.intersect([
            v.partial(
              v.object({
                date_created: v.picklist(['asc', 'desc']),
                date_modified: v.picklist(['asc', 'desc']),
              }),
            ),
            v.union([v.any(), v.any()]),
          ]),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBillingGroups: t.procedure.input(BillingGroupEditableSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
