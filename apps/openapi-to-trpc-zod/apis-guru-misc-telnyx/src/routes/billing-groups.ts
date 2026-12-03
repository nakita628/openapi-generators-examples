import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BillingGroupSchema, NewBillingGroupSchema, PaginationMetaSchema } from '../components'

const t = initTRPC.create()

export const billingGroupsRouter = t.router({
  getBillingGroups: t.procedure
    .input(
      z.object({
        'page[number]': z.int().min(1).default(1).exactOptional(),
        'page[size]': z.int().min(1).max(250).default(20).exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(BillingGroupSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBillingGroups: t.procedure
    .input(NewBillingGroupSchema)
    .output(z.object({ data: BillingGroupSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingGroupsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(z.object({ data: BillingGroupSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBillingGroupsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(z.object({ data: BillingGroupSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBillingGroupsId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        name: z.string().meta({ description: 'A name for the billing group' }).exactOptional(),
      }),
    )
    .output(z.object({ data: BillingGroupSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
