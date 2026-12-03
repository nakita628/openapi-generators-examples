import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CleanTombstonesOutputBodySchema,
  DeleteSeriesOutputBodySchema,
  SnapshotOutputBodySchema,
} from '../components'

export const postAdminTsdbDeleteSeries = os
  .route({
    method: 'POST',
    path: '/admin/tsdb/delete_series',
    tags: ['admin'],
    summary: 'Delete series matching selectors',
    description: 'Deletes data for a selection of series in a time range.',
    successDescription: 'Series deleted successfully.',
  })
  .input(
    type({
      'match[]': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'start?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('RFC3339 timestamp.'),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .describe('Unix timestamp in seconds.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
      'end?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('RFC3339 timestamp.'),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .describe('Unix timestamp in seconds.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
    }),
  )
  .output(DeleteSeriesOutputBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminTsdbDeleteSeries = os
  .route({
    method: 'PUT',
    path: '/admin/tsdb/delete_series',
    tags: ['admin'],
    summary: 'Delete series matching selectors via PUT',
    description: 'Deletes data for a selection of series in a time range using PUT method.',
    successDescription: 'Series deleted successfully via PUT.',
  })
  .input(
    type({
      'match[]': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'start?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('RFC3339 timestamp.'),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .describe('Unix timestamp in seconds.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
      'end?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('RFC3339 timestamp.'),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .describe('Unix timestamp in seconds.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
    }),
  )
  .output(DeleteSeriesOutputBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminTsdbCleanTombstones = os
  .route({
    method: 'POST',
    path: '/admin/tsdb/clean_tombstones',
    tags: ['admin'],
    summary: 'Clean tombstones in the TSDB',
    description: 'Removes deleted data from disk and cleans up existing tombstones.',
    successDescription: 'Tombstones cleaned successfully.',
  })
  .output(CleanTombstonesOutputBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminTsdbCleanTombstones = os
  .route({
    method: 'PUT',
    path: '/admin/tsdb/clean_tombstones',
    tags: ['admin'],
    summary: 'Clean tombstones in the TSDB via PUT',
    description:
      'Removes deleted data from disk and cleans up existing tombstones using PUT method.',
    successDescription: 'Tombstones cleaned successfully via PUT.',
  })
  .output(CleanTombstonesOutputBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminTsdbSnapshot = os
  .route({
    method: 'POST',
    path: '/admin/tsdb/snapshot',
    tags: ['admin'],
    summary: 'Create a snapshot of the TSDB',
    description: 'Creates a snapshot of all current data.',
    successDescription: 'Snapshot created successfully.',
  })
  .input(type({ 'skip_head?': type('string') }))
  .output(SnapshotOutputBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminTsdbSnapshot = os
  .route({
    method: 'PUT',
    path: '/admin/tsdb/snapshot',
    tags: ['admin'],
    summary: 'Create a snapshot of the TSDB via PUT',
    description: 'Creates a snapshot of all current data using PUT method.',
    successDescription: 'Snapshot created successfully via PUT.',
  })
  .input(type({ 'skip_head?': type('string') }))
  .output(SnapshotOutputBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
