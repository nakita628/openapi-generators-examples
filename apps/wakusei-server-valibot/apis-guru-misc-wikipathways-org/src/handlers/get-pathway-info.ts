import { os } from '@orpc/server'
import * as v from 'valibot'

export const getGetPathwayInfo = os
  .route({
    method: 'GET',
    path: '/getPathwayInfo',
    tags: ['Pathway information', 'All functions'],
    description:
      'getPathwayInfoGet some general info about the pathway, such as the name, species, without downloading the GPML.',
    successDescription: 'everything ok',
  })
  .input(
    v.object({
      pwId: v.string(),
      format: v.optional(
        v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
