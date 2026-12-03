import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      template_id: z.string(),
      marker: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    }),
  )
  .output(DocGenJobsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
