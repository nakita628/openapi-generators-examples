import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetOrgStackRegions200ResponseSchema } from '../components'

export const getOrgStackRegions = os
  .route({ method: 'GET', path: '/org-stack-regions', tags: ['org-stack-regions'] })
  .input(
    type({
      'orgId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'regionSlugOrId?': type('string'),
    }),
  )
  .output(GetOrgStackRegions200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
