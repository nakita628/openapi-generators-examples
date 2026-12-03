import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BgDescriptionSchema,
  BgIdSchema,
  BillingGroupEditableSchema,
  DateFilterSchema,
  NameSchema,
} from '../components'

const t = initTRPC.create()

export const billingGroupsRouter = t.router({
  getBillingGroupsBgId: t.procedure.input(z.object({ bg_id: BgIdSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postBillingGroupsBgId: t.procedure
    .input(
      z.object({
        bg_id: BgIdSchema,
        description: BgDescriptionSchema.exactOptional(),
        name: NameSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingGroups: t.procedure
    .input(
      z.object({
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        offset: z.int().default(0).exactOptional(),
        include: z.array(z.string()).exactOptional(),
        date_created: DateFilterSchema.exactOptional(),
        date_modified: DateFilterSchema.exactOptional(),
        sort_by: z
          .intersection(
            z.object({
              date_created: z.enum(['asc', 'desc']).exactOptional(),
              date_modified: z.enum(['asc', 'desc']).exactOptional(),
            }),
            z.xor([z.any(), z.any()]),
          )
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBillingGroups: t.procedure.input(BillingGroupEditableSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
