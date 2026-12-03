import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListDashboardsResponseSchema } from '../components'

export const getDashboardsProjectId = os
  .route({
    method: 'GET',
    path: '/dashboards#projectId',
    description: 'Retrieves a paginated list of dashboards for an IoT SiteWise Monitor project.',
    successDescription: 'Success',
  })
  .input(
    type({
      projectId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      'nextToken?': type('string')
        .and(/[A-Za-z0-9+\/=]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    }),
  )
  .output(ListDashboardsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
