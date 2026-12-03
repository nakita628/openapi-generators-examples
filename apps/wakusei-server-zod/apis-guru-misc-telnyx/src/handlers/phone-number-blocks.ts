import { os } from '@orpc/server'
import * as z from 'zod'
import {
  PaginationMetaSchema,
  PhoneNumberBlocksJobDeletePhoneNumberBlockRequestSchema,
  PhoneNumberBlocksJobSchema,
} from '../components'

export const getPhoneNumberBlocksJobs = os
  .route({
    method: 'GET',
    path: '/phone_number_blocks/jobs',
    tags: ['Number Blocks Background Jobs'],
    summary: 'Lists the phone number blocks jobs',
    successDescription: 'Successful response with a list of phone number blocks background jobs.',
  })
  .input(
    z.object({
      'filter[type]': z
        .literal('delete_phone_number_block')
        .meta({
          description: 'Identifies the type of the background job.',
          examples: ['delete_phone_number_block'],
        })
        .exactOptional(),
      'filter[status]': z
        .enum(['pending', 'in_progress', 'completed', 'failed'])
        .meta({
          description: 'Identifies the status of the background job.',
          examples: ['in_progress'],
        })
        .exactOptional(),
      'page[number]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(20)
        .exactOptional(),
      sort: z
        .literal('created_at')
        .meta({ examples: ['created_at'] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(PhoneNumberBlocksJobSchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPhoneNumberBlocksJobsDeletePhoneNumberBlock = os
  .route({
    method: 'POST',
    path: '/phone_number_blocks/jobs/delete_phone_number_block',
    tags: ['Number Blocks Background Jobs'],
    summary: 'Deletes all numbers associated with a phone number block',
    description:
      'Creates a new background job to delete all the phone numbers associated with the given block. We will only consider the phone number block as deleted after all phone numbers associated with it are removed, so multiple executions of this job may be necessary in case some of the phone numbers present errors during the deletion process.',
    successStatus: 202,
    successDescription: 'Phone number blocks job delete phone numbers requested.',
  })
  .input(PhoneNumberBlocksJobDeletePhoneNumberBlockRequestSchema)
  .output(z.object({ data: PhoneNumberBlocksJobSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPhoneNumberBlocksJobsId = os
  .route({
    method: 'GET',
    path: '/phone_number_blocks/jobs/{id}',
    tags: ['Number Blocks Background Jobs'],
    summary: 'Retrieves a phone number blocks job',
    successDescription: 'Phone number blocks job details.',
  })
  .input(z.object({ id: z.string() }))
  .output(z.object({ data: PhoneNumberBlocksJobSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
