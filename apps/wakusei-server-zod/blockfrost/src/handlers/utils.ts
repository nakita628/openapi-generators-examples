import { os } from '@orpc/server'
import * as z from 'zod'
import { UtilsAddressesXpubSchema } from '../components'

export const getUtilsAddressesXpubXpubRoleIndex = os
  .route({
    method: 'GET',
    path: '/utils/addresses/xpub/{xpub}/{role}/{index}',
    tags: ['Cardano » Utilities'],
    summary: 'Derive an address',
    description: 'Derive Shelley address from an xpub',
    successDescription: 'Return derivated Shelley address',
  })
  .input(
    z.object({
      xpub: z.string(),
      role: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(UtilsAddressesXpubSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUtilsTxsEvaluate = os
  .route({
    method: 'POST',
    path: '/utils/txs/evaluate',
    tags: ['Cardano » Utilities'],
    summary: 'Submit a transaction for execution units evaluation',
    description:
      'Submit an already serialized transaction to evaluate how much execution units it requires.\n\n<p>\n  <span class="hosted">Hosted</span> Endpoint only available for hosted variant.\n</p>\n',
    successDescription:
      '<p>\n  <div class="custom-paragraph">\n    Returns result of EvaluateTx function from Ogmios see <a class="custom-link" href="https://ogmios.dev/mini-protocols/local-tx-submission/#evaluatetx">EvaluateTx</a>\n    and<a href="https://ogmios.dev/http-api/"> API reference (EvaluateTxResponse)</a> for related errors.\n  </div>\n</p>\n',
  })
  .input(
    z.object({
      version: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(5)
        .exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUtilsTxsEvaluateUtxos = os
  .route({
    method: 'POST',
    path: '/utils/txs/evaluate/utxos',
    tags: ['Cardano » Utilities'],
    summary: 'Submit a transaction for execution units evaluation (additional UTXO set)',
    description:
      'Submit a JSON payload with transaction CBOR and additional UTXO set to evaluate how much execution units it requires.\n\n<p>\n  <span class="hosted">Hosted</span> Endpoint only available for hosted variant.\n</p>\n',
    successDescription:
      '<p>\n  <div class="custom-paragraph">\n    Returns result of EvaluateTx function from Ogmios see <a class="custom-link" href="https://ogmios.dev/mini-protocols/local-tx-submission/#evaluatetx">EvaluateTx</a>\n    and<a href="https://ogmios.dev/api/"> API reference (EvaluateTxResponse)</a> for related errors.\n  </div>\n</p>\n',
  })
  .input(
    z.object({
      version: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(5)
        .exactOptional(),
      cbor: z.string().meta({ description: 'Transaction CBOR (encoded using base64 or base16).' }),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
