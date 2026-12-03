import { oc } from '@orpc/contract'
import * as z from 'zod'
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
} from './components'

export const contract = {
  getV1Name: oc
    .route({
      method: 'GET',
      path: '/v1/{name}',
      tags: ['projects'],
      description: 'Gets details of a single TrustConfig.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(TrustConfigSchema),
  deleteV1Name: oc
    .route({
      method: 'DELETE',
      path: '/v1/{name}',
      tags: ['projects'],
      description: 'Deletes a single TrustConfig.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        etag: z.string().exactOptional(),
      }),
    )
    .output(OperationSchema),
  patchV1Name: oc
    .route({
      method: 'PATCH',
      path: '/v1/{name}',
      tags: ['projects'],
      description: 'Updates a TrustConfig.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        updateMask: z.string().exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The creation timestamp of a TrustConfig.',
            readOnly: true,
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'One or more paragraphs of text description of a TrustConfig.' })
          .exactOptional(),
        etag: z
          .string()
          .meta({
            description:
              'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'Set of labels associated with a TrustConfig.' })
          .exactOptional(),
        trustStores: z
          .array(TrustStoreSchema)
          .meta({
            description:
              'Set of trust stores to perform validation against. This field is supported when TrustConfig is configured with Load Balancers, currently not supported for SPIFFE certificate validation. Only one TrustStore specified is currently allowed.',
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The last update timestamp of a TrustConfig.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1NameLocations: oc
    .route({
      method: 'GET',
      path: '/v1/{name}/locations',
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListLocationsResponseSchema),
  getV1NameOperations: oc
    .route({
      method: 'GET',
      path: '/v1/{name}/operations',
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListOperationsResponseSchema),
  postV1NameCancel: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:cancel',
      tags: ['projects'],
      description:
        "Starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`. Clients can use Operations.GetOperation or other methods to check whether the cancellation succeeded or whether the operation completed despite cancellation. On successful cancellation, the operation is not deleted; instead, it becomes an operation with an Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(EmptySchema),
  getV1ParentCertificateIssuanceConfigs: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/certificateIssuanceConfigs',
      tags: ['projects'],
      description: 'Lists CertificateIssuanceConfigs in a given project and location.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListCertificateIssuanceConfigsResponseSchema),
  postV1ParentCertificateIssuanceConfigs: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/certificateIssuanceConfigs',
      tags: ['projects'],
      description: 'Creates a new CertificateIssuanceConfig in a given project and location.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        certificateIssuanceConfigId: z.string().exactOptional(),
        certificateAuthorityConfig: CertificateAuthorityConfigSchema.exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The creation timestamp of a CertificateIssuanceConfig.',
            readOnly: true,
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'One or more paragraphs of text description of a CertificateIssuanceConfig.',
          })
          .exactOptional(),
        keyAlgorithm: z
          .enum(['KEY_ALGORITHM_UNSPECIFIED', 'RSA_2048', 'ECDSA_P256'])
          .meta({
            description: 'Required. The key algorithm to use when generating the private key.',
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'Set of labels associated with a CertificateIssuanceConfig.' })
          .exactOptional(),
        lifetime: z
          .string()
          .meta({ description: 'Required. Workload certificate lifetime requested.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'A user-defined name of the certificate issuance config. CertificateIssuanceConfig names must be unique globally and match pattern `projects/*/locations/*/certificateIssuanceConfigs/*`.',
          })
          .exactOptional(),
        rotationWindowPercentage: z
          .int32()
          .meta({
            description:
              'Required. Specifies the percentage of elapsed time of the certificate lifetime to wait before renewing the certificate. Must be a number between 1-99, inclusive.',
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The last update timestamp of a CertificateIssuanceConfig.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1ParentCertificateMapEntries: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/certificateMapEntries',
      tags: ['projects'],
      description: 'Lists CertificateMapEntries in a given project and location.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListCertificateMapEntriesResponseSchema),
  postV1ParentCertificateMapEntries: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/certificateMapEntries',
      tags: ['projects'],
      description: 'Creates a new CertificateMapEntry in a given project and location.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        certificateMapEntryId: z.string().exactOptional(),
        certificates: z
          .array(z.string())
          .meta({
            description:
              'A set of Certificates defines for the given `hostname`. There can be defined up to four certificates in each Certificate Map Entry. Each certificate must match pattern `projects/*/locations/*/certificates/*`.',
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The creation timestamp of a Certificate Map Entry.',
            readOnly: true,
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'One or more paragraphs of text description of a certificate map entry.',
          })
          .exactOptional(),
        hostname: z
          .string()
          .meta({
            description:
              'A Hostname (FQDN, e.g. `example.com`) or a wildcard hostname expression (`*.example.com`) for a set of hostnames with common suffix. Used as Server Name Indication (SNI) for selecting a proper certificate.',
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'Set of labels associated with a Certificate Map Entry.' })
          .exactOptional(),
        matcher: z
          .enum(['MATCHER_UNSPECIFIED', 'PRIMARY'])
          .meta({
            description: 'A predefined matcher for particular cases, other than SNI selection.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'A user-defined name of the Certificate Map Entry. Certificate Map Entry names must be unique globally and match pattern `projects/*/locations/*/certificateMaps/*/certificateMapEntries/*`.',
          })
          .exactOptional(),
        state: z
          .enum(['SERVING_STATE_UNSPECIFIED', 'ACTIVE', 'PENDING'])
          .meta({
            description: 'Output only. A serving state of this Certificate Map Entry.',
            readOnly: true,
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The update timestamp of a Certificate Map Entry.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1ParentCertificateMaps: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/certificateMaps',
      tags: ['projects'],
      description: 'Lists CertificateMaps in a given project and location.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListCertificateMapsResponseSchema),
  postV1ParentCertificateMaps: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/certificateMaps',
      tags: ['projects'],
      description: 'Creates a new CertificateMap in a given project and location.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        certificateMapId: z.string().exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The creation timestamp of a Certificate Map.',
            readOnly: true,
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'One or more paragraphs of text description of a certificate map.' })
          .exactOptional(),
        gclbTargets: z
          .array(GclbTargetSchema)
          .meta({
            description:
              "Output only. A list of GCLB targets that use this Certificate Map. A Target Proxy is only present on this list if it's attached to a Forwarding Rule.",
            readOnly: true,
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'Set of labels associated with a Certificate Map.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'A user-defined name of the Certificate Map. Certificate Map names must be unique globally and match pattern `projects/*/locations/*/certificateMaps/*`.',
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The update timestamp of a Certificate Map.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1ParentCertificates: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/certificates',
      tags: ['projects'],
      description: 'Lists Certificates in a given project and location.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListCertificatesResponseSchema),
  postV1ParentCertificates: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/certificates',
      tags: ['projects'],
      description: 'Creates a new Certificate in a given project and location.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        certificateId: z.string().exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The creation timestamp of a Certificate.',
            readOnly: true,
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'One or more paragraphs of text description of a certificate.' })
          .exactOptional(),
        expireTime: z
          .string()
          .meta({
            description: 'Output only. The expiry timestamp of a Certificate.',
            readOnly: true,
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'Set of labels associated with a Certificate.' })
          .exactOptional(),
        managed: ManagedCertificateSchema.exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'A user-defined name of the certificate. Certificate names must be unique globally and match pattern `projects/*/locations/*/certificates/*`.',
          })
          .exactOptional(),
        pemCertificate: z
          .string()
          .meta({ description: 'Output only. The PEM-encoded certificate chain.', readOnly: true })
          .exactOptional(),
        sanDnsnames: z
          .array(z.string())
          .meta({
            description:
              "Output only. The list of Subject Alternative Names of dnsName type defined in the certificate (see RFC 5280 4.2.1.6). Managed certificates that haven't been provisioned yet have this field populated with a value of the managed.domains field.",
            readOnly: true,
          })
          .exactOptional(),
        scope: z
          .enum(['DEFAULT', 'EDGE_CACHE'])
          .meta({ description: 'Immutable. The scope of the certificate.' })
          .exactOptional(),
        selfManaged: SelfManagedCertificateSchema.exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The last update timestamp of a Certificate.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1ParentDnsAuthorizations: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/dnsAuthorizations',
      tags: ['projects'],
      description: 'Lists DnsAuthorizations in a given project and location.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListDnsAuthorizationsResponseSchema),
  postV1ParentDnsAuthorizations: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/dnsAuthorizations',
      tags: ['projects'],
      description: 'Creates a new DnsAuthorization in a given project and location.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        dnsAuthorizationId: z.string().exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The creation timestamp of a DnsAuthorization.',
            readOnly: true,
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'One or more paragraphs of text description of a DnsAuthorization.',
          })
          .exactOptional(),
        dnsResourceRecord: DnsResourceRecordSchema.exactOptional(),
        domain: z
          .string()
          .meta({
            description:
              'Required. Immutable. A domain that is being authorized. A DnsAuthorization resource covers a single domain and its wildcard, e.g. authorization for `example.com` can be used to issue certificates for `example.com` and `*.example.com`.',
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'Set of labels associated with a DnsAuthorization.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'A user-defined name of the dns authorization. DnsAuthorization names must be unique globally and match pattern `projects/*/locations/*/dnsAuthorizations/*`.',
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The last update timestamp of a DnsAuthorization.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1ParentTrustConfigs: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/trustConfigs',
      tags: ['projects'],
      description: 'Lists TrustConfigs in a given project and location.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListTrustConfigsResponseSchema),
  postV1ParentTrustConfigs: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/trustConfigs',
      tags: ['projects'],
      description: 'Creates a new TrustConfig in a given project and location.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        trustConfigId: z.string().exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The creation timestamp of a TrustConfig.',
            readOnly: true,
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'One or more paragraphs of text description of a TrustConfig.' })
          .exactOptional(),
        etag: z
          .string()
          .meta({
            description:
              'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'Set of labels associated with a TrustConfig.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'A user-defined name of the trust config. TrustConfig names must be unique globally and match pattern `projects/*/locations/*/trustConfigs/*`.',
          })
          .exactOptional(),
        trustStores: z
          .array(TrustStoreSchema)
          .meta({
            description:
              'Set of trust stores to perform validation against. This field is supported when TrustConfig is configured with Load Balancers, currently not supported for SPIFFE certificate validation. Only one TrustStore specified is currently allowed.',
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The last update timestamp of a TrustConfig.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
}
