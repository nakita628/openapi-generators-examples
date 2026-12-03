import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DiscountGroupCreateSchema,
  DiscountGroupSchema,
  MetaSchema,
  PaginatedMetaSchema,
  StatusSchema,
} from '../components'

const t = initTRPC.create()

export const discountGroupsRouter = t.router({
  getDiscountGroups: t.procedure
    .input(
      v.object({
        id: v.optional(v.array(v.string())),
        after: v.optional(v.string()),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200)), 50),
        order_by: v.optional(v.string(), 'id[DESC]'),
      }),
    )
    .output(v.object({ data: v.array(DiscountGroupSchema), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDiscountGroups: t.procedure
    .input(DiscountGroupCreateSchema)
    .output(v.object({ data: DiscountGroupSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscountGroupsDiscountGroupId: t.procedure
    .input(v.object({ discount_group_id: v.pipe(v.string(), v.regex(/^dsg_[a-z\d]{26}$/)) }))
    .output(v.object({ data: DiscountGroupSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDiscountGroupsDiscountGroupId: t.procedure
    .input(
      v.object({
        discount_group_id: v.pipe(v.string(), v.regex(/^dsg_[a-z\d]{26}$/)),
        status: v.optional(StatusSchema),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
            v.description(
              'Name of this discount group, typically something short and memorable for categorization. Not shown to customers.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({ data: DiscountGroupSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
