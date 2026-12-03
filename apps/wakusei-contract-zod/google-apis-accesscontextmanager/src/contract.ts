import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  BasicLevelSchema,
  CustomLevelSchema,
  ListAccessLevelsResponseSchema,
  ListAccessPoliciesResponseSchema,
  ListServicePerimetersResponseSchema,
  OperationSchema,
  ServicePerimeterConfigSchema,
} from './components'

export const contract = {
  getV1betaAccessPolicies: oc
    .route({
      method: 'GET',
      path: '/v1beta/accessPolicies',
      tags: ['accessPolicies'],
      description: 'List all AccessPolicies under a container.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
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
        parent: z.string().exactOptional(),
      }),
    )
    .output(ListAccessPoliciesResponseSchema),
  postV1betaAccessPolicies: oc
    .route({
      method: 'POST',
      path: '/v1beta/accessPolicies',
      tags: ['accessPolicies'],
      description:
        'Create an `AccessPolicy`. Fails if this organization already has a `AccessPolicy`. The longrunning Operation will have a successful status once the `AccessPolicy` has propagated to long-lasting storage. Syntactic and basic semantic errors will be returned in `metadata` as a BadRequest proto.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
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
        name: z
          .string()
          .meta({
            description:
              'Output only. Resource name of the `AccessPolicy`. Format: `accessPolicies/{policy_id}`',
          })
          .exactOptional(),
        parent: z
          .string()
          .meta({
            description:
              'Required. The parent of this `AccessPolicy` in the Cloud Resource Hierarchy. Currently immutable once created. Format: `organizations/{organization_id}`',
          })
          .exactOptional(),
        title: z
          .string()
          .meta({ description: 'Required. Human readable title. Does not affect behavior.' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1betaName: oc
    .route({
      method: 'GET',
      path: '/v1beta/{name}',
      tags: ['operations'],
      description:
        'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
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
        accessLevelFormat: z
          .enum(['LEVEL_FORMAT_UNSPECIFIED', 'AS_DEFINED', 'CEL'])
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  deleteV1betaName: oc
    .route({
      method: 'DELETE',
      path: '/v1beta/{name}',
      tags: ['accessPolicies'],
      description:
        'Delete a Service Perimeter by resource name. The longrunning operation from this RPC will have a successful status once the Service Perimeter has been removed from long-lasting storage.',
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
    .output(OperationSchema),
  patchV1betaName: oc
    .route({
      method: 'PATCH',
      path: '/v1beta/{name}',
      tags: ['accessPolicies'],
      description:
        'Update a Service Perimeter. The longrunning operation from this RPC will have a successful status once the changes to the Service Perimeter have propagated to long-lasting storage. Service Perimeter containing errors will result in an error response for the first error encountered.',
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
        description: z
          .string()
          .meta({
            description:
              'Description of the `ServicePerimeter` and its use. Does not affect behavior.',
          })
          .exactOptional(),
        perimeterType: z
          .enum(['PERIMETER_TYPE_REGULAR', 'PERIMETER_TYPE_BRIDGE'])
          .meta({
            description:
              'Perimeter type indicator. A single project is allowed to be a member of single regular perimeter, but multiple service perimeter bridges. A project cannot be a included in a perimeter bridge without being included in regular perimeter. For perimeter bridges, restricted/unrestricted service lists as well as access lists must be empty.',
          })
          .exactOptional(),
        status: ServicePerimeterConfigSchema.exactOptional(),
        title: z
          .string()
          .meta({ description: 'Human readable title. Must be unique within the Policy.' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1betaParentAccessLevels: oc
    .route({
      method: 'GET',
      path: '/v1beta/{parent}/accessLevels',
      tags: ['accessPolicies'],
      description: 'List all Access Levels for an access policy.',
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
        accessLevelFormat: z
          .enum(['LEVEL_FORMAT_UNSPECIFIED', 'AS_DEFINED', 'CEL'])
          .exactOptional(),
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
    .output(ListAccessLevelsResponseSchema),
  postV1betaParentAccessLevels: oc
    .route({
      method: 'POST',
      path: '/v1beta/{parent}/accessLevels',
      tags: ['accessPolicies'],
      description:
        'Create an Access Level. The longrunning operation from this RPC will have a successful status once the Access Level has propagated to long-lasting storage. Access Levels containing errors will result in an error response for the first error encountered.',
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
        basic: BasicLevelSchema.exactOptional(),
        custom: CustomLevelSchema.exactOptional(),
        description: z
          .string()
          .meta({
            description: 'Description of the `AccessLevel` and its use. Does not affect behavior.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Resource name for the `AccessLevel`. Format: `accessPolicies/{access_policy}/accessLevels/{access_level}`. The `access_level` component must begin with a letter, followed by alphanumeric characters or `_`. Its maximum length is 50 characters. After you create an `AccessLevel`, you cannot change its `name`.',
          })
          .exactOptional(),
        title: z
          .string()
          .meta({ description: 'Human readable title. Must be unique within the Policy.' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1betaParentServicePerimeters: oc
    .route({
      method: 'GET',
      path: '/v1beta/{parent}/servicePerimeters',
      tags: ['accessPolicies'],
      description: 'List all Service Perimeters for an access policy.',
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
    .output(ListServicePerimetersResponseSchema),
  postV1betaParentServicePerimeters: oc
    .route({
      method: 'POST',
      path: '/v1beta/{parent}/servicePerimeters',
      tags: ['accessPolicies'],
      description:
        'Create a Service Perimeter. The longrunning operation from this RPC will have a successful status once the Service Perimeter has propagated to long-lasting storage. Service Perimeters containing errors will result in an error response for the first error encountered.',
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
        description: z
          .string()
          .meta({
            description:
              'Description of the `ServicePerimeter` and its use. Does not affect behavior.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Resource name for the `ServicePerimeter`. Format: `accessPolicies/{access_policy}/servicePerimeters/{service_perimeter}`. The `service_perimeter` component must begin with a letter, followed by alphanumeric characters or `_`. After you create a `ServicePerimeter`, you cannot change its `name`.',
          })
          .exactOptional(),
        perimeterType: z
          .enum(['PERIMETER_TYPE_REGULAR', 'PERIMETER_TYPE_BRIDGE'])
          .meta({
            description:
              'Perimeter type indicator. A single project is allowed to be a member of single regular perimeter, but multiple service perimeter bridges. A project cannot be a included in a perimeter bridge without being included in regular perimeter. For perimeter bridges, restricted/unrestricted service lists as well as access lists must be empty.',
          })
          .exactOptional(),
        status: ServicePerimeterConfigSchema.exactOptional(),
        title: z
          .string()
          .meta({ description: 'Human readable title. Must be unique within the Policy.' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
}
