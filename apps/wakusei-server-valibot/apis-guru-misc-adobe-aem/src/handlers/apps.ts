import { os } from '@orpc/server'
import * as v from 'valibot'

export const postAppsSystemConfigComAdobeGraniteAuthSamlSamlAuthenticationHandlerConfig = os
  .route({
    method: 'POST',
    path: '/apps/system/config/com.adobe.granite.auth.saml.SamlAuthenticationHandler.config',
    tags: ['sling'],
    successStatus: 201,
  })
  .input(
    v.object({
      keyStorePassword: v.optional(v.string()),
      'keyStorePassword@TypeHint': v.optional(v.string()),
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
      'service.ranking@TypeHint': v.optional(v.string()),
      idpHttpRedirect: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      'idpHttpRedirect@TypeHint': v.optional(v.string()),
      createUser: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      'createUser@TypeHint': v.optional(v.string()),
      defaultRedirectUrl: v.optional(v.string()),
      'defaultRedirectUrl@TypeHint': v.optional(v.string()),
      userIDAttribute: v.optional(v.string()),
      'userIDAttribute@TypeHint': v.optional(v.string()),
      defaultGroups: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      'defaultGroups@TypeHint': v.optional(v.string()),
      idpCertAlias: v.optional(v.string()),
      'idpCertAlias@TypeHint': v.optional(v.string()),
      addGroupMemberships: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      'addGroupMemberships@TypeHint': v.optional(v.string()),
      path: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      'path@TypeHint': v.optional(v.string()),
      synchronizeAttributes: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      'synchronizeAttributes@TypeHint': v.optional(v.string()),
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
      'clockTolerance@TypeHint': v.optional(v.string()),
      groupMembershipAttribute: v.optional(v.string()),
      'groupMembershipAttribute@TypeHint': v.optional(v.string()),
      idpUrl: v.optional(v.string()),
      'idpUrl@TypeHint': v.optional(v.string()),
      logoutUrl: v.optional(v.string()),
      'logoutUrl@TypeHint': v.optional(v.string()),
      serviceProviderEntityId: v.optional(v.string()),
      'serviceProviderEntityId@TypeHint': v.optional(v.string()),
      assertionConsumerServiceURL: v.optional(v.string()),
      'assertionConsumerServiceURL@TypeHint': v.optional(v.string()),
      handleLogout: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      'handleLogout@TypeHint': v.optional(v.string()),
      spPrivateKeyAlias: v.optional(v.string()),
      'spPrivateKeyAlias@TypeHint': v.optional(v.string()),
      useEncryption: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      'useEncryption@TypeHint': v.optional(v.string()),
      nameIdFormat: v.optional(v.string()),
      'nameIdFormat@TypeHint': v.optional(v.string()),
      digestMethod: v.optional(v.string()),
      'digestMethod@TypeHint': v.optional(v.string()),
      signatureMethod: v.optional(v.string()),
      'signatureMethod@TypeHint': v.optional(v.string()),
      userIntermediatePath: v.optional(v.string()),
      'userIntermediatePath@TypeHint': v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppsSystemConfigComShinesolutionsAemPasswordresetActivator = os
  .route({
    method: 'POST',
    path: '/apps/system/config/com.shinesolutions.aem.passwordreset.Activator',
    tags: ['custom'],
    successStatus: 201,
  })
  .input(
    v.object({
      'pwdreset.authorizables': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      'pwdreset.authorizables@TypeHint': v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppsSystemConfigComShinesolutionsHealthcheckHcImplActiveBundleHealthCheck = os
  .route({
    method: 'POST',
    path: '/apps/system/config/com.shinesolutions.healthcheck.hc.impl.ActiveBundleHealthCheck',
    tags: ['custom'],
    successStatus: 201,
  })
  .input(
    v.object({
      'bundles.ignored': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      'bundles.ignored@TypeHint': v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppsSystemConfigOrgApacheFelixHttp = os
  .route({
    method: 'POST',
    path: '/apps/system/config/org.apache.felix.http',
    tags: ['sling'],
    successStatus: 201,
  })
  .input(
    v.object({
      'org.apache.felix.https.nio': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      'org.apache.felix.https.nio@TypeHint': v.optional(v.string()),
      'org.apache.felix.https.keystore': v.optional(v.string()),
      'org.apache.felix.https.keystore@TypeHint': v.optional(v.string()),
      'org.apache.felix.https.keystore.password': v.optional(v.string()),
      'org.apache.felix.https.keystore.password@TypeHint': v.optional(v.string()),
      'org.apache.felix.https.keystore.key': v.optional(v.string()),
      'org.apache.felix.https.keystore.key@TypeHint': v.optional(v.string()),
      'org.apache.felix.https.keystore.key.password': v.optional(v.string()),
      'org.apache.felix.https.keystore.key.password@TypeHint': v.optional(v.string()),
      'org.apache.felix.https.truststore': v.optional(v.string()),
      'org.apache.felix.https.truststore@TypeHint': v.optional(v.string()),
      'org.apache.felix.https.truststore.password': v.optional(v.string()),
      'org.apache.felix.https.truststore.password@TypeHint': v.optional(v.string()),
      'org.apache.felix.https.clientcertificate': v.optional(v.string()),
      'org.apache.felix.https.clientcertificate@TypeHint': v.optional(v.string()),
      'org.apache.felix.https.enable': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      'org.apache.felix.https.enable@TypeHint': v.optional(v.string()),
      'org.osgi.service.http.port.secure': v.optional(v.string()),
      'org.osgi.service.http.port.secure@TypeHint': v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppsSystemConfigOrgApacheHttpProxyconfiguratorConfig = os
  .route({
    method: 'POST',
    path: '/apps/system/config/org.apache.http.proxyconfigurator.config',
    tags: ['sling'],
    successStatus: 201,
  })
  .input(
    v.object({
      'proxy.host': v.optional(v.string()),
      'proxy.host@TypeHint': v.optional(v.string()),
      'proxy.port': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      'proxy.port@TypeHint': v.optional(v.string()),
      'proxy.exceptions': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      'proxy.exceptions@TypeHint': v.optional(v.string()),
      'proxy.enabled': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      'proxy.enabled@TypeHint': v.optional(v.string()),
      'proxy.user': v.optional(v.string()),
      'proxy.user@TypeHint': v.optional(v.string()),
      'proxy.password': v.optional(v.string()),
      'proxy.password@TypeHint': v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppsSystemConfigOrgApacheSlingJcrDavexImplServletsSlingDavExServlet = os
  .route({
    method: 'POST',
    path: '/apps/system/config/org.apache.sling.jcr.davex.impl.servlets.SlingDavExServlet',
    tags: ['sling'],
    successStatus: 201,
  })
  .input(
    v.object({
      alias: v.optional(v.string()),
      'alias@TypeHint': v.optional(v.string()),
      'dav.create-absolute-uri': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      'dav.create-absolute-uri@TypeHint': v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppsSystemConfigOrgApacheSlingSecurityImplReferrerFilter = os
  .route({
    method: 'POST',
    path: '/apps/system/config/org.apache.sling.security.impl.ReferrerFilter',
    tags: ['sling'],
    successStatus: 201,
  })
  .input(
    v.object({
      'allow.empty': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      'allow.empty@TypeHint': v.optional(v.string()),
      'allow.hosts': v.optional(v.string()),
      'allow.hosts@TypeHint': v.optional(v.string()),
      'allow.hosts.regexp': v.optional(v.string()),
      'allow.hosts.regexp@TypeHint': v.optional(v.string()),
      'filter.methods': v.optional(v.string()),
      'filter.methods@TypeHint': v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppsSystemConfigOrgApacheSlingServletsGetDefaultGetServlet = os
  .route({
    method: 'POST',
    path: '/apps/system/config/org.apache.sling.servlets.get.DefaultGetServlet',
    tags: ['sling'],
    successStatus: 201,
  })
  .input(
    v.object({
      'json.maximumresults': v.optional(v.string()),
      'json.maximumresults@TypeHint': v.optional(v.string()),
      'enable.html': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      'enable.html@TypeHint': v.optional(v.string()),
      'enable.txt': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      'enable.txt@TypeHint': v.optional(v.string()),
      'enable.xml': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      'enable.xml@TypeHint': v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppsSystemConfigConfigNodeName = os
  .route({
    method: 'POST',
    path: '/apps/system/config/{configNodeName}',
    tags: ['sling'],
    successStatus: 201,
  })
  .input(v.object({ configNodeName: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
