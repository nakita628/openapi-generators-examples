import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  TxContentCborSchema,
  TxContentDelegationsSchema,
  TxContentMetadataCborSchema,
  TxContentMetadataSchema,
  TxContentMirsSchema,
  TxContentPoolCertsSchema,
  TxContentPoolRetiresSchema,
  TxContentRedeemersSchema,
  TxContentRequiredSignersSchema,
  TxContentSchema,
  TxContentStakeAddrSchema,
  TxContentUtxoSchema,
  TxContentWithdrawalsSchema,
} from '../components'

const t = initTRPC.create()

export const txsRouter = t.router({
  getTxsHash: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String })))
    .output(Schema.toStandardSchemaV1(TxContentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTxsHashUtxos: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String })))
    .output(Schema.toStandardSchemaV1(TxContentUtxoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTxsHashStakes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String })))
    .output(Schema.toStandardSchemaV1(TxContentStakeAddrSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTxsHashDelegations: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String })))
    .output(Schema.toStandardSchemaV1(TxContentDelegationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTxsHashWithdrawals: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String })))
    .output(Schema.toStandardSchemaV1(TxContentWithdrawalsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTxsHashMirs: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String })))
    .output(Schema.toStandardSchemaV1(TxContentMirsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTxsHashPoolUpdates: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String })))
    .output(Schema.toStandardSchemaV1(TxContentPoolCertsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTxsHashPoolRetires: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String })))
    .output(Schema.toStandardSchemaV1(TxContentPoolRetiresSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTxsHashMetadata: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String })))
    .output(Schema.toStandardSchemaV1(TxContentMetadataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTxsHashMetadataCbor: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String })))
    .output(Schema.toStandardSchemaV1(TxContentMetadataCborSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTxsHashRedeemers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String })))
    .output(Schema.toStandardSchemaV1(TxContentRedeemersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTxsHashRequiredSigners: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String })))
    .output(Schema.toStandardSchemaV1(TxContentRequiredSignersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTxsHashCbor: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String })))
    .output(Schema.toStandardSchemaV1(TxContentCborSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
