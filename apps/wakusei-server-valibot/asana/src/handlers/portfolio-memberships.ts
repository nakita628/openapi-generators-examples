import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      portfolio: v.optional(v.string()),
      workspace: v.optional(v.string()),
      user: v.optional(v.string()),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      offset: v.optional(v.string()),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'access_level',
              'offset',
              'path',
              'portfolio',
              'portfolio.name',
              'portfolio.resource_subtype',
              'uri',
              'user',
              'user.name',
            ]),
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        data: v.array(DeprecatedPortfolioMembershipCompactSchema),
        next_page: NextPageSchema,
      }),
    ),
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
    v.object({
      portfolio_membership_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'access_level',
              'portfolio',
              'portfolio.name',
              'portfolio.resource_subtype',
              'user',
              'user.name',
            ]),
          ),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: DeprecatedPortfolioMembershipCompactSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
