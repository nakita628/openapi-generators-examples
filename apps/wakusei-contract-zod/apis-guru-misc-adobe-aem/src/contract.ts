import { oc } from '@orpc/contract'
import * as z from 'zod'
import { BundleInfoSchema, InstallStatusSchema, TruststoreInfoSchema } from './components'

export const contract = {
  postCqactionsHtml: oc
    .route({ method: 'POST', path: '/.cqactions.html', tags: ['cq'], successStatus: 201 })
    .input(z.object({ authorizableId: z.string(), changelog: z.string() })),
  postAppsSystemConfigComAdobeGraniteAuthSamlSamlAuthenticationHandlerConfig: oc
    .route({
      method: 'POST',
      path: '/apps/system/config/com.adobe.granite.auth.saml.SamlAuthenticationHandler.config',
      tags: ['sling'],
      successStatus: 201,
    })
    .input(
      z.object({
        keyStorePassword: z.string().exactOptional(),
        'keyStorePassword@TypeHint': z.string().exactOptional(),
        'service.ranking': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'service.ranking@TypeHint': z.string().exactOptional(),
        idpHttpRedirect: z.stringbool().exactOptional(),
        'idpHttpRedirect@TypeHint': z.string().exactOptional(),
        createUser: z.stringbool().exactOptional(),
        'createUser@TypeHint': z.string().exactOptional(),
        defaultRedirectUrl: z.string().exactOptional(),
        'defaultRedirectUrl@TypeHint': z.string().exactOptional(),
        userIDAttribute: z.string().exactOptional(),
        'userIDAttribute@TypeHint': z.string().exactOptional(),
        defaultGroups: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'defaultGroups@TypeHint': z.string().exactOptional(),
        idpCertAlias: z.string().exactOptional(),
        'idpCertAlias@TypeHint': z.string().exactOptional(),
        addGroupMemberships: z.stringbool().exactOptional(),
        'addGroupMemberships@TypeHint': z.string().exactOptional(),
        path: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'path@TypeHint': z.string().exactOptional(),
        synchronizeAttributes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'synchronizeAttributes@TypeHint': z.string().exactOptional(),
        clockTolerance: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'clockTolerance@TypeHint': z.string().exactOptional(),
        groupMembershipAttribute: z.string().exactOptional(),
        'groupMembershipAttribute@TypeHint': z.string().exactOptional(),
        idpUrl: z.string().exactOptional(),
        'idpUrl@TypeHint': z.string().exactOptional(),
        logoutUrl: z.string().exactOptional(),
        'logoutUrl@TypeHint': z.string().exactOptional(),
        serviceProviderEntityId: z.string().exactOptional(),
        'serviceProviderEntityId@TypeHint': z.string().exactOptional(),
        assertionConsumerServiceURL: z.string().exactOptional(),
        'assertionConsumerServiceURL@TypeHint': z.string().exactOptional(),
        handleLogout: z.stringbool().exactOptional(),
        'handleLogout@TypeHint': z.string().exactOptional(),
        spPrivateKeyAlias: z.string().exactOptional(),
        'spPrivateKeyAlias@TypeHint': z.string().exactOptional(),
        useEncryption: z.stringbool().exactOptional(),
        'useEncryption@TypeHint': z.string().exactOptional(),
        nameIdFormat: z.string().exactOptional(),
        'nameIdFormat@TypeHint': z.string().exactOptional(),
        digestMethod: z.string().exactOptional(),
        'digestMethod@TypeHint': z.string().exactOptional(),
        signatureMethod: z.string().exactOptional(),
        'signatureMethod@TypeHint': z.string().exactOptional(),
        userIntermediatePath: z.string().exactOptional(),
        'userIntermediatePath@TypeHint': z.string().exactOptional(),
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
      z.object({
        'pwdreset.authorizables': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'pwdreset.authorizables@TypeHint': z.string().exactOptional(),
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
      z.object({
        'bundles.ignored': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'bundles.ignored@TypeHint': z.string().exactOptional(),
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
      z.object({
        'org.apache.felix.https.nio': z.stringbool().exactOptional(),
        'org.apache.felix.https.nio@TypeHint': z.string().exactOptional(),
        'org.apache.felix.https.keystore': z.string().exactOptional(),
        'org.apache.felix.https.keystore@TypeHint': z.string().exactOptional(),
        'org.apache.felix.https.keystore.password': z.string().exactOptional(),
        'org.apache.felix.https.keystore.password@TypeHint': z.string().exactOptional(),
        'org.apache.felix.https.keystore.key': z.string().exactOptional(),
        'org.apache.felix.https.keystore.key@TypeHint': z.string().exactOptional(),
        'org.apache.felix.https.keystore.key.password': z.string().exactOptional(),
        'org.apache.felix.https.keystore.key.password@TypeHint': z.string().exactOptional(),
        'org.apache.felix.https.truststore': z.string().exactOptional(),
        'org.apache.felix.https.truststore@TypeHint': z.string().exactOptional(),
        'org.apache.felix.https.truststore.password': z.string().exactOptional(),
        'org.apache.felix.https.truststore.password@TypeHint': z.string().exactOptional(),
        'org.apache.felix.https.clientcertificate': z.string().exactOptional(),
        'org.apache.felix.https.clientcertificate@TypeHint': z.string().exactOptional(),
        'org.apache.felix.https.enable': z.stringbool().exactOptional(),
        'org.apache.felix.https.enable@TypeHint': z.string().exactOptional(),
        'org.osgi.service.http.port.secure': z.string().exactOptional(),
        'org.osgi.service.http.port.secure@TypeHint': z.string().exactOptional(),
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
      z.object({
        'proxy.host': z.string().exactOptional(),
        'proxy.host@TypeHint': z.string().exactOptional(),
        'proxy.port': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'proxy.port@TypeHint': z.string().exactOptional(),
        'proxy.exceptions': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'proxy.exceptions@TypeHint': z.string().exactOptional(),
        'proxy.enabled': z.stringbool().exactOptional(),
        'proxy.enabled@TypeHint': z.string().exactOptional(),
        'proxy.user': z.string().exactOptional(),
        'proxy.user@TypeHint': z.string().exactOptional(),
        'proxy.password': z.string().exactOptional(),
        'proxy.password@TypeHint': z.string().exactOptional(),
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
      z.object({
        alias: z.string().exactOptional(),
        'alias@TypeHint': z.string().exactOptional(),
        'dav.create-absolute-uri': z.stringbool().exactOptional(),
        'dav.create-absolute-uri@TypeHint': z.string().exactOptional(),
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
      z.object({
        'allow.empty': z.stringbool().exactOptional(),
        'allow.empty@TypeHint': z.string().exactOptional(),
        'allow.hosts': z.string().exactOptional(),
        'allow.hosts@TypeHint': z.string().exactOptional(),
        'allow.hosts.regexp': z.string().exactOptional(),
        'allow.hosts.regexp@TypeHint': z.string().exactOptional(),
        'filter.methods': z.string().exactOptional(),
        'filter.methods@TypeHint': z.string().exactOptional(),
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
      z.object({
        'json.maximumresults': z.string().exactOptional(),
        'json.maximumresults@TypeHint': z.string().exactOptional(),
        'enable.html': z.stringbool().exactOptional(),
        'enable.html@TypeHint': z.string().exactOptional(),
        'enable.txt': z.stringbool().exactOptional(),
        'enable.txt@TypeHint': z.string().exactOptional(),
        'enable.xml': z.stringbool().exactOptional(),
        'enable.xml@TypeHint': z.string().exactOptional(),
      }),
    ),
  postAppsSystemConfigConfigNodeName: oc
    .route({
      method: 'POST',
      path: '/apps/system/config/{configNodeName}',
      tags: ['sling'],
      successStatus: 201,
    })
    .input(z.object({ configNodeName: z.string() })),
  getBinQuerybuilderJson: oc
    .route({ method: 'GET', path: '/bin/querybuilder.json', tags: ['sling'] })
    .input(
      z.object({
        path: z.string(),
        'p.limit': z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        '1_property': z.string(),
        '1_property.value': z.string(),
      }),
    ),
  postBinQuerybuilderJson: oc
    .route({ method: 'POST', path: '/bin/querybuilder.json', tags: ['sling'], successStatus: 201 })
    .input(
      z.object({
        path: z.string(),
        'p.limit': z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        '1_property': z.string(),
        '1_property.value': z.string(),
      }),
    ),
  postCrxExplorerUiSetpasswordJsp: oc
    .route({
      method: 'POST',
      path: '/crx/explorer/ui/setpassword.jsp',
      tags: ['crx'],
      successStatus: 201,
    })
    .input(z.object({ old: z.string(), plain: z.string(), verify: z.string() })),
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
    .input(z.object({ cmd: z.string() })),
  postCrxPackmgrServiceJsonPath: oc
    .route({
      method: 'POST',
      path: '/crx/packmgr/service/.json/{path}',
      tags: ['crx'],
      successStatus: 201,
    })
    .input(
      z.object({
        path: z.string(),
        cmd: z.string(),
        groupName: z.string().exactOptional(),
        packageName: z.string().exactOptional(),
        packageVersion: z.string().exactOptional(),
        _charset_: z.string().exactOptional(),
        force: z.stringbool().exactOptional(),
        recursive: z.stringbool().exactOptional(),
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
      z.object({
        groupName: z.string(),
        packageName: z.string(),
        version: z.string(),
        path: z.string(),
        filter: z.string().exactOptional(),
        _charset_: z.string().exactOptional(),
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
    .input(z.object({ group: z.string(), name: z.string(), version: z.string() })),
  getEtcPackagesGroupNameVersionZipJcrContentVltDefinitionFilterTidy2Json: oc
    .route({
      method: 'GET',
      path: '/etc/packages/{group}/{name}-{version}.zip/jcr:content/vlt:definition/filter.tidy.2.json',
      tags: ['sling'],
    })
    .input(z.object({ group: z.string(), name: z.string(), version: z.string() })),
  getEtcReplicationAgentsRunmode1Json: oc
    .route({ method: 'GET', path: '/etc/replication/agents.{runmode}.-1.json', tags: ['sling'] })
    .input(z.object({ runmode: z.string() })),
  getEtcReplicationAgentsRunmodeName: oc
    .route({ method: 'GET', path: '/etc/replication/agents.{runmode}/{name}', tags: ['sling'] })
    .input(z.object({ runmode: z.string(), name: z.string() })),
  postEtcReplicationAgentsRunmodeName: oc
    .route({
      method: 'POST',
      path: '/etc/replication/agents.{runmode}/{name}',
      tags: ['sling'],
      successStatus: 201,
    })
    .input(
      z.object({
        runmode: z.string(),
        name: z.string(),
        'jcr:content/cq:distribute': z.stringbool().exactOptional(),
        'jcr:content/cq:distribute@TypeHint': z.string().exactOptional(),
        'jcr:content/cq:name': z.string().exactOptional(),
        'jcr:content/cq:template': z.string().exactOptional(),
        'jcr:content/enabled': z.stringbool().exactOptional(),
        'jcr:content/jcr:description': z.string().exactOptional(),
        'jcr:content/jcr:lastModified': z.string().exactOptional(),
        'jcr:content/jcr:lastModifiedBy': z.string().exactOptional(),
        'jcr:content/jcr:mixinTypes': z.string().exactOptional(),
        'jcr:content/jcr:title': z.string().exactOptional(),
        'jcr:content/logLevel': z.string().exactOptional(),
        'jcr:content/noStatusUpdate': z.stringbool().exactOptional(),
        'jcr:content/noVersioning': z.stringbool().exactOptional(),
        'jcr:content/protocolConnectTimeout': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'jcr:content/protocolHTTPConnectionClosed': z.stringbool().exactOptional(),
        'jcr:content/protocolHTTPExpired': z.string().exactOptional(),
        'jcr:content/protocolHTTPHeaders': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'jcr:content/protocolHTTPHeaders@TypeHint': z.string().exactOptional(),
        'jcr:content/protocolHTTPMethod': z.string().exactOptional(),
        'jcr:content/protocolHTTPSRelaxed': z.stringbool().exactOptional(),
        'jcr:content/protocolInterface': z.string().exactOptional(),
        'jcr:content/protocolSocketTimeout': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'jcr:content/protocolVersion': z.string().exactOptional(),
        'jcr:content/proxyNTLMDomain': z.string().exactOptional(),
        'jcr:content/proxyNTLMHost': z.string().exactOptional(),
        'jcr:content/proxyHost': z.string().exactOptional(),
        'jcr:content/proxyPassword': z.string().exactOptional(),
        'jcr:content/proxyPort': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'jcr:content/proxyUser': z.string().exactOptional(),
        'jcr:content/queueBatchMaxSize': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'jcr:content/queueBatchMode': z.string().exactOptional(),
        'jcr:content/queueBatchWaitTime': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'jcr:content/retryDelay': z.string().exactOptional(),
        'jcr:content/reverseReplication': z.stringbool().exactOptional(),
        'jcr:content/serializationType': z.string().exactOptional(),
        'jcr:content/sling:resourceType': z.string().exactOptional(),
        'jcr:content/ssl': z.string().exactOptional(),
        'jcr:content/transportNTLMDomain': z.string().exactOptional(),
        'jcr:content/transportNTLMHost': z.string().exactOptional(),
        'jcr:content/transportPassword': z.string().exactOptional(),
        'jcr:content/transportUri': z.string().exactOptional(),
        'jcr:content/transportUser': z.string().exactOptional(),
        'jcr:content/triggerDistribute': z.stringbool().exactOptional(),
        'jcr:content/triggerModified': z.stringbool().exactOptional(),
        'jcr:content/triggerOnOffTime': z.stringbool().exactOptional(),
        'jcr:content/triggerReceive': z.stringbool().exactOptional(),
        'jcr:content/triggerSpecific': z.stringbool().exactOptional(),
        'jcr:content/userId': z.string().exactOptional(),
        'jcr:primaryType': z.string().exactOptional(),
        ':operation': z.string().exactOptional(),
      }),
    ),
  deleteEtcReplicationAgentsRunmodeName: oc
    .route({
      method: 'DELETE',
      path: '/etc/replication/agents.{runmode}/{name}',
      tags: ['sling'],
      successStatus: 204,
    })
    .input(z.object({ runmode: z.string(), name: z.string() })),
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
      z.object({
        authorizableId: z.string(),
        intermediatePath: z.string(),
        createUser: z.string().exactOptional(),
        createGroup: z.string().exactOptional(),
        'rep:password': z.string().exactOptional(),
        'profile/givenName': z.string().exactOptional(),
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
      z.object({
        keystorePassword: z.string(),
        keystorePasswordConfirm: z.string(),
        truststorePassword: z.string(),
        truststorePasswordConfirm: z.string(),
        httpsHostname: z.string(),
        httpsPort: z.string(),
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
      z.object({
        ':operation': z.string().exactOptional(),
        newPassword: z.string().exactOptional(),
        rePassword: z.string().exactOptional(),
        keyStoreType: z.string().exactOptional(),
        removeAlias: z.string().exactOptional(),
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
      z.object({
        ignoredeactivated: z.stringbool(),
        onlymodified: z.stringbool(),
        path: z.string(),
        cmd: z.string().default('activate'),
      }),
    ),
  postSystemConsoleBundlesName: oc
    .route({
      method: 'POST',
      path: '/system/console/bundles/{name}',
      tags: ['console'],
      successStatus: 201,
    })
    .input(z.object({ name: z.string(), action: z.string() })),
  getSystemConsoleBundlesNameJson: oc
    .route({
      method: 'GET',
      path: '/system/console/bundles/{name}.json',
      tags: ['console'],
      successDescription: 'Retrieved bundle info',
    })
    .input(z.object({ name: z.string() }))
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
  postSystemConsoleJmxComAdobeGraniteTypeRepositoryOpAction: oc
    .route({
      method: 'POST',
      path: '/system/console/jmx/com.adobe.granite:type=Repository/op/{action}',
      tags: ['console'],
      successStatus: 201,
    })
    .input(z.object({ action: z.string() })),
  getSystemConsoleStatusProductinfoJson: oc.route({
    method: 'GET',
    path: '/system/console/status-productinfo.json',
    tags: ['console'],
  }),
  getSystemHealth: oc
    .route({ method: 'GET', path: '/system/health', tags: ['custom'] })
    .input(
      z.object({ tags: z.string().exactOptional(), combineTagsOr: z.stringbool().exactOptional() }),
    ),
  postIntermediatePathAuthorizableIdKsHtml: oc
    .route({
      method: 'POST',
      path: '/{intermediatePath}/{authorizableId}.ks.html',
      tags: ['sling'],
      successDescription: 'Retrieved Authorizable Keystore info',
    })
    .input(
      z.object({
        intermediatePath: z.string(),
        authorizableId: z.string(),
        ':operation': z.string().exactOptional(),
        currentPassword: z.string().exactOptional(),
        newPassword: z.string().exactOptional(),
        rePassword: z.string().exactOptional(),
        keyPassword: z.string().exactOptional(),
        keyStorePass: z.string().exactOptional(),
        alias: z.string().exactOptional(),
        newAlias: z.string().exactOptional(),
        removeAlias: z.string().exactOptional(),
      }),
    ),
  getIntermediatePathAuthorizableIdKsJson: oc
    .route({
      method: 'GET',
      path: '/{intermediatePath}/{authorizableId}.ks.json',
      tags: ['sling'],
      successDescription: 'Retrieved Authorizable Keystore info',
    })
    .input(z.object({ intermediatePath: z.string(), authorizableId: z.string() })),
  getIntermediatePathAuthorizableIdKeystoreStoreP12: oc
    .route({
      method: 'GET',
      path: '/{intermediatePath}/{authorizableId}/keystore/store.p12',
      tags: ['sling'],
    })
    .input(z.object({ intermediatePath: z.string(), authorizableId: z.string() })),
  postPath: oc
    .route({ method: 'POST', path: '/{path}/', tags: ['sling'], successStatus: 201 })
    .input(z.object({ path: z.string(), 'jcr:primaryType': z.string(), ':name': z.string() })),
  getPathName: oc
    .route({ method: 'GET', path: '/{path}/{name}', tags: ['sling'] })
    .input(z.object({ path: z.string(), name: z.string() })),
  postPathName: oc
    .route({ method: 'POST', path: '/{path}/{name}', tags: ['sling'], successStatus: 201 })
    .input(
      z.object({
        path: z.string(),
        name: z.string(),
        ':operation': z.string().exactOptional(),
        deleteAuthorizable: z.string().exactOptional(),
      }),
    ),
  deletePathName: oc
    .route({ method: 'DELETE', path: '/{path}/{name}', tags: ['sling'], successStatus: 204 })
    .input(z.object({ path: z.string(), name: z.string() })),
  postPathNameRwHtml: oc
    .route({ method: 'POST', path: '/{path}/{name}.rw.html', tags: ['sling'], successStatus: 201 })
    .input(
      z.object({ path: z.string(), name: z.string(), addMembers: z.string().exactOptional() }),
    ),
}
