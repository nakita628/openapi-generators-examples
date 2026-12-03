import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { UtilsAddressesXpubSchema } from '../components'

const t = initTRPC.create()

export const utilsRouter = t.router({
  getUtilsAddressesXpubXpubRoleIndex: t.procedure
    .input(z.object({ xpub: z.string(), role: z.int(), index: z.int() }))
    .output(UtilsAddressesXpubSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUtilsTxsEvaluate: t.procedure
    .input(z.object({ version: z.number().default(5).exactOptional() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUtilsTxsEvaluateUtxos: t.procedure
    .input(
      z.object({
        version: z.number().default(5).exactOptional(),
        cbor: z
          .string()
          .meta({ description: 'Transaction CBOR (encoded using base64 or base16).' }),
        additionalUtxoSet: z
          .array(
            z
              .array(
                z.union([
                  z
                    .object({
                      txId: z
                        .string()
                        .meta({ description: 'Transaction hash for the input' })
                        .exactOptional(),
                      index: z
                        .number()
                        .meta({ description: 'Index of the output within the transaction' })
                        .exactOptional(),
                    })
                    .meta({ description: 'TxIn' }),
                  z
                    .object({
                      address: z.string().meta({ description: 'Output address' }),
                      value: z.object({
                        coins: z.number().meta({ description: 'Lovelace amount' }),
                        assets: z
                          .record(z.string(), z.number())
                          .meta({ description: 'Assets amount' })
                          .exactOptional(),
                      }),
                      datum_hash: z.string().exactOptional(),
                      datum: z.any().exactOptional(),
                      script: z.any().exactOptional(),
                    })
                    .meta({ description: 'TxOut' }),
                ]),
              )
              .length(2),
          )
          .meta({
            description:
              'Additional UTXO as an array of tuples [TxIn, TxOut]. See https://ogmios.dev/mini-protocols/local-tx-submission/#additional-utxo-set.',
          })
          .exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
