import { os } from '@orpc/server'
import * as z from 'zod'
import { SubmissionSchema } from '../components'

export const getSubmissionsSubmissionId = os
  .route({
    method: 'GET',
    path: '/submissions/{submission_id}',
    tags: ['submission'],
    summary: 'Get a form submission',
  })
  .input(
    z.object({
      submission_id: z.string(),
      query: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(SubmissionSchema))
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
  .input(z.object({ submission_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
