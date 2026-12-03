import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetAddressResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInsAddrAddressBalance: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetAddressBalanceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInsAddrAddressTotalReceived: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetAddressTotalReceivedResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInsAddrAddressTotalSent: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetAddressTotalSentResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInsAddrAddressUnconfirmedBalance: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetAddressUnconfirmedBalanceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInsAddrAddressUtxo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetAddressUtxosResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInsBlockIndexBlockindex: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ blockindex: Schema.Number })))
    .output(Schema.toStandardSchemaV1(GetBlockIndexResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInsBlockBlockhash: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ blockhash: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetBlockResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInsRawtxTxid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ txid: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetRawTxResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInsStatus: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ q: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(GetStatusResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInsSync: t.procedure.output(Schema.toStandardSchemaV1(GetSyncResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postInsTxSend: t.procedure
    .input(Schema.toStandardSchemaV1(SendTxRequestSchema))
    .output(Schema.toStandardSchemaV1(BroadcastTxResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInsTxTxid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ txid: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetTxResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInsTxs: t.procedure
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
})
