import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ hash: v.string() }))
    .output(TxContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTxsHashUtxos: t.procedure
    .input(v.object({ hash: v.string() }))
    .output(TxContentUtxoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTxsHashStakes: t.procedure
    .input(v.object({ hash: v.string() }))
    .output(TxContentStakeAddrSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTxsHashDelegations: t.procedure
    .input(v.object({ hash: v.string() }))
    .output(TxContentDelegationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTxsHashWithdrawals: t.procedure
    .input(v.object({ hash: v.string() }))
    .output(TxContentWithdrawalsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTxsHashMirs: t.procedure
    .input(v.object({ hash: v.string() }))
    .output(TxContentMirsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTxsHashPoolUpdates: t.procedure
    .input(v.object({ hash: v.string() }))
    .output(TxContentPoolCertsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTxsHashPoolRetires: t.procedure
    .input(v.object({ hash: v.string() }))
    .output(TxContentPoolRetiresSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTxsHashMetadata: t.procedure
    .input(v.object({ hash: v.string() }))
    .output(TxContentMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTxsHashMetadataCbor: t.procedure
    .input(v.object({ hash: v.string() }))
    .output(TxContentMetadataCborSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTxsHashRedeemers: t.procedure
    .input(v.object({ hash: v.string() }))
    .output(TxContentRedeemersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTxsHashRequiredSigners: t.procedure
    .input(v.object({ hash: v.string() }))
    .output(TxContentRequiredSignersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTxsHashCbor: t.procedure
    .input(v.object({ hash: v.string() }))
    .output(TxContentCborSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
