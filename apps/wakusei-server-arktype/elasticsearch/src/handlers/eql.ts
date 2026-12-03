import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  EqlTypesEqlSearchResponseBaseSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  TypesEpochTimeUnitMillisSchema,
  TypesIdSchema,
} from '../components'

export const getEqlSearchId = os
  .route({
    method: 'GET',
    path: '/_eql/search/{id}',
    tags: ['eql'],
    summary: 'Get async EQL search results',
    description:
      'Get the current status and available results for an async EQL search or a stored synchronous EQL search.',
  })
  .input(
    type({
      id: TypesIdSchema,
      'keep_alive?': TypesDurationSchema,
      'wait_for_completion_timeout?': TypesDurationSchema,
    }),
  )
  .output(EqlTypesEqlSearchResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEqlSearchId = os
  .route({
    method: 'DELETE',
    path: '/_eql/search/{id}',
    tags: ['eql'],
    summary: 'Delete an async EQL search',
    description:
      'Delete an async EQL search or a stored synchronous EQL search.\nThe API also deletes results for the search.\n\n## Required authorization\n\n* Cluster privileges: `cancel_task`\n',
  })
  .input(type({ id: TypesIdSchema }))
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEqlSearchStatusId = os
  .route({
    method: 'GET',
    path: '/_eql/search/status/{id}',
    tags: ['eql'],
    summary: 'Get the async EQL status',
    description:
      'Get the current status for an async EQL search or a stored synchronous EQL search without returning results.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
  })
  .input(type({ id: TypesIdSchema }))
  .output(
    type({
      id: TypesIdSchema.describe('Identifier for the search.'),
      is_partial: type('boolean').describe(
        'If true, the search request is still executing. If false, the search is completed.',
      ),
      is_running: type('boolean').describe(
        'If true, the response does not contain complete search results. This could be because either the search is still running (is_running status is false), or because it is already completed (is_running status is true) and results are partial due to failures or timeouts.',
      ),
      'start_time_in_millis?': TypesEpochTimeUnitMillisSchema.describe(
        'For a running search shows a timestamp when the eql search started, in milliseconds since the Unix epoch.',
      ),
      'expiration_time_in_millis?': TypesEpochTimeUnitMillisSchema.describe(
        'Shows a timestamp when the eql search will be expired, in milliseconds since the Unix epoch. When this time is reached, the search and its results are deleted, even if the search is still ongoing.',
      ),
      'completion_status?': type('number').describe(
        'For a completed search shows the http status code of the completed search.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
