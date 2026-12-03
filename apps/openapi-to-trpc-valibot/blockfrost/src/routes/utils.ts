import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { UtilsAddressesXpubSchema } from '../components'

const t = initTRPC.create()

export const utilsRouter = t.router({
  getUtilsAddressesXpubXpubRoleIndex: t.procedure
    .input(
      v.object({
        xpub: v.string(),
        role: v.pipe(v.number(), v.integer()),
        index: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(UtilsAddressesXpubSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUtilsTxsEvaluate: t.procedure
    .input(v.object({ version: v.optional(v.number(), 5) }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUtilsTxsEvaluateUtxos: t.procedure
    .input(
      v.object({
        version: v.optional(v.number(), 5),
        cbor: v.pipe(
          v.string(),
          v.description('Transaction CBOR (encoded using base64 or base16).'),
        ),
        additionalUtxoSet: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.array(
                  v.union([
                    v.pipe(
                      v.partial(
                        v.object({
                          txId: v.pipe(v.string(), v.description('Transaction hash for the input')),
                          index: v.pipe(
                            v.number(),
                            v.description('Index of the output within the transaction'),
                          ),
                        }),
                      ),
                      v.description('TxIn'),
                    ),
                    v.pipe(
                      v.object({
                        address: v.pipe(v.string(), v.description('Output address')),
                        value: v.object({
                          coins: v.pipe(v.number(), v.description('Lovelace amount')),
                          assets: v.optional(
                            v.pipe(
                              v.record(v.string(), v.number()),
                              v.description('Assets amount'),
                            ),
                          ),
                        }),
                        datum_hash: v.optional(v.string()),
                        datum: v.optional(v.any()),
                        script: v.optional(v.any()),
                      }),
                      v.description('TxOut'),
                    ),
                  ]),
                ),
                v.length(2),
              ),
            ),
            v.description(
              'Additional UTXO as an array of tuples [TxIn, TxOut]. See https://ogmios.dev/mini-protocols/local-tx-submission/#additional-utxo-set.',
            ),
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
