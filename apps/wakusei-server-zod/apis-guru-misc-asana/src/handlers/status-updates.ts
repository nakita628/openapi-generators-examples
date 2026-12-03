import { os } from '@orpc/server'
import * as z from 'zod'
import {
  EmptyResponseSchema,
  StatusUpdateCompactSchema,
  StatusUpdateRequestSchema,
  StatusUpdateResponseSchema,
} from '../components'

export const getStatusUpdates = os
  .route({
    method: 'GET',
    path: '/status_updates',
    tags: ['Status updates'],
    summary: 'Get status updates from an object',
    description: 'Returns the compact status update records for all updates on the object.',
    successDescription: "Successfully retrieved the specified object's status updates.",
  })
  .input(
    z.object({
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z.string().exactOptional(),
      parent: z.string(),
      created_since: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(StatusUpdateCompactSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStatusUpdates = os
  .route({
    method: 'POST',
    path: '/status_updates',
    tags: ['Status updates'],
    summary: 'Create a status update',
    description:
      'Creates a new status update on an object.\nReturns the full record of the newly created status update.',
    successStatus: 201,
    successDescription: 'Successfully created a new status update.',
  })
  .input(
    z.object({
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z.string().exactOptional(),
      data: StatusUpdateRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: StatusUpdateResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatusUpdatesStatusGid = os
  .route({
    method: 'GET',
    path: '/status_updates/{status_gid}',
    tags: ['Status updates'],
    summary: 'Get a status update',
    description: 'Returns the complete record for a single status update.',
    successDescription: "Successfully retrieved the specified object's status updates.",
  })
  .input(
    z.object({
      status_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: StatusUpdateResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStatusUpdatesStatusGid = os
  .route({
    method: 'DELETE',
    path: '/status_updates/{status_gid}',
    tags: ['Status updates'],
    summary: 'Delete a status update',
    description: 'Deletes a specific, existing status update.\n\nReturns an empty data record.',
    successDescription: 'Successfully deleted the specified status.',
  })
  .input(
    z.object({
      status_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
