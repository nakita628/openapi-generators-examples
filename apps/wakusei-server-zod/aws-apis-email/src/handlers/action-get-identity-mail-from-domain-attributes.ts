import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      Identities: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(IdentitySchema),
      ),
      Action: z.literal('GetIdentityMailFromDomainAttributes'),
      Version: z.literal('2010-12-01'),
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
    z.object({
      Action: z.literal('GetIdentityMailFromDomainAttributes'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
