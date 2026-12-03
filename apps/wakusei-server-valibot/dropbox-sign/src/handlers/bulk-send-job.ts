import { os } from '@orpc/server'
import * as v from 'valibot'
import { BulkSendJobGetResponseSchema, BulkSendJobListResponseSchema } from '../components'

export const getBulkSendJobBulkSendJobId = os
  .route({
    method: 'GET',
    path: '/bulk_send_job/{bulk_send_job_id}',
    tags: ['Bulk Send Job'],
    summary: 'Get Bulk Send Job',
    description:
      'Returns the status of the BulkSendJob and its SignatureRequests specified by the `bulk_send_job_id` parameter.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      bulk_send_job_id: v.string(),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .output(BulkSendJobGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBulkSendJobList = os
  .route({
    method: 'GET',
    path: '/bulk_send_job/list',
    tags: ['Bulk Send Job'],
    summary: 'List Bulk Send Jobs',
    description: 'Returns a list of BulkSendJob that you can access.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .output(BulkSendJobListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
