import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      bulk_send_job_id: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(BulkSendJobListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
