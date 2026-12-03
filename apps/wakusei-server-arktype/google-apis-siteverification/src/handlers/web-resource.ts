import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  SiteVerificationWebResourceListResponseSchema,
  SiteVerificationWebResourceResourceSchema,
} from '../components'

export const getWebResource = os
  .route({
    method: 'GET',
    path: '/webResource',
    tags: ['webResource'],
    description: 'Get the list of your verified websites and domains.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
    }),
  )
  .output(SiteVerificationWebResourceListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebResource = os
  .route({
    method: 'POST',
    path: '/webResource',
    tags: ['webResource'],
    description: 'Attempt verification of a website or domain.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      verificationMethod: type('string'),
      'id?': type('string').describe(
        'The string used to identify this site. This value should be used in the "id" portion of the REST URL for the Get, Update, and Delete operations.',
      ),
      'owners?': type('string[]').describe('The email addresses of all verified owners.'),
      'site?': type({
        'identifier?': type('string').describe(
          'The site identifier. If the type is set to SITE, the identifier is a URL. If the type is set to INET_DOMAIN, the site identifier is a domain name.',
        ),
        'type?': type('string').describe(
          'The site type. Can be SITE or INET_DOMAIN (domain name).',
        ),
      }).describe('The address and type of a site that is verified or will be verified.'),
    }),
  )
  .output(SiteVerificationWebResourceResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebResourceId = os
  .route({
    method: 'GET',
    path: '/webResource/{id}',
    tags: ['webResource'],
    description: 'Get the most current data for a website or domain.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      id: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
    }),
  )
  .output(SiteVerificationWebResourceResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWebResourceId = os
  .route({
    method: 'PUT',
    path: '/webResource/{id}',
    tags: ['webResource'],
    description: 'Modify the list of owners for your website or domain.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      id: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'owners?': type('string[]').describe('The email addresses of all verified owners.'),
      'site?': type({
        'identifier?': type('string').describe(
          'The site identifier. If the type is set to SITE, the identifier is a URL. If the type is set to INET_DOMAIN, the site identifier is a domain name.',
        ),
        'type?': type('string').describe(
          'The site type. Can be SITE or INET_DOMAIN (domain name).',
        ),
      }).describe('The address and type of a site that is verified or will be verified.'),
    }),
  )
  .output(SiteVerificationWebResourceResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWebResourceId = os
  .route({
    method: 'DELETE',
    path: '/webResource/{id}',
    tags: ['webResource'],
    description: 'Relinquish ownership of a website or domain.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      id: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchWebResourceId = os
  .route({
    method: 'PATCH',
    path: '/webResource/{id}',
    tags: ['webResource'],
    description:
      'Modify the list of owners for your website or domain. This method supports patch semantics.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      id: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'owners?': type('string[]').describe('The email addresses of all verified owners.'),
      'site?': type({
        'identifier?': type('string').describe(
          'The site identifier. If the type is set to SITE, the identifier is a URL. If the type is set to INET_DOMAIN, the site identifier is a domain name.',
        ),
        'type?': type('string').describe(
          'The site type. Can be SITE or INET_DOMAIN (domain name).',
        ),
      }).describe('The address and type of a site that is verified or will be verified.'),
    }),
  )
  .output(SiteVerificationWebResourceResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
