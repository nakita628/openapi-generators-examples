import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CertificateAuthorityConfigSchema,
  DnsResourceRecordSchema,
  EmptySchema,
  GclbTargetSchema,
  ListCertificateIssuanceConfigsResponseSchema,
  ListCertificateMapEntriesResponseSchema,
  ListCertificateMapsResponseSchema,
  ListCertificatesResponseSchema,
  ListDnsAuthorizationsResponseSchema,
  ListLocationsResponseSchema,
  ListOperationsResponseSchema,
  ListTrustConfigsResponseSchema,
  ManagedCertificateSchema,
  OperationSchema,
  SelfManagedCertificateSchema,
  TrustConfigSchema,
  TrustStoreSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(TrustConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        etag: v.optional(v.string()),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        updateMask: v.optional(v.string()),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The creation timestamp of a TrustConfig.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('One or more paragraphs of text description of a TrustConfig.'),
          ),
        ),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
            ),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Set of labels associated with a TrustConfig.'),
          ),
        ),
        trustStores: v.optional(
          v.pipe(
            v.array(TrustStoreSchema),
            v.description(
              'Set of trust stores to perform validation against. This field is supported when TrustConfig is configured with Load Balancers, currently not supported for SPIFFE certificate validation. Only one TrustStore specified is currently allowed.',
            ),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The last update timestamp of a TrustConfig.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameLocations: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        filter: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameOperations: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        filter: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListOperationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameCancel: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentCertificateIssuanceConfigs: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListCertificateIssuanceConfigsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentCertificateIssuanceConfigs: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        certificateIssuanceConfigId: v.optional(v.string()),
        certificateAuthorityConfig: v.optional(
          v.pipe(
            CertificateAuthorityConfigSchema,
            v.description(
              'Required. The CA that issues the workload certificate. It includes the CA address, type, authentication to CA service, etc.',
            ),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The creation timestamp of a CertificateIssuanceConfig.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'One or more paragraphs of text description of a CertificateIssuanceConfig.',
            ),
          ),
        ),
        keyAlgorithm: v.optional(
          v.pipe(
            v.picklist(['KEY_ALGORITHM_UNSPECIFIED', 'RSA_2048', 'ECDSA_P256']),
            v.description('Required. The key algorithm to use when generating the private key.'),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Set of labels associated with a CertificateIssuanceConfig.'),
          ),
        ),
        lifetime: v.optional(
          v.pipe(v.string(), v.description('Required. Workload certificate lifetime requested.')),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A user-defined name of the certificate issuance config. CertificateIssuanceConfig names must be unique globally and match pattern `projects/*/locations/*/certificateIssuanceConfigs/*`.',
            ),
          ),
        ),
        rotationWindowPercentage: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Required. Specifies the percentage of elapsed time of the certificate lifetime to wait before renewing the certificate. Must be a number between 1-99, inclusive.',
            ),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The last update timestamp of a CertificateIssuanceConfig.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentCertificateMapEntries: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListCertificateMapEntriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentCertificateMapEntries: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        certificateMapEntryId: v.optional(v.string()),
        certificates: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A set of Certificates defines for the given `hostname`. There can be defined up to four certificates in each Certificate Map Entry. Each certificate must match pattern `projects/*/locations/*/certificates/*`.',
            ),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The creation timestamp of a Certificate Map Entry.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('One or more paragraphs of text description of a certificate map entry.'),
          ),
        ),
        hostname: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A Hostname (FQDN, e.g. `example.com`) or a wildcard hostname expression (`*.example.com`) for a set of hostnames with common suffix. Used as Server Name Indication (SNI) for selecting a proper certificate.',
            ),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Set of labels associated with a Certificate Map Entry.'),
          ),
        ),
        matcher: v.optional(
          v.pipe(
            v.picklist(['MATCHER_UNSPECIFIED', 'PRIMARY']),
            v.description('A predefined matcher for particular cases, other than SNI selection.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A user-defined name of the Certificate Map Entry. Certificate Map Entry names must be unique globally and match pattern `projects/*/locations/*/certificateMaps/*/certificateMapEntries/*`.',
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['SERVING_STATE_UNSPECIFIED', 'ACTIVE', 'PENDING']),
            v.description('Output only. A serving state of this Certificate Map Entry.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The update timestamp of a Certificate Map Entry.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentCertificateMaps: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListCertificateMapsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentCertificateMaps: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        certificateMapId: v.optional(v.string()),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The creation timestamp of a Certificate Map.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('One or more paragraphs of text description of a certificate map.'),
          ),
        ),
        gclbTargets: v.optional(
          v.pipe(
            v.array(GclbTargetSchema),
            v.description(
              "Output only. A list of GCLB targets that use this Certificate Map. A Target Proxy is only present on this list if it's attached to a Forwarding Rule.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Set of labels associated with a Certificate Map.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A user-defined name of the Certificate Map. Certificate Map names must be unique globally and match pattern `projects/*/locations/*/certificateMaps/*`.',
            ),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The update timestamp of a Certificate Map.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentCertificates: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListCertificatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentCertificates: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        certificateId: v.optional(v.string()),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The creation timestamp of a Certificate.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('One or more paragraphs of text description of a certificate.'),
          ),
        ),
        expireTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The expiry timestamp of a Certificate.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Set of labels associated with a Certificate.'),
          ),
        ),
        managed: v.optional(
          v.pipe(
            ManagedCertificateSchema,
            v.description('If set, contains configuration and state of a managed certificate.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A user-defined name of the certificate. Certificate names must be unique globally and match pattern `projects/*/locations/*/certificates/*`.',
            ),
          ),
        ),
        pemCertificate: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The PEM-encoded certificate chain.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        sanDnsnames: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Output only. The list of Subject Alternative Names of dnsName type defined in the certificate (see RFC 5280 4.2.1.6). Managed certificates that haven't been provisioned yet have this field populated with a value of the managed.domains field.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        scope: v.optional(
          v.pipe(
            v.picklist(['DEFAULT', 'EDGE_CACHE']),
            v.description('Immutable. The scope of the certificate.'),
          ),
        ),
        selfManaged: v.optional(
          v.pipe(
            SelfManagedCertificateSchema,
            v.description('If set, defines data of a self-managed certificate.'),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The last update timestamp of a Certificate.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentDnsAuthorizations: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListDnsAuthorizationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentDnsAuthorizations: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        dnsAuthorizationId: v.optional(v.string()),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The creation timestamp of a DnsAuthorization.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('One or more paragraphs of text description of a DnsAuthorization.'),
          ),
        ),
        dnsResourceRecord: v.optional(
          v.pipe(
            DnsResourceRecordSchema,
            v.description(
              'Output only. DNS Resource Record that needs to be added to DNS configuration.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        domain: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Immutable. A domain that is being authorized. A DnsAuthorization resource covers a single domain and its wildcard, e.g. authorization for `example.com` can be used to issue certificates for `example.com` and `*.example.com`.',
            ),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Set of labels associated with a DnsAuthorization.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A user-defined name of the dns authorization. DnsAuthorization names must be unique globally and match pattern `projects/*/locations/*/dnsAuthorizations/*`.',
            ),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The last update timestamp of a DnsAuthorization.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentTrustConfigs: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListTrustConfigsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentTrustConfigs: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        trustConfigId: v.optional(v.string()),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The creation timestamp of a TrustConfig.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('One or more paragraphs of text description of a TrustConfig.'),
          ),
        ),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
            ),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Set of labels associated with a TrustConfig.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A user-defined name of the trust config. TrustConfig names must be unique globally and match pattern `projects/*/locations/*/trustConfigs/*`.',
            ),
          ),
        ),
        trustStores: v.optional(
          v.pipe(
            v.array(TrustStoreSchema),
            v.description(
              'Set of trust stores to perform validation against. This field is supported when TrustConfig is configured with Load Balancers, currently not supported for SPIFFE certificate validation. Only one TrustStore specified is currently allowed.',
            ),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The last update timestamp of a TrustConfig.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
