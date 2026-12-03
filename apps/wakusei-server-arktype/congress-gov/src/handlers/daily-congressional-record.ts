import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DailyCongressionalRecord2Schema,
  DailyCongressionalRecordArticlesSchema,
  DailyCongressionalRecordIssueSchema,
} from '../components'

export const getDailyCongressionalRecord = os
  .route({
    method: 'GET',
    path: '/daily-congressional-record',
    tags: ['daily-congressional-record'],
    summary: 'Returns a list of daily congressional record issues sorted by most recent.',
    description: 'Returns a list of daily congressional record issues sorted by most recent.',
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
    }),
  )
  .output(DailyCongressionalRecord2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDailyCongressionalRecordVolumeNumber = os
  .route({
    method: 'GET',
    path: '/daily-congressional-record/{volumeNumber}',
    tags: ['daily-congressional-record'],
    summary:
      'Returns a list of daily Congressional Records filtered by the specified volume number.',
    description:
      'Returns a list of daily Congressional Records filtered by the specified volume number.',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      volumeNumber: type('string').pipe((data, ctx) => {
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
  .output(DailyCongressionalRecord2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDailyCongressionalRecordVolumeNumberIssueNumber = os
  .route({
    method: 'GET',
    path: '/daily-congressional-record/{volumeNumber}/{issueNumber}',
    tags: ['daily-congressional-record'],
    summary:
      'Returns a list of daily Congressional Records filtered by the specified volume number and specified issue number.',
    description:
      'Returns a list of daily Congressional Records filtered by the specified volume number and specified issue number.',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      volumeNumber: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      issueNumber: type('string').pipe((data, ctx) => {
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
  .output(DailyCongressionalRecordIssueSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDailyCongressionalRecordVolumeNumberIssueNumberArticles = os
  .route({
    method: 'GET',
    path: '/daily-congressional-record/{volumeNumber}/{issueNumber}/articles',
    tags: ['daily-congressional-record'],
    summary:
      'Returns a list of daily Congressional Record articles filtered by the specified volume number and specified issue number.',
    description:
      'Returns a list of daily Congressional Record articles filtered by the specified volume number and specified issue number.',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      volumeNumber: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      issueNumber: type('string').pipe((data, ctx) => {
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
  .output(DailyCongressionalRecordArticlesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
