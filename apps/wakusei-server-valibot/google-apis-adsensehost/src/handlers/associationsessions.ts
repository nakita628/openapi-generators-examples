import { os } from '@orpc/server'
import * as v from 'valibot'
import { AssociationSessionSchema } from '../components'

export const getAssociationsessionsStart = os
  .route({
    method: 'GET',
    path: '/associationsessions/start',
    tags: ['associationsessions'],
    description:
      'Create an association session for initiating an association with an AdSense user.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      alt: v.optional(v.picklist(['csv', 'json'])),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
      productCode: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['AFC', 'AFG', 'AFMC', 'AFS', 'AFV'])),
      ),
      websiteUrl: v.string(),
      callbackUrl: v.optional(v.string()),
      userLocale: v.optional(v.string()),
      websiteLocale: v.optional(v.string()),
    }),
  )
  .output(AssociationSessionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssociationsessionsVerify = os
  .route({
    method: 'GET',
    path: '/associationsessions/verify',
    tags: ['associationsessions'],
    description:
      'Verify an association session after the association callback returns from AdSense signup.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      alt: v.optional(v.picklist(['csv', 'json'])),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
      token: v.string(),
    }),
  )
  .output(AssociationSessionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
