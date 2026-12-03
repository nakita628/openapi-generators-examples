import { os } from '@orpc/server'
import * as v from 'valibot'
import { SubmissionSchema } from '../components'

export const getFormsFormIdSubmissions = os
  .route({
    method: 'GET',
    path: '/forms/{form_id}/submissions',
    tags: ['submission'],
    summary: "List a form's submissions",
  })
  .input(
    v.object({
      form_id: v.string(),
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
