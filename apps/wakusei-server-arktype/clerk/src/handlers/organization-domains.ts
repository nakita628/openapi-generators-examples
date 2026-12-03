import { os } from '@orpc/server'
import { type } from 'arktype'
import { OrganizationDomainsSchema } from '../components'

export const getOrganizationDomains = os
  .route({
    method: 'GET',
    path: '/organization_domains',
    tags: ['Organization Domains'],
    summary: 'List all organization domains',
    description:
      'Retrieves a list of all organization domains within the current instance.\nThis endpoint can be used to list all domains across all organizations\nor filter domains by organization, verification status, enrollment mode, or search query.\n\nThe response includes pagination information and details about each domain\nincluding its verification status, enrollment mode, and associated counts.\n',
    successDescription: 'A list of organization domains',
  })
  .input(
    type({
      'organization_id?': type('string'),
      'verified?': type("'true' | 'false'"),
      'enrollment_mode?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'manual_invitation' | 'automatic_invitation' | 'automatic_suggestion' | 'enterprise_sso' | '-manual_invitation' | '-automatic_invitation' | '-automatic_suggestion' | '-enterprise_sso'",
          ).array(),
        ),
      ),
      'query?': type('string'),
      'domains?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'order_by?': type('string'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
    }),
  )
  .output(OrganizationDomainsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
