import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const appsRouter = t.router({
  postAppsSystemConfigComAdobeGraniteAuthSamlSamlAuthenticationHandlerConfig: t.procedure
    .input(
      v.partial(
        v.object({
          keyStorePassword: v.string(),
          'keyStorePassword@TypeHint': v.string(),
          'service.ranking': v.pipe(v.number(), v.integer()),
          'service.ranking@TypeHint': v.string(),
          idpHttpRedirect: v.boolean(),
          'idpHttpRedirect@TypeHint': v.string(),
          createUser: v.boolean(),
          'createUser@TypeHint': v.string(),
          defaultRedirectUrl: v.string(),
          'defaultRedirectUrl@TypeHint': v.string(),
          userIDAttribute: v.string(),
          'userIDAttribute@TypeHint': v.string(),
          defaultGroups: v.array(v.string()),
          'defaultGroups@TypeHint': v.string(),
          idpCertAlias: v.string(),
          'idpCertAlias@TypeHint': v.string(),
          addGroupMemberships: v.boolean(),
          'addGroupMemberships@TypeHint': v.string(),
          path: v.array(v.string()),
          'path@TypeHint': v.string(),
          synchronizeAttributes: v.array(v.string()),
          'synchronizeAttributes@TypeHint': v.string(),
          clockTolerance: v.pipe(v.number(), v.integer()),
          'clockTolerance@TypeHint': v.string(),
          groupMembershipAttribute: v.string(),
          'groupMembershipAttribute@TypeHint': v.string(),
          idpUrl: v.string(),
          'idpUrl@TypeHint': v.string(),
          logoutUrl: v.string(),
          'logoutUrl@TypeHint': v.string(),
          serviceProviderEntityId: v.string(),
          'serviceProviderEntityId@TypeHint': v.string(),
          assertionConsumerServiceURL: v.string(),
          'assertionConsumerServiceURL@TypeHint': v.string(),
          handleLogout: v.boolean(),
          'handleLogout@TypeHint': v.string(),
          spPrivateKeyAlias: v.string(),
          'spPrivateKeyAlias@TypeHint': v.string(),
          useEncryption: v.boolean(),
          'useEncryption@TypeHint': v.string(),
          nameIdFormat: v.string(),
          'nameIdFormat@TypeHint': v.string(),
          digestMethod: v.string(),
          'digestMethod@TypeHint': v.string(),
          signatureMethod: v.string(),
          'signatureMethod@TypeHint': v.string(),
          userIntermediatePath: v.string(),
          'userIntermediatePath@TypeHint': v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsSystemConfigComShinesolutionsAemPasswordresetActivator: t.procedure
    .input(
      v.partial(
        v.object({
          'pwdreset.authorizables': v.array(v.string()),
          'pwdreset.authorizables@TypeHint': v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsSystemConfigComShinesolutionsHealthcheckHcImplActiveBundleHealthCheck: t.procedure
    .input(
      v.partial(
        v.object({
          'bundles.ignored': v.array(v.string()),
          'bundles.ignored@TypeHint': v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsSystemConfigOrgApacheFelixHttp: t.procedure
    .input(
      v.partial(
        v.object({
          'org.apache.felix.https.nio': v.boolean(),
          'org.apache.felix.https.nio@TypeHint': v.string(),
          'org.apache.felix.https.keystore': v.string(),
          'org.apache.felix.https.keystore@TypeHint': v.string(),
          'org.apache.felix.https.keystore.password': v.string(),
          'org.apache.felix.https.keystore.password@TypeHint': v.string(),
          'org.apache.felix.https.keystore.key': v.string(),
          'org.apache.felix.https.keystore.key@TypeHint': v.string(),
          'org.apache.felix.https.keystore.key.password': v.string(),
          'org.apache.felix.https.keystore.key.password@TypeHint': v.string(),
          'org.apache.felix.https.truststore': v.string(),
          'org.apache.felix.https.truststore@TypeHint': v.string(),
          'org.apache.felix.https.truststore.password': v.string(),
          'org.apache.felix.https.truststore.password@TypeHint': v.string(),
          'org.apache.felix.https.clientcertificate': v.string(),
          'org.apache.felix.https.clientcertificate@TypeHint': v.string(),
          'org.apache.felix.https.enable': v.boolean(),
          'org.apache.felix.https.enable@TypeHint': v.string(),
          'org.osgi.service.http.port.secure': v.string(),
          'org.osgi.service.http.port.secure@TypeHint': v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsSystemConfigOrgApacheHttpProxyconfiguratorConfig: t.procedure
    .input(
      v.partial(
        v.object({
          'proxy.host': v.string(),
          'proxy.host@TypeHint': v.string(),
          'proxy.port': v.pipe(v.number(), v.integer()),
          'proxy.port@TypeHint': v.string(),
          'proxy.exceptions': v.array(v.string()),
          'proxy.exceptions@TypeHint': v.string(),
          'proxy.enabled': v.boolean(),
          'proxy.enabled@TypeHint': v.string(),
          'proxy.user': v.string(),
          'proxy.user@TypeHint': v.string(),
          'proxy.password': v.string(),
          'proxy.password@TypeHint': v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsSystemConfigOrgApacheSlingJcrDavexImplServletsSlingDavExServlet: t.procedure
    .input(
      v.partial(
        v.object({
          alias: v.string(),
          'alias@TypeHint': v.string(),
          'dav.create-absolute-uri': v.boolean(),
          'dav.create-absolute-uri@TypeHint': v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsSystemConfigOrgApacheSlingSecurityImplReferrerFilter: t.procedure
    .input(
      v.partial(
        v.object({
          'allow.empty': v.boolean(),
          'allow.empty@TypeHint': v.string(),
          'allow.hosts': v.string(),
          'allow.hosts@TypeHint': v.string(),
          'allow.hosts.regexp': v.string(),
          'allow.hosts.regexp@TypeHint': v.string(),
          'filter.methods': v.string(),
          'filter.methods@TypeHint': v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsSystemConfigOrgApacheSlingServletsGetDefaultGetServlet: t.procedure
    .input(
      v.partial(
        v.object({
          'json.maximumresults': v.string(),
          'json.maximumresults@TypeHint': v.string(),
          'enable.html': v.boolean(),
          'enable.html@TypeHint': v.string(),
          'enable.txt': v.boolean(),
          'enable.txt@TypeHint': v.string(),
          'enable.xml': v.boolean(),
          'enable.xml@TypeHint': v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsSystemConfigConfigNodeName: t.procedure
    .input(v.object({ configNodeName: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
