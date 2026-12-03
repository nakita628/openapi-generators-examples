import { os } from '@orpc/server'
import * as z from 'zod'
import { SubmissionSchema } from '../components'

export const getFormsFormIdSubmissions = os
  .route({
    method: 'GET',
    path: '/forms/{form_id}/submissions',
    tags: ['submission'],
    summary: "List a form's submissions",
  })
  .input(
    z.object({
      form_id: z.string(),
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
