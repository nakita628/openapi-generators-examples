import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  MempoolAddressesContentSchema,
  MempoolContentSchema,
  MempoolTxContentSchema,
} from '../components'

const t = initTRPC.create()

export const mempoolRouter = t.router({
  getMempool: t.procedure
    .input(
      v.object({
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(21474836)), 1),
        order: v.optional(v.picklist(['asc', 'desc']), 'asc'),
      }),
    )
    .output(MempoolContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMempoolHash: t.procedure
    .input(v.object({ hash: v.string() }))
    .output(MempoolTxContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMempoolAddressesAddress: t.procedure
    .input(
      v.object({
        address: v.string(),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(21474836)), 1),
        order: v.optional(v.picklist(['asc', 'desc']), 'asc'),
      }),
    )
    .output(MempoolAddressesContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
