import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
} from './components'

export const contract = {
  postV1CustomerPoliciesFilesUploadPolicyFile: oc
    .route({
      method: 'POST',
      path: '/v1/{customer}/policies/files:uploadPolicyFile',
      tags: ['media'],
      description:
        'Creates an enterprise file from the content provided by user. Returns a public download url for end user.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        customer: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(GoogleChromePolicyVersionsV1UploadPolicyFileResponseSchema),
  postV1CustomerPoliciesGroupsBatchDelete: oc
    .route({
      method: 'POST',
      path: '/v1/{customer}/policies/groups:batchDelete',
      tags: ['customers'],
      description:
        'Delete multiple policy values that are applied to a specific group. All targets must have the same target format. That is to say that they must point to the same target resource and must have the same keys specified in `additionalTargetKeyNames`, though the values for those keys may be different. On failure the request will return the error details as part of the google.rpc.Status.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        customer: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        requests: v.optional(
          v.pipe(
            v.array(GoogleChromePolicyVersionsV1DeleteGroupPolicyRequestSchema),
            v.description(
              'List of policies that will be deleted as defined by the `requests`. All requests in the list must follow these restrictions: 1. All schemas in the list must have the same root namespace. 2. All `policyTargetKey.targetResource` values must point to a group resource. 3. All `policyTargetKey` values must have the same `app_id` key name in the `additionalTargetKeys`. 4. No two modification requests can reference the same `policySchema` + ` policyTargetKey` pair. ',
            ),
          ),
        ),
      }),
    )
    .output(GoogleProtobufEmptySchema),
  postV1CustomerPoliciesGroupsBatchModify: oc
    .route({
      method: 'POST',
      path: '/v1/{customer}/policies/groups:batchModify',
      tags: ['customers'],
      description:
        'Modify multiple policy values that are applied to a specific group. All targets must have the same target format. That is to say that they must point to the same target resource and must have the same keys specified in `additionalTargetKeyNames`, though the values for those keys may be different. On failure the request will return the error details as part of the google.rpc.Status.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        customer: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        requests: v.optional(
          v.pipe(
            v.array(GoogleChromePolicyVersionsV1ModifyGroupPolicyRequestSchema),
            v.description(
              'List of policies to modify as defined by the `requests`. All requests in the list must follow these restrictions: 1. All schemas in the list must have the same root namespace. 2. All `policyTargetKey.targetResource` values must point to a group resource. 3. All `policyTargetKey` values must have the same `app_id` key name in the `additionalTargetKeys`. 4. No two modification requests can reference the same `policySchema` + ` policyTargetKey` pair. ',
            ),
          ),
        ),
      }),
    )
    .output(GoogleProtobufEmptySchema),
  postV1CustomerPoliciesGroupsListGroupPriorityOrdering: oc
    .route({
      method: 'POST',
      path: '/v1/{customer}/policies/groups:listGroupPriorityOrdering',
      tags: ['customers'],
      description:
        'Retrieve a group priority ordering for an app. The target app must be supplied in `additionalTargetKeyNames` in the PolicyTargetKey. On failure the request will return the error details as part of the google.rpc.Status.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        customer: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        policyNamespace: v.optional(
          v.pipe(v.string(), v.description('The namespace of the policy type for the request.')),
        ),
        policySchema: v.optional(
          v.pipe(v.string(), v.description('The schema name of the policy for the request.')),
        ),
        policyTargetKey: v.optional(GoogleChromePolicyVersionsV1PolicyTargetKeySchema),
      }),
    )
    .output(GoogleChromePolicyVersionsV1ListGroupPriorityOrderingResponseSchema),
  postV1CustomerPoliciesGroupsUpdateGroupPriorityOrdering: oc
    .route({
      method: 'POST',
      path: '/v1/{customer}/policies/groups:updateGroupPriorityOrdering',
      tags: ['customers'],
      description:
        'Update a group priority ordering for an app. The target app must be supplied in `additionalTargetKeyNames` in the PolicyTargetKey. On failure the request will return the error details as part of the google.rpc.Status.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        customer: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        groupIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Required. The group IDs, in desired priority ordering.'),
          ),
        ),
        policyNamespace: v.optional(
          v.pipe(v.string(), v.description('The namespace of the policy type for the request.')),
        ),
        policySchema: v.optional(
          v.pipe(v.string(), v.description('The schema name of the policy for the request.')),
        ),
        policyTargetKey: v.optional(GoogleChromePolicyVersionsV1PolicyTargetKeySchema),
      }),
    )
    .output(GoogleProtobufEmptySchema),
  postV1CustomerPoliciesNetworksDefineCertificate: oc
    .route({
      method: 'POST',
      path: '/v1/{customer}/policies/networks:defineCertificate',
      tags: ['customers'],
      description: 'Creates a certificate at a specified OU for a customer.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        customer: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        ceritificateName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The optional name of the certificate. If not specified, the certificate issuer will be used as the name.',
            ),
          ),
        ),
        certificate: v.optional(
          v.pipe(
            v.string(),
            v.description('Required. The raw contents of the .PEM, .CRT, or .CER file.'),
          ),
        ),
        settings: v.optional(
          v.pipe(
            v.array(GoogleChromePolicyVersionsV1NetworkSettingSchema),
            v.description(
              'Optional. Certificate settings within the chrome.networks.certificates namespace.',
            ),
          ),
        ),
        targetResource: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The target resource on which this certificate is applied. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
            ),
          ),
        ),
      }),
    )
    .output(GoogleChromePolicyVersionsV1DefineCertificateResponseSchema),
  postV1CustomerPoliciesNetworksDefineNetwork: oc
    .route({
      method: 'POST',
      path: '/v1/{customer}/policies/networks:defineNetwork',
      tags: ['customers'],
      description: 'Define a new network.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        customer: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.optional(
          v.pipe(v.string(), v.description('Required. Name of the new created network.')),
        ),
        settings: v.optional(
          v.pipe(
            v.array(GoogleChromePolicyVersionsV1NetworkSettingSchema),
            v.description('Required. Detailed network settings.'),
          ),
        ),
        targetResource: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The target resource on which this new network will be defined. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
            ),
          ),
        ),
      }),
    )
    .output(GoogleChromePolicyVersionsV1DefineNetworkResponseSchema),
  postV1CustomerPoliciesNetworksRemoveCertificate: oc
    .route({
      method: 'POST',
      path: '/v1/{customer}/policies/networks:removeCertificate',
      tags: ['customers'],
      description: 'Remove an existing certificate by guid.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        customer: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        networkId: v.optional(
          v.pipe(v.string(), v.description('Required. The GUID of the certificate to remove.')),
        ),
        targetResource: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The target resource on which this certificate will be removed. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
            ),
          ),
        ),
      }),
    )
    .output(GoogleChromePolicyVersionsV1RemoveCertificateResponseSchema),
  postV1CustomerPoliciesNetworksRemoveNetwork: oc
    .route({
      method: 'POST',
      path: '/v1/{customer}/policies/networks:removeNetwork',
      tags: ['customers'],
      description: 'Remove an existing network by guid.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        customer: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        networkId: v.optional(
          v.pipe(v.string(), v.description('Required. The GUID of the network to remove.')),
        ),
        targetResource: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The target resource on which this network will be removed. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
            ),
          ),
        ),
      }),
    )
    .output(GoogleChromePolicyVersionsV1RemoveNetworkResponseSchema),
  postV1CustomerPoliciesOrgunitsBatchInherit: oc
    .route({
      method: 'POST',
      path: '/v1/{customer}/policies/orgunits:batchInherit',
      tags: ['customers'],
      description:
        'Modify multiple policy values that are applied to a specific org unit so that they now inherit the value from a parent (if applicable). All targets must have the same target format. That is to say that they must point to the same target resource and must have the same keys specified in `additionalTargetKeyNames`, though the values for those keys may be different. On failure the request will return the error details as part of the google.rpc.Status.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        customer: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        requests: v.optional(
          v.pipe(
            v.array(GoogleChromePolicyVersionsV1InheritOrgUnitPolicyRequestSchema),
            v.description(
              'List of policies that have to inherit their values as defined by the `requests`. All requests in the list must follow these restrictions: 1. All schemas in the list must have the same root namespace. 2. All `policyTargetKey.targetResource` values must point to an org unit resource. 3. All `policyTargetKey` values must have the same key names in the ` additionalTargetKeys`. This also means if one of the targets has an empty `additionalTargetKeys` map, all of the targets must have an empty `additionalTargetKeys` map. 4. No two modification requests can reference the same `policySchema` + ` policyTargetKey` pair. ',
            ),
          ),
        ),
      }),
    )
    .output(GoogleProtobufEmptySchema),
  postV1CustomerPoliciesOrgunitsBatchModify: oc
    .route({
      method: 'POST',
      path: '/v1/{customer}/policies/orgunits:batchModify',
      tags: ['customers'],
      description:
        'Modify multiple policy values that are applied to a specific org unit. All targets must have the same target format. That is to say that they must point to the same target resource and must have the same keys specified in `additionalTargetKeyNames`, though the values for those keys may be different. On failure the request will return the error details as part of the google.rpc.Status.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        customer: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        requests: v.optional(
          v.pipe(
            v.array(GoogleChromePolicyVersionsV1ModifyOrgUnitPolicyRequestSchema),
            v.description(
              'List of policies to modify as defined by the `requests`. All requests in the list must follow these restrictions: 1. All schemas in the list must have the same root namespace. 2. All `policyTargetKey.targetResource` values must point to an org unit resource. 3. All `policyTargetKey` values must have the same key names in the ` additionalTargetKeys`. This also means if one of the targets has an empty `additionalTargetKeys` map, all of the targets must have an empty `additionalTargetKeys` map. 4. No two modification requests can reference the same `policySchema` + ` policyTargetKey` pair. ',
            ),
          ),
        ),
      }),
    )
    .output(GoogleProtobufEmptySchema),
  postV1CustomerPoliciesResolve: oc
    .route({
      method: 'POST',
      path: '/v1/{customer}/policies:resolve',
      tags: ['customers'],
      description:
        'Gets the resolved policy values for a list of policies that match a search query.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        customer: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The maximum number of policies to return, defaults to 100 and has a maximum of 1000.',
            ),
          ),
        ),
        pageToken: v.optional(
          v.pipe(
            v.string(),
            v.description('The page token used to retrieve a specific page of the request.'),
          ),
        ),
        policySchemaFilter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The schema filter to apply to the resolve request. Specify a schema name to view a particular schema, for example: chrome.users.ShowLogoutButton Wildcards are supported, but only in the leaf portion of the schema name. Wildcards cannot be used in namespace directly. Please read https://developers.google.com/chrome/policy/guides/policy-schemas for details on schema namespaces. For example: Valid: "chrome.users.*", "chrome.users.apps.*", "chrome.printers.*" Invalid: "*", "*.users", "chrome.*", "chrome.*.apps.*"',
            ),
          ),
        ),
        policyTargetKey: v.optional(GoogleChromePolicyVersionsV1PolicyTargetKeySchema),
      }),
    )
    .output(GoogleChromePolicyVersionsV1ResolveResponseSchema),
  getV1Name: oc
    .route({
      method: 'GET',
      path: '/v1/{name}',
      tags: ['customers'],
      description: 'Get a specific policy schema for a customer by its resource name.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(GoogleChromePolicyVersionsV1PolicySchemaSchema),
  getV1ParentPolicySchemas: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/policySchemas',
      tags: ['customers'],
      description:
        'Gets a list of policy schemas that match a specified filter value for a given customer.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleChromePolicyVersionsV1ListPolicySchemasResponseSchema),
}
