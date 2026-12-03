import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        project: z.string(),
        location: z.string(),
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
        clientOperationId: z.string().exactOptional(),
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
      z.object({
        project: z.string(),
        location: z.string(),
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
        dnsName: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
      z.object({
        project: z.string(),
        location: z.string(),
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
        clientOperationId: z.string().exactOptional(),
        cloudLoggingConfig: ManagedZoneCloudLoggingConfigSchema.exactOptional(),
        creationTime: z
          .string()
          .meta({
            description:
              'The time that this resource was created on the server. This is in RFC3339 text format. Output only.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the managed zone's function.",
          })
          .exactOptional(),
        dnsName: z
          .string()
          .meta({ description: 'The DNS name of this managed zone, for instance "example.com.".' })
          .exactOptional(),
        dnssecConfig: ManagedZoneDnsSecConfigSchema.exactOptional(),
        forwardingConfig: ManagedZoneForwardingConfigSchema.exactOptional(),
        id: z
          .string()
          .meta({
            description: 'Unique identifier for the resource; defined by the server (output only)',
          })
          .exactOptional(),
        kind: z.string().default('dns#managedZone').exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'User labels.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'User assigned name for this resource. Must be unique within the project. The name must be 1-63 characters long, must begin with a letter, end with a letter or digit, and only contain lowercase letters, digits or dashes.',
          })
          .exactOptional(),
        nameServerSet: z
          .string()
          .meta({
            description:
              'Optionally specifies the NameServerSet for this ManagedZone. A NameServerSet is a set of DNS name servers that all host the same ManagedZones. Most users leave this field unset. If you need to use this field, contact your account team.',
          })
          .exactOptional(),
        nameServers: z
          .array(z.string())
          .meta({
            description:
              'Delegate your managed_zone to these virtual name servers; defined by the server (output only)',
          })
          .exactOptional(),
        peeringConfig: ManagedZonePeeringConfigSchema.exactOptional(),
        privateVisibilityConfig: ManagedZonePrivateVisibilityConfigSchema.exactOptional(),
        reverseLookupConfig: ManagedZoneReverseLookupConfigSchema.exactOptional(),
        serviceDirectoryConfig: ManagedZoneServiceDirectoryConfigSchema.exactOptional(),
        visibility: z
          .enum(['PUBLIC', 'PRIVATE'])
          .meta({
            description:
              "The zone's visibility: public zones are exposed to the Internet, while private zones are visible only to Virtual Private Cloud resources.",
          })
          .exactOptional(),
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
      z.object({
        project: z.string(),
        location: z.string(),
        managedZone: z.string(),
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
        clientOperationId: z.string().exactOptional(),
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
      z.object({
        project: z.string(),
        location: z.string(),
        managedZone: z.string(),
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
        clientOperationId: z.string().exactOptional(),
        cloudLoggingConfig: ManagedZoneCloudLoggingConfigSchema.exactOptional(),
        creationTime: z
          .string()
          .meta({
            description:
              'The time that this resource was created on the server. This is in RFC3339 text format. Output only.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the managed zone's function.",
          })
          .exactOptional(),
        dnsName: z
          .string()
          .meta({ description: 'The DNS name of this managed zone, for instance "example.com.".' })
          .exactOptional(),
        dnssecConfig: ManagedZoneDnsSecConfigSchema.exactOptional(),
        forwardingConfig: ManagedZoneForwardingConfigSchema.exactOptional(),
        id: z
          .string()
          .meta({
            description: 'Unique identifier for the resource; defined by the server (output only)',
          })
          .exactOptional(),
        kind: z.string().default('dns#managedZone').exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'User labels.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'User assigned name for this resource. Must be unique within the project. The name must be 1-63 characters long, must begin with a letter, end with a letter or digit, and only contain lowercase letters, digits or dashes.',
          })
          .exactOptional(),
        nameServerSet: z
          .string()
          .meta({
            description:
              'Optionally specifies the NameServerSet for this ManagedZone. A NameServerSet is a set of DNS name servers that all host the same ManagedZones. Most users leave this field unset. If you need to use this field, contact your account team.',
          })
          .exactOptional(),
        nameServers: z
          .array(z.string())
          .meta({
            description:
              'Delegate your managed_zone to these virtual name servers; defined by the server (output only)',
          })
          .exactOptional(),
        peeringConfig: ManagedZonePeeringConfigSchema.exactOptional(),
        privateVisibilityConfig: ManagedZonePrivateVisibilityConfigSchema.exactOptional(),
        reverseLookupConfig: ManagedZoneReverseLookupConfigSchema.exactOptional(),
        serviceDirectoryConfig: ManagedZoneServiceDirectoryConfigSchema.exactOptional(),
        visibility: z
          .enum(['PUBLIC', 'PRIVATE'])
          .meta({
            description:
              "The zone's visibility: public zones are exposed to the Internet, while private zones are visible only to Virtual Private Cloud resources.",
          })
          .exactOptional(),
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
      z.object({
        project: z.string(),
        location: z.string(),
        managedZone: z.string(),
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
        clientOperationId: z.string().exactOptional(),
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
      z.object({
        project: z.string(),
        location: z.string(),
        managedZone: z.string(),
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
        clientOperationId: z.string().exactOptional(),
        cloudLoggingConfig: ManagedZoneCloudLoggingConfigSchema.exactOptional(),
        creationTime: z
          .string()
          .meta({
            description:
              'The time that this resource was created on the server. This is in RFC3339 text format. Output only.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the managed zone's function.",
          })
          .exactOptional(),
        dnsName: z
          .string()
          .meta({ description: 'The DNS name of this managed zone, for instance "example.com.".' })
          .exactOptional(),
        dnssecConfig: ManagedZoneDnsSecConfigSchema.exactOptional(),
        forwardingConfig: ManagedZoneForwardingConfigSchema.exactOptional(),
        id: z
          .string()
          .meta({
            description: 'Unique identifier for the resource; defined by the server (output only)',
          })
          .exactOptional(),
        kind: z.string().default('dns#managedZone').exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'User labels.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'User assigned name for this resource. Must be unique within the project. The name must be 1-63 characters long, must begin with a letter, end with a letter or digit, and only contain lowercase letters, digits or dashes.',
          })
          .exactOptional(),
        nameServerSet: z
          .string()
          .meta({
            description:
              'Optionally specifies the NameServerSet for this ManagedZone. A NameServerSet is a set of DNS name servers that all host the same ManagedZones. Most users leave this field unset. If you need to use this field, contact your account team.',
          })
          .exactOptional(),
        nameServers: z
          .array(z.string())
          .meta({
            description:
              'Delegate your managed_zone to these virtual name servers; defined by the server (output only)',
          })
          .exactOptional(),
        peeringConfig: ManagedZonePeeringConfigSchema.exactOptional(),
        privateVisibilityConfig: ManagedZonePrivateVisibilityConfigSchema.exactOptional(),
        reverseLookupConfig: ManagedZoneReverseLookupConfigSchema.exactOptional(),
        serviceDirectoryConfig: ManagedZoneServiceDirectoryConfigSchema.exactOptional(),
        visibility: z
          .enum(['PUBLIC', 'PRIVATE'])
          .meta({
            description:
              "The zone's visibility: public zones are exposed to the Internet, while private zones are visible only to Virtual Private Cloud resources.",
          })
          .exactOptional(),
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
      z.object({
        project: z.string(),
        location: z.string(),
        managedZone: z.string(),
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
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        sortBy: z.literal('CHANGE_SEQUENCE').exactOptional(),
        sortOrder: z.string().exactOptional(),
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
      z.object({
        project: z.string(),
        location: z.string(),
        managedZone: z.string(),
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
        clientOperationId: z.string().exactOptional(),
        additions: z
          .array(ResourceRecordSetSchema)
          .meta({ description: 'Which ResourceRecordSets to add?' })
          .exactOptional(),
        deletions: z
          .array(ResourceRecordSetSchema)
          .meta({
            description: 'Which ResourceRecordSets to remove? Must match existing data exactly.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'Unique identifier for the resource; defined by the server (output only).',
          })
          .exactOptional(),
        isServing: z
          .boolean()
          .meta({ description: 'If the DNS queries for the zone will be served.' })
          .exactOptional(),
        kind: z.string().default('dns#change').exactOptional(),
        startTime: z
          .string()
          .meta({
            description:
              'The time that this operation was started by the server (output only). This is in RFC3339 text format.',
          })
          .exactOptional(),
        status: z
          .enum(['PENDING', 'DONE'])
          .meta({
            description:
              'Status of the operation (output only). A status of "done" means that the request to update the authoritative servers has been sent, but the servers might not be updated yet.',
          })
          .exactOptional(),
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
      z.object({
        project: z.string(),
        location: z.string(),
        managedZone: z.string(),
        changeId: z.string(),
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
        clientOperationId: z.string().exactOptional(),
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
      z.object({
        project: z.string(),
        location: z.string(),
        managedZone: z.string(),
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
        digestType: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
      z.object({
        project: z.string(),
        location: z.string(),
        managedZone: z.string(),
        dnsKeyId: z.string(),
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
        clientOperationId: z.string().exactOptional(),
        digestType: z.string().exactOptional(),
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
      z.object({
        project: z.string(),
        location: z.string(),
        managedZone: z.string(),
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
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        sortBy: z.enum(['START_TIME', 'ID']).exactOptional(),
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
      z.object({
        project: z.string(),
        location: z.string(),
        managedZone: z.string(),
        operation: z.string(),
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
        clientOperationId: z.string().exactOptional(),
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
      z.object({
        project: z.string(),
        location: z.string(),
        managedZone: z.string(),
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
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
        type: z.string().exactOptional(),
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
      z.object({
        project: z.string(),
        location: z.string(),
        managedZone: z.string(),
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
        clientOperationId: z.string().exactOptional(),
        kind: z.string().default('dns#resourceRecordSet').exactOptional(),
        name: z.string().meta({ description: 'For example, www.example.com.' }).exactOptional(),
        routingPolicy: RRSetRoutingPolicySchema.exactOptional(),
        rrdatas: z
          .array(z.string())
          .meta({
            description:
              'As defined in RFC 1035 (section 5) and RFC 1034 (section 3.6.1) -- see examples.',
          })
          .exactOptional(),
        signatureRrdatas: z
          .array(z.string())
          .meta({ description: 'As defined in RFC 4034 (section 3.2).' })
          .exactOptional(),
        ttl: z
          .int32()
          .meta({
            description:
              'Number of seconds that this ResourceRecordSet can be cached by resolvers.',
          })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description:
              'The identifier of a supported record type. See the list of Supported DNS record types.',
          })
          .exactOptional(),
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
      z.object({
        project: z.string(),
        location: z.string(),
        managedZone: z.string(),
        name: z.string(),
        type: z.string(),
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
        clientOperationId: z.string().exactOptional(),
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
      z.object({
        project: z.string(),
        location: z.string(),
        managedZone: z.string(),
        name: z.string(),
        type: z.string(),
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
        clientOperationId: z.string().exactOptional(),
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
      z.object({
        project: z.string(),
        location: z.string(),
        managedZone: z.string(),
        name: z.string(),
        type: z.string(),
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
        clientOperationId: z.string().exactOptional(),
        kind: z.string().default('dns#resourceRecordSet').exactOptional(),
        routingPolicy: RRSetRoutingPolicySchema.exactOptional(),
        rrdatas: z
          .array(z.string())
          .meta({
            description:
              'As defined in RFC 1035 (section 5) and RFC 1034 (section 3.6.1) -- see examples.',
          })
          .exactOptional(),
        signatureRrdatas: z
          .array(z.string())
          .meta({ description: 'As defined in RFC 4034 (section 3.2).' })
          .exactOptional(),
        ttl: z
          .int32()
          .meta({
            description:
              'Number of seconds that this ResourceRecordSet can be cached by resolvers.',
          })
          .exactOptional(),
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
      z.object({
        project: z.string(),
        location: z.string(),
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
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
      z.object({
        project: z.string(),
        location: z.string(),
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
        clientOperationId: z.string().exactOptional(),
        alternativeNameServerConfig: PolicyAlternativeNameServerConfigSchema.exactOptional(),
        description: z
          .string()
          .meta({
            description:
              "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the policy's function.",
          })
          .exactOptional(),
        enableInboundForwarding: z
          .boolean()
          .meta({
            description:
              'Allows networks bound to this policy to receive DNS queries sent by VMs or applications over VPN connections. When enabled, a virtual IP address is allocated from each of the subnetworks that are bound to this policy.',
          })
          .exactOptional(),
        enableLogging: z
          .boolean()
          .meta({
            description:
              'Controls whether logging is enabled for the networks bound to this policy. Defaults to no logging if not set.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'Unique identifier for the resource; defined by the server (output only).',
          })
          .exactOptional(),
        kind: z.string().default('dns#policy').exactOptional(),
        name: z
          .string()
          .meta({ description: 'User-assigned name for this policy.' })
          .exactOptional(),
        networks: z
          .array(PolicyNetworkSchema)
          .meta({
            description:
              'List of network names specifying networks to which this policy is applied.',
          })
          .exactOptional(),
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
      z.object({
        project: z.string(),
        location: z.string(),
        policy: z.string(),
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
        clientOperationId: z.string().exactOptional(),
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
      z.object({
        project: z.string(),
        location: z.string(),
        policy: z.string(),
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
        clientOperationId: z.string().exactOptional(),
        alternativeNameServerConfig: PolicyAlternativeNameServerConfigSchema.exactOptional(),
        description: z
          .string()
          .meta({
            description:
              "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the policy's function.",
          })
          .exactOptional(),
        enableInboundForwarding: z
          .boolean()
          .meta({
            description:
              'Allows networks bound to this policy to receive DNS queries sent by VMs or applications over VPN connections. When enabled, a virtual IP address is allocated from each of the subnetworks that are bound to this policy.',
          })
          .exactOptional(),
        enableLogging: z
          .boolean()
          .meta({
            description:
              'Controls whether logging is enabled for the networks bound to this policy. Defaults to no logging if not set.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'Unique identifier for the resource; defined by the server (output only).',
          })
          .exactOptional(),
        kind: z.string().default('dns#policy').exactOptional(),
        name: z
          .string()
          .meta({ description: 'User-assigned name for this policy.' })
          .exactOptional(),
        networks: z
          .array(PolicyNetworkSchema)
          .meta({
            description:
              'List of network names specifying networks to which this policy is applied.',
          })
          .exactOptional(),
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
      z.object({
        project: z.string(),
        location: z.string(),
        policy: z.string(),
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
        clientOperationId: z.string().exactOptional(),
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
      z.object({
        project: z.string(),
        location: z.string(),
        policy: z.string(),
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
        clientOperationId: z.string().exactOptional(),
        alternativeNameServerConfig: PolicyAlternativeNameServerConfigSchema.exactOptional(),
        description: z
          .string()
          .meta({
            description:
              "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the policy's function.",
          })
          .exactOptional(),
        enableInboundForwarding: z
          .boolean()
          .meta({
            description:
              'Allows networks bound to this policy to receive DNS queries sent by VMs or applications over VPN connections. When enabled, a virtual IP address is allocated from each of the subnetworks that are bound to this policy.',
          })
          .exactOptional(),
        enableLogging: z
          .boolean()
          .meta({
            description:
              'Controls whether logging is enabled for the networks bound to this policy. Defaults to no logging if not set.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'Unique identifier for the resource; defined by the server (output only).',
          })
          .exactOptional(),
        kind: z.string().default('dns#policy').exactOptional(),
        name: z
          .string()
          .meta({ description: 'User-assigned name for this policy.' })
          .exactOptional(),
        networks: z
          .array(PolicyNetworkSchema)
          .meta({
            description:
              'List of network names specifying networks to which this policy is applied.',
          })
          .exactOptional(),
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
      z.object({
        project: z.string(),
        location: z.string(),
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
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
      z.object({
        project: z.string(),
        location: z.string(),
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
        clientOperationId: z.string().exactOptional(),
        description: z
          .string()
          .meta({ description: 'User-provided description for this Response Policy.' })
          .exactOptional(),
        gkeClusters: z
          .array(ResponsePolicyGKEClusterSchema)
          .meta({
            description:
              'The list of Google Kubernetes Engine clusters to which this response policy is applied.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'Unique identifier for the resource; defined by the server (output only).',
          })
          .exactOptional(),
        kind: z.string().default('dns#responsePolicy').exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'User labels.' })
          .exactOptional(),
        networks: z
          .array(ResponsePolicyNetworkSchema)
          .meta({
            description:
              'List of network names specifying networks to which this policy is applied.',
          })
          .exactOptional(),
        responsePolicyName: z
          .string()
          .meta({ description: 'User assigned name for this Response Policy.' })
          .exactOptional(),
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
      z.object({
        project: z.string(),
        location: z.string(),
        responsePolicy: z.string(),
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
        clientOperationId: z.string().exactOptional(),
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
      z.object({
        project: z.string(),
        location: z.string(),
        responsePolicy: z.string(),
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
        clientOperationId: z.string().exactOptional(),
        description: z
          .string()
          .meta({ description: 'User-provided description for this Response Policy.' })
          .exactOptional(),
        gkeClusters: z
          .array(ResponsePolicyGKEClusterSchema)
          .meta({
            description:
              'The list of Google Kubernetes Engine clusters to which this response policy is applied.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'Unique identifier for the resource; defined by the server (output only).',
          })
          .exactOptional(),
        kind: z.string().default('dns#responsePolicy').exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'User labels.' })
          .exactOptional(),
        networks: z
          .array(ResponsePolicyNetworkSchema)
          .meta({
            description:
              'List of network names specifying networks to which this policy is applied.',
          })
          .exactOptional(),
        responsePolicyName: z
          .string()
          .meta({ description: 'User assigned name for this Response Policy.' })
          .exactOptional(),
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
      z.object({
        project: z.string(),
        location: z.string(),
        responsePolicy: z.string(),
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
        clientOperationId: z.string().exactOptional(),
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
      z.object({
        project: z.string(),
        location: z.string(),
        responsePolicy: z.string(),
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
        clientOperationId: z.string().exactOptional(),
        description: z
          .string()
          .meta({ description: 'User-provided description for this Response Policy.' })
          .exactOptional(),
        gkeClusters: z
          .array(ResponsePolicyGKEClusterSchema)
          .meta({
            description:
              'The list of Google Kubernetes Engine clusters to which this response policy is applied.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'Unique identifier for the resource; defined by the server (output only).',
          })
          .exactOptional(),
        kind: z.string().default('dns#responsePolicy').exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'User labels.' })
          .exactOptional(),
        networks: z
          .array(ResponsePolicyNetworkSchema)
          .meta({
            description:
              'List of network names specifying networks to which this policy is applied.',
          })
          .exactOptional(),
        responsePolicyName: z
          .string()
          .meta({ description: 'User assigned name for this Response Policy.' })
          .exactOptional(),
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
      z.object({
        project: z.string(),
        location: z.string(),
        responsePolicy: z.string(),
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
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
      z.object({
        project: z.string(),
        location: z.string(),
        responsePolicy: z.string(),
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
        clientOperationId: z.string().exactOptional(),
        behavior: z
          .enum(['BEHAVIOR_UNSPECIFIED', 'BYPASS_RESPONSE_POLICY'])
          .meta({ description: 'Answer this query with a behavior rather than DNS data.' })
          .exactOptional(),
        dnsName: z
          .string()
          .meta({
            description:
              'The DNS name (wildcard or exact) to apply this rule to. Must be unique within the Response Policy Rule.',
          })
          .exactOptional(),
        kind: z.string().default('dns#responsePolicyRule').exactOptional(),
        localData: ResponsePolicyRuleLocalDataSchema.exactOptional(),
        ruleName: z
          .string()
          .meta({
            description: 'An identifier for this rule. Must be unique with the ResponsePolicy.',
          })
          .exactOptional(),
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
      z.object({
        project: z.string(),
        location: z.string(),
        responsePolicy: z.string(),
        responsePolicyRule: z.string(),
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
        clientOperationId: z.string().exactOptional(),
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
      z.object({
        project: z.string(),
        location: z.string(),
        responsePolicy: z.string(),
        responsePolicyRule: z.string(),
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
        clientOperationId: z.string().exactOptional(),
        behavior: z
          .enum(['BEHAVIOR_UNSPECIFIED', 'BYPASS_RESPONSE_POLICY'])
          .meta({ description: 'Answer this query with a behavior rather than DNS data.' })
          .exactOptional(),
        dnsName: z
          .string()
          .meta({
            description:
              'The DNS name (wildcard or exact) to apply this rule to. Must be unique within the Response Policy Rule.',
          })
          .exactOptional(),
        kind: z.string().default('dns#responsePolicyRule').exactOptional(),
        localData: ResponsePolicyRuleLocalDataSchema.exactOptional(),
        ruleName: z
          .string()
          .meta({
            description: 'An identifier for this rule. Must be unique with the ResponsePolicy.',
          })
          .exactOptional(),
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
        z.object({
          project: z.string(),
          location: z.string(),
          responsePolicy: z.string(),
          responsePolicyRule: z.string(),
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
          clientOperationId: z.string().exactOptional(),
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
        z.object({
          project: z.string(),
          location: z.string(),
          responsePolicy: z.string(),
          responsePolicyRule: z.string(),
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
          clientOperationId: z.string().exactOptional(),
          behavior: z
            .enum(['BEHAVIOR_UNSPECIFIED', 'BYPASS_RESPONSE_POLICY'])
            .meta({ description: 'Answer this query with a behavior rather than DNS data.' })
            .exactOptional(),
          dnsName: z
            .string()
            .meta({
              description:
                'The DNS name (wildcard or exact) to apply this rule to. Must be unique within the Response Policy Rule.',
            })
            .exactOptional(),
          kind: z.string().default('dns#responsePolicyRule').exactOptional(),
          localData: ResponsePolicyRuleLocalDataSchema.exactOptional(),
          ruleName: z
            .string()
            .meta({
              description: 'An identifier for this rule. Must be unique with the ResponsePolicy.',
            })
            .exactOptional(),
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
        options: GoogleIamV1GetPolicyOptionsSchema.exactOptional(),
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
