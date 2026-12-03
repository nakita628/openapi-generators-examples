import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      xpub: type('string'),
      role: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      index: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      'version?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(type('unknown'))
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
    type({
      'version?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      cbor: type('string').describe('Transaction CBOR (encoded using base64 or base16).'),
      'additionalUtxoSet?': type(
        type(
          type(
            type(
              type({
                'txId?': type('string').describe('Transaction hash for the input'),
                'index?': type('number').describe('Index of the output within the transaction'),
              }).describe('TxIn'),
            ).or(
              type({
                address: type('string').describe('Output address'),
                value: type({
                  coins: type('number').describe('Lovelace amount'),
                  'assets?': type({ '[string]': 'number' }).describe('Assets amount'),
                }),
                'datum_hash?': 'string',
                'datum?': 'unknown',
                'script?': 'unknown',
              }).describe('TxOut'),
            ),
          ).array(),
        ).and(type('unknown[] == 2')),
      )
        .array()
        .describe(
          'Additional UTXO as an array of tuples [TxIn, TxOut]. See https://ogmios.dev/mini-protocols/local-tx-submission/#additional-utxo-set.',
        ),
    }),
  )
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
