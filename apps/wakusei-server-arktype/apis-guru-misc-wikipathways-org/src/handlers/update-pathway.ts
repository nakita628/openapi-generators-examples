import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      pwId: type('string'),
      description: type('string'),
      gpml: type('string'),
      revision: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      auth: type('string'),
      username: type('string'),
      'format?': type("'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
