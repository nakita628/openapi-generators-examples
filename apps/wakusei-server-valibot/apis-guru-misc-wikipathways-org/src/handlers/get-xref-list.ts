import { os } from '@orpc/server'
import * as v from 'valibot'

export const getGetXrefList = os
  .route({
    method: 'GET',
    path: '/getXrefList',
    tags: ['Download', 'All functions'],
    description: 'getXrefList',
    successDescription: 'everything ok',
  })
  .input(
    v.object({
      pwId: v.string(),
      code: v.string(),
      format: v.optional(
        v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
