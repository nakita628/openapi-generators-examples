import { os } from '@orpc/server'
import * as v from 'valibot'
import { DocGenJobsSchema } from '../components'

export const getDocgenTemplateJobsTemplateId = os
  .route({
    method: 'GET',
    path: '/docgen_template_jobs/{template_id}',
    tags: ['Box Doc Gen templates'],
    summary: 'Get list of all Box Doc Gen jobs for template',
    description: 'Lists the users jobs which use this template.',
    successDescription: 'A single Box Doc Gen template.',
  })
  .input(
    v.object({
      template_id: v.string(),
      marker: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.maxValue(1000n),
        ),
      ),
    }),
  )
  .output(DocGenJobsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
