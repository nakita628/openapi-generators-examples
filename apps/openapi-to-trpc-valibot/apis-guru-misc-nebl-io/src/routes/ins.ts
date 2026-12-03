import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ address: v.string() }))
    .output(GetAddressResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInsAddrAddressBalance: t.procedure
    .input(v.object({ address: v.string() }))
    .output(GetAddressBalanceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInsAddrAddressTotalReceived: t.procedure
    .input(v.object({ address: v.string() }))
    .output(GetAddressTotalReceivedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInsAddrAddressTotalSent: t.procedure
    .input(v.object({ address: v.string() }))
    .output(GetAddressTotalSentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInsAddrAddressUnconfirmedBalance: t.procedure
    .input(v.object({ address: v.string() }))
    .output(GetAddressUnconfirmedBalanceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInsAddrAddressUtxo: t.procedure
    .input(v.object({ address: v.string() }))
    .output(GetAddressUtxosResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInsBlockIndexBlockindex: t.procedure
    .input(v.object({ blockindex: v.number() }))
    .output(GetBlockIndexResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInsBlockBlockhash: t.procedure
    .input(v.object({ blockhash: v.string() }))
    .output(GetBlockResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInsRawtxTxid: t.procedure
    .input(v.object({ txid: v.string() }))
    .output(GetRawTxResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInsStatus: t.procedure
    .input(v.partial(v.object({ q: v.string() })))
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
    .input(v.object({ txid: v.string() }))
    .output(GetTxResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInsTxs: t.procedure
    .input(v.partial(v.object({ address: v.string(), block: v.string(), pageNum: v.number() })))
    .output(GetTxsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
