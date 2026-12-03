import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionListIdentities = os
  .route({
    method: 'GET',
    path: '/#Action=ListIdentities',
    description:
      '<p>Returns a list containing all of the identities (email addresses and domains) for your AWS account in the current AWS Region, regardless of verification status.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'IdentityType?': type("'EmailAddress' | 'Domain'"),
      'NextToken?': type('string'),
      'MaxItems?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      Action: type("'ListIdentities'"),
      Version: type("'2010-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionListIdentities = os
  .route({
    method: 'POST',
    path: '/#Action=ListIdentities',
    description:
      '<p>Returns a list containing all of the identities (email addresses and domains) for your AWS account in the current AWS Region, regardless of verification status.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxItems?': type('string'),
      'NextToken?': type('string'),
      Action: type("'ListIdentities'"),
      Version: type("'2010-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
