import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AddressSchema } from '../components'

const t = initTRPC.create()

export const addressesRouter = t.router({
  getAddresses: t.procedure
    .input(
      z.object({
        subscription_id: z
          .string()
          .max(50)
          .meta({ examples: [null], deprecated: false }),
        label: z
          .string()
          .max(50)
          .meta({ examples: [null], deprecated: false }),
      }),
    )
    .output(
      z
        .object({
          address: AddressSchema.meta({ description: 'Resource object representing address\n' }),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAddresses: t.procedure
    .output(
      z
        .object({
          address: AddressSchema.meta({ description: 'Resource object representing address\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
