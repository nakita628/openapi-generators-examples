import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AddressContentExtendedSchema,
  AddressContentSchema,
  AddressContentTotalSchema,
  AddressTransactionsContentSchema,
  AddressTxsContentSchema,
  AddressUtxoContentSchema,
} from '../components'

const t = initTRPC.create()

export const addressesRouter = t.router({
  getAddressesAddress: t.procedure
    .input(v.object({ address: v.string() }))
    .output(AddressContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAddressesAddressExtended: t.procedure
    .input(v.object({ address: v.string() }))
    .output(AddressContentExtendedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAddressesAddressTotal: t.procedure
    .input(v.object({ address: v.string() }))
    .output(AddressContentTotalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAddressesAddressUtxos: t.procedure
    .input(
      v.object({
        address: v.string(),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(21474836)), 1),
        order: v.optional(v.picklist(['asc', 'desc']), 'asc'),
      }),
    )
    .output(AddressUtxoContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAddressesAddressUtxosAsset: t.procedure
    .input(
      v.object({
        address: v.string(),
        asset: v.string(),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(21474836)), 1),
        order: v.optional(v.picklist(['asc', 'desc']), 'asc'),
      }),
    )
    .output(AddressUtxoContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAddressesAddressTxs: t.procedure
    .input(
      v.object({
        address: v.string(),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(21474836)), 1),
        order: v.optional(v.picklist(['asc', 'desc']), 'asc'),
      }),
    )
    .output(AddressTxsContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAddressesAddressTransactions: t.procedure
    .input(
      v.object({
        address: v.string(),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(21474836)), 1),
        order: v.optional(v.picklist(['asc', 'desc']), 'asc'),
        from: v.optional(v.string()),
        to: v.optional(v.string()),
      }),
    )
    .output(AddressTransactionsContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
