import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        id: z.array(z.string()).exactOptional(),
        after: z.string().exactOptional(),
        per_page: z.int().max(200).default(50).exactOptional(),
        order_by: z.string().default('id[DESC]').exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(DiscountGroupSchema), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDiscountGroups: t.procedure
    .input(DiscountGroupCreateSchema)
    .output(z.object({ data: DiscountGroupSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscountGroupsDiscountGroupId: t.procedure
    .input(z.object({ discount_group_id: z.string().regex(/^dsg_[a-z\d]{26}$/) }))
    .output(z.object({ data: DiscountGroupSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDiscountGroupsDiscountGroupId: t.procedure
    .input(
      z.object({
        discount_group_id: z.string().regex(/^dsg_[a-z\d]{26}$/),
        status: StatusSchema.exactOptional(),
        name: z
          .string()
          .min(1)
          .max(500)
          .meta({
            description:
              'Name of this discount group, typically something short and memorable for categorization. Not shown to customers.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: DiscountGroupSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
