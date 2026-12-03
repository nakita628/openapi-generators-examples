import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      'match[]': z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      ),
      start: z
        .union([
          z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({ description: 'Unix timestamp in seconds.' }),
        ])
        .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
        .exactOptional(),
      end: z
        .union([
          z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({ description: 'Unix timestamp in seconds.' }),
        ])
        .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
        .exactOptional(),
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
    z.object({
      'match[]': z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      ),
      start: z
        .union([
          z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({ description: 'Unix timestamp in seconds.' }),
        ])
        .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
        .exactOptional(),
      end: z
        .union([
          z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({ description: 'Unix timestamp in seconds.' }),
        ])
        .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
        .exactOptional(),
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
  .input(z.object({ skip_head: z.string().exactOptional() }))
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
  .input(z.object({ skip_head: z.string().exactOptional() }))
  .output(SnapshotOutputBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
