import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AddressSchema } from '../components'

const t = initTRPC.create()

export const addressesRouter = t.router({
  getAddresses: t.procedure
    .input(
      v.object({
        subscription_id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(50)),
          v.metadata({ examples: [null], deprecated: false }),
        ),
        label: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(50)),
          v.metadata({ examples: [null], deprecated: false }),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          address: v.pipe(AddressSchema, v.description('Resource object representing address\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAddresses: t.procedure
    .output(
      v.pipe(
        v.object({
          address: v.pipe(AddressSchema, v.description('Resource object representing address\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
