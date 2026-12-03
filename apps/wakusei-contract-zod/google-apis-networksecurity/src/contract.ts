import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  EmptySchema,
  GoogleCloudNetworksecurityV1beta1CertificateProviderSchema,
  GoogleIamV1PolicySchema,
  GoogleIamV1TestIamPermissionsResponseSchema,
  ListAddressGroupReferencesResponseSchema,
  ListAddressGroupsResponseSchema,
  ListAuthorizationPoliciesResponseSchema,
  ListClientTlsPoliciesResponseSchema,
  ListGatewaySecurityPoliciesResponseSchema,
  ListGatewaySecurityPolicyRulesResponseSchema,
  ListLocationsResponseSchema,
  ListOperationsResponseSchema,
  ListServerTlsPoliciesResponseSchema,
  ListTlsInspectionPoliciesResponseSchema,
  ListUrlListsResponseSchema,
  MTLSPolicySchema,
  OperationSchema,
  RuleSchema,
  UrlListSchema,
  ValidationCASchema,
} from './components'

export const contract = {
  postV1beta1AddressGroupAddItems: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{addressGroup}:addItems',
      tags: ['projects'],
      description: 'Adds items to an address group.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        addressGroup: z.string(),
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
        items: z
          .array(z.string())
          .meta({ description: 'Required. List of items to add.' })
          .exactOptional(),
        requestId: z
          .string()
          .meta({
            description:
              'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  postV1beta1AddressGroupCloneItems: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{addressGroup}:cloneItems',
      tags: ['projects'],
      description: 'Clones items from one address group to another.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        addressGroup: z.string(),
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
        requestId: z
          .string()
          .meta({
            description:
              'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
          })
          .exactOptional(),
        sourceAddressGroup: z
          .string()
          .meta({ description: 'Required. Source address group to clone items from.' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1beta1AddressGroupListReferences: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{addressGroup}:listReferences',
      tags: ['projects'],
      description: 'Lists references of an address group.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        addressGroup: z.string(),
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
    .output(ListAddressGroupReferencesResponseSchema),
  postV1beta1AddressGroupRemoveItems: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{addressGroup}:removeItems',
      tags: ['projects'],
      description: 'Removes items from an address group.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        addressGroup: z.string(),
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
        items: z
          .array(z.string())
          .meta({ description: 'Required. List of items to remove.' })
          .exactOptional(),
        requestId: z
          .string()
          .meta({
            description:
              'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1beta1Name: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{name}',
      tags: ['projects'],
      description: 'Gets details of a single UrlList.',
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
    .output(UrlListSchema),
  deleteV1beta1Name: oc
    .route({
      method: 'DELETE',
      path: '/v1beta1/{name}',
      tags: ['projects'],
      description: 'Deletes a single UrlList.',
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
        force: z.stringbool().exactOptional(),
      }),
    )
    .output(OperationSchema),
  patchV1beta1Name: oc
    .route({
      method: 'PATCH',
      path: '/v1beta1/{name}',
      tags: ['projects'],
      description: 'Updates the parameters of a single UrlList.',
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
            description: 'Output only. Time when the security policy was created.',
            readOnly: true,
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Optional. Free-text description of the resource.' })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. Time when the security policy was updated.',
            readOnly: true,
          })
          .exactOptional(),
        values: z
          .array(z.string())
          .meta({ description: 'Required. FQDNs and URLs.' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1beta1NameLocations: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{name}/locations',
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
  getV1beta1NameOperations: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{name}/operations',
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
  postV1beta1NameCancel: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{name}:cancel',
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
  getV1beta1ParentAddressGroups: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{parent}/addressGroups',
      tags: ['projects'],
      description: 'Lists address groups in a given project and location.',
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
    .output(ListAddressGroupsResponseSchema),
  postV1beta1ParentAddressGroups: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{parent}/addressGroups',
      tags: ['projects'],
      description: 'Creates a new address group in a given project and location.',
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
        addressGroupId: z.string().exactOptional(),
        requestId: z.string().exactOptional(),
        capacity: z
          .int32()
          .meta({ description: 'Required. Capacity of the Address Group' })
          .exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The timestamp when the resource was created.',
            readOnly: true,
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Optional. Free-text description of the resource.' })
          .exactOptional(),
        items: z
          .array(z.string())
          .meta({ description: 'Optional. List of items.' })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({
            description: 'Optional. Set of label tags associated with the AddressGroup resource.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Required. Name of the AddressGroup resource. It matches pattern `projects/*/locations/{location}/addressGroups/`.',
          })
          .exactOptional(),
        selfLink: z
          .string()
          .meta({
            description: 'Output only. Server-defined fully-qualified URL for this resource.',
            readOnly: true,
          })
          .exactOptional(),
        type: z
          .enum(['TYPE_UNSPECIFIED', 'IPV4', 'IPV6'])
          .meta({
            description:
              'Required. The type of the Address Group. Possible values are "IPv4" or "IPV6".',
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The timestamp when the resource was updated.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1beta1ParentAuthorizationPolicies: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{parent}/authorizationPolicies',
      tags: ['projects'],
      description: 'Lists AuthorizationPolicies in a given project and location.',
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
    .output(ListAuthorizationPoliciesResponseSchema),
  postV1beta1ParentAuthorizationPolicies: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{parent}/authorizationPolicies',
      tags: ['projects'],
      description: 'Creates a new AuthorizationPolicy in a given project and location.',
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
        authorizationPolicyId: z.string().exactOptional(),
        action: z
          .enum(['ACTION_UNSPECIFIED', 'ALLOW', 'DENY'])
          .meta({
            description:
              'Required. The action to take when a rule match is found. Possible values are "ALLOW" or "DENY".',
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The timestamp when the resource was created.',
            readOnly: true,
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Optional. Free-text description of the resource.' })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Optional. Set of label tags associated with the AuthorizationPolicy resource.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Required. Name of the AuthorizationPolicy resource. It matches pattern `projects/{project}/locations/{location}/authorizationPolicies/`.',
          })
          .exactOptional(),
        rules: z
          .array(RuleSchema)
          .meta({
            description:
              "Optional. List of rules to match. Note that at least one of the rules must match in order for the action specified in the 'action' field to be taken. A rule is a match if there is a matching source and destination. If left blank, the action specified in the `action` field will be applied on every request.",
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The timestamp when the resource was updated.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1beta1ParentClientTlsPolicies: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{parent}/clientTlsPolicies',
      tags: ['projects'],
      description: 'Lists ClientTlsPolicies in a given project and location.',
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
    .output(ListClientTlsPoliciesResponseSchema),
  postV1beta1ParentClientTlsPolicies: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{parent}/clientTlsPolicies',
      tags: ['projects'],
      description: 'Creates a new ClientTlsPolicy in a given project and location.',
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
        clientTlsPolicyId: z.string().exactOptional(),
        clientCertificate:
          GoogleCloudNetworksecurityV1beta1CertificateProviderSchema.exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The timestamp when the resource was created.',
            readOnly: true,
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Optional. Free-text description of the resource.' })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'Optional. Set of label tags associated with the resource.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Required. Name of the ClientTlsPolicy resource. It matches the pattern `projects/*/locations/{location}/clientTlsPolicies/{client_tls_policy}`',
          })
          .exactOptional(),
        serverValidationCa: z
          .array(ValidationCASchema)
          .meta({
            description:
              'Optional. Defines the mechanism to obtain the Certificate Authority certificate to validate the server certificate. If empty, client does not validate the server certificate.',
          })
          .exactOptional(),
        sni: z
          .string()
          .meta({
            description:
              'Optional. Server Name Indication string to present to the server during TLS handshake. E.g: "secure.example.com".',
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The timestamp when the resource was updated.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1beta1ParentGatewaySecurityPolicies: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{parent}/gatewaySecurityPolicies',
      tags: ['projects'],
      description: 'Lists GatewaySecurityPolicies in a given project and location.',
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
    .output(ListGatewaySecurityPoliciesResponseSchema),
  postV1beta1ParentGatewaySecurityPolicies: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{parent}/gatewaySecurityPolicies',
      tags: ['projects'],
      description: 'Creates a new GatewaySecurityPolicy in a given project and location.',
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
        gatewaySecurityPolicyId: z.string().exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The timestamp when the resource was created.',
            readOnly: true,
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Optional. Free-text description of the resource.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Required. Name of the resource. Name is of the form projects/{project}/locations/{location}/gatewaySecurityPolicies/{gateway_security_policy} gateway_security_policy should match the pattern:(^[a-z]([a-z0-9-]{0,61}[a-z0-9])?$).',
          })
          .exactOptional(),
        tlsInspectionPolicy: z
          .string()
          .meta({
            description:
              'Optional. Name of a TLS Inspection Policy resource that defines how TLS inspection will be performed for any rule(s) which enables it.',
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The timestamp when the resource was updated.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1beta1ParentRules: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{parent}/rules',
      tags: ['projects'],
      description: 'Lists GatewaySecurityPolicyRules in a given project and location.',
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
    .output(ListGatewaySecurityPolicyRulesResponseSchema),
  postV1beta1ParentRules: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{parent}/rules',
      tags: ['projects'],
      description: 'Creates a new GatewaySecurityPolicy in a given project and location.',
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
        gatewaySecurityPolicyRuleId: z.string().exactOptional(),
        applicationMatcher: z
          .string()
          .meta({
            description: 'Optional. CEL expression for matching on L7/application level criteria.',
          })
          .exactOptional(),
        basicProfile: z
          .enum(['BASIC_PROFILE_UNSPECIFIED', 'ALLOW', 'DENY'])
          .meta({
            description: 'Required. Profile which tells what the primitive action should be.',
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. Time when the rule was created.', readOnly: true })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Optional. Free-text description of the resource.' })
          .exactOptional(),
        enabled: z
          .boolean()
          .meta({ description: 'Required. Whether the rule is enforced.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Required. Immutable. Name of the resource. ame is the full resource name so projects/{project}/locations/{location}/gatewaySecurityPolicies/{gateway_security_policy}/rules/{rule} rule should match the pattern: (^[a-z]([a-z0-9-]{0,61}[a-z0-9])?$).',
          })
          .exactOptional(),
        priority: z
          .int32()
          .meta({
            description:
              'Required. Priority of the rule. Lower number corresponds to higher precedence.',
          })
          .exactOptional(),
        sessionMatcher: z
          .string()
          .meta({ description: 'Required. CEL expression for matching on session criteria.' })
          .exactOptional(),
        tlsInspectionEnabled: z
          .boolean()
          .meta({
            description:
              'Optional. Flag to enable TLS inspection of traffic matching on , can only be true if the parent GatewaySecurityPolicy references a TLSInspectionConfig.',
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({ description: 'Output only. Time when the rule was updated.', readOnly: true })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1beta1ParentServerTlsPolicies: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{parent}/serverTlsPolicies',
      tags: ['projects'],
      description: 'Lists ServerTlsPolicies in a given project and location.',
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
    .output(ListServerTlsPoliciesResponseSchema),
  postV1beta1ParentServerTlsPolicies: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{parent}/serverTlsPolicies',
      tags: ['projects'],
      description: 'Creates a new ServerTlsPolicy in a given project and location.',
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
        serverTlsPolicyId: z.string().exactOptional(),
        allowOpen: z
          .boolean()
          .meta({
            description:
              'Can be enabled only for Traffic Director policies, must be false for External HTTPS LB policies. Determines if server allows plaintext connections. If set to true, server allows plain text connections. By default, it is set to false. This setting is not exclusive of other encryption modes. For example, if `allow_open` and `mtls_policy` are set, server allows both plain text and mTLS connections. See documentation of other encryption modes to confirm compatibility. Consider using it if you wish to upgrade in place your deployment to TLS while having mixed TLS and non-TLS traffic reaching port :80.',
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The timestamp when the resource was created.',
            readOnly: true,
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Free-text description of the resource.' })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'Set of label tags associated with the resource.' })
          .exactOptional(),
        mtlsPolicy: MTLSPolicySchema.exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Required. Name of the ServerTlsPolicy resource. It matches the pattern `projects/*/locations/{location}/serverTlsPolicies/{server_tls_policy}`',
          })
          .exactOptional(),
        serverCertificate:
          GoogleCloudNetworksecurityV1beta1CertificateProviderSchema.exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The timestamp when the resource was updated.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1beta1ParentTlsInspectionPolicies: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{parent}/tlsInspectionPolicies',
      tags: ['projects'],
      description: 'Lists TlsInspectionPolicies in a given project and location.',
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
    .output(ListTlsInspectionPoliciesResponseSchema),
  postV1beta1ParentTlsInspectionPolicies: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{parent}/tlsInspectionPolicies',
      tags: ['projects'],
      description: 'Creates a new TlsInspectionPolicy in a given project and location.',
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
        tlsInspectionPolicyId: z.string().exactOptional(),
        caPool: z
          .string()
          .meta({
            description:
              'Required. A CA pool resource used to issue interception certificates. The CA pool string has a relative resource path following the form "projects/{project}/locations/{location}/caPools/{ca_pool}".',
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The timestamp when the resource was created.',
            readOnly: true,
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Optional. Free-text description of the resource.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Required. Name of the resource. Name is of the form projects/{project}/locations/{location}/tlsInspectionPolicies/{tls_inspection_policy} tls_inspection_policy should match the pattern:(^[a-z]([a-z0-9-]{0,61}[a-z0-9])?$).',
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The timestamp when the resource was updated.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1beta1ParentUrlLists: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{parent}/urlLists',
      tags: ['projects'],
      description: 'Lists UrlLists in a given project and location.',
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
    .output(ListUrlListsResponseSchema),
  postV1beta1ParentUrlLists: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{parent}/urlLists',
      tags: ['projects'],
      description: 'Creates a new UrlList in a given project and location.',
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
        urlListId: z.string().exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. Time when the security policy was created.',
            readOnly: true,
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Optional. Free-text description of the resource.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Required. Name of the resource provided by the user. Name is of the form projects/{project}/locations/{location}/urlLists/{url_list} url_list should match the pattern:(^[a-z]([a-z0-9-]{0,61}[a-z0-9])?$).',
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. Time when the security policy was updated.',
            readOnly: true,
          })
          .exactOptional(),
        values: z
          .array(z.string())
          .meta({ description: 'Required. FQDNs and URLs.' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1beta1ResourceGetIamPolicy: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{resource}:getIamPolicy',
      tags: ['projects'],
      description:
        'Gets the access control policy for a resource. Returns an empty policy if the resource exists and does not have a policy set.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resource: z.string(),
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
        'options.requestedPolicyVersion': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(GoogleIamV1PolicySchema),
  postV1beta1ResourceSetIamPolicy: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{resource}:setIamPolicy',
      tags: ['projects'],
      description:
        'Sets the access control policy on the specified resource. Replaces any existing policy. Can return `NOT_FOUND`, `INVALID_ARGUMENT`, and `PERMISSION_DENIED` errors.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resource: z.string(),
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
        policy: GoogleIamV1PolicySchema.exactOptional(),
        updateMask: z
          .string()
          .meta({
            description:
              'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleIamV1PolicySchema),
  postV1beta1ResourceTestIamPermissions: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{resource}:testIamPermissions',
      tags: ['projects'],
      description:
        'Returns permissions that a caller has on the specified resource. If the resource does not exist, this will return an empty set of permissions, not a `NOT_FOUND` error. Note: This operation is designed to be used for building permission-aware UIs and command-line tools, not for authorization checking. This operation may "fail open" without warning.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resource: z.string(),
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
        permissions: z
          .array(z.string())
          .meta({
            description:
              'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleIamV1TestIamPermissionsResponseSchema),
}
