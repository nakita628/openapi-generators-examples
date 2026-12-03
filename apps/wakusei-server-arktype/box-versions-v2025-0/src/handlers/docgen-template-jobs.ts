import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      template_id: type('string'),
      'marker?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    }),
  )
  .output(DocGenJobsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
