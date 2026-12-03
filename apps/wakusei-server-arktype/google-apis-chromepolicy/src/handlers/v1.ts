import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      customer: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      customer: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'requests?': type(GoogleChromePolicyVersionsV1DeleteGroupPolicyRequestSchema)
        .array()
        .describe(
          'List of policies that will be deleted as defined by the `requests`. All requests in the list must follow these restrictions: 1. All schemas in the list must have the same root namespace. 2. All `policyTargetKey.targetResource` values must point to a group resource. 3. All `policyTargetKey` values must have the same `app_id` key name in the `additionalTargetKeys`. 4. No two modification requests can reference the same `policySchema` + ` policyTargetKey` pair. ',
        ),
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
    type({
      customer: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'requests?': type(GoogleChromePolicyVersionsV1ModifyGroupPolicyRequestSchema)
        .array()
        .describe(
          'List of policies to modify as defined by the `requests`. All requests in the list must follow these restrictions: 1. All schemas in the list must have the same root namespace. 2. All `policyTargetKey.targetResource` values must point to a group resource. 3. All `policyTargetKey` values must have the same `app_id` key name in the `additionalTargetKeys`. 4. No two modification requests can reference the same `policySchema` + ` policyTargetKey` pair. ',
        ),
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
    type({
      customer: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'policyNamespace?': type('string').describe(
        'The namespace of the policy type for the request.',
      ),
      'policySchema?': type('string').describe('The schema name of the policy for the request.'),
      'policyTargetKey?': GoogleChromePolicyVersionsV1PolicyTargetKeySchema,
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
    type({
      customer: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'groupIds?': type('string[]').describe(
        'Required. The group IDs, in desired priority ordering.',
      ),
      'policyNamespace?': type('string').describe(
        'The namespace of the policy type for the request.',
      ),
      'policySchema?': type('string').describe('The schema name of the policy for the request.'),
      'policyTargetKey?': GoogleChromePolicyVersionsV1PolicyTargetKeySchema,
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
    type({
      customer: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'ceritificateName?': type('string').describe(
        'Optional. The optional name of the certificate. If not specified, the certificate issuer will be used as the name.',
      ),
      'certificate?': type('string').describe(
        'Required. The raw contents of the .PEM, .CRT, or .CER file.',
      ),
      'settings?': type(GoogleChromePolicyVersionsV1NetworkSettingSchema)
        .array()
        .describe(
          'Optional. Certificate settings within the chrome.networks.certificates namespace.',
        ),
      'targetResource?': type('string').describe(
        'Required. The target resource on which this certificate is applied. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
      ),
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
    type({
      customer: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'name?': type('string').describe('Required. Name of the new created network.'),
      'settings?': type(GoogleChromePolicyVersionsV1NetworkSettingSchema)
        .array()
        .describe('Required. Detailed network settings.'),
      'targetResource?': type('string').describe(
        'Required. The target resource on which this new network will be defined. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
      ),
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
    type({
      customer: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'networkId?': type('string').describe('Required. The GUID of the certificate to remove.'),
      'targetResource?': type('string').describe(
        'Required. The target resource on which this certificate will be removed. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
      ),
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
    type({
      customer: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'networkId?': type('string').describe('Required. The GUID of the network to remove.'),
      'targetResource?': type('string').describe(
        'Required. The target resource on which this network will be removed. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
      ),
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
    type({
      customer: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'requests?': type(GoogleChromePolicyVersionsV1InheritOrgUnitPolicyRequestSchema)
        .array()
        .describe(
          'List of policies that have to inherit their values as defined by the `requests`. All requests in the list must follow these restrictions: 1. All schemas in the list must have the same root namespace. 2. All `policyTargetKey.targetResource` values must point to an org unit resource. 3. All `policyTargetKey` values must have the same key names in the ` additionalTargetKeys`. This also means if one of the targets has an empty `additionalTargetKeys` map, all of the targets must have an empty `additionalTargetKeys` map. 4. No two modification requests can reference the same `policySchema` + ` policyTargetKey` pair. ',
        ),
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
    type({
      customer: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'requests?': type(GoogleChromePolicyVersionsV1ModifyOrgUnitPolicyRequestSchema)
        .array()
        .describe(
          'List of policies to modify as defined by the `requests`. All requests in the list must follow these restrictions: 1. All schemas in the list must have the same root namespace. 2. All `policyTargetKey.targetResource` values must point to an org unit resource. 3. All `policyTargetKey` values must have the same key names in the ` additionalTargetKeys`. This also means if one of the targets has an empty `additionalTargetKeys` map, all of the targets must have an empty `additionalTargetKeys` map. 4. No two modification requests can reference the same `policySchema` + ` policyTargetKey` pair. ',
        ),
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
    type({
      customer: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'pageSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'The maximum number of policies to return, defaults to 100 and has a maximum of 1000.',
      ),
      'pageToken?': type('string').describe(
        'The page token used to retrieve a specific page of the request.',
      ),
      'policySchemaFilter?': type('string').describe(
        'Required. The schema filter to apply to the resolve request. Specify a schema name to view a particular schema, for example: chrome.users.ShowLogoutButton Wildcards are supported, but only in the leaf portion of the schema name. Wildcards cannot be used in namespace directly. Please read https://developers.google.com/chrome/policy/guides/policy-schemas for details on schema namespaces. For example: Valid: "chrome.users.*", "chrome.users.apps.*", "chrome.printers.*" Invalid: "*", "*.users", "chrome.*", "chrome.*.apps.*"',
      ),
      'policyTargetKey?': GoogleChromePolicyVersionsV1PolicyTargetKeySchema,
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
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(GoogleChromePolicyVersionsV1ListPolicySchemasResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
