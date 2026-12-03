import { os } from '@orpc/server'
import { type } from 'arktype'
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

export const getTxsHash = os
  .route({
    method: 'GET',
    path: '/txs/{hash}',
    tags: ['Cardano » Transactions'],
    summary: 'Specific transaction',
    description: 'Return content of the requested transaction.',
    successDescription: 'Return the contents of the transaction.',
  })
  .input(type({ hash: type('string') }))
  .output(TxContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTxsHashUtxos = os
  .route({
    method: 'GET',
    path: '/txs/{hash}/utxos',
    tags: ['Cardano » Transactions'],
    summary: 'Transaction UTXOs',
    description: 'Return the inputs and UTXOs of the specific transaction.',
    successDescription: 'Return the contents of the transaction.',
  })
  .input(type({ hash: type('string') }))
  .output(TxContentUtxoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTxsHashStakes = os
  .route({
    method: 'GET',
    path: '/txs/{hash}/stakes',
    tags: ['Cardano » Transactions'],
    summary: 'Transaction stake addresses certificates',
    description:
      'Obtain information about (de)registration of stake addresses within a transaction.\n',
    successDescription:
      'Obtain information about (de)registration of stake addresses within a transaction.\n',
  })
  .input(type({ hash: type('string') }))
  .output(TxContentStakeAddrSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTxsHashDelegations = os
  .route({
    method: 'GET',
    path: '/txs/{hash}/delegations',
    tags: ['Cardano » Transactions'],
    summary: 'Transaction delegation certificates',
    description: 'Obtain information about delegation certificates of a specific transaction.\n',
    successDescription:
      'Obtain information about delegation certificates of a specific transaction',
  })
  .input(type({ hash: type('string') }))
  .output(TxContentDelegationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTxsHashWithdrawals = os
  .route({
    method: 'GET',
    path: '/txs/{hash}/withdrawals',
    tags: ['Cardano » Transactions'],
    summary: 'Transaction withdrawal',
    description: 'Obtain information about withdrawals of a specific transaction.',
    successDescription: 'Obtain information about withdrawals of a specific transaction.',
  })
  .input(type({ hash: type('string') }))
  .output(TxContentWithdrawalsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTxsHashMirs = os
  .route({
    method: 'GET',
    path: '/txs/{hash}/mirs',
    tags: ['Cardano » Transactions'],
    summary: 'Transaction MIRs',
    description:
      'Obtain information about Move Instantaneous Rewards (MIRs) of a specific transaction.',
    successDescription:
      'Obtain information about Move Instantaneous Rewards (MIRs) of a specific transaction.',
  })
  .input(type({ hash: type('string') }))
  .output(TxContentMirsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTxsHashPoolUpdates = os
  .route({
    method: 'GET',
    path: '/txs/{hash}/pool_updates',
    tags: ['Cardano » Transactions'],
    summary: 'Transaction stake pool registration and update certificates',
    description:
      'Obtain information about stake pool registration and update certificates of a specific transaction.\n',
    successDescription:
      'Obtain information about stake pool certificates of a specific transaction',
  })
  .input(type({ hash: type('string') }))
  .output(TxContentPoolCertsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTxsHashPoolRetires = os
  .route({
    method: 'GET',
    path: '/txs/{hash}/pool_retires',
    tags: ['Cardano » Transactions'],
    summary: 'Transaction stake pool retirement certificates',
    description: 'Obtain information about stake pool retirements within a specific transaction.\n',
    successDescription:
      'Obtain information about stake pool retirements within a specific transaction.\n',
  })
  .input(type({ hash: type('string') }))
  .output(TxContentPoolRetiresSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTxsHashMetadata = os
  .route({
    method: 'GET',
    path: '/txs/{hash}/metadata',
    tags: ['Cardano » Transactions'],
    summary: 'Transaction metadata',
    description: 'Obtain the transaction metadata.',
    successDescription: 'Obtain metadata information associated with a specific transaction.',
  })
  .input(type({ hash: type('string') }))
  .output(TxContentMetadataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTxsHashMetadataCbor = os
  .route({
    method: 'GET',
    path: '/txs/{hash}/metadata/cbor',
    tags: ['Cardano » Transactions'],
    summary: 'Transaction metadata in CBOR',
    description: 'Obtain the transaction metadata in CBOR.',
    successDescription: 'Obtain metadata information associated with a specific transaction.',
  })
  .input(type({ hash: type('string') }))
  .output(TxContentMetadataCborSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTxsHashRedeemers = os
  .route({
    method: 'GET',
    path: '/txs/{hash}/redeemers',
    tags: ['Cardano » Transactions'],
    summary: 'Transaction redeemers',
    description: 'Obtain the transaction redeemers.',
    successDescription: 'Obtain information about redeemers within a specific transaction.',
  })
  .input(type({ hash: type('string') }))
  .output(TxContentRedeemersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTxsHashRequiredSigners = os
  .route({
    method: 'GET',
    path: '/txs/{hash}/required_signers',
    tags: ['Cardano » Transactions'],
    summary: 'Transaction required signers',
    description: 'Obtain the extra transaction witnesses.',
    successDescription: 'Query required signers (extra transaction witnesses)',
  })
  .input(type({ hash: type('string') }))
  .output(TxContentRequiredSignersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTxsHashCbor = os
  .route({
    method: 'GET',
    path: '/txs/{hash}/cbor',
    tags: ['Cardano » Transactions'],
    summary: 'Transaction CBOR',
    description: 'Obtain the CBOR serialized transaction',
    successDescription: 'Query transaction CBOR',
  })
  .input(type({ hash: type('string') }))
  .output(TxContentCborSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
