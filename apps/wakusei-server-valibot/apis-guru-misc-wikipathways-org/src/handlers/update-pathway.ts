import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      pwId: v.string(),
      description: v.string(),
      gpml: v.string(),
      revision: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      auth: v.string(),
      username: v.string(),
      format: v.optional(
        v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
