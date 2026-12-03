import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ hash: z.string() }))
    .output(TxContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTxsHashUtxos: t.procedure
    .input(z.object({ hash: z.string() }))
    .output(TxContentUtxoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTxsHashStakes: t.procedure
    .input(z.object({ hash: z.string() }))
    .output(TxContentStakeAddrSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTxsHashDelegations: t.procedure
    .input(z.object({ hash: z.string() }))
    .output(TxContentDelegationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTxsHashWithdrawals: t.procedure
    .input(z.object({ hash: z.string() }))
    .output(TxContentWithdrawalsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTxsHashMirs: t.procedure
    .input(z.object({ hash: z.string() }))
    .output(TxContentMirsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTxsHashPoolUpdates: t.procedure
    .input(z.object({ hash: z.string() }))
    .output(TxContentPoolCertsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTxsHashPoolRetires: t.procedure
    .input(z.object({ hash: z.string() }))
    .output(TxContentPoolRetiresSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTxsHashMetadata: t.procedure
    .input(z.object({ hash: z.string() }))
    .output(TxContentMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTxsHashMetadataCbor: t.procedure
    .input(z.object({ hash: z.string() }))
    .output(TxContentMetadataCborSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTxsHashRedeemers: t.procedure
    .input(z.object({ hash: z.string() }))
    .output(TxContentRedeemersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTxsHashRequiredSigners: t.procedure
    .input(z.object({ hash: z.string() }))
    .output(TxContentRequiredSignersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTxsHashCbor: t.procedure
    .input(z.object({ hash: z.string() }))
    .output(TxContentCborSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
