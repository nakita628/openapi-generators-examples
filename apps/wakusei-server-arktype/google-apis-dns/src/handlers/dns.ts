import { os } from '@orpc/server'
import { type } from 'arktype'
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
} from '../components'

export const getDnsV2ProjectsProjectLocationsLocation = os
  .route({
    method: 'GET',
    path: '/dns/v2/projects/{project}/locations/{location}',
    tags: ['projects'],
    description: 'Fetches the representation of an existing Project.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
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
      'clientOperationId?': type('string'),
    }),
  )
  .output(ProjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDnsV2ProjectsProjectLocationsLocationManagedZones = os
  .route({
    method: 'GET',
    path: '/dns/v2/projects/{project}/locations/{location}/managedZones',
    tags: ['managedZones'],
    description: 'Enumerates ManagedZones that have been created but not yet deleted.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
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
      'dnsName?': type('string'),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ManagedZonesListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDnsV2ProjectsProjectLocationsLocationManagedZones = os
  .route({
    method: 'POST',
    path: '/dns/v2/projects/{project}/locations/{location}/managedZones',
    tags: ['managedZones'],
    description: 'Creates a new ManagedZone.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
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
      'clientOperationId?': type('string'),
      'cloudLoggingConfig?': ManagedZoneCloudLoggingConfigSchema,
      'creationTime?': type('string').describe(
        'The time that this resource was created on the server. This is in RFC3339 text format. Output only.',
      ),
      'description?': type('string').describe(
        "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the managed zone's function.",
      ),
      'dnsName?': type('string').describe(
        'The DNS name of this managed zone, for instance "example.com.".',
      ),
      'dnssecConfig?': ManagedZoneDnsSecConfigSchema,
      'forwardingConfig?': ManagedZoneForwardingConfigSchema,
      'id?': type('string').describe(
        'Unique identifier for the resource; defined by the server (output only)',
      ),
      'kind?': type('string'),
      'labels?': type({ '[string]': 'string' }).describe('User labels.'),
      'name?': type('string').describe(
        'User assigned name for this resource. Must be unique within the project. The name must be 1-63 characters long, must begin with a letter, end with a letter or digit, and only contain lowercase letters, digits or dashes.',
      ),
      'nameServerSet?': type('string').describe(
        'Optionally specifies the NameServerSet for this ManagedZone. A NameServerSet is a set of DNS name servers that all host the same ManagedZones. Most users leave this field unset. If you need to use this field, contact your account team.',
      ),
      'nameServers?': type('string[]').describe(
        'Delegate your managed_zone to these virtual name servers; defined by the server (output only)',
      ),
      'peeringConfig?': ManagedZonePeeringConfigSchema,
      'privateVisibilityConfig?': ManagedZonePrivateVisibilityConfigSchema,
      'reverseLookupConfig?': ManagedZoneReverseLookupConfigSchema,
      'serviceDirectoryConfig?': ManagedZoneServiceDirectoryConfigSchema,
      'visibility?': type("'PUBLIC' | 'PRIVATE'").describe(
        "The zone's visibility: public zones are exposed to the Internet, while private zones are visible only to Virtual Private Cloud resources.",
      ),
    }),
  )
  .output(ManagedZoneSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZone = os
  .route({
    method: 'GET',
    path: '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}',
    tags: ['managedZones'],
    description: 'Fetches the representation of an existing ManagedZone.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
      managedZone: type('string'),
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
      'clientOperationId?': type('string'),
    }),
  )
  .output(ManagedZoneSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZone = os
  .route({
    method: 'PUT',
    path: '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}',
    tags: ['managedZones'],
    description: 'Updates an existing ManagedZone.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
      managedZone: type('string'),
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
      'clientOperationId?': type('string'),
      'cloudLoggingConfig?': ManagedZoneCloudLoggingConfigSchema,
      'creationTime?': type('string').describe(
        'The time that this resource was created on the server. This is in RFC3339 text format. Output only.',
      ),
      'description?': type('string').describe(
        "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the managed zone's function.",
      ),
      'dnsName?': type('string').describe(
        'The DNS name of this managed zone, for instance "example.com.".',
      ),
      'dnssecConfig?': ManagedZoneDnsSecConfigSchema,
      'forwardingConfig?': ManagedZoneForwardingConfigSchema,
      'id?': type('string').describe(
        'Unique identifier for the resource; defined by the server (output only)',
      ),
      'kind?': type('string'),
      'labels?': type({ '[string]': 'string' }).describe('User labels.'),
      'name?': type('string').describe(
        'User assigned name for this resource. Must be unique within the project. The name must be 1-63 characters long, must begin with a letter, end with a letter or digit, and only contain lowercase letters, digits or dashes.',
      ),
      'nameServerSet?': type('string').describe(
        'Optionally specifies the NameServerSet for this ManagedZone. A NameServerSet is a set of DNS name servers that all host the same ManagedZones. Most users leave this field unset. If you need to use this field, contact your account team.',
      ),
      'nameServers?': type('string[]').describe(
        'Delegate your managed_zone to these virtual name servers; defined by the server (output only)',
      ),
      'peeringConfig?': ManagedZonePeeringConfigSchema,
      'privateVisibilityConfig?': ManagedZonePrivateVisibilityConfigSchema,
      'reverseLookupConfig?': ManagedZoneReverseLookupConfigSchema,
      'serviceDirectoryConfig?': ManagedZoneServiceDirectoryConfigSchema,
      'visibility?': type("'PUBLIC' | 'PRIVATE'").describe(
        "The zone's visibility: public zones are exposed to the Internet, while private zones are visible only to Virtual Private Cloud resources.",
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZone = os
  .route({
    method: 'DELETE',
    path: '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}',
    tags: ['managedZones'],
    description: 'Deletes a previously created ManagedZone.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
      managedZone: type('string'),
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
      'clientOperationId?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZone = os
  .route({
    method: 'PATCH',
    path: '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}',
    tags: ['managedZones'],
    description: 'Applies a partial update to an existing ManagedZone.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
      managedZone: type('string'),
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
      'clientOperationId?': type('string'),
      'cloudLoggingConfig?': ManagedZoneCloudLoggingConfigSchema,
      'creationTime?': type('string').describe(
        'The time that this resource was created on the server. This is in RFC3339 text format. Output only.',
      ),
      'description?': type('string').describe(
        "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the managed zone's function.",
      ),
      'dnsName?': type('string').describe(
        'The DNS name of this managed zone, for instance "example.com.".',
      ),
      'dnssecConfig?': ManagedZoneDnsSecConfigSchema,
      'forwardingConfig?': ManagedZoneForwardingConfigSchema,
      'id?': type('string').describe(
        'Unique identifier for the resource; defined by the server (output only)',
      ),
      'kind?': type('string'),
      'labels?': type({ '[string]': 'string' }).describe('User labels.'),
      'name?': type('string').describe(
        'User assigned name for this resource. Must be unique within the project. The name must be 1-63 characters long, must begin with a letter, end with a letter or digit, and only contain lowercase letters, digits or dashes.',
      ),
      'nameServerSet?': type('string').describe(
        'Optionally specifies the NameServerSet for this ManagedZone. A NameServerSet is a set of DNS name servers that all host the same ManagedZones. Most users leave this field unset. If you need to use this field, contact your account team.',
      ),
      'nameServers?': type('string[]').describe(
        'Delegate your managed_zone to these virtual name servers; defined by the server (output only)',
      ),
      'peeringConfig?': ManagedZonePeeringConfigSchema,
      'privateVisibilityConfig?': ManagedZonePrivateVisibilityConfigSchema,
      'reverseLookupConfig?': ManagedZoneReverseLookupConfigSchema,
      'serviceDirectoryConfig?': ManagedZoneServiceDirectoryConfigSchema,
      'visibility?': type("'PUBLIC' | 'PRIVATE'").describe(
        "The zone's visibility: public zones are exposed to the Internet, while private zones are visible only to Virtual Private Cloud resources.",
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChanges = os
  .route({
    method: 'GET',
    path: '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}/changes',
    tags: ['changes'],
    description: 'Enumerates Changes to a ResourceRecordSet collection.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
      managedZone: type('string'),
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
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
      'sortBy?': type("'CHANGE_SEQUENCE'"),
      'sortOrder?': type('string'),
    }),
  )
  .output(ChangesListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChanges = os
  .route({
    method: 'POST',
    path: '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}/changes',
    tags: ['changes'],
    description: 'Atomically updates the ResourceRecordSet collection.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
      managedZone: type('string'),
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
      'clientOperationId?': type('string'),
      'additions?': type(ResourceRecordSetSchema)
        .array()
        .describe('Which ResourceRecordSets to add?'),
      'deletions?': type(ResourceRecordSetSchema)
        .array()
        .describe('Which ResourceRecordSets to remove? Must match existing data exactly.'),
      'id?': type('string').describe(
        'Unique identifier for the resource; defined by the server (output only).',
      ),
      'isServing?': type('boolean').describe('If the DNS queries for the zone will be served.'),
      'kind?': type('string'),
      'startTime?': type('string').describe(
        'The time that this operation was started by the server (output only). This is in RFC3339 text format.',
      ),
      'status?': type("'PENDING' | 'DONE'").describe(
        'Status of the operation (output only). A status of "done" means that the request to update the authoritative servers has been sent, but the servers might not be updated yet.',
      ),
    }),
  )
  .output(ChangeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesChangeId = os
  .route({
    method: 'GET',
    path: '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}/changes/{changeId}',
    tags: ['changes'],
    description: 'Fetches the representation of an existing Change.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
      managedZone: type('string'),
      changeId: type('string'),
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
      'clientOperationId?': type('string'),
    }),
  )
  .output(ChangeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeys = os
  .route({
    method: 'GET',
    path: '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}/dnsKeys',
    tags: ['dnsKeys'],
    description: 'Enumerates DnsKeys to a ResourceRecordSet collection.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
      managedZone: type('string'),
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
      'digestType?': type('string'),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(DnsKeysListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeysDnsKeyId = os
  .route({
    method: 'GET',
    path: '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}/dnsKeys/{dnsKeyId}',
    tags: ['dnsKeys'],
    description: 'Fetches the representation of an existing DnsKey.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
      managedZone: type('string'),
      dnsKeyId: type('string'),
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
      'clientOperationId?': type('string'),
      'digestType?': type('string'),
    }),
  )
  .output(DnsKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperations = os
  .route({
    method: 'GET',
    path: '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}/operations',
    tags: ['managedZoneOperations'],
    description: 'Enumerates Operations for the given ManagedZone.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
      managedZone: type('string'),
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
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
      'sortBy?': type("'START_TIME' | 'ID'"),
    }),
  )
  .output(ManagedZoneOperationsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperationsOperation = os
  .route({
    method: 'GET',
    path: '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}/operations/{operation}',
    tags: ['managedZoneOperations'],
    description: 'Fetches the representation of an existing Operation.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
      managedZone: type('string'),
      operation: type('string'),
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
      'clientOperationId?': type('string'),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsets = os
  .route({
    method: 'GET',
    path: '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}/rrsets',
    tags: ['resourceRecordSets'],
    description: 'Enumerates ResourceRecordSets that you have created but not yet deleted.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
      managedZone: type('string'),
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
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'name?': type('string'),
      'pageToken?': type('string'),
      'type?': type('string'),
    }),
  )
  .output(ResourceRecordSetsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsets = os
  .route({
    method: 'POST',
    path: '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}/rrsets',
    tags: ['resourceRecordSets'],
    description: 'Creates a new ResourceRecordSet.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
      managedZone: type('string'),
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
      'clientOperationId?': type('string'),
      'kind?': type('string'),
      'name?': type('string').describe('For example, www.example.com.'),
      'routingPolicy?': RRSetRoutingPolicySchema,
      'rrdatas?': type('string[]').describe(
        'As defined in RFC 1035 (section 5) and RFC 1034 (section 3.6.1) -- see examples.',
      ),
      'signatureRrdatas?': type('string[]').describe('As defined in RFC 4034 (section 3.2).'),
      'ttl?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Number of seconds that this ResourceRecordSet can be cached by resolvers.',
      ),
      'type?': type('string').describe(
        'The identifier of a supported record type. See the list of Supported DNS record types.',
      ),
    }),
  )
  .output(ResourceRecordSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameType = os
  .route({
    method: 'GET',
    path: '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}/rrsets/{name}/{type}',
    tags: ['resourceRecordSets'],
    description: 'Fetches the representation of an existing ResourceRecordSet.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
      managedZone: type('string'),
      name: type('string'),
      type: type('string'),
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
      'clientOperationId?': type('string'),
    }),
  )
  .output(ResourceRecordSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameType = os
  .route({
    method: 'DELETE',
    path: '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}/rrsets/{name}/{type}',
    tags: ['resourceRecordSets'],
    description: 'Deletes a previously created ResourceRecordSet.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
      managedZone: type('string'),
      name: type('string'),
      type: type('string'),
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
      'clientOperationId?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameType = os
  .route({
    method: 'PATCH',
    path: '/dns/v2/projects/{project}/locations/{location}/managedZones/{managedZone}/rrsets/{name}/{type}',
    tags: ['resourceRecordSets'],
    description: 'Applies a partial update to an existing ResourceRecordSet.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
      managedZone: type('string'),
      name: type('string'),
      type: type('string'),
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
      'clientOperationId?': type('string'),
      'kind?': type('string'),
      'routingPolicy?': RRSetRoutingPolicySchema,
      'rrdatas?': type('string[]').describe(
        'As defined in RFC 1035 (section 5) and RFC 1034 (section 3.6.1) -- see examples.',
      ),
      'signatureRrdatas?': type('string[]').describe('As defined in RFC 4034 (section 3.2).'),
      'ttl?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Number of seconds that this ResourceRecordSet can be cached by resolvers.',
      ),
    }),
  )
  .output(ResourceRecordSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDnsV2ProjectsProjectLocationsLocationPolicies = os
  .route({
    method: 'GET',
    path: '/dns/v2/projects/{project}/locations/{location}/policies',
    tags: ['policies'],
    description: 'Enumerates all Policies associated with a project.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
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
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(PoliciesListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDnsV2ProjectsProjectLocationsLocationPolicies = os
  .route({
    method: 'POST',
    path: '/dns/v2/projects/{project}/locations/{location}/policies',
    tags: ['policies'],
    description: 'Creates a new Policy.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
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
      'clientOperationId?': type('string'),
      'alternativeNameServerConfig?': PolicyAlternativeNameServerConfigSchema,
      'description?': type('string').describe(
        "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the policy's function.",
      ),
      'enableInboundForwarding?': type('boolean').describe(
        'Allows networks bound to this policy to receive DNS queries sent by VMs or applications over VPN connections. When enabled, a virtual IP address is allocated from each of the subnetworks that are bound to this policy.',
      ),
      'enableLogging?': type('boolean').describe(
        'Controls whether logging is enabled for the networks bound to this policy. Defaults to no logging if not set.',
      ),
      'id?': type('string').describe(
        'Unique identifier for the resource; defined by the server (output only).',
      ),
      'kind?': type('string'),
      'name?': type('string').describe('User-assigned name for this policy.'),
      'networks?': type(PolicyNetworkSchema)
        .array()
        .describe('List of network names specifying networks to which this policy is applied.'),
    }),
  )
  .output(PolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDnsV2ProjectsProjectLocationsLocationPoliciesPolicy = os
  .route({
    method: 'GET',
    path: '/dns/v2/projects/{project}/locations/{location}/policies/{policy}',
    tags: ['policies'],
    description: 'Fetches the representation of an existing Policy.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
      policy: type('string'),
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
      'clientOperationId?': type('string'),
    }),
  )
  .output(PolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDnsV2ProjectsProjectLocationsLocationPoliciesPolicy = os
  .route({
    method: 'PUT',
    path: '/dns/v2/projects/{project}/locations/{location}/policies/{policy}',
    tags: ['policies'],
    description: 'Updates an existing Policy.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
      policy: type('string'),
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
      'clientOperationId?': type('string'),
      'alternativeNameServerConfig?': PolicyAlternativeNameServerConfigSchema,
      'description?': type('string').describe(
        "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the policy's function.",
      ),
      'enableInboundForwarding?': type('boolean').describe(
        'Allows networks bound to this policy to receive DNS queries sent by VMs or applications over VPN connections. When enabled, a virtual IP address is allocated from each of the subnetworks that are bound to this policy.',
      ),
      'enableLogging?': type('boolean').describe(
        'Controls whether logging is enabled for the networks bound to this policy. Defaults to no logging if not set.',
      ),
      'id?': type('string').describe(
        'Unique identifier for the resource; defined by the server (output only).',
      ),
      'kind?': type('string'),
      'name?': type('string').describe('User-assigned name for this policy.'),
      'networks?': type(PolicyNetworkSchema)
        .array()
        .describe('List of network names specifying networks to which this policy is applied.'),
    }),
  )
  .output(PoliciesUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDnsV2ProjectsProjectLocationsLocationPoliciesPolicy = os
  .route({
    method: 'DELETE',
    path: '/dns/v2/projects/{project}/locations/{location}/policies/{policy}',
    tags: ['policies'],
    description:
      'Deletes a previously created Policy. Fails if the policy is still being referenced by a network.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
      policy: type('string'),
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
      'clientOperationId?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDnsV2ProjectsProjectLocationsLocationPoliciesPolicy = os
  .route({
    method: 'PATCH',
    path: '/dns/v2/projects/{project}/locations/{location}/policies/{policy}',
    tags: ['policies'],
    description: 'Applies a partial update to an existing Policy.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
      policy: type('string'),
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
      'clientOperationId?': type('string'),
      'alternativeNameServerConfig?': PolicyAlternativeNameServerConfigSchema,
      'description?': type('string').describe(
        "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the policy's function.",
      ),
      'enableInboundForwarding?': type('boolean').describe(
        'Allows networks bound to this policy to receive DNS queries sent by VMs or applications over VPN connections. When enabled, a virtual IP address is allocated from each of the subnetworks that are bound to this policy.',
      ),
      'enableLogging?': type('boolean').describe(
        'Controls whether logging is enabled for the networks bound to this policy. Defaults to no logging if not set.',
      ),
      'id?': type('string').describe(
        'Unique identifier for the resource; defined by the server (output only).',
      ),
      'kind?': type('string'),
      'name?': type('string').describe('User-assigned name for this policy.'),
      'networks?': type(PolicyNetworkSchema)
        .array()
        .describe('List of network names specifying networks to which this policy is applied.'),
    }),
  )
  .output(PoliciesPatchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDnsV2ProjectsProjectLocationsLocationResponsePolicies = os
  .route({
    method: 'GET',
    path: '/dns/v2/projects/{project}/locations/{location}/responsePolicies',
    tags: ['responsePolicies'],
    description: 'Enumerates all Response Policies associated with a project.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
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
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ResponsePoliciesListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDnsV2ProjectsProjectLocationsLocationResponsePolicies = os
  .route({
    method: 'POST',
    path: '/dns/v2/projects/{project}/locations/{location}/responsePolicies',
    tags: ['responsePolicies'],
    description: 'Creates a new Response Policy',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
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
      'clientOperationId?': type('string'),
      'description?': type('string').describe(
        'User-provided description for this Response Policy.',
      ),
      'gkeClusters?': type(ResponsePolicyGKEClusterSchema)
        .array()
        .describe(
          'The list of Google Kubernetes Engine clusters to which this response policy is applied.',
        ),
      'id?': type('string').describe(
        'Unique identifier for the resource; defined by the server (output only).',
      ),
      'kind?': type('string'),
      'labels?': type({ '[string]': 'string' }).describe('User labels.'),
      'networks?': type(ResponsePolicyNetworkSchema)
        .array()
        .describe('List of network names specifying networks to which this policy is applied.'),
      'responsePolicyName?': type('string').describe(
        'User assigned name for this Response Policy.',
      ),
    }),
  )
  .output(ResponsePolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicy = os
  .route({
    method: 'GET',
    path: '/dns/v2/projects/{project}/locations/{location}/responsePolicies/{responsePolicy}',
    tags: ['responsePolicies'],
    description: 'Fetches the representation of an existing Response Policy.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
      responsePolicy: type('string'),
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
      'clientOperationId?': type('string'),
    }),
  )
  .output(ResponsePolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicy = os
  .route({
    method: 'PUT',
    path: '/dns/v2/projects/{project}/locations/{location}/responsePolicies/{responsePolicy}',
    tags: ['responsePolicies'],
    description: 'Updates an existing Response Policy.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
      responsePolicy: type('string'),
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
      'clientOperationId?': type('string'),
      'description?': type('string').describe(
        'User-provided description for this Response Policy.',
      ),
      'gkeClusters?': type(ResponsePolicyGKEClusterSchema)
        .array()
        .describe(
          'The list of Google Kubernetes Engine clusters to which this response policy is applied.',
        ),
      'id?': type('string').describe(
        'Unique identifier for the resource; defined by the server (output only).',
      ),
      'kind?': type('string'),
      'labels?': type({ '[string]': 'string' }).describe('User labels.'),
      'networks?': type(ResponsePolicyNetworkSchema)
        .array()
        .describe('List of network names specifying networks to which this policy is applied.'),
      'responsePolicyName?': type('string').describe(
        'User assigned name for this Response Policy.',
      ),
    }),
  )
  .output(ResponsePoliciesUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicy = os
  .route({
    method: 'DELETE',
    path: '/dns/v2/projects/{project}/locations/{location}/responsePolicies/{responsePolicy}',
    tags: ['responsePolicies'],
    description:
      'Deletes a previously created Response Policy. Fails if the response policy is non-empty or still being referenced by a network.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
      responsePolicy: type('string'),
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
      'clientOperationId?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicy = os
  .route({
    method: 'PATCH',
    path: '/dns/v2/projects/{project}/locations/{location}/responsePolicies/{responsePolicy}',
    tags: ['responsePolicies'],
    description: 'Applies a partial update to an existing Response Policy.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
      responsePolicy: type('string'),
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
      'clientOperationId?': type('string'),
      'description?': type('string').describe(
        'User-provided description for this Response Policy.',
      ),
      'gkeClusters?': type(ResponsePolicyGKEClusterSchema)
        .array()
        .describe(
          'The list of Google Kubernetes Engine clusters to which this response policy is applied.',
        ),
      'id?': type('string').describe(
        'Unique identifier for the resource; defined by the server (output only).',
      ),
      'kind?': type('string'),
      'labels?': type({ '[string]': 'string' }).describe('User labels.'),
      'networks?': type(ResponsePolicyNetworkSchema)
        .array()
        .describe('List of network names specifying networks to which this policy is applied.'),
      'responsePolicyName?': type('string').describe(
        'User assigned name for this Response Policy.',
      ),
    }),
  )
  .output(ResponsePoliciesPatchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRules = os
  .route({
    method: 'GET',
    path: '/dns/v2/projects/{project}/locations/{location}/responsePolicies/{responsePolicy}/rules',
    tags: ['responsePolicyRules'],
    description: 'Enumerates all Response Policy Rules associated with a project.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
      responsePolicy: type('string'),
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
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ResponsePolicyRulesListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRules = os
  .route({
    method: 'POST',
    path: '/dns/v2/projects/{project}/locations/{location}/responsePolicies/{responsePolicy}/rules',
    tags: ['responsePolicyRules'],
    description: 'Creates a new Response Policy Rule.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      project: type('string'),
      location: type('string'),
      responsePolicy: type('string'),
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
      'clientOperationId?': type('string'),
      'behavior?': type("'BEHAVIOR_UNSPECIFIED' | 'BYPASS_RESPONSE_POLICY'").describe(
        'Answer this query with a behavior rather than DNS data.',
      ),
      'dnsName?': type('string').describe(
        'The DNS name (wildcard or exact) to apply this rule to. Must be unique within the Response Policy Rule.',
      ),
      'kind?': type('string'),
      'localData?': ResponsePolicyRuleLocalDataSchema,
      'ruleName?': type('string').describe(
        'An identifier for this rule. Must be unique with the ResponsePolicy.',
      ),
    }),
  )
  .output(ResponsePolicyRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRule =
  os
    .route({
      method: 'GET',
      path: '/dns/v2/projects/{project}/locations/{location}/responsePolicies/{responsePolicy}/rules/{responsePolicyRule}',
      tags: ['responsePolicyRules'],
      description: 'Fetches the representation of an existing Response Policy Rule.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        project: type('string'),
        location: type('string'),
        responsePolicy: type('string'),
        responsePolicyRule: type('string'),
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
        'clientOperationId?': type('string'),
      }),
    )
    .output(ResponsePolicyRuleSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRule =
  os
    .route({
      method: 'PUT',
      path: '/dns/v2/projects/{project}/locations/{location}/responsePolicies/{responsePolicy}/rules/{responsePolicyRule}',
      tags: ['responsePolicyRules'],
      description: 'Updates an existing Response Policy Rule.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        project: type('string'),
        location: type('string'),
        responsePolicy: type('string'),
        responsePolicyRule: type('string'),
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
        'clientOperationId?': type('string'),
        'behavior?': type("'BEHAVIOR_UNSPECIFIED' | 'BYPASS_RESPONSE_POLICY'").describe(
          'Answer this query with a behavior rather than DNS data.',
        ),
        'dnsName?': type('string').describe(
          'The DNS name (wildcard or exact) to apply this rule to. Must be unique within the Response Policy Rule.',
        ),
        'kind?': type('string'),
        'localData?': ResponsePolicyRuleLocalDataSchema,
        'ruleName?': type('string').describe(
          'An identifier for this rule. Must be unique with the ResponsePolicy.',
        ),
      }),
    )
    .output(ResponsePolicyRulesUpdateResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRule =
  os
    .route({
      method: 'DELETE',
      path: '/dns/v2/projects/{project}/locations/{location}/responsePolicies/{responsePolicy}/rules/{responsePolicyRule}',
      tags: ['responsePolicyRules'],
      description: 'Deletes a previously created Response Policy Rule.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        project: type('string'),
        location: type('string'),
        responsePolicy: type('string'),
        responsePolicyRule: type('string'),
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
        'clientOperationId?': type('string'),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRule =
  os
    .route({
      method: 'PATCH',
      path: '/dns/v2/projects/{project}/locations/{location}/responsePolicies/{responsePolicy}/rules/{responsePolicyRule}',
      tags: ['responsePolicyRules'],
      description: 'Applies a partial update to an existing Response Policy Rule.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        project: type('string'),
        location: type('string'),
        responsePolicy: type('string'),
        responsePolicyRule: type('string'),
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
        'clientOperationId?': type('string'),
        'behavior?': type("'BEHAVIOR_UNSPECIFIED' | 'BYPASS_RESPONSE_POLICY'").describe(
          'Answer this query with a behavior rather than DNS data.',
        ),
        'dnsName?': type('string').describe(
          'The DNS name (wildcard or exact) to apply this rule to. Must be unique within the Response Policy Rule.',
        ),
        'kind?': type('string'),
        'localData?': ResponsePolicyRuleLocalDataSchema,
        'ruleName?': type('string').describe(
          'An identifier for this rule. Must be unique with the ResponsePolicy.',
        ),
      }),
    )
    .output(ResponsePolicyRulesPatchResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDnsV2ResourceGetIamPolicy = os
  .route({
    method: 'POST',
    path: '/dns/v2/{resource}:getIamPolicy',
    tags: ['managedZones'],
    description:
      'Gets the access control policy for a resource. Returns an empty policy if the resource exists and does not have a policy set.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      resource: type('string'),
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
      'options?': GoogleIamV1GetPolicyOptionsSchema,
    }),
  )
  .output(GoogleIamV1PolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDnsV2ResourceSetIamPolicy = os
  .route({
    method: 'POST',
    path: '/dns/v2/{resource}:setIamPolicy',
    tags: ['managedZones'],
    description:
      'Sets the access control policy on the specified resource. Replaces any existing policy. Can return `NOT_FOUND`, `INVALID_ARGUMENT`, and `PERMISSION_DENIED` errors.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      resource: type('string'),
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
      'policy?': GoogleIamV1PolicySchema,
      'updateMask?': type('string').describe(
        'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
      ),
    }),
  )
  .output(GoogleIamV1PolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDnsV2ResourceTestIamPermissions = os
  .route({
    method: 'POST',
    path: '/dns/v2/{resource}:testIamPermissions',
    tags: ['managedZones'],
    description:
      'Returns permissions that a caller has on the specified resource. If the resource does not exist, this returns an empty set of permissions, not a `NOT_FOUND` error. Note: This operation is designed to be used for building permission-aware UIs and command-line tools, not for authorization checking. This operation may "fail open" without warning.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      resource: type('string'),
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
      'permissions?': type('string[]').describe(
        'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
      ),
    }),
  )
  .output(GoogleIamV1TestIamPermissionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
