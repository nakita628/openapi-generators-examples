import { os } from '@orpc/server'
import * as z from 'zod'

export const getUpdatePathway = os
  .route({
    method: 'GET',
    path: '/updatePathway',
    tags: ['Write (create/update/delete)', 'All functions'],
    description:
      'updatePathwayUpdate a pathway on the wiki with the given GPML code.<br>Note: To create/modify pathways via the web service, you need to have an account with web service write permissions. Please contact us to request write access for the web service.',
    successDescription: 'everything ok',
  })
  .input(
    z.object({
      pwId: z.string(),
      description: z.string(),
      gpml: z.string(),
      revision: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      auth: z.string(),
      username: z.string(),
      format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
