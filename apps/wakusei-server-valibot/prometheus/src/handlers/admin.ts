import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      'match[]': v.pipe(
        v.unknown(),
        v.transform((input) => {
          if (typeof input !== 'string') return input
          const text = input
          return text === '' ? [] : text.split(',')
        }),
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      start: v.optional(
        v.pipe(
          v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('RFC3339 timestamp.'),
            ),
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.description('Unix timestamp in seconds.'),
            ),
          ]),
          v.description('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
        ),
      ),
      end: v.optional(
        v.pipe(
          v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('RFC3339 timestamp.'),
            ),
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.description('Unix timestamp in seconds.'),
            ),
          ]),
          v.description('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
        ),
      ),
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
    v.object({
      'match[]': v.pipe(
        v.unknown(),
        v.transform((input) => {
          if (typeof input !== 'string') return input
          const text = input
          return text === '' ? [] : text.split(',')
        }),
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      start: v.optional(
        v.pipe(
          v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('RFC3339 timestamp.'),
            ),
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.description('Unix timestamp in seconds.'),
            ),
          ]),
          v.description('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
        ),
      ),
      end: v.optional(
        v.pipe(
          v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('RFC3339 timestamp.'),
            ),
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.description('Unix timestamp in seconds.'),
            ),
          ]),
          v.description('Timestamp in RFC3339 format or Unix timestamp in seconds.'),
        ),
      ),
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
  .input(v.object({ skip_head: v.optional(v.string()) }))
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
  .input(v.object({ skip_head: v.optional(v.string()) }))
  .output(SnapshotOutputBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
