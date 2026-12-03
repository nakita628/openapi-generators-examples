import { os } from '@orpc/server'
import { type } from 'arktype'
import { DeprecatedPortfolioMembershipCompactSchema, NextPageSchema } from '../components'

export const getPortfolioMemberships = os
  .route({
    method: 'GET',
    path: '/portfolio_memberships',
    tags: ['Portfolio memberships'],
    summary: 'Get multiple portfolio memberships',
    description:
      'Returns a list of portfolio memberships in compact representation. You must specify `portfolio`, `portfolio` and `user`, or `workspace` and `user`.',
    successDescription: 'Successfully retrieved portfolio memberships.',
  })
  .input(
    type({
      'portfolio?': type('string'),
      'workspace?': type('string'),
      'user?': type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': type('string'),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'access_level' | 'offset' | 'path' | 'portfolio' | 'portfolio.name' | 'portfolio.resource_subtype' | 'uri' | 'user' | 'user.name'",
          ).array(),
        ),
      ),
    }),
  )
  .output(
    type({
      'data?': type(DeprecatedPortfolioMembershipCompactSchema).array(),
      'next_page?': NextPageSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPortfolioMembershipsPortfolioMembershipGid = os
  .route({
    method: 'GET',
    path: '/portfolio_memberships/{portfolio_membership_gid}',
    tags: ['Portfolio memberships'],
    summary: 'Get a portfolio membership',
    description: 'Returns the complete portfolio record for a single portfolio membership.',
    successDescription: 'Successfully retrieved the requested portfolio membership.',
  })
  .input(
    type({
      portfolio_membership_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'access_level' | 'portfolio' | 'portfolio.name' | 'portfolio.resource_subtype' | 'user' | 'user.name'",
          ).array(),
        ),
      ),
    }),
  )
  .output(type({ 'data?': DeprecatedPortfolioMembershipCompactSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
