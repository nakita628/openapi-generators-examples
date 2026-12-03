import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      pwId: type('string'),
      'format?': type("'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
