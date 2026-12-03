import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ address: Schema.String, amount: Schema.optionalKey(Schema.Number) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetFaucetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestnetInsAddrAddress: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetAddressResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestnetInsAddrAddressBalance: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetAddressBalanceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestnetInsAddrAddressTotalReceived: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetAddressTotalReceivedResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestnetInsAddrAddressTotalSent: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetAddressTotalSentResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestnetInsAddrAddressUnconfirmedBalance: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetAddressUnconfirmedBalanceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestnetInsAddrAddressUtxo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetAddressUtxosResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestnetInsBlockIndexBlockindex: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ blockindex: Schema.Number })))
    .output(Schema.toStandardSchemaV1(GetBlockIndexResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestnetInsBlockBlockhash: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ blockhash: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetBlockResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestnetInsRawtxTxid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ txid: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetRawTxResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestnetInsStatus: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ q: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(GetStatusResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestnetInsSync: t.procedure
    .output(Schema.toStandardSchemaV1(GetSyncResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTestnetInsTxSend: t.procedure
    .input(Schema.toStandardSchemaV1(SendTxRequestSchema))
    .output(Schema.toStandardSchemaV1(BroadcastTxResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestnetInsTxTxid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ txid: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetTxResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestnetInsTxs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.optionalKey(Schema.String),
          block: Schema.optionalKey(Schema.String),
          pageNum: Schema.optionalKey(Schema.Number),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetTxsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestnetNtp1AddressinfoAddress: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetAddressInfoResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTestnetNtp1Broadcast: t.procedure
    .input(Schema.toStandardSchemaV1(BroadcastTxRequestSchema))
    .output(Schema.toStandardSchemaV1(BroadcastTxResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTestnetNtp1Burntoken: t.procedure
    .input(Schema.toStandardSchemaV1(BurnTokenRequestSchema))
    .output(Schema.toStandardSchemaV1(BurnTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTestnetNtp1Issue: t.procedure
    .input(Schema.toStandardSchemaV1(IssueTokenRequestSchema))
    .output(Schema.toStandardSchemaV1(IssueTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTestnetNtp1Sendtoken: t.procedure
    .input(Schema.toStandardSchemaV1(SendTokenRequestSchema))
    .output(Schema.toStandardSchemaV1(SendTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestnetNtp1StakeholdersTokenid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ tokenid: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetTokenHoldersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestnetNtp1TokenidTokensymbol: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ tokensymbol: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetTokenIdResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestnetNtp1TokenmetadataTokenid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tokenid: Schema.String, verbosity: Schema.optionalKey(Schema.Number) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetTokenMetadataResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestnetNtp1TokenmetadataTokenidUtxo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tokenid: Schema.String,
          utxo: Schema.String,
          verbosity: Schema.optionalKey(Schema.Number),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetTokenMetadataResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTestnetNtp1TransactioninfoTxid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ txid: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetTransactionInfoResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
