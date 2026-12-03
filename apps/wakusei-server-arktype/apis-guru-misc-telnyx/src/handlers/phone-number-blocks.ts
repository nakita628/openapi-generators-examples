import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'filter[type]?': type("'delete_phone_number_block'").describe(
        'Identifies the type of the background job.',
      ),
      'filter[status]?': type("'pending' | 'in_progress' | 'completed' | 'failed'").describe(
        'Identifies the status of the background job.',
      ),
      'page[number]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page[size]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'sort?': type("'created_at'"),
    }),
  )
  .output(
    type({ 'data?': type(PhoneNumberBlocksJobSchema).array(), 'meta?': PaginationMetaSchema }),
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
  .output(type({ 'data?': PhoneNumberBlocksJobSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPhoneNumberBlocksJobsId = os
  .route({
    method: 'GET',
    path: '/phone_number_blocks/jobs/{id}',
    tags: ['Number Blocks Background Jobs'],
    summary: 'Retrieves a phone number blocks job',
    successDescription: 'Phone number blocks job details.',
  })
  .input(type({ id: type('string') }))
  .output(type({ 'data?': PhoneNumberBlocksJobSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
