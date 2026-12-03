import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ScriptCborSchema,
  ScriptDatumCborSchema,
  ScriptDatumSchema,
  ScriptJsonSchema,
  ScriptRedeemersSchema,
  ScriptSchema,
  ScriptUtxosSchema,
  ScriptsSchema,
} from '../components'

export const getScripts = os
  .route({
    method: 'GET',
    path: '/scripts',
    tags: ['Cardano » Scripts'],
    summary: 'Scripts',
    description: 'List of scripts.',
    successDescription: 'Return list of scripts',
  })
  .input(
    type({
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 21474836'),
      'order?': type("'asc' | 'desc'"),
    }),
  )
  .output(ScriptsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScriptsScriptHash = os
  .route({
    method: 'GET',
    path: '/scripts/{script_hash}',
    tags: ['Cardano » Scripts'],
    summary: 'Specific script',
    description: 'Information about a specific script',
    successDescription: 'Return the information about a specific script',
  })
  .input(type({ script_hash: type('string') }))
  .output(ScriptSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScriptsScriptHashJson = os
  .route({
    method: 'GET',
    path: '/scripts/{script_hash}/json',
    tags: ['Cardano » Scripts'],
    summary: 'Script JSON',
    description: 'JSON representation of a `timelock` script',
    successDescription: 'Return the JSON representation of a `timelock` script',
  })
  .input(type({ script_hash: type('string') }))
  .output(ScriptJsonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScriptsScriptHashCbor = os
  .route({
    method: 'GET',
    path: '/scripts/{script_hash}/cbor',
    tags: ['Cardano » Scripts'],
    summary: 'Script CBOR',
    description: 'CBOR representation of a `plutus` script',
    successDescription: 'Return the CBOR representation of a `plutus` script',
  })
  .input(type({ script_hash: type('string') }))
  .output(ScriptCborSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScriptsScriptHashRedeemers = os
  .route({
    method: 'GET',
    path: '/scripts/{script_hash}/redeemers',
    tags: ['Cardano » Scripts'],
    summary: 'Redeemers of a specific script',
    description: 'List of redeemers of a specific script',
    successDescription: 'Return the information about redeemers of a specific script',
  })
  .input(
    type({
      script_hash: type('string'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 21474836'),
      'order?': type("'asc' | 'desc'"),
    }),
  )
  .output(ScriptRedeemersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScriptsScriptHashUtxos = os
  .route({
    method: 'GET',
    path: '/scripts/{script_hash}/utxos',
    tags: ['Cardano » Scripts'],
    summary: 'UTXOs holding the script as a reference script',
    description:
      'List of UTXOs that hold the given script as a reference script (CIP-33).\nThese outputs can be used as reference inputs (CIP-31) in a transaction to\nexecute the script without including its full bytes. A single script may be\nheld by multiple UTXOs, potentially at different addresses.\n',
    successDescription: 'Return the UTXOs holding the script as a reference script',
  })
  .input(
    type({
      script_hash: type('string'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 21474836'),
      'order?': type("'asc' | 'desc'"),
    }),
  )
  .output(ScriptUtxosSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScriptsDatumDatumHash = os
  .route({
    method: 'GET',
    path: '/scripts/datum/{datum_hash}',
    tags: ['Cardano » Scripts'],
    summary: 'Datum value',
    description: 'Query JSON value of a datum by its hash',
    successDescription: 'Return the datum value',
  })
  .input(type({ datum_hash: type('string') }))
  .output(ScriptDatumSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScriptsDatumDatumHashCbor = os
  .route({
    method: 'GET',
    path: '/scripts/datum/{datum_hash}/cbor',
    tags: ['Cardano » Scripts'],
    summary: 'Datum CBOR value',
    description: 'Query CBOR serialised datum by its hash',
    successDescription: 'Return the CBOR serialised datum value',
  })
  .input(type({ datum_hash: type('string') }))
  .output(ScriptDatumCborSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
