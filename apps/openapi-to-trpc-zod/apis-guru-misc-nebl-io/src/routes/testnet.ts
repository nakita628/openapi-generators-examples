import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BroadcastTxRequestSchema,
  BroadcastTxResponseSchema,
  BurnTokenRequestSchema,
  BurnTokenResponseSchema,
  GetAddressBalanceResponseSchema,
  GetAddressInfoResponseSchema,
  GetAddressResponseSchema,
  GetAddressTotalReceivedResponseSchema,
  GetAddressTotalSentResponseSchema,
  GetAddressUnconfirmedBalanceResponseSchema,
  GetAddressUtxosResponseSchema,
  GetBlockIndexResponseSchema,
  GetBlockResponseSchema,
  GetFaucetResponseSchema,
  GetRawTxResponseSchema,
  GetStatusResponseSchema,
  GetSyncResponseSchema,
  GetTokenHoldersResponseSchema,
  GetTokenIdResponseSchema,
  GetTokenMetadataResponseSchema,
  GetTransactionInfoResponseSchema,
  GetTxResponseSchema,
  GetTxsResponseSchema,
  IssueTokenRequestSchema,
  IssueTokenResponseSchema,
  SendTokenRequestSchema,
  SendTokenResponseSchema,
  SendTxRequestSchema,
} from '../components'

const t = initTRPC.create()

export const testnetRouter = t.router({
  getTestnetFaucet: t.procedure
    .input(z.object({ address: z.string(), amount: z.number().exactOptional() }))
    .output(GetFaucetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestnetInsAddrAddress: t.procedure
    .input(z.object({ address: z.string() }))
    .output(GetAddressResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestnetInsAddrAddressBalance: t.procedure
    .input(z.object({ address: z.string() }))
    .output(GetAddressBalanceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestnetInsAddrAddressTotalReceived: t.procedure
    .input(z.object({ address: z.string() }))
    .output(GetAddressTotalReceivedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestnetInsAddrAddressTotalSent: t.procedure
    .input(z.object({ address: z.string() }))
    .output(GetAddressTotalSentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestnetInsAddrAddressUnconfirmedBalance: t.procedure
    .input(z.object({ address: z.string() }))
    .output(GetAddressUnconfirmedBalanceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestnetInsAddrAddressUtxo: t.procedure
    .input(z.object({ address: z.string() }))
    .output(GetAddressUtxosResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestnetInsBlockIndexBlockindex: t.procedure
    .input(z.object({ blockindex: z.number() }))
    .output(GetBlockIndexResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestnetInsBlockBlockhash: t.procedure
    .input(z.object({ blockhash: z.string() }))
    .output(GetBlockResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestnetInsRawtxTxid: t.procedure
    .input(z.object({ txid: z.string() }))
    .output(GetRawTxResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestnetInsStatus: t.procedure
    .input(z.object({ q: z.string().exactOptional() }))
    .output(GetStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestnetInsSync: t.procedure.output(GetSyncResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postTestnetInsTxSend: t.procedure
    .input(SendTxRequestSchema)
    .output(BroadcastTxResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestnetInsTxTxid: t.procedure
    .input(z.object({ txid: z.string() }))
    .output(GetTxResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestnetInsTxs: t.procedure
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
  getTestnetNtp1AddressinfoAddress: t.procedure
    .input(z.object({ address: z.string() }))
    .output(GetAddressInfoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTestnetNtp1Broadcast: t.procedure
    .input(BroadcastTxRequestSchema)
    .output(BroadcastTxResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTestnetNtp1Burntoken: t.procedure
    .input(BurnTokenRequestSchema)
    .output(BurnTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTestnetNtp1Issue: t.procedure
    .input(IssueTokenRequestSchema)
    .output(IssueTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTestnetNtp1Sendtoken: t.procedure
    .input(SendTokenRequestSchema)
    .output(SendTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestnetNtp1StakeholdersTokenid: t.procedure
    .input(z.object({ tokenid: z.string() }))
    .output(GetTokenHoldersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestnetNtp1TokenidTokensymbol: t.procedure
    .input(z.object({ tokensymbol: z.string() }))
    .output(GetTokenIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestnetNtp1TokenmetadataTokenid: t.procedure
    .input(z.object({ tokenid: z.string(), verbosity: z.number().exactOptional() }))
    .output(GetTokenMetadataResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestnetNtp1TokenmetadataTokenidUtxo: t.procedure
    .input(
      z.object({ tokenid: z.string(), utxo: z.string(), verbosity: z.number().exactOptional() }),
    )
    .output(GetTokenMetadataResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestnetNtp1TransactioninfoTxid: t.procedure
    .input(z.object({ txid: z.string() }))
    .output(GetTransactionInfoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
