import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BroadcastTxResponseSchema,
  GetAddressBalanceResponseSchema,
  GetAddressResponseSchema,
  GetAddressTotalReceivedResponseSchema,
  GetAddressTotalSentResponseSchema,
  GetAddressUnconfirmedBalanceResponseSchema,
  GetAddressUtxosResponseSchema,
  GetBlockIndexResponseSchema,
  GetBlockResponseSchema,
  GetRawTxResponseSchema,
  GetStatusResponseSchema,
  GetSyncResponseSchema,
  GetTxResponseSchema,
  GetTxsResponseSchema,
  SendTxRequestSchema,
} from '../components'

const t = initTRPC.create()

export const insRouter = t.router({
  getInsAddrAddress: t.procedure
    .input(z.object({ address: z.string() }))
    .output(GetAddressResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInsAddrAddressBalance: t.procedure
    .input(z.object({ address: z.string() }))
    .output(GetAddressBalanceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInsAddrAddressTotalReceived: t.procedure
    .input(z.object({ address: z.string() }))
    .output(GetAddressTotalReceivedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInsAddrAddressTotalSent: t.procedure
    .input(z.object({ address: z.string() }))
    .output(GetAddressTotalSentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInsAddrAddressUnconfirmedBalance: t.procedure
    .input(z.object({ address: z.string() }))
    .output(GetAddressUnconfirmedBalanceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInsAddrAddressUtxo: t.procedure
    .input(z.object({ address: z.string() }))
    .output(GetAddressUtxosResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInsBlockIndexBlockindex: t.procedure
    .input(z.object({ blockindex: z.number() }))
    .output(GetBlockIndexResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInsBlockBlockhash: t.procedure
    .input(z.object({ blockhash: z.string() }))
    .output(GetBlockResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInsRawtxTxid: t.procedure
    .input(z.object({ txid: z.string() }))
    .output(GetRawTxResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInsStatus: t.procedure
    .input(z.object({ q: z.string().exactOptional() }))
    .output(GetStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInsSync: t.procedure.output(GetSyncResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postInsTxSend: t.procedure
    .input(SendTxRequestSchema)
    .output(BroadcastTxResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInsTxTxid: t.procedure
    .input(z.object({ txid: z.string() }))
    .output(GetTxResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInsTxs: t.procedure
    .input(
      z.object({
        address: z.string().exactOptional(),
        block: z.string().exactOptional(),
        pageNum: z.number().exactOptional(),
      }),
    )
    .output(GetTxsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
