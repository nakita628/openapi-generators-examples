import { os } from '@orpc/server'
import * as z from 'zod'
import { BundleInfoSchema } from '../components'

export const postSystemConsoleBundlesName = os
  .route({
    method: 'POST',
    path: '/system/console/bundles/{name}',
    tags: ['console'],
    successStatus: 201,
  })
  .input(z.object({ name: z.string(), action: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSystemConsoleBundlesNameJson = os
  .route({
    method: 'GET',
    path: '/system/console/bundles/{name}.json',
    tags: ['console'],
    successDescription: 'Retrieved bundle info',
  })
  .input(z.object({ name: z.string() }))
  .output(BundleInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSystemConsoleConfigMgr = os
  .route({ method: 'GET', path: '/system/console/configMgr', tags: ['console'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSystemConsoleConfigMgrComAdobeGraniteAuthSamlSamlAuthenticationHandler = os
  .route({
    method: 'POST',
    path: '/system/console/configMgr/com.adobe.granite.auth.saml.SamlAuthenticationHandler',
    tags: ['console'],
    successDescription: 'Retrieved AEM SAML Configuration',
  })
  .input(
    z.object({
      post: z.stringbool().exactOptional(),
      apply: z.stringbool().exactOptional(),
      delete: z.stringbool().exactOptional(),
      action: z.string().exactOptional(),
      $location: z.string().exactOptional(),
      path: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      'service.ranking': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      idpUrl: z.string().exactOptional(),
      idpCertAlias: z.string().exactOptional(),
      idpHttpRedirect: z.stringbool().exactOptional(),
      serviceProviderEntityId: z.string().exactOptional(),
      assertionConsumerServiceURL: z.string().exactOptional(),
      spPrivateKeyAlias: z.string().exactOptional(),
      keyStorePassword: z.string().exactOptional(),
      defaultRedirectUrl: z.string().exactOptional(),
      userIDAttribute: z.string().exactOptional(),
      useEncryption: z.stringbool().exactOptional(),
      createUser: z.stringbool().exactOptional(),
      addGroupMemberships: z.stringbool().exactOptional(),
      groupMembershipAttribute: z.string().exactOptional(),
      defaultGroups: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      nameIdFormat: z.string().exactOptional(),
      synchronizeAttributes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      handleLogout: z.stringbool().exactOptional(),
      logoutUrl: z.string().exactOptional(),
      clockTolerance: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      digestMethod: z.string().exactOptional(),
      signatureMethod: z.string().exactOptional(),
      userIntermediatePath: z.string().exactOptional(),
      propertylist: z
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSystemConsoleJmxComAdobeGraniteTypeRepositoryOpAction = os
  .route({
    method: 'POST',
    path: '/system/console/jmx/com.adobe.granite:type=Repository/op/{action}',
    tags: ['console'],
    successStatus: 201,
  })
  .input(z.object({ action: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSystemConsoleStatusProductinfoJson = os
  .route({ method: 'GET', path: '/system/console/status-productinfo.json', tags: ['console'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSystemHealth = os
  .route({ method: 'GET', path: '/system/health', tags: ['custom'] })
  .input(
    z.object({ tags: z.string().exactOptional(), combineTagsOr: z.stringbool().exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
