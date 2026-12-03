import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { BundleInfoSchema, InstallStatusSchema, TruststoreInfoSchema } from './components'

export const contract = {
  postCqactionsHtml: oc
    .route({ method: 'POST', path: '/.cqactions.html', tags: ['cq'], successStatus: 201 })
    .input(v.object({ authorizableId: v.string(), changelog: v.string() })),
  postAppsSystemConfigComAdobeGraniteAuthSamlSamlAuthenticationHandlerConfig: oc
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
    ),
  postAppsSystemConfigComShinesolutionsAemPasswordresetActivator: oc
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
    ),
  postAppsSystemConfigComShinesolutionsHealthcheckHcImplActiveBundleHealthCheck: oc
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
    ),
  postAppsSystemConfigOrgApacheFelixHttp: oc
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
    ),
  postAppsSystemConfigOrgApacheHttpProxyconfiguratorConfig: oc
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
    ),
  postAppsSystemConfigOrgApacheSlingJcrDavexImplServletsSlingDavExServlet: oc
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
    ),
  postAppsSystemConfigOrgApacheSlingSecurityImplReferrerFilter: oc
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
    ),
  postAppsSystemConfigOrgApacheSlingServletsGetDefaultGetServlet: oc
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
    ),
  postAppsSystemConfigConfigNodeName: oc
    .route({
      method: 'POST',
      path: '/apps/system/config/{configNodeName}',
      tags: ['sling'],
      successStatus: 201,
    })
    .input(v.object({ configNodeName: v.string() })),
  getBinQuerybuilderJson: oc
    .route({ method: 'GET', path: '/bin/querybuilder.json', tags: ['sling'] })
    .input(
      v.object({
        path: v.string(),
        'p.limit': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '1_property': v.string(),
        '1_property.value': v.string(),
      }),
    ),
  postBinQuerybuilderJson: oc
    .route({ method: 'POST', path: '/bin/querybuilder.json', tags: ['sling'], successStatus: 201 })
    .input(
      v.object({
        path: v.string(),
        'p.limit': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '1_property': v.string(),
        '1_property.value': v.string(),
      }),
    ),
  postCrxExplorerUiSetpasswordJsp: oc
    .route({
      method: 'POST',
      path: '/crx/explorer/ui/setpassword.jsp',
      tags: ['crx'],
      successStatus: 201,
    })
    .input(v.object({ old: v.string(), plain: v.string(), verify: v.string() })),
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
    .input(v.object({ cmd: v.string() })),
  postCrxPackmgrServiceJsonPath: oc
    .route({
      method: 'POST',
      path: '/crx/packmgr/service/.json/{path}',
      tags: ['crx'],
      successStatus: 201,
    })
    .input(
      v.object({
        path: v.string(),
        cmd: v.string(),
        groupName: v.optional(v.string()),
        packageName: v.optional(v.string()),
        packageVersion: v.optional(v.string()),
        _charset_: v.optional(v.string()),
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        recursive: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
      v.object({
        groupName: v.string(),
        packageName: v.string(),
        version: v.string(),
        path: v.string(),
        filter: v.optional(v.string()),
        _charset_: v.optional(v.string()),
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
    .input(v.object({ group: v.string(), name: v.string(), version: v.string() })),
  getEtcPackagesGroupNameVersionZipJcrContentVltDefinitionFilterTidy2Json: oc
    .route({
      method: 'GET',
      path: '/etc/packages/{group}/{name}-{version}.zip/jcr:content/vlt:definition/filter.tidy.2.json',
      tags: ['sling'],
    })
    .input(v.object({ group: v.string(), name: v.string(), version: v.string() })),
  getEtcReplicationAgentsRunmode1Json: oc
    .route({ method: 'GET', path: '/etc/replication/agents.{runmode}.-1.json', tags: ['sling'] })
    .input(v.object({ runmode: v.string() })),
  getEtcReplicationAgentsRunmodeName: oc
    .route({ method: 'GET', path: '/etc/replication/agents.{runmode}/{name}', tags: ['sling'] })
    .input(v.object({ runmode: v.string(), name: v.string() })),
  postEtcReplicationAgentsRunmodeName: oc
    .route({
      method: 'POST',
      path: '/etc/replication/agents.{runmode}/{name}',
      tags: ['sling'],
      successStatus: 201,
    })
    .input(
      v.object({
        runmode: v.string(),
        name: v.string(),
        'jcr:content/cq:distribute': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'jcr:content/cq:distribute@TypeHint': v.optional(v.string()),
        'jcr:content/cq:name': v.optional(v.string()),
        'jcr:content/cq:template': v.optional(v.string()),
        'jcr:content/enabled': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'jcr:content/jcr:description': v.optional(v.string()),
        'jcr:content/jcr:lastModified': v.optional(v.string()),
        'jcr:content/jcr:lastModifiedBy': v.optional(v.string()),
        'jcr:content/jcr:mixinTypes': v.optional(v.string()),
        'jcr:content/jcr:title': v.optional(v.string()),
        'jcr:content/logLevel': v.optional(v.string()),
        'jcr:content/noStatusUpdate': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'jcr:content/noVersioning': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'jcr:content/protocolConnectTimeout': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        'jcr:content/protocolHTTPConnectionClosed': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'jcr:content/protocolHTTPExpired': v.optional(v.string()),
        'jcr:content/protocolHTTPHeaders': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'jcr:content/protocolHTTPHeaders@TypeHint': v.optional(v.string()),
        'jcr:content/protocolHTTPMethod': v.optional(v.string()),
        'jcr:content/protocolHTTPSRelaxed': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'jcr:content/protocolInterface': v.optional(v.string()),
        'jcr:content/protocolSocketTimeout': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        'jcr:content/protocolVersion': v.optional(v.string()),
        'jcr:content/proxyNTLMDomain': v.optional(v.string()),
        'jcr:content/proxyNTLMHost': v.optional(v.string()),
        'jcr:content/proxyHost': v.optional(v.string()),
        'jcr:content/proxyPassword': v.optional(v.string()),
        'jcr:content/proxyPort': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        'jcr:content/proxyUser': v.optional(v.string()),
        'jcr:content/queueBatchMaxSize': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        'jcr:content/queueBatchMode': v.optional(v.string()),
        'jcr:content/queueBatchWaitTime': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        'jcr:content/retryDelay': v.optional(v.string()),
        'jcr:content/reverseReplication': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'jcr:content/serializationType': v.optional(v.string()),
        'jcr:content/sling:resourceType': v.optional(v.string()),
        'jcr:content/ssl': v.optional(v.string()),
        'jcr:content/transportNTLMDomain': v.optional(v.string()),
        'jcr:content/transportNTLMHost': v.optional(v.string()),
        'jcr:content/transportPassword': v.optional(v.string()),
        'jcr:content/transportUri': v.optional(v.string()),
        'jcr:content/transportUser': v.optional(v.string()),
        'jcr:content/triggerDistribute': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'jcr:content/triggerModified': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'jcr:content/triggerOnOffTime': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'jcr:content/triggerReceive': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'jcr:content/triggerSpecific': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'jcr:content/userId': v.optional(v.string()),
        'jcr:primaryType': v.optional(v.string()),
        ':operation': v.optional(v.string()),
      }),
    ),
  deleteEtcReplicationAgentsRunmodeName: oc
    .route({
      method: 'DELETE',
      path: '/etc/replication/agents.{runmode}/{name}',
      tags: ['sling'],
      successStatus: 204,
    })
    .input(v.object({ runmode: v.string(), name: v.string() })),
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
      v.object({
        authorizableId: v.string(),
        intermediatePath: v.string(),
        createUser: v.optional(v.string()),
        createGroup: v.optional(v.string()),
        'rep:password': v.optional(v.string()),
        'profile/givenName': v.optional(v.string()),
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
      v.object({
        keystorePassword: v.string(),
        keystorePasswordConfirm: v.string(),
        truststorePassword: v.string(),
        truststorePasswordConfirm: v.string(),
        httpsHostname: v.string(),
        httpsPort: v.string(),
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
      v.object({
        ':operation': v.optional(v.string()),
        newPassword: v.optional(v.string()),
        rePassword: v.optional(v.string()),
        keyStoreType: v.optional(v.string()),
        removeAlias: v.optional(v.string()),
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
    ),
  postSystemConsoleBundlesName: oc
    .route({
      method: 'POST',
      path: '/system/console/bundles/{name}',
      tags: ['console'],
      successStatus: 201,
    })
    .input(v.object({ name: v.string(), action: v.string() })),
  getSystemConsoleBundlesNameJson: oc
    .route({
      method: 'GET',
      path: '/system/console/bundles/{name}.json',
      tags: ['console'],
      successDescription: 'Retrieved bundle info',
    })
    .input(v.object({ name: v.string() }))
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
    ),
  postSystemConsoleJmxComAdobeGraniteTypeRepositoryOpAction: oc
    .route({
      method: 'POST',
      path: '/system/console/jmx/com.adobe.granite:type=Repository/op/{action}',
      tags: ['console'],
      successStatus: 201,
    })
    .input(v.object({ action: v.string() })),
  getSystemConsoleStatusProductinfoJson: oc.route({
    method: 'GET',
    path: '/system/console/status-productinfo.json',
    tags: ['console'],
  }),
  getSystemHealth: oc.route({ method: 'GET', path: '/system/health', tags: ['custom'] }).input(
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
  ),
  postIntermediatePathAuthorizableIdKsHtml: oc
    .route({
      method: 'POST',
      path: '/{intermediatePath}/{authorizableId}.ks.html',
      tags: ['sling'],
      successDescription: 'Retrieved Authorizable Keystore info',
    })
    .input(
      v.object({
        intermediatePath: v.string(),
        authorizableId: v.string(),
        ':operation': v.optional(v.string()),
        currentPassword: v.optional(v.string()),
        newPassword: v.optional(v.string()),
        rePassword: v.optional(v.string()),
        keyPassword: v.optional(v.string()),
        keyStorePass: v.optional(v.string()),
        alias: v.optional(v.string()),
        newAlias: v.optional(v.string()),
        removeAlias: v.optional(v.string()),
      }),
    ),
  getIntermediatePathAuthorizableIdKsJson: oc
    .route({
      method: 'GET',
      path: '/{intermediatePath}/{authorizableId}.ks.json',
      tags: ['sling'],
      successDescription: 'Retrieved Authorizable Keystore info',
    })
    .input(v.object({ intermediatePath: v.string(), authorizableId: v.string() })),
  getIntermediatePathAuthorizableIdKeystoreStoreP12: oc
    .route({
      method: 'GET',
      path: '/{intermediatePath}/{authorizableId}/keystore/store.p12',
      tags: ['sling'],
    })
    .input(v.object({ intermediatePath: v.string(), authorizableId: v.string() })),
  postPath: oc
    .route({ method: 'POST', path: '/{path}/', tags: ['sling'], successStatus: 201 })
    .input(v.object({ path: v.string(), 'jcr:primaryType': v.string(), ':name': v.string() })),
  getPathName: oc
    .route({ method: 'GET', path: '/{path}/{name}', tags: ['sling'] })
    .input(v.object({ path: v.string(), name: v.string() })),
  postPathName: oc
    .route({ method: 'POST', path: '/{path}/{name}', tags: ['sling'], successStatus: 201 })
    .input(
      v.object({
        path: v.string(),
        name: v.string(),
        ':operation': v.optional(v.string()),
        deleteAuthorizable: v.optional(v.string()),
      }),
    ),
  deletePathName: oc
    .route({ method: 'DELETE', path: '/{path}/{name}', tags: ['sling'], successStatus: 204 })
    .input(v.object({ path: v.string(), name: v.string() })),
  postPathNameRwHtml: oc
    .route({ method: 'POST', path: '/{path}/{name}.rw.html', tags: ['sling'], successStatus: 201 })
    .input(v.object({ path: v.string(), name: v.string(), addMembers: v.optional(v.string()) })),
}
