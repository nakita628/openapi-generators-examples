import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  EpochBlockContentSchema,
  EpochContentArraySchema,
  EpochContentSchema,
  EpochParamContentSchema,
  EpochStakeContentSchema,
  EpochStakePoolContentSchema,
} from '../components'

export const getEpochsLatest = os
  .route({
    method: 'GET',
    path: '/epochs/latest',
    tags: ['Cardano » Epochs'],
    summary: 'Latest epoch',
    description: 'Return the information about the latest, therefore current, epoch.',
    successDescription: 'Return the data about the epoch',
  })
  .output(EpochContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEpochsLatestParameters = os
  .route({
    method: 'GET',
    path: '/epochs/latest/parameters',
    tags: ['Cardano » Epochs'],
    summary: 'Latest epoch protocol parameters',
    description: 'Return the protocol parameters for the latest epoch.',
    successDescription: 'Return the data about the epoch',
  })
  .output(EpochParamContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEpochsNumber = os
  .route({
    method: 'GET',
    path: '/epochs/{number}',
    tags: ['Cardano » Epochs'],
    summary: 'Specific epoch',
    description: 'Return the content of the requested epoch.',
    successDescription: 'Return the epoch data.',
  })
  .input(
    type({
      number: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(EpochContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEpochsNumberNext = os
  .route({
    method: 'GET',
    path: '/epochs/{number}/next',
    tags: ['Cardano » Epochs'],
    summary: 'Listing of next epochs',
    description: 'Return the list of epochs following a specific epoch.',
    successDescription: 'Return the data about the epoch',
  })
  .input(
    type({
      number: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    }),
  )
  .output(EpochContentArraySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEpochsNumberPrevious = os
  .route({
    method: 'GET',
    path: '/epochs/{number}/previous',
    tags: ['Cardano » Epochs'],
    summary: 'Listing of previous epochs',
    description: 'Return the list of epochs preceding a specific epoch.',
    successDescription: 'Return the epoch data',
  })
  .input(
    type({
      number: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    }),
  )
  .output(EpochContentArraySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEpochsNumberStakes = os
  .route({
    method: 'GET',
    path: '/epochs/{number}/stakes',
    tags: ['Cardano » Epochs'],
    summary: 'Stake distribution',
    description: 'Return the active stake distribution for the specified epoch.',
    successDescription: 'Return the data about the epoch',
  })
  .input(
    type({
      number: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    }),
  )
  .output(EpochStakeContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEpochsNumberStakesPoolId = os
  .route({
    method: 'GET',
    path: '/epochs/{number}/stakes/{pool_id}',
    tags: ['Cardano » Epochs'],
    summary: 'Stake distribution by pool',
    description: 'Return the active stake distribution for the epoch specified by stake pool.',
    successDescription: 'Return the data about the epoch',
  })
  .input(
    type({
      number: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      pool_id: type('string'),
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
    }),
  )
  .output(EpochStakePoolContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEpochsNumberBlocks = os
  .route({
    method: 'GET',
    path: '/epochs/{number}/blocks',
    tags: ['Cardano » Epochs'],
    summary: 'Block distribution',
    description: 'Return the blocks minted for the epoch specified.',
    successDescription: 'Return the data about the epoch',
  })
  .input(
    type({
      number: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
  .output(EpochBlockContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEpochsNumberBlocksPoolId = os
  .route({
    method: 'GET',
    path: '/epochs/{number}/blocks/{pool_id}',
    tags: ['Cardano » Epochs'],
    summary: 'Block distribution by pool',
    description: 'Return the block minted for the epoch specified by stake pool.',
    successDescription: 'Return the data about the epoch',
  })
  .input(
    type({
      number: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      pool_id: type('string'),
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
  .output(EpochBlockContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEpochsNumberParameters = os
  .route({
    method: 'GET',
    path: '/epochs/{number}/parameters',
    tags: ['Cardano » Epochs'],
    summary: 'Protocol parameters',
    description: 'Return the protocol parameters for the epoch specified.',
    successDescription: 'Return the data about the epoch',
  })
  .input(
    type({
      number: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(EpochParamContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
