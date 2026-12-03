import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CommitteePrintDetailSchema,
  CommitteePrintDetailTextSchema,
  CommitteePrintSchema,
} from '../components'

export const getCommitteePrint = os
  .route({
    method: 'GET',
    path: '/committee-print',
    tags: ['committee-print'],
    summary: 'Returns a list of committee prints.',
    description: 'Returns a list of committee prints.',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      'format?': type("'xml' | 'json'"),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDateTime?': type('string'),
      'toDateTime?': type('string'),
    }),
  )
  .output(CommitteePrintSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommitteePrintCongress = os
  .route({
    method: 'GET',
    path: '/committee-print/{congress}',
    tags: ['committee-print'],
    summary: 'Returns a list of committee prints filtered by the specified congress.',
    description: 'Returns a list of committee prints filtered by the specified congress.',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      'format?': type("'xml' | 'json'"),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDateTime?': type('string'),
      'toDateTime?': type('string'),
    }),
  )
  .output(CommitteePrintSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommitteePrintCongressChamber = os
  .route({
    method: 'GET',
    path: '/committee-print/{congress}/{chamber}',
    tags: ['committee-print'],
    summary: 'Returns a list of committee prints filtered by the specified congress and chamber.',
    description:
      'Returns a list of committee prints filtered by the specified congress and chamber.',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      chamber: type("'house' | 'senate' | 'joint'"),
      'format?': type("'xml' | 'json'"),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDateTime?': type('string'),
      'toDateTime?': type('string'),
    }),
  )
  .output(CommitteePrintSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommitteePrintCongressChamberJacketNumber = os
  .route({
    method: 'GET',
    path: '/committee-print/{congress}/{chamber}/{jacketNumber}',
    tags: ['committee-print'],
    summary: 'Returns detailed information for a specified committee print.',
    description: 'Returns detailed information for a specified committee print.',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      chamber: type("'house' | 'senate' | 'joint'"),
      jacketNumber: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': type("'xml' | 'json'"),
    }),
  )
  .output(CommitteePrintDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommitteePrintCongressChamberJacketNumberText = os
  .route({
    method: 'GET',
    path: '/committee-print/{congress}/{chamber}/{jacketNumber}/text',
    tags: ['committee-print'],
    summary: 'Returns the list of texts for a specified committee print.',
    description: 'Returns the list of texts for a specified committee print.',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      chamber: type("'house' | 'senate' | 'joint'"),
      jacketNumber: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': type("'xml' | 'json'"),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(CommitteePrintDetailTextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
