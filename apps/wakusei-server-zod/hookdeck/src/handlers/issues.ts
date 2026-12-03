import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AttemptErrorCodesSchema,
  IssueCountSchema,
  IssueSchema,
  IssueWithDataPaginatedResultSchema,
  IssueWithDataSchema,
  OperatorsSchema,
} from '../components'

export const getIssues = os
  .route({
    method: 'GET',
    path: '/issues',
    tags: ['Issues'],
    summary: 'Get issues',
    successDescription: 'List of issues',
  })
  .input(
    z.object({
      id: z
        .union([
          z
            .string()
            .max(255)
            .meta({ examples: ['iss_YXKv5OdJXCiVwkPhGy'] }),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .max(255)
                .meta({ examples: ['iss_YXKv5OdJXCiVwkPhGy'] }),
            ),
          ),
        ])
        .meta({ description: 'Filter by Issue IDs' })
        .exactOptional(),
      issue_trigger_id: z
        .union([
          z
            .string()
            .max(255)
            .meta({ description: 'Issue trigger ID', examples: ['it_BXKv5OdJXCiVwkPhGy'] }),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .max(255)
                .meta({ description: 'Issue trigger ID', examples: ['it_BXKv5OdJXCiVwkPhGy'] }),
            ),
          ),
        ])
        .meta({ description: 'Filter by Issue trigger IDs' })
        .exactOptional(),
      type: z
        .union([
          z
            .enum(['delivery', 'transformation', 'backpressure'])
            .meta({ description: 'Issue type', examples: ['delivery'] }),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .enum(['delivery', 'transformation', 'backpressure'])
                .meta({ description: 'Issue type', examples: ['delivery'] }),
            ),
          ),
        ])
        .meta({ description: 'Filter by Issue types' })
        .exactOptional(),
      status: z
        .union([
          z
            .enum(['OPENED', 'IGNORED', 'ACKNOWLEDGED', 'RESOLVED'])
            .meta({ description: 'Issue status', examples: ['OPENED'] }),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .enum(['OPENED', 'IGNORED', 'ACKNOWLEDGED', 'RESOLVED'])
                .meta({ description: 'Issue status', examples: ['OPENED'] }),
            ),
          ),
        ])
        .meta({ description: 'Filter by Issue statuses' })
        .exactOptional(),
      merged_with: z
        .union([
          z.string().meta({ description: 'Issue ID', examples: ['iss_AXKv3OdJXCiKlkPhDz'] }),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.string().meta({ description: 'Issue ID', examples: ['iss_AXKv3OdJXCiKlkPhDz'] }),
            ),
          ),
        ])
        .meta({ description: 'Filter by Merged Issue IDs' })
        .exactOptional(),
      aggregation_keys: z
        .strictObject({
          webhook_id: z
            .union([
              z.string(),
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              ),
            ])
            .exactOptional(),
          response_status: z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              ),
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.float32(),
                  ),
                ),
              ),
            ])
            .exactOptional(),
          error_code: z
            .union([
              AttemptErrorCodesSchema,
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(AttemptErrorCodesSchema),
              ),
            ])
            .exactOptional(),
        })
        .meta({ description: 'Filter by aggregation keys' })
        .exactOptional(),
      created_at: z
        .union([z.iso.datetime({ offset: true }).nullable(), OperatorsSchema])
        .meta({ description: 'Filter by created dates' })
        .exactOptional(),
      first_seen_at: z
        .union([z.iso.datetime({ offset: true }).nullable(), OperatorsSchema])
        .meta({ description: 'Filter by first seen dates' })
        .exactOptional(),
      last_seen_at: z
        .union([z.iso.datetime({ offset: true }).nullable(), OperatorsSchema])
        .meta({ description: 'Filter by last seen dates' })
        .exactOptional(),
      dismissed_at: z
        .union([z.iso.datetime({ offset: true }).nullable(), OperatorsSchema])
        .meta({ description: 'Filter by dismissed dates' })
        .exactOptional(),
      order_by: z
        .union([
          z.enum(['created_at', 'first_seen_at', 'last_seen_at', 'opened_at', 'status']),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['created_at', 'first_seen_at', 'last_seen_at', 'opened_at', 'status']))
              .length(2),
          ),
        ])
        .meta({ description: 'Sort key(s)' })
        .exactOptional(),
      dir: z
        .union([
          z.enum(['asc', 'desc']),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['asc', 'desc'])).length(2),
          ),
        ])
        .meta({ description: 'Sort direction(s)' })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(255),
        )
        .meta({ description: 'Result set size' })
        .exactOptional(),
      next: z
        .string()
        .max(255)
        .meta({ description: 'The ID to provide in the query to get the next set of results' })
        .exactOptional(),
      prev: z
        .string()
        .max(255)
        .meta({ description: 'The ID to provide in the query to get the previous set of results' })
        .exactOptional(),
    }),
  )
  .output(IssueWithDataPaginatedResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIssuesCount = os
  .route({
    method: 'GET',
    path: '/issues/count',
    tags: ['Issues'],
    summary: 'Get the number of issues',
    successDescription: 'Issue count',
  })
  .input(
    z.object({
      id: z
        .union([
          z
            .string()
            .max(255)
            .meta({ examples: ['iss_YXKv5OdJXCiVwkPhGy'] }),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .max(255)
                .meta({ examples: ['iss_YXKv5OdJXCiVwkPhGy'] }),
            ),
          ),
        ])
        .meta({ description: 'Filter by Issue IDs' })
        .exactOptional(),
      issue_trigger_id: z
        .union([
          z
            .string()
            .max(255)
            .meta({ description: 'Issue trigger ID', examples: ['it_BXKv5OdJXCiVwkPhGy'] }),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .max(255)
                .meta({ description: 'Issue trigger ID', examples: ['it_BXKv5OdJXCiVwkPhGy'] }),
            ),
          ),
        ])
        .meta({ description: 'Filter by Issue trigger IDs' })
        .exactOptional(),
      type: z
        .union([
          z
            .enum(['delivery', 'transformation', 'backpressure'])
            .meta({ description: 'Issue type', examples: ['delivery'] }),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .enum(['delivery', 'transformation', 'backpressure'])
                .meta({ description: 'Issue type', examples: ['delivery'] }),
            ),
          ),
        ])
        .meta({ description: 'Filter by Issue types' })
        .exactOptional(),
      status: z
        .union([
          z
            .enum(['OPENED', 'IGNORED', 'ACKNOWLEDGED', 'RESOLVED'])
            .meta({ description: 'Issue status', examples: ['OPENED'] }),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .enum(['OPENED', 'IGNORED', 'ACKNOWLEDGED', 'RESOLVED'])
                .meta({ description: 'Issue status', examples: ['OPENED'] }),
            ),
          ),
        ])
        .meta({ description: 'Filter by Issue statuses' })
        .exactOptional(),
      merged_with: z
        .union([
          z.string().meta({ description: 'Issue ID', examples: ['iss_AXKv3OdJXCiKlkPhDz'] }),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.string().meta({ description: 'Issue ID', examples: ['iss_AXKv3OdJXCiKlkPhDz'] }),
            ),
          ),
        ])
        .meta({ description: 'Filter by Merged Issue IDs' })
        .exactOptional(),
      aggregation_keys: z
        .strictObject({
          webhook_id: z
            .union([
              z.string(),
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              ),
            ])
            .exactOptional(),
          response_status: z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              ),
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.float32(),
                  ),
                ),
              ),
            ])
            .exactOptional(),
          error_code: z
            .union([
              AttemptErrorCodesSchema,
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(AttemptErrorCodesSchema),
              ),
            ])
            .exactOptional(),
        })
        .meta({ description: 'Filter by aggregation keys' })
        .exactOptional(),
      created_at: z
        .union([z.iso.datetime({ offset: true }).nullable(), OperatorsSchema])
        .meta({ description: 'Filter by created dates' })
        .exactOptional(),
      first_seen_at: z
        .union([z.iso.datetime({ offset: true }).nullable(), OperatorsSchema])
        .meta({ description: 'Filter by first seen dates' })
        .exactOptional(),
      last_seen_at: z
        .union([z.iso.datetime({ offset: true }).nullable(), OperatorsSchema])
        .meta({ description: 'Filter by last seen dates' })
        .exactOptional(),
      dismissed_at: z
        .union([z.iso.datetime({ offset: true }).nullable(), OperatorsSchema])
        .meta({ description: 'Filter by dismissed dates' })
        .exactOptional(),
      order_by: z
        .union([
          z.enum(['created_at', 'first_seen_at', 'last_seen_at', 'opened_at', 'status']),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['created_at', 'first_seen_at', 'last_seen_at', 'opened_at', 'status']))
              .length(2),
          ),
        ])
        .meta({ description: 'Sort key(s)' })
        .exactOptional(),
      dir: z
        .union([
          z.enum(['asc', 'desc']),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['asc', 'desc'])).length(2),
          ),
        ])
        .meta({ description: 'Sort direction(s)' })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(255),
        )
        .meta({ description: 'Result set size' })
        .exactOptional(),
      next: z
        .string()
        .max(255)
        .meta({ description: 'The ID to provide in the query to get the next set of results' })
        .exactOptional(),
      prev: z
        .string()
        .max(255)
        .meta({ description: 'The ID to provide in the query to get the previous set of results' })
        .exactOptional(),
    }),
  )
  .output(IssueCountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIssuesId = os
  .route({
    method: 'GET',
    path: '/issues/{id}',
    tags: ['Issues'],
    summary: 'Get a single issue',
    successDescription: 'A single issue',
  })
  .input(z.object({ id: z.string().meta({ description: 'Issue ID' }) }))
  .output(IssueWithDataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIssuesId = os
  .route({
    method: 'PUT',
    path: '/issues/{id}',
    tags: ['Issues'],
    summary: 'Update issue',
    successDescription: 'Updated issue',
  })
  .input(
    z.object({
      id: z.string().meta({ description: 'Issue ID' }),
      status: z
        .enum(['OPENED', 'IGNORED', 'ACKNOWLEDGED', 'RESOLVED'])
        .meta({ description: 'New status' }),
    }),
  )
  .output(IssueSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIssuesId = os
  .route({
    method: 'DELETE',
    path: '/issues/{id}',
    tags: ['Issues'],
    summary: 'Dismiss an issue',
    successDescription: 'Dismissed issue',
  })
  .input(z.object({ id: z.string().meta({ description: 'Issue ID' }) }))
  .output(IssueSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
