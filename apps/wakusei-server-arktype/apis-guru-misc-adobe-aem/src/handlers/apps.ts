import { os } from '@orpc/server'
import { type } from 'arktype'

export const postAppsSystemConfigComAdobeGraniteAuthSamlSamlAuthenticationHandlerConfig = os
  .route({
    method: 'POST',
    path: '/apps/system/config/com.adobe.granite.auth.saml.SamlAuthenticationHandler.config',
    tags: ['sling'],
    successStatus: 201,
  })
  .input(
    type({
      'keyStorePassword?': type('string'),
      'keyStorePassword@TypeHint?': type('string'),
      'service.ranking?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'service.ranking@TypeHint?': type('string'),
      'idpHttpRedirect?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'idpHttpRedirect@TypeHint?': type('string'),
      'createUser?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'createUser@TypeHint?': type('string'),
      'defaultRedirectUrl?': type('string'),
      'defaultRedirectUrl@TypeHint?': type('string'),
      'userIDAttribute?': type('string'),
      'userIDAttribute@TypeHint?': type('string'),
      'defaultGroups?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'defaultGroups@TypeHint?': type('string'),
      'idpCertAlias?': type('string'),
      'idpCertAlias@TypeHint?': type('string'),
      'addGroupMemberships?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'addGroupMemberships@TypeHint?': type('string'),
      'path?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'path@TypeHint?': type('string'),
      'synchronizeAttributes?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'synchronizeAttributes@TypeHint?': type('string'),
      'clockTolerance?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'clockTolerance@TypeHint?': type('string'),
      'groupMembershipAttribute?': type('string'),
      'groupMembershipAttribute@TypeHint?': type('string'),
      'idpUrl?': type('string'),
      'idpUrl@TypeHint?': type('string'),
      'logoutUrl?': type('string'),
      'logoutUrl@TypeHint?': type('string'),
      'serviceProviderEntityId?': type('string'),
      'serviceProviderEntityId@TypeHint?': type('string'),
      'assertionConsumerServiceURL?': type('string'),
      'assertionConsumerServiceURL@TypeHint?': type('string'),
      'handleLogout?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'handleLogout@TypeHint?': type('string'),
      'spPrivateKeyAlias?': type('string'),
      'spPrivateKeyAlias@TypeHint?': type('string'),
      'useEncryption?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'useEncryption@TypeHint?': type('string'),
      'nameIdFormat?': type('string'),
      'nameIdFormat@TypeHint?': type('string'),
      'digestMethod?': type('string'),
      'digestMethod@TypeHint?': type('string'),
      'signatureMethod?': type('string'),
      'signatureMethod@TypeHint?': type('string'),
      'userIntermediatePath?': type('string'),
      'userIntermediatePath@TypeHint?': type('string'),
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
    type({
      'pwdreset.authorizables?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'pwdreset.authorizables@TypeHint?': type('string'),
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
    type({
      'bundles.ignored?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'bundles.ignored@TypeHint?': type('string'),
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
    type({
      'org.apache.felix.https.nio?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'org.apache.felix.https.nio@TypeHint?': type('string'),
      'org.apache.felix.https.keystore?': type('string'),
      'org.apache.felix.https.keystore@TypeHint?': type('string'),
      'org.apache.felix.https.keystore.password?': type('string'),
      'org.apache.felix.https.keystore.password@TypeHint?': type('string'),
      'org.apache.felix.https.keystore.key?': type('string'),
      'org.apache.felix.https.keystore.key@TypeHint?': type('string'),
      'org.apache.felix.https.keystore.key.password?': type('string'),
      'org.apache.felix.https.keystore.key.password@TypeHint?': type('string'),
      'org.apache.felix.https.truststore?': type('string'),
      'org.apache.felix.https.truststore@TypeHint?': type('string'),
      'org.apache.felix.https.truststore.password?': type('string'),
      'org.apache.felix.https.truststore.password@TypeHint?': type('string'),
      'org.apache.felix.https.clientcertificate?': type('string'),
      'org.apache.felix.https.clientcertificate@TypeHint?': type('string'),
      'org.apache.felix.https.enable?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'org.apache.felix.https.enable@TypeHint?': type('string'),
      'org.osgi.service.http.port.secure?': type('string'),
      'org.osgi.service.http.port.secure@TypeHint?': type('string'),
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
    type({
      'proxy.host?': type('string'),
      'proxy.host@TypeHint?': type('string'),
      'proxy.port?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'proxy.port@TypeHint?': type('string'),
      'proxy.exceptions?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'proxy.exceptions@TypeHint?': type('string'),
      'proxy.enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'proxy.enabled@TypeHint?': type('string'),
      'proxy.user?': type('string'),
      'proxy.user@TypeHint?': type('string'),
      'proxy.password?': type('string'),
      'proxy.password@TypeHint?': type('string'),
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
    type({
      'alias?': type('string'),
      'alias@TypeHint?': type('string'),
      'dav.create-absolute-uri?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'dav.create-absolute-uri@TypeHint?': type('string'),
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
    type({
      'allow.empty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'allow.empty@TypeHint?': type('string'),
      'allow.hosts?': type('string'),
      'allow.hosts@TypeHint?': type('string'),
      'allow.hosts.regexp?': type('string'),
      'allow.hosts.regexp@TypeHint?': type('string'),
      'filter.methods?': type('string'),
      'filter.methods@TypeHint?': type('string'),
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
    type({
      'json.maximumresults?': type('string'),
      'json.maximumresults@TypeHint?': type('string'),
      'enable.html?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'enable.html@TypeHint?': type('string'),
      'enable.txt?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'enable.txt@TypeHint?': type('string'),
      'enable.xml?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'enable.xml@TypeHint?': type('string'),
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
  .input(type({ configNodeName: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
