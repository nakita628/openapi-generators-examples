import { os } from '@orpc/server'
import { type } from 'arktype'
import { BundleInfoSchema } from '../components'

export const postSystemConsoleBundlesName = os
  .route({
    method: 'POST',
    path: '/system/console/bundles/{name}',
    tags: ['console'],
    successStatus: 201,
  })
  .input(type({ name: type('string'), action: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSystemConsoleBundlesNameJson = os
  .route({
    method: 'GET',
    path: '/system/console/bundles/{name}.json',
    tags: ['console'],
    successDescription: 'Retrieved bundle info',
  })
  .input(type({ name: type('string') }))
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
    type({
      'post?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'apply?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'delete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'action?': type('string'),
      '$location?': type('string'),
      'path?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'service.ranking?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'idpUrl?': type('string'),
      'idpCertAlias?': type('string'),
      'idpHttpRedirect?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'serviceProviderEntityId?': type('string'),
      'assertionConsumerServiceURL?': type('string'),
      'spPrivateKeyAlias?': type('string'),
      'keyStorePassword?': type('string'),
      'defaultRedirectUrl?': type('string'),
      'userIDAttribute?': type('string'),
      'useEncryption?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'createUser?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'addGroupMemberships?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'groupMembershipAttribute?': type('string'),
      'defaultGroups?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'nameIdFormat?': type('string'),
      'synchronizeAttributes?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'handleLogout?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'logoutUrl?': type('string'),
      'clockTolerance?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'digestMethod?': type('string'),
      'signatureMethod?': type('string'),
      'userIntermediatePath?': type('string'),
      'propertylist?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
  .input(type({ action: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSystemConsoleStatusProductinfoJson = os
  .route({ method: 'GET', path: '/system/console/status-productinfo.json', tags: ['console'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSystemHealth = os
  .route({ method: 'GET', path: '/system/health', tags: ['custom'] })
  .input(
    type({
      'tags?': type('string'),
      'combineTagsOr?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
