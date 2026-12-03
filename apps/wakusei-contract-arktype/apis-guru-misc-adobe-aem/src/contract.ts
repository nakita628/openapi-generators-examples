import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { BundleInfoSchema, InstallStatusSchema, TruststoreInfoSchema } from './components'

export const contract = {
  postCqactionsHtml: oc
    .route({ method: 'POST', path: '/.cqactions.html', tags: ['cq'], successStatus: 201 })
    .input(type({ authorizableId: type('string'), changelog: type('string') })),
  postAppsSystemConfigComAdobeGraniteAuthSamlSamlAuthenticationHandlerConfig: oc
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
        'createUser?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
        'addGroupMemberships?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    ),
  postAppsSystemConfigComShinesolutionsAemPasswordresetActivator: oc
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
    ),
  postAppsSystemConfigComShinesolutionsHealthcheckHcImplActiveBundleHealthCheck: oc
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
    ),
  postAppsSystemConfigOrgApacheFelixHttp: oc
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
    ),
  postAppsSystemConfigOrgApacheHttpProxyconfiguratorConfig: oc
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
    ),
  postAppsSystemConfigOrgApacheSlingJcrDavexImplServletsSlingDavExServlet: oc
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
    ),
  postAppsSystemConfigOrgApacheSlingSecurityImplReferrerFilter: oc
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
    ),
  postAppsSystemConfigOrgApacheSlingServletsGetDefaultGetServlet: oc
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
        'enable.txt?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enable.txt@TypeHint?': type('string'),
        'enable.xml?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enable.xml@TypeHint?': type('string'),
      }),
    ),
  postAppsSystemConfigConfigNodeName: oc
    .route({
      method: 'POST',
      path: '/apps/system/config/{configNodeName}',
      tags: ['sling'],
      successStatus: 201,
    })
    .input(type({ configNodeName: type('string') })),
  getBinQuerybuilderJson: oc
    .route({ method: 'GET', path: '/bin/querybuilder.json', tags: ['sling'] })
    .input(
      type({
        path: type('string'),
        'p.limit': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        '1_property': type('string'),
        '1_property.value': type('string'),
      }),
    ),
  postBinQuerybuilderJson: oc
    .route({ method: 'POST', path: '/bin/querybuilder.json', tags: ['sling'], successStatus: 201 })
    .input(
      type({
        path: type('string'),
        'p.limit': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        '1_property': type('string'),
        '1_property.value': type('string'),
      }),
    ),
  postCrxExplorerUiSetpasswordJsp: oc
    .route({
      method: 'POST',
      path: '/crx/explorer/ui/setpassword.jsp',
      tags: ['crx'],
      successStatus: 201,
    })
    .input(type({ old: type('string'), plain: type('string'), verify: type('string') })),
  getCrxPackmgrInstallstatusJsp: oc
    .route({
      method: 'GET',
      path: '/crx/packmgr/installstatus.jsp',
      tags: ['crx'],
      successDescription: 'Retrieved CRX package manager install status',
    })
    .output(InstallStatusSchema),
  postCrxPackmgrServiceJsp: oc
    .route({ method: 'POST', path: '/crx/packmgr/service.jsp', tags: ['crx'], successStatus: 201 })
    .input(type({ cmd: type('string') })),
  postCrxPackmgrServiceJsonPath: oc
    .route({
      method: 'POST',
      path: '/crx/packmgr/service/.json/{path}',
      tags: ['crx'],
      successStatus: 201,
    })
    .input(
      type({
        path: type('string'),
        cmd: type('string'),
        'groupName?': type('string'),
        'packageName?': type('string'),
        'packageVersion?': type('string'),
        '_charset_?': type('string'),
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'recursive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getCrxPackmgrServiceScriptHtml: oc.route({
    method: 'GET',
    path: '/crx/packmgr/service/script.html',
    tags: ['crx'],
  }),
  postCrxPackmgrUpdateJsp: oc
    .route({ method: 'POST', path: '/crx/packmgr/update.jsp', tags: ['crx'], successStatus: 201 })
    .input(
      type({
        groupName: type('string'),
        packageName: type('string'),
        version: type('string'),
        path: type('string'),
        'filter?': type('string'),
        '_charset_?': type('string'),
      }),
    ),
  getCrxServerCrxDefaultJcrRoot1Json: oc.route({
    method: 'GET',
    path: '/crx/server/crx.default/jcr:root/.1.json',
    tags: ['crx'],
    successDescription: 'CRXDE is enabled',
  }),
  getEtcPackagesGroupNameVersionZip: oc
    .route({ method: 'GET', path: '/etc/packages/{group}/{name}-{version}.zip', tags: ['sling'] })
    .input(type({ group: type('string'), name: type('string'), version: type('string') })),
  getEtcPackagesGroupNameVersionZipJcrContentVltDefinitionFilterTidy2Json: oc
    .route({
      method: 'GET',
      path: '/etc/packages/{group}/{name}-{version}.zip/jcr:content/vlt:definition/filter.tidy.2.json',
      tags: ['sling'],
    })
    .input(type({ group: type('string'), name: type('string'), version: type('string') })),
  getEtcReplicationAgentsRunmode1Json: oc
    .route({ method: 'GET', path: '/etc/replication/agents.{runmode}.-1.json', tags: ['sling'] })
    .input(type({ runmode: type('string') })),
  getEtcReplicationAgentsRunmodeName: oc
    .route({ method: 'GET', path: '/etc/replication/agents.{runmode}/{name}', tags: ['sling'] })
    .input(type({ runmode: type('string'), name: type('string') })),
  postEtcReplicationAgentsRunmodeName: oc
    .route({
      method: 'POST',
      path: '/etc/replication/agents.{runmode}/{name}',
      tags: ['sling'],
      successStatus: 201,
    })
    .input(
      type({
        runmode: type('string'),
        name: type('string'),
        'jcr:content/cq:distribute?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'jcr:content/cq:distribute@TypeHint?': type('string'),
        'jcr:content/cq:name?': type('string'),
        'jcr:content/cq:template?': type('string'),
        'jcr:content/enabled?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'jcr:content/jcr:description?': type('string'),
        'jcr:content/jcr:lastModified?': type('string'),
        'jcr:content/jcr:lastModifiedBy?': type('string'),
        'jcr:content/jcr:mixinTypes?': type('string'),
        'jcr:content/jcr:title?': type('string'),
        'jcr:content/logLevel?': type('string'),
        'jcr:content/noStatusUpdate?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'jcr:content/noVersioning?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'jcr:content/protocolConnectTimeout?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'jcr:content/protocolHTTPConnectionClosed?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'jcr:content/protocolHTTPExpired?': type('string'),
        'jcr:content/protocolHTTPHeaders?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'jcr:content/protocolHTTPHeaders@TypeHint?': type('string'),
        'jcr:content/protocolHTTPMethod?': type('string'),
        'jcr:content/protocolHTTPSRelaxed?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'jcr:content/protocolInterface?': type('string'),
        'jcr:content/protocolSocketTimeout?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'jcr:content/protocolVersion?': type('string'),
        'jcr:content/proxyNTLMDomain?': type('string'),
        'jcr:content/proxyNTLMHost?': type('string'),
        'jcr:content/proxyHost?': type('string'),
        'jcr:content/proxyPassword?': type('string'),
        'jcr:content/proxyPort?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'jcr:content/proxyUser?': type('string'),
        'jcr:content/queueBatchMaxSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'jcr:content/queueBatchMode?': type('string'),
        'jcr:content/queueBatchWaitTime?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'jcr:content/retryDelay?': type('string'),
        'jcr:content/reverseReplication?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'jcr:content/serializationType?': type('string'),
        'jcr:content/sling:resourceType?': type('string'),
        'jcr:content/ssl?': type('string'),
        'jcr:content/transportNTLMDomain?': type('string'),
        'jcr:content/transportNTLMHost?': type('string'),
        'jcr:content/transportPassword?': type('string'),
        'jcr:content/transportUri?': type('string'),
        'jcr:content/transportUser?': type('string'),
        'jcr:content/triggerDistribute?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'jcr:content/triggerModified?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'jcr:content/triggerOnOffTime?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'jcr:content/triggerReceive?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'jcr:content/triggerSpecific?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'jcr:content/userId?': type('string'),
        'jcr:primaryType?': type('string'),
        ':operation?': type('string'),
      }),
    ),
  deleteEtcReplicationAgentsRunmodeName: oc
    .route({
      method: 'DELETE',
      path: '/etc/replication/agents.{runmode}/{name}',
      tags: ['sling'],
      successStatus: 204,
    })
    .input(type({ runmode: type('string'), name: type('string') })),
  postEtcTruststore: oc.route({
    method: 'POST',
    path: '/etc/truststore',
    tags: ['sling'],
    successStatus: 201,
  }),
  getEtcTruststoreTruststoreP12: oc.route({
    method: 'GET',
    path: '/etc/truststore/truststore.p12',
    tags: ['sling'],
  }),
  getLibsGraniteCoreContentLoginHtml: oc.route({
    method: 'GET',
    path: '/libs/granite/core/content/login.html',
    tags: ['cq'],
  }),
  postLibsGraniteSecurityPostAuthorizables: oc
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
    ),
  postLibsGraniteSecurityPostSslSetupHtml: oc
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
    ),
  postLibsGraniteSecurityPostTruststore: oc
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
    ),
  getLibsGraniteSecurityTruststoreJson: oc
    .route({
      method: 'GET',
      path: '/libs/granite/security/truststore.json',
      tags: ['sling'],
      successDescription: 'Retrieved AEM Truststore info',
    })
    .output(TruststoreInfoSchema),
  postLibsReplicationTreeactivationHtml: oc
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
        onlymodified: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        path: type('string'),
        cmd: type('string'),
      }),
    ),
  postSystemConsoleBundlesName: oc
    .route({
      method: 'POST',
      path: '/system/console/bundles/{name}',
      tags: ['console'],
      successStatus: 201,
    })
    .input(type({ name: type('string'), action: type('string') })),
  getSystemConsoleBundlesNameJson: oc
    .route({
      method: 'GET',
      path: '/system/console/bundles/{name}.json',
      tags: ['console'],
      successDescription: 'Retrieved bundle info',
    })
    .input(type({ name: type('string') }))
    .output(BundleInfoSchema),
  getSystemConsoleConfigMgr: oc.route({
    method: 'GET',
    path: '/system/console/configMgr',
    tags: ['console'],
  }),
  postSystemConsoleConfigMgrComAdobeGraniteAuthSamlSamlAuthenticationHandler: oc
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
        'createUser?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'addGroupMemberships?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    ),
  postSystemConsoleJmxComAdobeGraniteTypeRepositoryOpAction: oc
    .route({
      method: 'POST',
      path: '/system/console/jmx/com.adobe.granite:type=Repository/op/{action}',
      tags: ['console'],
      successStatus: 201,
    })
    .input(type({ action: type('string') })),
  getSystemConsoleStatusProductinfoJson: oc.route({
    method: 'GET',
    path: '/system/console/status-productinfo.json',
    tags: ['console'],
  }),
  getSystemHealth: oc
    .route({ method: 'GET', path: '/system/health', tags: ['custom'] })
    .input(
      type({
        'tags?': type('string'),
        'combineTagsOr?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  postIntermediatePathAuthorizableIdKsHtml: oc
    .route({
      method: 'POST',
      path: '/{intermediatePath}/{authorizableId}.ks.html',
      tags: ['sling'],
      successDescription: 'Retrieved Authorizable Keystore info',
    })
    .input(
      type({
        intermediatePath: type('string'),
        authorizableId: type('string'),
        ':operation?': type('string'),
        'currentPassword?': type('string'),
        'newPassword?': type('string'),
        'rePassword?': type('string'),
        'keyPassword?': type('string'),
        'keyStorePass?': type('string'),
        'alias?': type('string'),
        'newAlias?': type('string'),
        'removeAlias?': type('string'),
      }),
    ),
  getIntermediatePathAuthorizableIdKsJson: oc
    .route({
      method: 'GET',
      path: '/{intermediatePath}/{authorizableId}.ks.json',
      tags: ['sling'],
      successDescription: 'Retrieved Authorizable Keystore info',
    })
    .input(type({ intermediatePath: type('string'), authorizableId: type('string') })),
  getIntermediatePathAuthorizableIdKeystoreStoreP12: oc
    .route({
      method: 'GET',
      path: '/{intermediatePath}/{authorizableId}/keystore/store.p12',
      tags: ['sling'],
    })
    .input(type({ intermediatePath: type('string'), authorizableId: type('string') })),
  postPath: oc
    .route({ method: 'POST', path: '/{path}/', tags: ['sling'], successStatus: 201 })
    .input(
      type({ path: type('string'), 'jcr:primaryType': type('string'), ':name': type('string') }),
    ),
  getPathName: oc
    .route({ method: 'GET', path: '/{path}/{name}', tags: ['sling'] })
    .input(type({ path: type('string'), name: type('string') })),
  postPathName: oc
    .route({ method: 'POST', path: '/{path}/{name}', tags: ['sling'], successStatus: 201 })
    .input(
      type({
        path: type('string'),
        name: type('string'),
        ':operation?': type('string'),
        'deleteAuthorizable?': type('string'),
      }),
    ),
  deletePathName: oc
    .route({ method: 'DELETE', path: '/{path}/{name}', tags: ['sling'], successStatus: 204 })
    .input(type({ path: type('string'), name: type('string') })),
  postPathNameRwHtml: oc
    .route({ method: 'POST', path: '/{path}/{name}.rw.html', tags: ['sling'], successStatus: 201 })
    .input(type({ path: type('string'), name: type('string'), 'addMembers?': type('string') })),
}
