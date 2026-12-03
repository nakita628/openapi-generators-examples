import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BroadcastTxRequestSchema,
  BroadcastTxResponseSchema,
  BurnTokenRequestSchema,
  BurnTokenResponseSchema,
  GetAddressInfoResponseSchema,
  GetTokenHoldersResponseSchema,
  GetTokenIdResponseSchema,
  GetTokenMetadataResponseSchema,
  GetTransactionInfoResponseSchema,
  IssueTokenRequestSchema,
  IssueTokenResponseSchema,
  SendTokenRequestSchema,
  SendTokenResponseSchema,
} from '../components'

const t = initTRPC.create()

export const ntp1Router = t.router({
  getNtp1AddressinfoAddress: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetAddressInfoResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNtp1Broadcast: t.procedure
    .input(Schema.toStandardSchemaV1(BroadcastTxRequestSchema))
    .output(Schema.toStandardSchemaV1(BroadcastTxResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNtp1Burntoken: t.procedure
    .input(Schema.toStandardSchemaV1(BurnTokenRequestSchema))
    .output(Schema.toStandardSchemaV1(BurnTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNtp1Issue: t.procedure
    .input(Schema.toStandardSchemaV1(IssueTokenRequestSchema))
    .output(Schema.toStandardSchemaV1(IssueTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNtp1Sendtoken: t.procedure
    .input(Schema.toStandardSchemaV1(SendTokenRequestSchema))
    .output(Schema.toStandardSchemaV1(SendTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNtp1StakeholdersTokenid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ tokenid: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetTokenHoldersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNtp1TokenidTokensymbol: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ tokensymbol: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetTokenIdResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNtp1TokenmetadataTokenid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tokenid: Schema.String, verbosity: Schema.optionalKey(Schema.Number) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetTokenMetadataResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNtp1TokenmetadataTokenidUtxo: t.procedure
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
  getNtp1TransactioninfoTxid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ txid: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetTransactionInfoResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
