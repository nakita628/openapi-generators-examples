import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AmendmentActions2Schema,
  AmendmentAmendmentsSchema,
  AmendmentCosponsorsSchema,
  AmendmentNumberSchema,
  AmendmentSchema,
  AmendmentTextSchema,
} from '../components'

export const getAmendment = os
  .route({
    method: 'GET',
    path: '/amendment',
    tags: ['amendments'],
    summary: 'Returns a list of amendments sorted by date of latest action.',
    description: 'Returns a list of amendments sorted by date of latest action.',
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
  .output(AmendmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAmendmentCongress = os
  .route({
    method: 'GET',
    path: '/amendment/{congress}',
    tags: ['amendments'],
    summary:
      'Returns a list of amendments filtered by the specified congress, sorted by date of latest action.',
    description:
      'Returns a list of amendments filtered by the specified congress, sorted by date of latest action.',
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
  .output(AmendmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAmendmentCongressAmendmentType = os
  .route({
    method: 'GET',
    path: '/amendment/{congress}/{amendmentType}',
    tags: ['amendments'],
    summary:
      'Returns a list of amendments filtered by the specified congress and amendment type, sorted by date of latest action.',
    description:
      'Returns a list of amendments filtered by the specified congress and amendment type, sorted by date of latest action.',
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
      amendmentType: type('string'),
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
  .output(AmendmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAmendmentCongressAmendmentTypeAmendmentNumber = os
  .route({
    method: 'GET',
    path: '/amendment/{congress}/{amendmentType}/{amendmentNumber}',
    tags: ['amendments'],
    summary: 'Returns detailed information for a specified amendment.',
    description: 'Returns detailed information for a specified amendment.',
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
      amendmentType: type('string'),
      amendmentNumber: type('string'),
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
  .output(AmendmentNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAmendmentCongressAmendmentTypeAmendmentNumberActions = os
  .route({
    method: 'GET',
    path: '/amendment/{congress}/{amendmentType}/{amendmentNumber}/actions',
    tags: ['amendments'],
    summary: 'Returns the list of actions on a specified amendment.',
    description: 'Returns the list of actions on a specified amendment.',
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
      amendmentType: type('string'),
      amendmentNumber: type('string'),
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
  .output(AmendmentActions2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAmendmentCongressAmendmentTypeAmendmentNumberCosponsors = os
  .route({
    method: 'GET',
    path: '/amendment/{congress}/{amendmentType}/{amendmentNumber}/cosponsors',
    tags: ['amendments'],
    summary: 'Returns the list of cosponsors on a specified amendment.',
    description: 'Returns the list of cosponsors on a specified amendment.',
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
      amendmentType: type('string'),
      amendmentNumber: type('string'),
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
  .output(AmendmentCosponsorsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAmendmentCongressAmendmentTypeAmendmentNumberAmendments = os
  .route({
    method: 'GET',
    path: '/amendment/{congress}/{amendmentType}/{amendmentNumber}/amendments',
    tags: ['amendments'],
    summary: 'Returns the list of amendments to a specified amendment.',
    description: 'Returns the list of amendments to a specified amendment.',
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
      amendmentType: type('string'),
      amendmentNumber: type('string'),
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
  .output(AmendmentAmendmentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAmendmentCongressAmendmentTypeAmendmentNumberText = os
  .route({
    method: 'GET',
    path: '/amendment/{congress}/{amendmentType}/{amendmentNumber}/text',
    tags: ['amendments'],
    summary:
      'Returns the list of text versions for a specified amendment from the 117th Congress onwards.',
    description:
      'Returns the list of text versions for a specified amendment from the 117th Congress onwards.',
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
      amendmentType: type('string'),
      amendmentNumber: type('string'),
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
  .output(AmendmentTextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
