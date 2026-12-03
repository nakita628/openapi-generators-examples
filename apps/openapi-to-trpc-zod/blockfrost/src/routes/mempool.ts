import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  MempoolAddressesContentSchema,
  MempoolContentSchema,
  MempoolTxContentSchema,
} from '../components'

const t = initTRPC.create()

export const mempoolRouter = t.router({
  getMempool: t.procedure
    .input(
      z.object({
        count: z.int().min(1).max(100).default(100).exactOptional(),
        page: z.int().min(1).max(21474836).default(1).exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(MempoolContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMempoolHash: t.procedure
    .input(z.object({ hash: z.string() }))
    .output(MempoolTxContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMempoolAddressesAddress: t.procedure
    .input(
      z.object({
        address: z.string(),
        count: z.int().min(1).max(100).default(100).exactOptional(),
        page: z.int().min(1).max(21474836).default(1).exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(MempoolAddressesContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
