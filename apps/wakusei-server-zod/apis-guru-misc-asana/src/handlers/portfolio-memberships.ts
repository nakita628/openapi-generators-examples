import { os } from '@orpc/server'
import * as z from 'zod'
import { PortfolioMembershipCompactSchema } from '../components'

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
    z.object({
      portfolio: z.string().exactOptional(),
      workspace: z.string().exactOptional(),
      user: z.string().exactOptional(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z.string().exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(PortfolioMembershipCompactSchema).exactOptional() }))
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
    z.object({
      portfolio_membership_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: PortfolioMembershipCompactSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
