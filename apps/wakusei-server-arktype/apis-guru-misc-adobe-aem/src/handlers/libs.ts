import { os } from '@orpc/server'
import { type } from 'arktype'
import { TruststoreInfoSchema } from '../components'

export const getLibsGraniteCoreContentLoginHtml = os
  .route({ method: 'GET', path: '/libs/granite/core/content/login.html', tags: ['cq'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLibsGraniteSecurityPostAuthorizables = os
  .route({
    method: 'POST',
    path: '/libs/granite/security/post/authorizables',
    tags: ['sling'],
    successStatus: 201,
  })
  .input(
    type({
      authorizableId: type('string'),
      intermediatePath: type('string'),
      'createUser?': type('string'),
      'createGroup?': type('string'),
      'rep:password?': type('string'),
      'profile/givenName?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLibsGraniteSecurityPostSslSetupHtml = os
  .route({
    method: 'POST',
    path: '/libs/granite/security/post/sslSetup.html',
    tags: ['granite'],
    successStatus: 201,
  })
  .input(
    type({
      keystorePassword: type('string'),
      keystorePasswordConfirm: type('string'),
      truststorePassword: type('string'),
      truststorePasswordConfirm: type('string'),
      httpsHostname: type('string'),
      httpsPort: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLibsGraniteSecurityPostTruststore = os
  .route({
    method: 'POST',
    path: '/libs/granite/security/post/truststore',
    tags: ['sling'],
    successStatus: 201,
  })
  .input(
    type({
      ':operation?': type('string'),
      'newPassword?': type('string'),
      'rePassword?': type('string'),
      'keyStoreType?': type('string'),
      'removeAlias?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLibsGraniteSecurityTruststoreJson = os
  .route({
    method: 'GET',
    path: '/libs/granite/security/truststore.json',
    tags: ['sling'],
    successDescription: 'Retrieved AEM Truststore info',
  })
  .output(TruststoreInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLibsReplicationTreeactivationHtml = os
  .route({
    method: 'POST',
    path: '/libs/replication/treeactivation.html',
    tags: ['sling'],
    successStatus: 201,
  })
  .input(
    type({
      ignoredeactivated: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      onlymodified: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      path: type('string'),
      cmd: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
