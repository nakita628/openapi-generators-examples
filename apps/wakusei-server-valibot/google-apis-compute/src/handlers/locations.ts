import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  BindingSchema,
  FirewallPoliciesListAssociationsResponseSchema,
  FirewallPolicyAssociationSchema,
  FirewallPolicyListSchema,
  FirewallPolicyRuleMatcherSchema,
  FirewallPolicyRuleSchema,
  FirewallPolicyRuleSecureTagSchema,
  FirewallPolicySchema,
  OperationListSchema,
  OperationSchema,
  PolicySchema,
  TestPermissionsResponseSchema,
} from '../components'

export const getLocationsGlobalFirewallPolicies = os
  .route({
    method: 'GET',
    path: '/locations/global/firewallPolicies',
    tags: ['firewallPolicies'],
    description:
      'Lists all the policies that have been configured for the specified folder or organization.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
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
      userIp: v.optional(v.string()),
      filter: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      orderBy: v.optional(v.string()),
      pageToken: v.optional(v.string()),
      parentId: v.optional(v.string()),
      returnPartialSuccess: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(FirewallPolicyListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLocationsGlobalFirewallPolicies = os
  .route({
    method: 'POST',
    path: '/locations/global/firewallPolicies',
    tags: ['firewallPolicies'],
    description:
      'Creates a new policy in the specified project using the data included in the request.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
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
      userIp: v.optional(v.string()),
      parentId: v.optional(v.string()),
      requestId: v.optional(v.string()),
      associations: v.optional(
        v.pipe(
          v.array(FirewallPolicyAssociationSchema),
          v.description('A list of associations that belong to this firewall policy.'),
        ),
      ),
      creationTimestamp: v.optional(
        v.pipe(
          v.string(),
          v.description('[Output Only] Creation timestamp in RFC3339 text format.'),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An optional description of this resource. Provide this property when you create the resource.',
          ),
        ),
      ),
      displayName: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[a-z](?:[-a-z0-9]{0,61}[a-z0-9])?/)),
          v.description(
            'Deprecated, please use short name instead. User-provided name of the Organization firewall policy. The name should be unique in the organization in which the firewall policy is created. This field is not applicable to network firewall policies. This name must be set on creation and cannot be changed. The name must be 1-63 characters long, and comply with RFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash.',
          ),
          v.metadata({ deprecated: true }),
        ),
      ),
      fingerprint: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Specifies a fingerprint for this resource, which is essentially a hash of the metadata's contents and used for optimistic locking. The fingerprint is initially generated by Compute Engine and changes after every request to modify or update metadata. You must always provide an up-to-date fingerprint hash in order to update or change metadata, otherwise the request will fail with error 412 conditionNotMet. To see the latest fingerprint, make get() request to the firewall policy.",
          ),
        ),
      ),
      id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '[Output Only] The unique identifier for the resource. This identifier is defined by the server.',
          ),
        ),
      ),
      kind: v.optional(
        v.pipe(
          v.optional(v.string(), 'compute#firewallPolicy'),
          v.description(
            '[Output only] Type of the resource. Always compute#firewallPolicyfor firewall policies',
          ),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Name of the resource. For Organization Firewall Policies it's a [Output Only] numeric ID allocated by Google Cloud which uniquely identifies the Organization Firewall Policy.",
          ),
        ),
      ),
      parent: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '[Output Only] The parent of the firewall policy. This field is not applicable to network firewall policies.',
          ),
        ),
      ),
      region: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '[Output Only] URL of the region where the regional firewall policy resides. This field is not applicable to global firewall policies. You must specify this field as part of the HTTP request URL. It is not settable as a field in the request body.',
          ),
        ),
      ),
      ruleTupleCount: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            '[Output Only] Total count of all firewall policy rule tuples. A firewall policy can not exceed a set number of tuples.',
          ),
        ),
      ),
      rules: v.optional(
        v.pipe(
          v.array(FirewallPolicyRuleSchema),
          v.description(
            'A list of rules that belong to this policy. There must always be a default rule (rule with priority 2147483647 and match "*"). If no rules are provided when creating a firewall policy, a default rule with action "allow" will be added.',
          ),
        ),
      ),
      selfLink: v.optional(
        v.pipe(v.string(), v.description('[Output Only] Server-defined URL for the resource.')),
      ),
      selfLinkWithId: v.optional(
        v.pipe(
          v.string(),
          v.description('[Output Only] Server-defined URL for this resource with the resource id.'),
        ),
      ),
      shortName: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[a-z](?:[-a-z0-9]{0,61}[a-z0-9])?/)),
          v.description(
            'User-provided name of the Organization firewall policy. The name should be unique in the organization in which the firewall policy is created. This field is not applicable to network firewall policies. This name must be set on creation and cannot be changed. The name must be 1-63 characters long, and comply with RFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash.',
          ),
        ),
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLocationsGlobalFirewallPoliciesListAssociations = os
  .route({
    method: 'GET',
    path: '/locations/global/firewallPolicies/listAssociations',
    tags: ['firewallPolicies'],
    description: 'Lists associations of a specified target, i.e., organization or folder.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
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
      userIp: v.optional(v.string()),
      targetResource: v.optional(v.string()),
    }),
  )
  .output(FirewallPoliciesListAssociationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLocationsGlobalFirewallPoliciesFirewallPolicy = os
  .route({
    method: 'GET',
    path: '/locations/global/firewallPolicies/{firewallPolicy}',
    tags: ['firewallPolicies'],
    description: 'Returns the specified firewall policy.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      firewallPolicy: v.string(),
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
      userIp: v.optional(v.string()),
    }),
  )
  .output(FirewallPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLocationsGlobalFirewallPoliciesFirewallPolicy = os
  .route({
    method: 'DELETE',
    path: '/locations/global/firewallPolicies/{firewallPolicy}',
    tags: ['firewallPolicies'],
    description: 'Deletes the specified policy.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      firewallPolicy: v.string(),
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
      userIp: v.optional(v.string()),
      requestId: v.optional(v.string()),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchLocationsGlobalFirewallPoliciesFirewallPolicy = os
  .route({
    method: 'PATCH',
    path: '/locations/global/firewallPolicies/{firewallPolicy}',
    tags: ['firewallPolicies'],
    description: 'Patches the specified policy with the data included in the request.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      firewallPolicy: v.string(),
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
      userIp: v.optional(v.string()),
      requestId: v.optional(v.string()),
      associations: v.optional(
        v.pipe(
          v.array(FirewallPolicyAssociationSchema),
          v.description('A list of associations that belong to this firewall policy.'),
        ),
      ),
      creationTimestamp: v.optional(
        v.pipe(
          v.string(),
          v.description('[Output Only] Creation timestamp in RFC3339 text format.'),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An optional description of this resource. Provide this property when you create the resource.',
          ),
        ),
      ),
      displayName: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[a-z](?:[-a-z0-9]{0,61}[a-z0-9])?/)),
          v.description(
            'Deprecated, please use short name instead. User-provided name of the Organization firewall policy. The name should be unique in the organization in which the firewall policy is created. This field is not applicable to network firewall policies. This name must be set on creation and cannot be changed. The name must be 1-63 characters long, and comply with RFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash.',
          ),
          v.metadata({ deprecated: true }),
        ),
      ),
      fingerprint: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Specifies a fingerprint for this resource, which is essentially a hash of the metadata's contents and used for optimistic locking. The fingerprint is initially generated by Compute Engine and changes after every request to modify or update metadata. You must always provide an up-to-date fingerprint hash in order to update or change metadata, otherwise the request will fail with error 412 conditionNotMet. To see the latest fingerprint, make get() request to the firewall policy.",
          ),
        ),
      ),
      id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '[Output Only] The unique identifier for the resource. This identifier is defined by the server.',
          ),
        ),
      ),
      kind: v.optional(
        v.pipe(
          v.optional(v.string(), 'compute#firewallPolicy'),
          v.description(
            '[Output only] Type of the resource. Always compute#firewallPolicyfor firewall policies',
          ),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Name of the resource. For Organization Firewall Policies it's a [Output Only] numeric ID allocated by Google Cloud which uniquely identifies the Organization Firewall Policy.",
          ),
        ),
      ),
      parent: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '[Output Only] The parent of the firewall policy. This field is not applicable to network firewall policies.',
          ),
        ),
      ),
      region: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '[Output Only] URL of the region where the regional firewall policy resides. This field is not applicable to global firewall policies. You must specify this field as part of the HTTP request URL. It is not settable as a field in the request body.',
          ),
        ),
      ),
      ruleTupleCount: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            '[Output Only] Total count of all firewall policy rule tuples. A firewall policy can not exceed a set number of tuples.',
          ),
        ),
      ),
      rules: v.optional(
        v.pipe(
          v.array(FirewallPolicyRuleSchema),
          v.description(
            'A list of rules that belong to this policy. There must always be a default rule (rule with priority 2147483647 and match "*"). If no rules are provided when creating a firewall policy, a default rule with action "allow" will be added.',
          ),
        ),
      ),
      selfLink: v.optional(
        v.pipe(v.string(), v.description('[Output Only] Server-defined URL for the resource.')),
      ),
      selfLinkWithId: v.optional(
        v.pipe(
          v.string(),
          v.description('[Output Only] Server-defined URL for this resource with the resource id.'),
        ),
      ),
      shortName: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[a-z](?:[-a-z0-9]{0,61}[a-z0-9])?/)),
          v.description(
            'User-provided name of the Organization firewall policy. The name should be unique in the organization in which the firewall policy is created. This field is not applicable to network firewall policies. This name must be set on creation and cannot be changed. The name must be 1-63 characters long, and comply with RFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash.',
          ),
        ),
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLocationsGlobalFirewallPoliciesFirewallPolicyAddAssociation = os
  .route({
    method: 'POST',
    path: '/locations/global/firewallPolicies/{firewallPolicy}/addAssociation',
    tags: ['firewallPolicies'],
    description: 'Inserts an association for the specified firewall policy.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      firewallPolicy: v.string(),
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
      userIp: v.optional(v.string()),
      replaceExistingAssociation: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      requestId: v.optional(v.string()),
      attachmentTarget: v.optional(
        v.pipe(v.string(), v.description('The target that the firewall policy is attached to.')),
      ),
      displayName: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '[Output Only] Deprecated, please use short name instead. The display name of the firewall policy of the association.',
          ),
          v.metadata({ deprecated: true }),
        ),
      ),
      firewallPolicyId: v.optional(
        v.pipe(
          v.string(),
          v.description('[Output Only] The firewall policy ID of the association.'),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.description('The name for an association.'))),
      shortName: v.optional(
        v.pipe(
          v.string(),
          v.description('[Output Only] The short name of the firewall policy of the association.'),
        ),
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLocationsGlobalFirewallPoliciesFirewallPolicyAddRule = os
  .route({
    method: 'POST',
    path: '/locations/global/firewallPolicies/{firewallPolicy}/addRule',
    tags: ['firewallPolicies'],
    description: 'Inserts a rule into a firewall policy.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      firewallPolicy: v.string(),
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
      userIp: v.optional(v.string()),
      requestId: v.optional(v.string()),
      action: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The Action to perform when the client connection triggers the rule. Valid actions are "allow", "deny" and "goto_next".',
          ),
        ),
      ),
      description: v.optional(
        v.pipe(v.string(), v.description('An optional description for this resource.')),
      ),
      direction: v.optional(
        v.pipe(
          v.picklist(['EGRESS', 'INGRESS']),
          v.description('The direction in which this rule applies.'),
        ),
      ),
      disabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Denotes whether the firewall policy rule is disabled. When set to true, the firewall policy rule is not enforced and traffic behaves as if it did not exist. If this is unspecified, the firewall policy rule will be enabled.',
          ),
        ),
      ),
      enableLogging: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Denotes whether to enable logging for a particular rule. If logging is enabled, logs will be exported to the configured export destination in Stackdriver. Logs may be exported to BigQuery or Pub/Sub. Note: you cannot enable logging on "goto_next" rules.',
          ),
        ),
      ),
      kind: v.optional(
        v.pipe(
          v.optional(v.string(), 'compute#firewallPolicyRule'),
          v.description(
            '[Output only] Type of the resource. Always compute#firewallPolicyRule for firewall policy rules',
          ),
        ),
      ),
      match: v.optional(FirewallPolicyRuleMatcherSchema),
      priority: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'An integer indicating the priority of a rule in the list. The priority must be a positive value between 0 and 2147483647. Rules are evaluated from highest to lowest priority where 0 is the highest priority and 2147483647 is the lowest prority.',
          ),
        ),
      ),
      ruleName: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An optional name for the rule. This field is not a unique identifier and can be updated.',
          ),
        ),
      ),
      ruleTupleCount: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            '[Output Only] Calculation of the complexity of a single firewall policy rule.',
          ),
        ),
      ),
      securityProfileGroup: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "A fully-qualified URL of a SecurityProfile resource instance. Example: https://networksecurity.googleapis.com/v1/projects/{project}/locations/{location}/securityProfileGroups/my-security-profile-group Must be specified if action = 'apply_security_profile_group' and cannot be specified for other actions.",
          ),
        ),
      ),
      targetResources: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            "A list of network resource URLs to which this rule applies. This field allows you to control which network's VMs get this rule. If this field is left blank, all VMs within the organization will receive the rule.",
          ),
        ),
      ),
      targetSecureTags: v.optional(
        v.pipe(
          v.array(FirewallPolicyRuleSecureTagSchema),
          v.description(
            'A list of secure tags that controls which instances the firewall rule applies to. If targetSecureTag are specified, then the firewall rule applies only to instances in the VPC network that have one of those EFFECTIVE secure tags, if all the target_secure_tag are in INEFFECTIVE state, then this rule will be ignored. targetSecureTag may not be set at the same time as targetServiceAccounts. If neither targetServiceAccounts nor targetSecureTag are specified, the firewall rule applies to all instances on the specified network. Maximum number of target label tags allowed is 256.',
          ),
        ),
      ),
      targetServiceAccounts: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'A list of service accounts indicating the sets of instances that are applied with this rule.',
          ),
        ),
      ),
      tlsInspect: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "Boolean flag indicating if the traffic should be TLS decrypted. Can be set only if action = 'apply_security_profile_group' and cannot be set for other actions.",
          ),
        ),
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLocationsGlobalFirewallPoliciesFirewallPolicyCloneRules = os
  .route({
    method: 'POST',
    path: '/locations/global/firewallPolicies/{firewallPolicy}/cloneRules',
    tags: ['firewallPolicies'],
    description: 'Copies rules to the specified firewall policy.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      firewallPolicy: v.string(),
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
      userIp: v.optional(v.string()),
      requestId: v.optional(v.string()),
      sourceFirewallPolicy: v.optional(v.string()),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLocationsGlobalFirewallPoliciesFirewallPolicyGetAssociation = os
  .route({
    method: 'GET',
    path: '/locations/global/firewallPolicies/{firewallPolicy}/getAssociation',
    tags: ['firewallPolicies'],
    description: 'Gets an association with the specified name.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      firewallPolicy: v.string(),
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
      userIp: v.optional(v.string()),
      name: v.optional(v.string()),
    }),
  )
  .output(FirewallPolicyAssociationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLocationsGlobalFirewallPoliciesFirewallPolicyGetRule = os
  .route({
    method: 'GET',
    path: '/locations/global/firewallPolicies/{firewallPolicy}/getRule',
    tags: ['firewallPolicies'],
    description: 'Gets a rule of the specified priority.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      firewallPolicy: v.string(),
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
      userIp: v.optional(v.string()),
      priority: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(FirewallPolicyRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLocationsGlobalFirewallPoliciesFirewallPolicyMove = os
  .route({
    method: 'POST',
    path: '/locations/global/firewallPolicies/{firewallPolicy}/move',
    tags: ['firewallPolicies'],
    description: 'Moves the specified firewall policy.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      firewallPolicy: v.string(),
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
      userIp: v.optional(v.string()),
      parentId: v.optional(v.string()),
      requestId: v.optional(v.string()),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLocationsGlobalFirewallPoliciesFirewallPolicyPatchRule = os
  .route({
    method: 'POST',
    path: '/locations/global/firewallPolicies/{firewallPolicy}/patchRule',
    tags: ['firewallPolicies'],
    description: 'Patches a rule of the specified priority.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      firewallPolicy: v.string(),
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
      userIp: v.optional(v.string()),
      priority: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      requestId: v.optional(v.string()),
      action: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The Action to perform when the client connection triggers the rule. Valid actions are "allow", "deny" and "goto_next".',
          ),
        ),
      ),
      description: v.optional(
        v.pipe(v.string(), v.description('An optional description for this resource.')),
      ),
      direction: v.optional(
        v.pipe(
          v.picklist(['EGRESS', 'INGRESS']),
          v.description('The direction in which this rule applies.'),
        ),
      ),
      disabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Denotes whether the firewall policy rule is disabled. When set to true, the firewall policy rule is not enforced and traffic behaves as if it did not exist. If this is unspecified, the firewall policy rule will be enabled.',
          ),
        ),
      ),
      enableLogging: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Denotes whether to enable logging for a particular rule. If logging is enabled, logs will be exported to the configured export destination in Stackdriver. Logs may be exported to BigQuery or Pub/Sub. Note: you cannot enable logging on "goto_next" rules.',
          ),
        ),
      ),
      kind: v.optional(
        v.pipe(
          v.optional(v.string(), 'compute#firewallPolicyRule'),
          v.description(
            '[Output only] Type of the resource. Always compute#firewallPolicyRule for firewall policy rules',
          ),
        ),
      ),
      match: v.optional(FirewallPolicyRuleMatcherSchema),
      ruleName: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An optional name for the rule. This field is not a unique identifier and can be updated.',
          ),
        ),
      ),
      ruleTupleCount: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            '[Output Only] Calculation of the complexity of a single firewall policy rule.',
          ),
        ),
      ),
      securityProfileGroup: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "A fully-qualified URL of a SecurityProfile resource instance. Example: https://networksecurity.googleapis.com/v1/projects/{project}/locations/{location}/securityProfileGroups/my-security-profile-group Must be specified if action = 'apply_security_profile_group' and cannot be specified for other actions.",
          ),
        ),
      ),
      targetResources: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            "A list of network resource URLs to which this rule applies. This field allows you to control which network's VMs get this rule. If this field is left blank, all VMs within the organization will receive the rule.",
          ),
        ),
      ),
      targetSecureTags: v.optional(
        v.pipe(
          v.array(FirewallPolicyRuleSecureTagSchema),
          v.description(
            'A list of secure tags that controls which instances the firewall rule applies to. If targetSecureTag are specified, then the firewall rule applies only to instances in the VPC network that have one of those EFFECTIVE secure tags, if all the target_secure_tag are in INEFFECTIVE state, then this rule will be ignored. targetSecureTag may not be set at the same time as targetServiceAccounts. If neither targetServiceAccounts nor targetSecureTag are specified, the firewall rule applies to all instances on the specified network. Maximum number of target label tags allowed is 256.',
          ),
        ),
      ),
      targetServiceAccounts: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'A list of service accounts indicating the sets of instances that are applied with this rule.',
          ),
        ),
      ),
      tlsInspect: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "Boolean flag indicating if the traffic should be TLS decrypted. Can be set only if action = 'apply_security_profile_group' and cannot be set for other actions.",
          ),
        ),
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLocationsGlobalFirewallPoliciesFirewallPolicyRemoveAssociation = os
  .route({
    method: 'POST',
    path: '/locations/global/firewallPolicies/{firewallPolicy}/removeAssociation',
    tags: ['firewallPolicies'],
    description: 'Removes an association for the specified firewall policy.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      firewallPolicy: v.string(),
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
      userIp: v.optional(v.string()),
      name: v.optional(v.string()),
      requestId: v.optional(v.string()),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLocationsGlobalFirewallPoliciesFirewallPolicyRemoveRule = os
  .route({
    method: 'POST',
    path: '/locations/global/firewallPolicies/{firewallPolicy}/removeRule',
    tags: ['firewallPolicies'],
    description: 'Deletes a rule of the specified priority.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      firewallPolicy: v.string(),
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
      userIp: v.optional(v.string()),
      priority: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      requestId: v.optional(v.string()),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLocationsGlobalFirewallPoliciesResourceGetIamPolicy = os
  .route({
    method: 'GET',
    path: '/locations/global/firewallPolicies/{resource}/getIamPolicy',
    tags: ['firewallPolicies'],
    description:
      'Gets the access control policy for a resource. May be empty if no such policy or resource exists.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      resource: v.string(),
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
      userIp: v.optional(v.string()),
      optionsRequestedPolicyVersion: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(PolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLocationsGlobalFirewallPoliciesResourceSetIamPolicy = os
  .route({
    method: 'POST',
    path: '/locations/global/firewallPolicies/{resource}/setIamPolicy',
    tags: ['firewallPolicies'],
    description:
      'Sets the access control policy on the specified resource. Replaces any existing policy.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      resource: v.string(),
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
      userIp: v.optional(v.string()),
      bindings: v.optional(
        v.pipe(
          v.array(BindingSchema),
          v.description(
            "Flatten Policy to create a backward compatible wire-format. Deprecated. Use 'policy' to specify bindings.",
          ),
        ),
      ),
      etag: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Flatten Policy to create a backward compatible wire-format. Deprecated. Use 'policy' to specify the etag.",
          ),
        ),
      ),
      policy: v.optional(PolicySchema),
    }),
  )
  .output(PolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLocationsGlobalFirewallPoliciesResourceTestIamPermissions = os
  .route({
    method: 'POST',
    path: '/locations/global/firewallPolicies/{resource}/testIamPermissions',
    tags: ['firewallPolicies'],
    description: 'Returns permissions that a caller has on the specified resource.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      resource: v.string(),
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
      userIp: v.optional(v.string()),
      permissions: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            "The set of permissions to check for the 'resource'. Permissions with wildcards (such as '*' or 'storage.*') are not allowed.",
          ),
        ),
      ),
    }),
  )
  .output(TestPermissionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLocationsGlobalOperations = os
  .route({
    method: 'GET',
    path: '/locations/global/operations',
    tags: ['globalOrganizationOperations'],
    description:
      'Retrieves a list of Operation resources contained within the specified organization.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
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
      userIp: v.optional(v.string()),
      filter: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      orderBy: v.optional(v.string()),
      pageToken: v.optional(v.string()),
      parentId: v.optional(v.string()),
      returnPartialSuccess: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(OperationListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLocationsGlobalOperationsOperation = os
  .route({
    method: 'GET',
    path: '/locations/global/operations/{operation}',
    tags: ['globalOrganizationOperations'],
    description:
      'Retrieves the specified Operations resource. Gets a list of operations by making a `list()` request.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      operation: v.string(),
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
      userIp: v.optional(v.string()),
      parentId: v.optional(v.string()),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLocationsGlobalOperationsOperation = os
  .route({
    method: 'DELETE',
    path: '/locations/global/operations/{operation}',
    tags: ['globalOrganizationOperations'],
    description: 'Deletes the specified Operations resource.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      operation: v.string(),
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
      userIp: v.optional(v.string()),
      parentId: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
