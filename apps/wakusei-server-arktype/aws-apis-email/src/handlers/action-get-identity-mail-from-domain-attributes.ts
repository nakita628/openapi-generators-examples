import { os } from '@orpc/server'
import { type } from 'arktype'
import { IdentitySchema } from '../components'

export const getActionGetIdentityMailFromDomainAttributes = os
  .route({
    method: 'GET',
    path: '/#Action=GetIdentityMailFromDomainAttributes',
    description:
      '<p>Returns the custom MAIL FROM attributes for a list of identities (email addresses : domains).</p> <p>This operation is throttled at one request per second and can only get custom MAIL FROM attributes for up to 100 identities at a time.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      Identities: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(IdentitySchema).array(),
      ),
      Action: type("'GetIdentityMailFromDomainAttributes'"),
      Version: type("'2010-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetIdentityMailFromDomainAttributes = os
  .route({
    method: 'POST',
    path: '/#Action=GetIdentityMailFromDomainAttributes',
    description:
      '<p>Returns the custom MAIL FROM attributes for a list of identities (email addresses : domains).</p> <p>This operation is throttled at one request per second and can only get custom MAIL FROM attributes for up to 100 identities at a time.</p>',
    successDescription: 'Success',
  })
  .input(
    type({ Action: type("'GetIdentityMailFromDomainAttributes'"), Version: type("'2010-12-01'") }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
