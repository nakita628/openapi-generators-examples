import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { UtilsAddressesXpubSchema } from '../components'

const t = initTRPC.create()

export const utilsRouter = t.router({
  getUtilsAddressesXpubXpubRoleIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          xpub: Schema.String,
          role: Schema.Number.check(Schema.isInt()),
          index: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UtilsAddressesXpubSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUtilsTxsEvaluate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(5))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUtilsTxsEvaluateUtxos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(5))),
          cbor: Schema.String.annotate({
            description: 'Transaction CBOR (encoded using base64 or base16).',
          }),
          additionalUtxoSet: Schema.optionalKey(
            Schema.Array(
              Schema.Array(
                Schema.Union([
                  Schema.Struct({
                    txId: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Transaction hash for the input' }),
                    ),
                    index: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'Index of the output within the transaction',
                      }),
                    ),
                  }).annotate({ description: 'TxIn' }),
                  Schema.Struct({
                    address: Schema.String.annotate({ description: 'Output address' }),
                    value: Schema.Struct({
                      coins: Schema.Number.annotate({ description: 'Lovelace amount' }),
                      assets: Schema.optionalKey(
                        Schema.Record(Schema.String, Schema.Number).annotate({
                          description: 'Assets amount',
                        }),
                      ),
                    }),
                    datum_hash: Schema.optionalKey(Schema.String),
                    datum: Schema.optionalKey(Schema.Unknown),
                    script: Schema.optionalKey(Schema.Unknown),
                  }).annotate({ description: 'TxOut' }),
                ]),
              ).check(Schema.isBetweenLength(2, 2)),
            ).annotate({
              description:
                'Additional UTXO as an array of tuples [TxIn, TxOut]. See https://ogmios.dev/mini-protocols/local-tx-submission/#additional-utxo-set.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
