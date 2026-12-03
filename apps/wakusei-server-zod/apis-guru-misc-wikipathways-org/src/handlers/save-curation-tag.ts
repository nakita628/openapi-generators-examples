import { os } from '@orpc/server'
import * as z from 'zod'

export const getSaveCurationTag = os
  .route({
    method: 'GET',
    path: '/saveCurationTag',
    tags: ['All functions', 'Write (create/update/delete)', 'Curation tags'],
    description: 'saveCurationTag',
    successDescription: 'everything ok',
  })
  .input(
    z.object({
      pwId: z.string(),
      tagName: z.string(),
      text: z.string(),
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
