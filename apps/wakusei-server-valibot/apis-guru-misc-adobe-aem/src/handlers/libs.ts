import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      authorizableId: v.string(),
      intermediatePath: v.string(),
      createUser: v.optional(v.string()),
      createGroup: v.optional(v.string()),
      'rep:password': v.optional(v.string()),
      'profile/givenName': v.optional(v.string()),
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
    v.object({
      keystorePassword: v.string(),
      keystorePasswordConfirm: v.string(),
      truststorePassword: v.string(),
      truststorePasswordConfirm: v.string(),
      httpsHostname: v.string(),
      httpsPort: v.string(),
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
    v.object({
      ':operation': v.optional(v.string()),
      newPassword: v.optional(v.string()),
      rePassword: v.optional(v.string()),
      keyStoreType: v.optional(v.string()),
      removeAlias: v.optional(v.string()),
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
    v.object({
      ignoredeactivated: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      onlymodified: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      path: v.string(),
      cmd: v.optional(v.string(), 'activate'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
