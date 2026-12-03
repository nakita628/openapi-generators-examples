import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      bulk_send_job_id: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(20)
        .exactOptional(),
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
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(20)
        .exactOptional(),
    }),
  )
  .output(BulkSendJobListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
