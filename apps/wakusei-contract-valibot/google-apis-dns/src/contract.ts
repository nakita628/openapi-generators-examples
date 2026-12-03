import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  ChangeSchema,
  ChangesListResponseSchema,
  DnsKeySchema,
  DnsKeysListResponseSchema,
  GoogleIamV1GetPolicyOptionsSchema,
  GoogleIamV1PolicySchema,
  GoogleIamV1TestIamPermissionsResponseSchema,
  ManagedZoneCloudLoggingConfigSchema,
  ManagedZoneDnsSecConfigSchema,
  ManagedZoneForwardingConfigSchema,
  ManagedZoneOperationsListResponseSchema,
  ManagedZonePeeringConfigSchema,
  ManagedZonePrivateVisibilityConfigSchema,
  ManagedZoneReverseLookupConfigSchema,
  ManagedZoneSchema,
  ManagedZoneServiceDirectoryConfigSchema,
  ManagedZonesListResponseSchema,
  OperationSchema,
  PoliciesListResponseSchema,
  PoliciesPatchResponseSchema,
  PoliciesUpdateResponseSchema,
  PolicyAlternativeNameServerConfigSchema,
  PolicyNetworkSchema,
  PolicySchema,
  ProjectSchema,
  RRSetRoutingPolicySchema,
  ResourceRecordSetSchema,
  ResourceRecordSetsListResponseSchema,
  ResponsePoliciesListResponseSchema,
  ResponsePoliciesPatchResponseSchema,
  ResponsePoliciesUpdateResponseSchema,
  ResponsePolicyGKEClusterSchema,
  ResponsePolicyNetworkSchema,
  ResponsePolicyRuleLocalDataSchema,
  ResponsePolicyRuleSchema,
  ResponsePolicyRulesListResponseSchema,
  ResponsePolicyRulesPatchResponseSchema,
  ResponsePolicyRulesUpdateResponseSchema,
  ResponsePolicySchema,
} from './components'

export const contract = {
  getDnsV2ProjectsProjectLocationsLocation: oc
    .route({
      method: 'GET',
      path: '/dns/v2/projects/{project}/locations/{location}',
      tags: ['projects'],
      description: 'Fetches the representation of an existing Project.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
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
        clientOperationId: v.optional(v.string()),
      }),
    )
    .output(ProjectSchema),
  getDnsV2ProjectsProjectLocationsLocationManagedZones: oc
    .route({
      method: 'GET',
      path: '/dns/v2/projects/{project}/locations/{location}/managedZones',
      tags: ['managedZones'],
      description: 'Enumerates ManagedZones that have been created but not yet deleted.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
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
        dnsName: v.optional(v.string()),
        maxResults: v.optional(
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
    .output(ManagedZonesListResponseSchema),
  postDnsV2ProjectsProjectLocationsLocationManagedZones: oc
    .route({
      method: 'POST',
      path: '/dns/v2/projects/{project}/locations/{location}/managedZones',
      tags: ['managedZones'],
      description: 'Creates a new ManagedZone.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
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
        clientOperationId: v.optional(v.string()),
        cloudLoggingConfig: v.optional(ManagedZoneCloudLoggingConfigSchema),
        creationTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The time that this resource was created on the server. This is in RFC3339 text format. Output only.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the managed zone's function.",
            ),
          ),
        ),
        dnsName: v.optional(
          v.pipe(
            v.string(),
            v.description('The DNS name of this managed zone, for instance "example.com.".'),
          ),
        ),
        dnssecConfig: v.optional(ManagedZoneDnsSecConfigSchema),
        forwardingConfig: v.optional(ManagedZoneForwardingConfigSchema),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique identifier for the resource; defined by the server (output only)',
            ),
          ),
        ),
        kind: v.optional(v.optional(v.string(), 'dns#managedZone')),
        labels: v.optional(v.pipe(v.record(v.string(), v.string()), v.description('User labels.'))),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'User assigned name for this resource. Must be unique within the project. The name must be 1-63 characters long, must begin with a letter, end with a letter or digit, and only contain lowercase letters, digits or dashes.',
            ),
          ),
        ),
        nameServerSet: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optionally specifies the NameServerSet for this ManagedZone. A NameServerSet is a set of DNS name servers that all host the same ManagedZones. Most users leave this field unset. If you need to use this field, contact your account team.',
            ),
          ),
        ),
        nameServers: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Delegate your managed_zone to these virtual name servers; defined by the server (output only)',
            ),
          ),
        ),
        peeringConfig: v.optional(ManagedZonePeeringConfigSchema),
        privateVisibilityConfig: v.optional(ManagedZonePrivateVisibilityConfigSchema),
        reverseLookupConfig: v.optional(ManagedZoneReverseLookupConfigSchema),
        serviceDirectoryConfig: v.optional(ManagedZoneServiceDirectoryConfigSchema),
        visibility: v.optional(
          v.pipe(
            v.picklist(['PUBLIC', 'PRIVATE']),
            v.description(
              "The zone's visibility: public zones are exposed to the Internet, while private zones are visible only to Virtual Private Cloud resources.",
            ),
          ),
        ),
      }),
    )
    .output(ManagedZoneSchema),
  getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZone: oc
    .route({
      method: 'GET',
      path: '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}',
      tags: ['managedZones'],
      description: 'Fetches the representation of an existing ManagedZone.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        managedZone: v.string(),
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
        clientOperationId: v.optional(v.string()),
      }),
    )
    .output(ManagedZoneSchema),
  putDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZone: oc
    .route({
      method: 'PUT',
      path: '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}',
      tags: ['managedZones'],
      description: 'Updates an existing ManagedZone.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        managedZone: v.string(),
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
        clientOperationId: v.optional(v.string()),
        cloudLoggingConfig: v.optional(ManagedZoneCloudLoggingConfigSchema),
        creationTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The time that this resource was created on the server. This is in RFC3339 text format. Output only.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the managed zone's function.",
            ),
          ),
        ),
        dnsName: v.optional(
          v.pipe(
            v.string(),
            v.description('The DNS name of this managed zone, for instance "example.com.".'),
          ),
        ),
        dnssecConfig: v.optional(ManagedZoneDnsSecConfigSchema),
        forwardingConfig: v.optional(ManagedZoneForwardingConfigSchema),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique identifier for the resource; defined by the server (output only)',
            ),
          ),
        ),
        kind: v.optional(v.optional(v.string(), 'dns#managedZone')),
        labels: v.optional(v.pipe(v.record(v.string(), v.string()), v.description('User labels.'))),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'User assigned name for this resource. Must be unique within the project. The name must be 1-63 characters long, must begin with a letter, end with a letter or digit, and only contain lowercase letters, digits or dashes.',
            ),
          ),
        ),
        nameServerSet: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optionally specifies the NameServerSet for this ManagedZone. A NameServerSet is a set of DNS name servers that all host the same ManagedZones. Most users leave this field unset. If you need to use this field, contact your account team.',
            ),
          ),
        ),
        nameServers: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Delegate your managed_zone to these virtual name servers; defined by the server (output only)',
            ),
          ),
        ),
        peeringConfig: v.optional(ManagedZonePeeringConfigSchema),
        privateVisibilityConfig: v.optional(ManagedZonePrivateVisibilityConfigSchema),
        reverseLookupConfig: v.optional(ManagedZoneReverseLookupConfigSchema),
        serviceDirectoryConfig: v.optional(ManagedZoneServiceDirectoryConfigSchema),
        visibility: v.optional(
          v.pipe(
            v.picklist(['PUBLIC', 'PRIVATE']),
            v.description(
              "The zone's visibility: public zones are exposed to the Internet, while private zones are visible only to Virtual Private Cloud resources.",
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema),
  deleteDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZone: oc
    .route({
      method: 'DELETE',
      path: '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}',
      tags: ['managedZones'],
      description: 'Deletes a previously created ManagedZone.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        managedZone: v.string(),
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
        clientOperationId: v.optional(v.string()),
      }),
    ),
  patchDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZone: oc
    .route({
      method: 'PATCH',
      path: '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}',
      tags: ['managedZones'],
      description: 'Applies a partial update to an existing ManagedZone.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        managedZone: v.string(),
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
        clientOperationId: v.optional(v.string()),
        cloudLoggingConfig: v.optional(ManagedZoneCloudLoggingConfigSchema),
        creationTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The time that this resource was created on the server. This is in RFC3339 text format. Output only.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the managed zone's function.",
            ),
          ),
        ),
        dnsName: v.optional(
          v.pipe(
            v.string(),
            v.description('The DNS name of this managed zone, for instance "example.com.".'),
          ),
        ),
        dnssecConfig: v.optional(ManagedZoneDnsSecConfigSchema),
        forwardingConfig: v.optional(ManagedZoneForwardingConfigSchema),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique identifier for the resource; defined by the server (output only)',
            ),
          ),
        ),
        kind: v.optional(v.optional(v.string(), 'dns#managedZone')),
        labels: v.optional(v.pipe(v.record(v.string(), v.string()), v.description('User labels.'))),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'User assigned name for this resource. Must be unique within the project. The name must be 1-63 characters long, must begin with a letter, end with a letter or digit, and only contain lowercase letters, digits or dashes.',
            ),
          ),
        ),
        nameServerSet: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optionally specifies the NameServerSet for this ManagedZone. A NameServerSet is a set of DNS name servers that all host the same ManagedZones. Most users leave this field unset. If you need to use this field, contact your account team.',
            ),
          ),
        ),
        nameServers: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Delegate your managed_zone to these virtual name servers; defined by the server (output only)',
            ),
          ),
        ),
        peeringConfig: v.optional(ManagedZonePeeringConfigSchema),
        privateVisibilityConfig: v.optional(ManagedZonePrivateVisibilityConfigSchema),
        reverseLookupConfig: v.optional(ManagedZoneReverseLookupConfigSchema),
        serviceDirectoryConfig: v.optional(ManagedZoneServiceDirectoryConfigSchema),
        visibility: v.optional(
          v.pipe(
            v.picklist(['PUBLIC', 'PRIVATE']),
            v.description(
              "The zone's visibility: public zones are exposed to the Internet, while private zones are visible only to Virtual Private Cloud resources.",
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema),
  getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChanges: oc
    .route({
      method: 'GET',
      path: '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}/changes',
      tags: ['changes'],
      description: 'Enumerates Changes to a ResourceRecordSet collection.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        managedZone: v.string(),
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
        maxResults: v.optional(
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
        sortBy: v.optional(v.literal('CHANGE_SEQUENCE')),
        sortOrder: v.optional(v.string()),
      }),
    )
    .output(ChangesListResponseSchema),
  postDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChanges: oc
    .route({
      method: 'POST',
      path: '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}/changes',
      tags: ['changes'],
      description: 'Atomically updates the ResourceRecordSet collection.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        managedZone: v.string(),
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
        clientOperationId: v.optional(v.string()),
        additions: v.optional(
          v.pipe(
            v.array(ResourceRecordSetSchema),
            v.description('Which ResourceRecordSets to add?'),
          ),
        ),
        deletions: v.optional(
          v.pipe(
            v.array(ResourceRecordSetSchema),
            v.description('Which ResourceRecordSets to remove? Must match existing data exactly.'),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique identifier for the resource; defined by the server (output only).',
            ),
          ),
        ),
        isServing: v.optional(
          v.pipe(v.boolean(), v.description('If the DNS queries for the zone will be served.')),
        ),
        kind: v.optional(v.optional(v.string(), 'dns#change')),
        startTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The time that this operation was started by the server (output only). This is in RFC3339 text format.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['PENDING', 'DONE']),
            v.description(
              'Status of the operation (output only). A status of "done" means that the request to update the authoritative servers has been sent, but the servers might not be updated yet.',
            ),
          ),
        ),
      }),
    )
    .output(ChangeSchema),
  getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesChangeId: oc
    .route({
      method: 'GET',
      path: '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}/changes/{changeId}',
      tags: ['changes'],
      description: 'Fetches the representation of an existing Change.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        managedZone: v.string(),
        changeId: v.string(),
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
        clientOperationId: v.optional(v.string()),
      }),
    )
    .output(ChangeSchema),
  getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeys: oc
    .route({
      method: 'GET',
      path: '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}/dnsKeys',
      tags: ['dnsKeys'],
      description: 'Enumerates DnsKeys to a ResourceRecordSet collection.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        managedZone: v.string(),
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
        digestType: v.optional(v.string()),
        maxResults: v.optional(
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
    .output(DnsKeysListResponseSchema),
  getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeysDnsKeyId: oc
    .route({
      method: 'GET',
      path: '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}/dnsKeys/{dnsKeyId}',
      tags: ['dnsKeys'],
      description: 'Fetches the representation of an existing DnsKey.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        managedZone: v.string(),
        dnsKeyId: v.string(),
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
        clientOperationId: v.optional(v.string()),
        digestType: v.optional(v.string()),
      }),
    )
    .output(DnsKeySchema),
  getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperations: oc
    .route({
      method: 'GET',
      path: '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}/operations',
      tags: ['managedZoneOperations'],
      description: 'Enumerates Operations for the given ManagedZone.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        managedZone: v.string(),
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
        maxResults: v.optional(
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
        sortBy: v.optional(v.picklist(['START_TIME', 'ID'])),
      }),
    )
    .output(ManagedZoneOperationsListResponseSchema),
  getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperationsOperation: oc
    .route({
      method: 'GET',
      path: '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}/operations/{operation}',
      tags: ['managedZoneOperations'],
      description: 'Fetches the representation of an existing Operation.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        managedZone: v.string(),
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
        clientOperationId: v.optional(v.string()),
      }),
    )
    .output(OperationSchema),
  getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsets: oc
    .route({
      method: 'GET',
      path: '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}/rrsets',
      tags: ['resourceRecordSets'],
      description: 'Enumerates ResourceRecordSets that you have created but not yet deleted.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        managedZone: v.string(),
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
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        name: v.optional(v.string()),
        pageToken: v.optional(v.string()),
        type: v.optional(v.string()),
      }),
    )
    .output(ResourceRecordSetsListResponseSchema),
  postDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsets: oc
    .route({
      method: 'POST',
      path: '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}/rrsets',
      tags: ['resourceRecordSets'],
      description: 'Creates a new ResourceRecordSet.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        managedZone: v.string(),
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
        clientOperationId: v.optional(v.string()),
        kind: v.optional(v.optional(v.string(), 'dns#resourceRecordSet')),
        name: v.optional(v.pipe(v.string(), v.description('For example, www.example.com.'))),
        routingPolicy: v.optional(RRSetRoutingPolicySchema),
        rrdatas: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'As defined in RFC 1035 (section 5) and RFC 1034 (section 3.6.1) -- see examples.',
            ),
          ),
        ),
        signatureRrdatas: v.optional(
          v.pipe(v.array(v.string()), v.description('As defined in RFC 4034 (section 3.2).')),
        ),
        ttl: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Number of seconds that this ResourceRecordSet can be cached by resolvers.',
            ),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The identifier of a supported record type. See the list of Supported DNS record types.',
            ),
          ),
        ),
      }),
    )
    .output(ResourceRecordSetSchema),
  getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameType: oc
    .route({
      method: 'GET',
      path: '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}/rrsets/{name}/{type}',
      tags: ['resourceRecordSets'],
      description: 'Fetches the representation of an existing ResourceRecordSet.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        managedZone: v.string(),
        name: v.string(),
        type: v.string(),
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
        clientOperationId: v.optional(v.string()),
      }),
    )
    .output(ResourceRecordSetSchema),
  deleteDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameType: oc
    .route({
      method: 'DELETE',
      path: '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}/rrsets/{name}/{type}',
      tags: ['resourceRecordSets'],
      description: 'Deletes a previously created ResourceRecordSet.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        managedZone: v.string(),
        name: v.string(),
        type: v.string(),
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
        clientOperationId: v.optional(v.string()),
      }),
    ),
  patchDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameType: oc
    .route({
      method: 'PATCH',
      path: '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}/rrsets/{name}/{type}',
      tags: ['resourceRecordSets'],
      description: 'Applies a partial update to an existing ResourceRecordSet.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        managedZone: v.string(),
        name: v.string(),
        type: v.string(),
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
        clientOperationId: v.optional(v.string()),
        kind: v.optional(v.optional(v.string(), 'dns#resourceRecordSet')),
        routingPolicy: v.optional(RRSetRoutingPolicySchema),
        rrdatas: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'As defined in RFC 1035 (section 5) and RFC 1034 (section 3.6.1) -- see examples.',
            ),
          ),
        ),
        signatureRrdatas: v.optional(
          v.pipe(v.array(v.string()), v.description('As defined in RFC 4034 (section 3.2).')),
        ),
        ttl: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Number of seconds that this ResourceRecordSet can be cached by resolvers.',
            ),
          ),
        ),
      }),
    )
    .output(ResourceRecordSetSchema),
  getDnsV2ProjectsProjectLocationsLocationPolicies: oc
    .route({
      method: 'GET',
      path: '/dns/v2/projects/{project}/locations/{location}/policies',
      tags: ['policies'],
      description: 'Enumerates all Policies associated with a project.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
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
        maxResults: v.optional(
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
    .output(PoliciesListResponseSchema),
  postDnsV2ProjectsProjectLocationsLocationPolicies: oc
    .route({
      method: 'POST',
      path: '/dns/v2/projects/{project}/locations/{location}/policies',
      tags: ['policies'],
      description: 'Creates a new Policy.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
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
        clientOperationId: v.optional(v.string()),
        alternativeNameServerConfig: v.optional(PolicyAlternativeNameServerConfigSchema),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the policy's function.",
            ),
          ),
        ),
        enableInboundForwarding: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Allows networks bound to this policy to receive DNS queries sent by VMs or applications over VPN connections. When enabled, a virtual IP address is allocated from each of the subnetworks that are bound to this policy.',
            ),
          ),
        ),
        enableLogging: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Controls whether logging is enabled for the networks bound to this policy. Defaults to no logging if not set.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique identifier for the resource; defined by the server (output only).',
            ),
          ),
        ),
        kind: v.optional(v.optional(v.string(), 'dns#policy')),
        name: v.optional(v.pipe(v.string(), v.description('User-assigned name for this policy.'))),
        networks: v.optional(
          v.pipe(
            v.array(PolicyNetworkSchema),
            v.description(
              'List of network names specifying networks to which this policy is applied.',
            ),
          ),
        ),
      }),
    )
    .output(PolicySchema),
  getDnsV2ProjectsProjectLocationsLocationPoliciesPolicy: oc
    .route({
      method: 'GET',
      path: '/dns/v2/projects/{project}/locations/{location}/policies/{policy}',
      tags: ['policies'],
      description: 'Fetches the representation of an existing Policy.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        policy: v.string(),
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
        clientOperationId: v.optional(v.string()),
      }),
    )
    .output(PolicySchema),
  putDnsV2ProjectsProjectLocationsLocationPoliciesPolicy: oc
    .route({
      method: 'PUT',
      path: '/dns/v2/projects/{project}/locations/{location}/policies/{policy}',
      tags: ['policies'],
      description: 'Updates an existing Policy.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        policy: v.string(),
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
        clientOperationId: v.optional(v.string()),
        alternativeNameServerConfig: v.optional(PolicyAlternativeNameServerConfigSchema),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the policy's function.",
            ),
          ),
        ),
        enableInboundForwarding: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Allows networks bound to this policy to receive DNS queries sent by VMs or applications over VPN connections. When enabled, a virtual IP address is allocated from each of the subnetworks that are bound to this policy.',
            ),
          ),
        ),
        enableLogging: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Controls whether logging is enabled for the networks bound to this policy. Defaults to no logging if not set.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique identifier for the resource; defined by the server (output only).',
            ),
          ),
        ),
        kind: v.optional(v.optional(v.string(), 'dns#policy')),
        name: v.optional(v.pipe(v.string(), v.description('User-assigned name for this policy.'))),
        networks: v.optional(
          v.pipe(
            v.array(PolicyNetworkSchema),
            v.description(
              'List of network names specifying networks to which this policy is applied.',
            ),
          ),
        ),
      }),
    )
    .output(PoliciesUpdateResponseSchema),
  deleteDnsV2ProjectsProjectLocationsLocationPoliciesPolicy: oc
    .route({
      method: 'DELETE',
      path: '/dns/v2/projects/{project}/locations/{location}/policies/{policy}',
      tags: ['policies'],
      description:
        'Deletes a previously created Policy. Fails if the policy is still being referenced by a network.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        policy: v.string(),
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
        clientOperationId: v.optional(v.string()),
      }),
    ),
  patchDnsV2ProjectsProjectLocationsLocationPoliciesPolicy: oc
    .route({
      method: 'PATCH',
      path: '/dns/v2/projects/{project}/locations/{location}/policies/{policy}',
      tags: ['policies'],
      description: 'Applies a partial update to an existing Policy.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        policy: v.string(),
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
        clientOperationId: v.optional(v.string()),
        alternativeNameServerConfig: v.optional(PolicyAlternativeNameServerConfigSchema),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the policy's function.",
            ),
          ),
        ),
        enableInboundForwarding: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Allows networks bound to this policy to receive DNS queries sent by VMs or applications over VPN connections. When enabled, a virtual IP address is allocated from each of the subnetworks that are bound to this policy.',
            ),
          ),
        ),
        enableLogging: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Controls whether logging is enabled for the networks bound to this policy. Defaults to no logging if not set.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique identifier for the resource; defined by the server (output only).',
            ),
          ),
        ),
        kind: v.optional(v.optional(v.string(), 'dns#policy')),
        name: v.optional(v.pipe(v.string(), v.description('User-assigned name for this policy.'))),
        networks: v.optional(
          v.pipe(
            v.array(PolicyNetworkSchema),
            v.description(
              'List of network names specifying networks to which this policy is applied.',
            ),
          ),
        ),
      }),
    )
    .output(PoliciesPatchResponseSchema),
  getDnsV2ProjectsProjectLocationsLocationResponsePolicies: oc
    .route({
      method: 'GET',
      path: '/dns/v2/projects/{project}/locations/{location}/responsePolicies',
      tags: ['responsePolicies'],
      description: 'Enumerates all Response Policies associated with a project.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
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
        maxResults: v.optional(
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
    .output(ResponsePoliciesListResponseSchema),
  postDnsV2ProjectsProjectLocationsLocationResponsePolicies: oc
    .route({
      method: 'POST',
      path: '/dns/v2/projects/{project}/locations/{location}/responsePolicies',
      tags: ['responsePolicies'],
      description: 'Creates a new Response Policy',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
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
        clientOperationId: v.optional(v.string()),
        description: v.optional(
          v.pipe(v.string(), v.description('User-provided description for this Response Policy.')),
        ),
        gkeClusters: v.optional(
          v.pipe(
            v.array(ResponsePolicyGKEClusterSchema),
            v.description(
              'The list of Google Kubernetes Engine clusters to which this response policy is applied.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique identifier for the resource; defined by the server (output only).',
            ),
          ),
        ),
        kind: v.optional(v.optional(v.string(), 'dns#responsePolicy')),
        labels: v.optional(v.pipe(v.record(v.string(), v.string()), v.description('User labels.'))),
        networks: v.optional(
          v.pipe(
            v.array(ResponsePolicyNetworkSchema),
            v.description(
              'List of network names specifying networks to which this policy is applied.',
            ),
          ),
        ),
        responsePolicyName: v.optional(
          v.pipe(v.string(), v.description('User assigned name for this Response Policy.')),
        ),
      }),
    )
    .output(ResponsePolicySchema),
  getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicy: oc
    .route({
      method: 'GET',
      path: '/dns/v2/projects/{project}/locations/{location}/responsePolicies/{responsePolicy}',
      tags: ['responsePolicies'],
      description: 'Fetches the representation of an existing Response Policy.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        responsePolicy: v.string(),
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
        clientOperationId: v.optional(v.string()),
      }),
    )
    .output(ResponsePolicySchema),
  putDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicy: oc
    .route({
      method: 'PUT',
      path: '/dns/v2/projects/{project}/locations/{location}/responsePolicies/{responsePolicy}',
      tags: ['responsePolicies'],
      description: 'Updates an existing Response Policy.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        responsePolicy: v.string(),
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
        clientOperationId: v.optional(v.string()),
        description: v.optional(
          v.pipe(v.string(), v.description('User-provided description for this Response Policy.')),
        ),
        gkeClusters: v.optional(
          v.pipe(
            v.array(ResponsePolicyGKEClusterSchema),
            v.description(
              'The list of Google Kubernetes Engine clusters to which this response policy is applied.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique identifier for the resource; defined by the server (output only).',
            ),
          ),
        ),
        kind: v.optional(v.optional(v.string(), 'dns#responsePolicy')),
        labels: v.optional(v.pipe(v.record(v.string(), v.string()), v.description('User labels.'))),
        networks: v.optional(
          v.pipe(
            v.array(ResponsePolicyNetworkSchema),
            v.description(
              'List of network names specifying networks to which this policy is applied.',
            ),
          ),
        ),
        responsePolicyName: v.optional(
          v.pipe(v.string(), v.description('User assigned name for this Response Policy.')),
        ),
      }),
    )
    .output(ResponsePoliciesUpdateResponseSchema),
  deleteDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicy: oc
    .route({
      method: 'DELETE',
      path: '/dns/v2/projects/{project}/locations/{location}/responsePolicies/{responsePolicy}',
      tags: ['responsePolicies'],
      description:
        'Deletes a previously created Response Policy. Fails if the response policy is non-empty or still being referenced by a network.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        responsePolicy: v.string(),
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
        clientOperationId: v.optional(v.string()),
      }),
    ),
  patchDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicy: oc
    .route({
      method: 'PATCH',
      path: '/dns/v2/projects/{project}/locations/{location}/responsePolicies/{responsePolicy}',
      tags: ['responsePolicies'],
      description: 'Applies a partial update to an existing Response Policy.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        responsePolicy: v.string(),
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
        clientOperationId: v.optional(v.string()),
        description: v.optional(
          v.pipe(v.string(), v.description('User-provided description for this Response Policy.')),
        ),
        gkeClusters: v.optional(
          v.pipe(
            v.array(ResponsePolicyGKEClusterSchema),
            v.description(
              'The list of Google Kubernetes Engine clusters to which this response policy is applied.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique identifier for the resource; defined by the server (output only).',
            ),
          ),
        ),
        kind: v.optional(v.optional(v.string(), 'dns#responsePolicy')),
        labels: v.optional(v.pipe(v.record(v.string(), v.string()), v.description('User labels.'))),
        networks: v.optional(
          v.pipe(
            v.array(ResponsePolicyNetworkSchema),
            v.description(
              'List of network names specifying networks to which this policy is applied.',
            ),
          ),
        ),
        responsePolicyName: v.optional(
          v.pipe(v.string(), v.description('User assigned name for this Response Policy.')),
        ),
      }),
    )
    .output(ResponsePoliciesPatchResponseSchema),
  getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRules: oc
    .route({
      method: 'GET',
      path: '/dns/v2/projects/{project}/locations/{location}/responsePolicies/{responsePolicy}/rules',
      tags: ['responsePolicyRules'],
      description: 'Enumerates all Response Policy Rules associated with a project.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        responsePolicy: v.string(),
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
        maxResults: v.optional(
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
    .output(ResponsePolicyRulesListResponseSchema),
  postDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRules: oc
    .route({
      method: 'POST',
      path: '/dns/v2/projects/{project}/locations/{location}/responsePolicies/{responsePolicy}/rules',
      tags: ['responsePolicyRules'],
      description: 'Creates a new Response Policy Rule.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        responsePolicy: v.string(),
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
        clientOperationId: v.optional(v.string()),
        behavior: v.optional(
          v.pipe(
            v.picklist(['BEHAVIOR_UNSPECIFIED', 'BYPASS_RESPONSE_POLICY']),
            v.description('Answer this query with a behavior rather than DNS data.'),
          ),
        ),
        dnsName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The DNS name (wildcard or exact) to apply this rule to. Must be unique within the Response Policy Rule.',
            ),
          ),
        ),
        kind: v.optional(v.optional(v.string(), 'dns#responsePolicyRule')),
        localData: v.optional(ResponsePolicyRuleLocalDataSchema),
        ruleName: v.optional(
          v.pipe(
            v.string(),
            v.description('An identifier for this rule. Must be unique with the ResponsePolicy.'),
          ),
        ),
      }),
    )
    .output(ResponsePolicyRuleSchema),
  getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRule: oc
    .route({
      method: 'GET',
      path: '/dns/v2/projects/{project}/locations/{location}/responsePolicies/{responsePolicy}/rules/{responsePolicyRule}',
      tags: ['responsePolicyRules'],
      description: 'Fetches the representation of an existing Response Policy Rule.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        responsePolicy: v.string(),
        responsePolicyRule: v.string(),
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
        clientOperationId: v.optional(v.string()),
      }),
    )
    .output(ResponsePolicyRuleSchema),
  putDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRule: oc
    .route({
      method: 'PUT',
      path: '/dns/v2/projects/{project}/locations/{location}/responsePolicies/{responsePolicy}/rules/{responsePolicyRule}',
      tags: ['responsePolicyRules'],
      description: 'Updates an existing Response Policy Rule.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        location: v.string(),
        responsePolicy: v.string(),
        responsePolicyRule: v.string(),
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
        clientOperationId: v.optional(v.string()),
        behavior: v.optional(
          v.pipe(
            v.picklist(['BEHAVIOR_UNSPECIFIED', 'BYPASS_RESPONSE_POLICY']),
            v.description('Answer this query with a behavior rather than DNS data.'),
          ),
        ),
        dnsName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The DNS name (wildcard or exact) to apply this rule to. Must be unique within the Response Policy Rule.',
            ),
          ),
        ),
        kind: v.optional(v.optional(v.string(), 'dns#responsePolicyRule')),
        localData: v.optional(ResponsePolicyRuleLocalDataSchema),
        ruleName: v.optional(
          v.pipe(
            v.string(),
            v.description('An identifier for this rule. Must be unique with the ResponsePolicy.'),
          ),
        ),
      }),
    )
    .output(ResponsePolicyRulesUpdateResponseSchema),
  deleteDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRule:
    oc
      .route({
        method: 'DELETE',
        path: '/dns/v2/projects/{project}/locations/{location}/responsePolicies/{responsePolicy}/rules/{responsePolicyRule}',
        tags: ['responsePolicyRules'],
        description: 'Deletes a previously created Response Policy Rule.',
        successDescription: 'Successful response',
      })
      .input(
        v.object({
          project: v.string(),
          location: v.string(),
          responsePolicy: v.string(),
          responsePolicyRule: v.string(),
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
          clientOperationId: v.optional(v.string()),
        }),
      ),
  patchDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRule:
    oc
      .route({
        method: 'PATCH',
        path: '/dns/v2/projects/{project}/locations/{location}/responsePolicies/{responsePolicy}/rules/{responsePolicyRule}',
        tags: ['responsePolicyRules'],
        description: 'Applies a partial update to an existing Response Policy Rule.',
        successDescription: 'Successful response',
      })
      .input(
        v.object({
          project: v.string(),
          location: v.string(),
          responsePolicy: v.string(),
          responsePolicyRule: v.string(),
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
          clientOperationId: v.optional(v.string()),
          behavior: v.optional(
            v.pipe(
              v.picklist(['BEHAVIOR_UNSPECIFIED', 'BYPASS_RESPONSE_POLICY']),
              v.description('Answer this query with a behavior rather than DNS data.'),
            ),
          ),
          dnsName: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The DNS name (wildcard or exact) to apply this rule to. Must be unique within the Response Policy Rule.',
              ),
            ),
          ),
          kind: v.optional(v.optional(v.string(), 'dns#responsePolicyRule')),
          localData: v.optional(ResponsePolicyRuleLocalDataSchema),
          ruleName: v.optional(
            v.pipe(
              v.string(),
              v.description('An identifier for this rule. Must be unique with the ResponsePolicy.'),
            ),
          ),
        }),
      )
      .output(ResponsePolicyRulesPatchResponseSchema),
  postDnsV2ResourceGetIamPolicy: oc
    .route({
      method: 'POST',
      path: '/dns/v2/{resource}:getIamPolicy',
      tags: ['managedZones'],
      description:
        'Gets the access control policy for a resource. Returns an empty policy if the resource exists and does not have a policy set.',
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
        options: v.optional(GoogleIamV1GetPolicyOptionsSchema),
      }),
    )
    .output(GoogleIamV1PolicySchema),
  postDnsV2ResourceSetIamPolicy: oc
    .route({
      method: 'POST',
      path: '/dns/v2/{resource}:setIamPolicy',
      tags: ['managedZones'],
      description:
        'Sets the access control policy on the specified resource. Replaces any existing policy. Can return `NOT_FOUND`, `INVALID_ARGUMENT`, and `PERMISSION_DENIED` errors.',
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
        policy: v.optional(GoogleIamV1PolicySchema),
        updateMask: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
            ),
          ),
        ),
      }),
    )
    .output(GoogleIamV1PolicySchema),
  postDnsV2ResourceTestIamPermissions: oc
    .route({
      method: 'POST',
      path: '/dns/v2/{resource}:testIamPermissions',
      tags: ['managedZones'],
      description:
        'Returns permissions that a caller has on the specified resource. If the resource does not exist, this returns an empty set of permissions, not a `NOT_FOUND` error. Note: This operation is designed to be used for building permission-aware UIs and command-line tools, not for authorization checking. This operation may "fail open" without warning.',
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
        permissions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
            ),
          ),
        ),
      }),
    )
    .output(GoogleIamV1TestIamPermissionsResponseSchema),
}
