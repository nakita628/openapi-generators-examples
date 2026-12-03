import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'alt?': type("'csv' | 'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      productCode: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'AFC' | 'AFG' | 'AFMC' | 'AFS' | 'AFV'").array(),
      ),
      websiteUrl: type('string'),
      'callbackUrl?': type('string'),
      'userLocale?': type('string'),
      'websiteLocale?': type('string'),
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
    type({
      'alt?': type("'csv' | 'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      token: type('string'),
    }),
  )
  .output(AssociationSessionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
