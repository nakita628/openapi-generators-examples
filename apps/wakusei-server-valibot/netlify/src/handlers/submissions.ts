import { os } from '@orpc/server'
import * as v from 'valibot'
import { SubmissionSchema } from '../components'

export const getSubmissionsSubmissionId = os
  .route({
    method: 'GET',
    path: '/submissions/{submission_id}',
    tags: ['submission'],
    summary: 'Get a form submission',
  })
  .input(
    v.object({
      submission_id: v.string(),
      query: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(v.array(SubmissionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSubmissionsSubmissionId = os
  .route({
    method: 'DELETE',
    path: '/submissions/{submission_id}',
    tags: ['submission'],
    summary: 'Delete a form submission',
    successStatus: 204,
    successDescription: 'Deleted',
  })
  .input(v.object({ submission_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
