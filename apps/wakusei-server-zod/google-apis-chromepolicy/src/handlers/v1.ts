import { os } from '@orpc/server'
import * as z from 'zod'
import {
  GoogleChromePolicyVersionsV1DefineCertificateResponseSchema,
  GoogleChromePolicyVersionsV1DefineNetworkResponseSchema,
  GoogleChromePolicyVersionsV1DeleteGroupPolicyRequestSchema,
  GoogleChromePolicyVersionsV1InheritOrgUnitPolicyRequestSchema,
  GoogleChromePolicyVersionsV1ListGroupPriorityOrderingResponseSchema,
  GoogleChromePolicyVersionsV1ListPolicySchemasResponseSchema,
  GoogleChromePolicyVersionsV1ModifyGroupPolicyRequestSchema,
  GoogleChromePolicyVersionsV1ModifyOrgUnitPolicyRequestSchema,
  GoogleChromePolicyVersionsV1NetworkSettingSchema,
  GoogleChromePolicyVersionsV1PolicySchemaSchema,
  GoogleChromePolicyVersionsV1PolicyTargetKeySchema,
  GoogleChromePolicyVersionsV1RemoveCertificateResponseSchema,
  GoogleChromePolicyVersionsV1RemoveNetworkResponseSchema,
  GoogleChromePolicyVersionsV1ResolveResponseSchema,
  GoogleChromePolicyVersionsV1UploadPolicyFileResponseSchema,
  GoogleProtobufEmptySchema,
} from '../components'

export const postV1CustomerPoliciesFilesUploadPolicyFile = os
  .route({
    method: 'POST',
    path: '/v1/{customer}/policies/files:uploadPolicyFile',
    tags: ['media'],
    description:
      'Creates an enterprise file from the content provided by user. Returns a public download url for end user.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      customer: z.string(),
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
  .output(GoogleChromePolicyVersionsV1UploadPolicyFileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CustomerPoliciesGroupsBatchDelete = os
  .route({
    method: 'POST',
    path: '/v1/{customer}/policies/groups:batchDelete',
    tags: ['customers'],
    description:
      'Delete multiple policy values that are applied to a specific group. All targets must have the same target format. That is to say that they must point to the same target resource and must have the same keys specified in `additionalTargetKeyNames`, though the values for those keys may be different. On failure the request will return the error details as part of the google.rpc.Status.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      customer: z.string(),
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
      requests: z
        .array(GoogleChromePolicyVersionsV1DeleteGroupPolicyRequestSchema)
        .meta({
          description:
            'List of policies that will be deleted as defined by the `requests`. All requests in the list must follow these restrictions: 1. All schemas in the list must have the same root namespace. 2. All `policyTargetKey.targetResource` values must point to a group resource. 3. All `policyTargetKey` values must have the same `app_id` key name in the `additionalTargetKeys`. 4. No two modification requests can reference the same `policySchema` + ` policyTargetKey` pair. ',
        })
        .exactOptional(),
    }),
  )
  .output(GoogleProtobufEmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CustomerPoliciesGroupsBatchModify = os
  .route({
    method: 'POST',
    path: '/v1/{customer}/policies/groups:batchModify',
    tags: ['customers'],
    description:
      'Modify multiple policy values that are applied to a specific group. All targets must have the same target format. That is to say that they must point to the same target resource and must have the same keys specified in `additionalTargetKeyNames`, though the values for those keys may be different. On failure the request will return the error details as part of the google.rpc.Status.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      customer: z.string(),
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
      requests: z
        .array(GoogleChromePolicyVersionsV1ModifyGroupPolicyRequestSchema)
        .meta({
          description:
            'List of policies to modify as defined by the `requests`. All requests in the list must follow these restrictions: 1. All schemas in the list must have the same root namespace. 2. All `policyTargetKey.targetResource` values must point to a group resource. 3. All `policyTargetKey` values must have the same `app_id` key name in the `additionalTargetKeys`. 4. No two modification requests can reference the same `policySchema` + ` policyTargetKey` pair. ',
        })
        .exactOptional(),
    }),
  )
  .output(GoogleProtobufEmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CustomerPoliciesGroupsListGroupPriorityOrdering = os
  .route({
    method: 'POST',
    path: '/v1/{customer}/policies/groups:listGroupPriorityOrdering',
    tags: ['customers'],
    description:
      'Retrieve a group priority ordering for an app. The target app must be supplied in `additionalTargetKeyNames` in the PolicyTargetKey. On failure the request will return the error details as part of the google.rpc.Status.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      customer: z.string(),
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
      policyNamespace: z
        .string()
        .meta({ description: 'The namespace of the policy type for the request.' })
        .exactOptional(),
      policySchema: z
        .string()
        .meta({ description: 'The schema name of the policy for the request.' })
        .exactOptional(),
      policyTargetKey: GoogleChromePolicyVersionsV1PolicyTargetKeySchema.exactOptional(),
    }),
  )
  .output(GoogleChromePolicyVersionsV1ListGroupPriorityOrderingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CustomerPoliciesGroupsUpdateGroupPriorityOrdering = os
  .route({
    method: 'POST',
    path: '/v1/{customer}/policies/groups:updateGroupPriorityOrdering',
    tags: ['customers'],
    description:
      'Update a group priority ordering for an app. The target app must be supplied in `additionalTargetKeyNames` in the PolicyTargetKey. On failure the request will return the error details as part of the google.rpc.Status.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      customer: z.string(),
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
      groupIds: z
        .array(z.string())
        .meta({ description: 'Required. The group IDs, in desired priority ordering.' })
        .exactOptional(),
      policyNamespace: z
        .string()
        .meta({ description: 'The namespace of the policy type for the request.' })
        .exactOptional(),
      policySchema: z
        .string()
        .meta({ description: 'The schema name of the policy for the request.' })
        .exactOptional(),
      policyTargetKey: GoogleChromePolicyVersionsV1PolicyTargetKeySchema.exactOptional(),
    }),
  )
  .output(GoogleProtobufEmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CustomerPoliciesNetworksDefineCertificate = os
  .route({
    method: 'POST',
    path: '/v1/{customer}/policies/networks:defineCertificate',
    tags: ['customers'],
    description: 'Creates a certificate at a specified OU for a customer.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      customer: z.string(),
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
      ceritificateName: z
        .string()
        .meta({
          description:
            'Optional. The optional name of the certificate. If not specified, the certificate issuer will be used as the name.',
        })
        .exactOptional(),
      certificate: z
        .string()
        .meta({ description: 'Required. The raw contents of the .PEM, .CRT, or .CER file.' })
        .exactOptional(),
      settings: z
        .array(GoogleChromePolicyVersionsV1NetworkSettingSchema)
        .meta({
          description:
            'Optional. Certificate settings within the chrome.networks.certificates namespace.',
        })
        .exactOptional(),
      targetResource: z
        .string()
        .meta({
          description:
            'Required. The target resource on which this certificate is applied. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
        })
        .exactOptional(),
    }),
  )
  .output(GoogleChromePolicyVersionsV1DefineCertificateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CustomerPoliciesNetworksDefineNetwork = os
  .route({
    method: 'POST',
    path: '/v1/{customer}/policies/networks:defineNetwork',
    tags: ['customers'],
    description: 'Define a new network.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      customer: z.string(),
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
        .meta({ description: 'Required. Name of the new created network.' })
        .exactOptional(),
      settings: z
        .array(GoogleChromePolicyVersionsV1NetworkSettingSchema)
        .meta({ description: 'Required. Detailed network settings.' })
        .exactOptional(),
      targetResource: z
        .string()
        .meta({
          description:
            'Required. The target resource on which this new network will be defined. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
        })
        .exactOptional(),
    }),
  )
  .output(GoogleChromePolicyVersionsV1DefineNetworkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CustomerPoliciesNetworksRemoveCertificate = os
  .route({
    method: 'POST',
    path: '/v1/{customer}/policies/networks:removeCertificate',
    tags: ['customers'],
    description: 'Remove an existing certificate by guid.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      customer: z.string(),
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
      networkId: z
        .string()
        .meta({ description: 'Required. The GUID of the certificate to remove.' })
        .exactOptional(),
      targetResource: z
        .string()
        .meta({
          description:
            'Required. The target resource on which this certificate will be removed. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
        })
        .exactOptional(),
    }),
  )
  .output(GoogleChromePolicyVersionsV1RemoveCertificateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CustomerPoliciesNetworksRemoveNetwork = os
  .route({
    method: 'POST',
    path: '/v1/{customer}/policies/networks:removeNetwork',
    tags: ['customers'],
    description: 'Remove an existing network by guid.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      customer: z.string(),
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
      networkId: z
        .string()
        .meta({ description: 'Required. The GUID of the network to remove.' })
        .exactOptional(),
      targetResource: z
        .string()
        .meta({
          description:
            'Required. The target resource on which this network will be removed. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
        })
        .exactOptional(),
    }),
  )
  .output(GoogleChromePolicyVersionsV1RemoveNetworkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CustomerPoliciesOrgunitsBatchInherit = os
  .route({
    method: 'POST',
    path: '/v1/{customer}/policies/orgunits:batchInherit',
    tags: ['customers'],
    description:
      'Modify multiple policy values that are applied to a specific org unit so that they now inherit the value from a parent (if applicable). All targets must have the same target format. That is to say that they must point to the same target resource and must have the same keys specified in `additionalTargetKeyNames`, though the values for those keys may be different. On failure the request will return the error details as part of the google.rpc.Status.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      customer: z.string(),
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
      requests: z
        .array(GoogleChromePolicyVersionsV1InheritOrgUnitPolicyRequestSchema)
        .meta({
          description:
            'List of policies that have to inherit their values as defined by the `requests`. All requests in the list must follow these restrictions: 1. All schemas in the list must have the same root namespace. 2. All `policyTargetKey.targetResource` values must point to an org unit resource. 3. All `policyTargetKey` values must have the same key names in the ` additionalTargetKeys`. This also means if one of the targets has an empty `additionalTargetKeys` map, all of the targets must have an empty `additionalTargetKeys` map. 4. No two modification requests can reference the same `policySchema` + ` policyTargetKey` pair. ',
        })
        .exactOptional(),
    }),
  )
  .output(GoogleProtobufEmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CustomerPoliciesOrgunitsBatchModify = os
  .route({
    method: 'POST',
    path: '/v1/{customer}/policies/orgunits:batchModify',
    tags: ['customers'],
    description:
      'Modify multiple policy values that are applied to a specific org unit. All targets must have the same target format. That is to say that they must point to the same target resource and must have the same keys specified in `additionalTargetKeyNames`, though the values for those keys may be different. On failure the request will return the error details as part of the google.rpc.Status.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      customer: z.string(),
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
      requests: z
        .array(GoogleChromePolicyVersionsV1ModifyOrgUnitPolicyRequestSchema)
        .meta({
          description:
            'List of policies to modify as defined by the `requests`. All requests in the list must follow these restrictions: 1. All schemas in the list must have the same root namespace. 2. All `policyTargetKey.targetResource` values must point to an org unit resource. 3. All `policyTargetKey` values must have the same key names in the ` additionalTargetKeys`. This also means if one of the targets has an empty `additionalTargetKeys` map, all of the targets must have an empty `additionalTargetKeys` map. 4. No two modification requests can reference the same `policySchema` + ` policyTargetKey` pair. ',
        })
        .exactOptional(),
    }),
  )
  .output(GoogleProtobufEmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1CustomerPoliciesResolve = os
  .route({
    method: 'POST',
    path: '/v1/{customer}/policies:resolve',
    tags: ['customers'],
    description:
      'Gets the resolved policy values for a list of policies that match a search query.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      customer: z.string(),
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
        .int32()
        .meta({
          description:
            'The maximum number of policies to return, defaults to 100 and has a maximum of 1000.',
        })
        .exactOptional(),
      pageToken: z
        .string()
        .meta({ description: 'The page token used to retrieve a specific page of the request.' })
        .exactOptional(),
      policySchemaFilter: z
        .string()
        .meta({
          description:
            'Required. The schema filter to apply to the resolve request. Specify a schema name to view a particular schema, for example: chrome.users.ShowLogoutButton Wildcards are supported, but only in the leaf portion of the schema name. Wildcards cannot be used in namespace directly. Please read https://developers.google.com/chrome/policy/guides/policy-schemas for details on schema namespaces. For example: Valid: "chrome.users.*", "chrome.users.apps.*", "chrome.printers.*" Invalid: "*", "*.users", "chrome.*", "chrome.*.apps.*"',
        })
        .exactOptional(),
      policyTargetKey: GoogleChromePolicyVersionsV1PolicyTargetKeySchema.exactOptional(),
    }),
  )
  .output(GoogleChromePolicyVersionsV1ResolveResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Name = os
  .route({
    method: 'GET',
    path: '/v1/{name}',
    tags: ['customers'],
    description: 'Get a specific policy schema for a customer by its resource name.',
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
  .output(GoogleChromePolicyVersionsV1PolicySchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentPolicySchemas = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/policySchemas',
    tags: ['customers'],
    description:
      'Gets a list of policy schemas that match a specified filter value for a given customer.',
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
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(GoogleChromePolicyVersionsV1ListPolicySchemasResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
