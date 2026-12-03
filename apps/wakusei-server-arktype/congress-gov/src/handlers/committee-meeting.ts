import { os } from '@orpc/server'
import { type } from 'arktype'
import { CommitteeMeetingDetailSchema, CommitteeMeetingSchema } from '../components'

export const getCommitteeMeeting = os
  .route({
    method: 'GET',
    path: '/committee-meeting',
    tags: ['committee-meeting'],
    summary: 'Returns a list of committee meetings.',
    description: 'Returns a list of committee meetings.',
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
  .output(CommitteeMeetingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommitteeMeetingCongress = os
  .route({
    method: 'GET',
    path: '/committee-meeting/{congress}',
    tags: ['committee-meeting'],
    summary: 'Returns a list of committee meetings filtered by the specified congress.',
    description: 'Returns a list of committee meetings filtered by the specified congress.',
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
  .output(CommitteeMeetingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommitteeMeetingCongressChamber = os
  .route({
    method: 'GET',
    path: '/committee-meeting/{congress}/{chamber}',
    tags: ['committee-meeting'],
    summary: 'Returns a list of committee meetings filtered by the specified congress and chamber.',
    description:
      'Returns a list of committee meetings filtered by the specified congress and chamber.',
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
  .output(CommitteeMeetingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommitteeMeetingCongressChamberEventId = os
  .route({
    method: 'GET',
    path: '/committee-meeting/{congress}/{chamber}/{eventId}',
    tags: ['committee-meeting'],
    summary: 'Returns detailed information for a specified committee meeting.',
    description: 'Returns detailed information for a specified committee meeting.',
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
      eventId: type('string'),
      'format?': type("'xml' | 'json'"),
    }),
  )
  .output(CommitteeMeetingDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
