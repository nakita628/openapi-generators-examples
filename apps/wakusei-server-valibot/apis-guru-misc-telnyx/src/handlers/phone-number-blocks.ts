import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      'filter[type]': v.optional(
        v.pipe(
          v.literal('delete_phone_number_block'),
          v.description('Identifies the type of the background job.'),
          v.metadata({ examples: ['delete_phone_number_block'] }),
        ),
      ),
      'filter[status]': v.optional(
        v.pipe(
          v.picklist(['pending', 'in_progress', 'completed', 'failed']),
          v.description('Identifies the status of the background job.'),
          v.metadata({ examples: ['in_progress'] }),
        ),
      ),
      'page[number]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      'page[size]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      sort: v.optional(v.pipe(v.literal('created_at'), v.metadata({ examples: ['created_at'] }))),
    }),
  )
  .output(
    v.partial(v.object({ data: v.array(PhoneNumberBlocksJobSchema), meta: PaginationMetaSchema })),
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
  .output(v.partial(v.object({ data: PhoneNumberBlocksJobSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPhoneNumberBlocksJobsId = os
  .route({
    method: 'GET',
    path: '/phone_number_blocks/jobs/{id}',
    tags: ['Number Blocks Background Jobs'],
    summary: 'Retrieves a phone number blocks job',
    successDescription: 'Phone number blocks job details.',
  })
  .input(v.object({ id: v.string() }))
  .output(v.partial(v.object({ data: PhoneNumberBlocksJobSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
