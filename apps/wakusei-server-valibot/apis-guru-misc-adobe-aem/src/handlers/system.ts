import { os } from '@orpc/server'
import * as v from 'valibot'
import { BundleInfoSchema } from '../components'

export const postSystemConsoleBundlesName = os
  .route({
    method: 'POST',
    path: '/system/console/bundles/{name}',
    tags: ['console'],
    successStatus: 201,
  })
  .input(v.object({ name: v.string(), action: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSystemConsoleBundlesNameJson = os
  .route({
    method: 'GET',
    path: '/system/console/bundles/{name}.json',
    tags: ['console'],
    successDescription: 'Retrieved bundle info',
  })
  .input(v.object({ name: v.string() }))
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
    v.object({
      post: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      apply: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      delete: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      action: v.optional(v.string()),
      $location: v.optional(v.string()),
      path: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      'service.ranking': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      idpUrl: v.optional(v.string()),
      idpCertAlias: v.optional(v.string()),
      idpHttpRedirect: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      serviceProviderEntityId: v.optional(v.string()),
      assertionConsumerServiceURL: v.optional(v.string()),
      spPrivateKeyAlias: v.optional(v.string()),
      keyStorePassword: v.optional(v.string()),
      defaultRedirectUrl: v.optional(v.string()),
      userIDAttribute: v.optional(v.string()),
      useEncryption: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      createUser: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      addGroupMemberships: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      groupMembershipAttribute: v.optional(v.string()),
      defaultGroups: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      nameIdFormat: v.optional(v.string()),
      synchronizeAttributes: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      handleLogout: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      logoutUrl: v.optional(v.string()),
      clockTolerance: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      digestMethod: v.optional(v.string()),
      signatureMethod: v.optional(v.string()),
      userIntermediatePath: v.optional(v.string()),
      propertylist: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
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
  .input(v.object({ action: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSystemConsoleStatusProductinfoJson = os
  .route({ method: 'GET', path: '/system/console/status-productinfo.json', tags: ['console'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSystemHealth = os
  .route({ method: 'GET', path: '/system/health', tags: ['custom'] })
  .input(
    v.object({
      tags: v.optional(v.string()),
      combineTagsOr: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
