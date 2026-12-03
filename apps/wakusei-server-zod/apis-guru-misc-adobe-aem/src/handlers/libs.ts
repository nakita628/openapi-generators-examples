import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      authorizableId: z.string(),
      intermediatePath: z.string(),
      createUser: z.string().exactOptional(),
      createGroup: z.string().exactOptional(),
      'rep:password': z.string().exactOptional(),
      'profile/givenName': z.string().exactOptional(),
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
    z.object({
      keystorePassword: z.string(),
      keystorePasswordConfirm: z.string(),
      truststorePassword: z.string(),
      truststorePasswordConfirm: z.string(),
      httpsHostname: z.string(),
      httpsPort: z.string(),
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
    z.object({
      ':operation': z.string().exactOptional(),
      newPassword: z.string().exactOptional(),
      rePassword: z.string().exactOptional(),
      keyStoreType: z.string().exactOptional(),
      removeAlias: z.string().exactOptional(),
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
    z.object({
      ignoredeactivated: z.stringbool(),
      onlymodified: z.stringbool(),
      path: z.string(),
      cmd: z.string().default('activate'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
