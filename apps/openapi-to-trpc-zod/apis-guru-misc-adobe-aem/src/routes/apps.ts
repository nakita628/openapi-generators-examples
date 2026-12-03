import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const appsRouter = t.router({
  postAppsSystemConfigComAdobeGraniteAuthSamlSamlAuthenticationHandlerConfig: t.procedure
    .input(
      z.object({
        keyStorePassword: z.string().exactOptional(),
        'keyStorePassword@TypeHint': z.string().exactOptional(),
        'service.ranking': z.int().exactOptional(),
        'service.ranking@TypeHint': z.string().exactOptional(),
        idpHttpRedirect: z.boolean().exactOptional(),
        'idpHttpRedirect@TypeHint': z.string().exactOptional(),
        createUser: z.boolean().exactOptional(),
        'createUser@TypeHint': z.string().exactOptional(),
        defaultRedirectUrl: z.string().exactOptional(),
        'defaultRedirectUrl@TypeHint': z.string().exactOptional(),
        userIDAttribute: z.string().exactOptional(),
        'userIDAttribute@TypeHint': z.string().exactOptional(),
        defaultGroups: z.array(z.string()).exactOptional(),
        'defaultGroups@TypeHint': z.string().exactOptional(),
        idpCertAlias: z.string().exactOptional(),
        'idpCertAlias@TypeHint': z.string().exactOptional(),
        addGroupMemberships: z.boolean().exactOptional(),
        'addGroupMemberships@TypeHint': z.string().exactOptional(),
        path: z.array(z.string()).exactOptional(),
        'path@TypeHint': z.string().exactOptional(),
        synchronizeAttributes: z.array(z.string()).exactOptional(),
        'synchronizeAttributes@TypeHint': z.string().exactOptional(),
        clockTolerance: z.int().exactOptional(),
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
        handleLogout: z.boolean().exactOptional(),
        'handleLogout@TypeHint': z.string().exactOptional(),
        spPrivateKeyAlias: z.string().exactOptional(),
        'spPrivateKeyAlias@TypeHint': z.string().exactOptional(),
        useEncryption: z.boolean().exactOptional(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsSystemConfigComShinesolutionsAemPasswordresetActivator: t.procedure
    .input(
      z.object({
        'pwdreset.authorizables': z.array(z.string()).exactOptional(),
        'pwdreset.authorizables@TypeHint': z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsSystemConfigComShinesolutionsHealthcheckHcImplActiveBundleHealthCheck: t.procedure
    .input(
      z.object({
        'bundles.ignored': z.array(z.string()).exactOptional(),
        'bundles.ignored@TypeHint': z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsSystemConfigOrgApacheFelixHttp: t.procedure
    .input(
      z.object({
        'org.apache.felix.https.nio': z.boolean().exactOptional(),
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
        'org.apache.felix.https.enable': z.boolean().exactOptional(),
        'org.apache.felix.https.enable@TypeHint': z.string().exactOptional(),
        'org.osgi.service.http.port.secure': z.string().exactOptional(),
        'org.osgi.service.http.port.secure@TypeHint': z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsSystemConfigOrgApacheHttpProxyconfiguratorConfig: t.procedure
    .input(
      z.object({
        'proxy.host': z.string().exactOptional(),
        'proxy.host@TypeHint': z.string().exactOptional(),
        'proxy.port': z.int().exactOptional(),
        'proxy.port@TypeHint': z.string().exactOptional(),
        'proxy.exceptions': z.array(z.string()).exactOptional(),
        'proxy.exceptions@TypeHint': z.string().exactOptional(),
        'proxy.enabled': z.boolean().exactOptional(),
        'proxy.enabled@TypeHint': z.string().exactOptional(),
        'proxy.user': z.string().exactOptional(),
        'proxy.user@TypeHint': z.string().exactOptional(),
        'proxy.password': z.string().exactOptional(),
        'proxy.password@TypeHint': z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsSystemConfigOrgApacheSlingJcrDavexImplServletsSlingDavExServlet: t.procedure
    .input(
      z.object({
        alias: z.string().exactOptional(),
        'alias@TypeHint': z.string().exactOptional(),
        'dav.create-absolute-uri': z.boolean().exactOptional(),
        'dav.create-absolute-uri@TypeHint': z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsSystemConfigOrgApacheSlingSecurityImplReferrerFilter: t.procedure
    .input(
      z.object({
        'allow.empty': z.boolean().exactOptional(),
        'allow.empty@TypeHint': z.string().exactOptional(),
        'allow.hosts': z.string().exactOptional(),
        'allow.hosts@TypeHint': z.string().exactOptional(),
        'allow.hosts.regexp': z.string().exactOptional(),
        'allow.hosts.regexp@TypeHint': z.string().exactOptional(),
        'filter.methods': z.string().exactOptional(),
        'filter.methods@TypeHint': z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsSystemConfigOrgApacheSlingServletsGetDefaultGetServlet: t.procedure
    .input(
      z.object({
        'json.maximumresults': z.string().exactOptional(),
        'json.maximumresults@TypeHint': z.string().exactOptional(),
        'enable.html': z.boolean().exactOptional(),
        'enable.html@TypeHint': z.string().exactOptional(),
        'enable.txt': z.boolean().exactOptional(),
        'enable.txt@TypeHint': z.string().exactOptional(),
        'enable.xml': z.boolean().exactOptional(),
        'enable.xml@TypeHint': z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsSystemConfigConfigNodeName: t.procedure
    .input(z.object({ configNodeName: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
