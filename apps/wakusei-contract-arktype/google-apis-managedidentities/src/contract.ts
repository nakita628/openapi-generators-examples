import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  CertificateSchema,
  CheckMigrationPermissionResponseSchema,
  DomainJoinMachineResponseSchema,
  EmptySchema,
  LDAPSSettingsSchema,
  ListBackupsResponseSchema,
  ListDomainsResponseSchema,
  ListLocationsResponseSchema,
  ListOperationsResponseSchema,
  ListPeeringsResponseSchema,
  ListSQLIntegrationsResponseSchema,
  OnPremDomainDetailsSchema,
  OperationSchema,
  PeeringSchema,
  PolicySchema,
  ResetAdminPasswordResponseSchema,
  TestIamPermissionsResponseSchema,
  TrustSchema,
} from './components'

export const contract = {
  postV1alpha1DomainCheckMigrationPermission: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{domain}:checkMigrationPermission',
      tags: ['projects'],
      description: 'AuditMigration API gets the current state of DomainMigration',
      successDescription: 'Successful response',
    })
    .input(
      type({
        domain: type('string'),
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
    .output(CheckMigrationPermissionResponseSchema),
  postV1alpha1DomainDisableMigration: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{domain}:disableMigration',
      tags: ['projects'],
      description: 'Disable Domain Migration',
      successDescription: 'Successful response',
    })
    .input(
      type({
        domain: type('string'),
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
    .output(OperationSchema),
  postV1alpha1DomainDomainJoinMachine: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{domain}:domainJoinMachine',
      tags: ['projects'],
      description: 'DomainJoinMachine API joins a Compute Engine VM to the domain',
      successDescription: 'Successful response',
    })
    .input(
      type({
        domain: type('string'),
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
        'force?': type('boolean').describe(
          'Optional. force if True, forces domain join even if the computer account already exists.',
        ),
        'ouName?': type('string').describe(
          'Optional. OU name where the VM needs to be domain joined',
        ),
        'vmIdToken?': type('string').describe(
          'Required. Full instance id token of compute engine VM to verify instance identity. More about this: https://cloud.google.com/compute/docs/instances/verifying-instance-identity#request_signature',
        ),
      }),
    )
    .output(DomainJoinMachineResponseSchema),
  postV1alpha1DomainEnableMigration: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{domain}:enableMigration',
      tags: ['projects'],
      description: 'Enable Domain Migration',
      successDescription: 'Successful response',
    })
    .input(
      type({
        domain: type('string'),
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
        'migratingDomains?': type(OnPremDomainDetailsSchema)
          .array()
          .describe('Required. List of the on-prem domains to be migrated.'),
      }),
    )
    .output(OperationSchema),
  postV1alpha1DomainExtendSchema: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{domain}:extendSchema',
      tags: ['projects'],
      description: 'Extend Schema for Domain',
      successDescription: 'Successful response',
    })
    .input(
      type({
        domain: type('string'),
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
        'description?': type('string').describe('Required. Description for Schema Change.'),
        'fileContents?': type('string').describe('File uploaded as a byte stream input.'),
        'gcsPath?': type('string').describe(
          'File stored in Cloud Storage bucket and represented in the form projects/{project_id}/buckets/{bucket_name}/objects/{object_name} File should be in the same project as the domain.',
        ),
      }),
    )
    .output(OperationSchema),
  getV1alpha1Name: oc
    .route({
      method: 'GET',
      path: '/v1alpha1/{name}',
      tags: ['projects'],
      description: 'Gets details of a single Peering.',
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
    .output(PeeringSchema),
  deleteV1alpha1Name: oc
    .route({
      method: 'DELETE',
      path: '/v1alpha1/{name}',
      tags: ['projects'],
      description: 'Deletes identified Peering.',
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
    .output(OperationSchema),
  patchV1alpha1Name: oc
    .route({
      method: 'PATCH',
      path: '/v1alpha1/{name}',
      tags: ['projects'],
      description: 'Updates the labels for specified Peering.',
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
        'updateMask?': type('string'),
        'authorizedNetwork?': type('string').describe(
          'Required. The full names of the Google Compute Engine [networks](/compute/docs/networks-and-firewalls#networks) to which the instance is connected. Caller needs to make sure that CIDR subnets do not overlap between networks, else peering creation will fail.',
        ),
        'createTime?': type('string').describe('Output only. The time the instance was created.'),
        'domainResource?': type('string').describe(
          'Required. Full domain resource path for the Managed AD Domain involved in peering. The resource path should be in the form: `projects/{project_id}/locations/global/domains/{domain_name}`',
        ),
        'labels?': type({ '[string]': 'string' }).describe(
          'Optional. Resource labels to represent user provided metadata.',
        ),
        'state?': type(
          "'STATE_UNSPECIFIED' | 'CREATING' | 'CONNECTED' | 'DISCONNECTED' | 'DELETING'",
        ).describe('Output only. The current state of this Peering.'),
        'statusMessage?': type('string').describe(
          'Output only. Additional information about the current status of this peering, if available.',
        ),
        'updateTime?': type('string').describe('Output only. Last update time.'),
      }),
    )
    .output(OperationSchema),
  getV1alpha1NameLdapssettings: oc
    .route({
      method: 'GET',
      path: '/v1alpha1/{name}/ldapssettings',
      tags: ['projects'],
      description: 'Gets the domain ldaps settings.',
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
    .output(LDAPSSettingsSchema),
  patchV1alpha1NameLdapssettings: oc
    .route({
      method: 'PATCH',
      path: '/v1alpha1/{name}/ldapssettings',
      tags: ['projects'],
      description: 'Patches a single ldaps settings.',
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
        'updateMask?': type('string'),
        'certificate?': CertificateSchema,
        'certificatePassword?': type('string').describe(
          'Input only. The password used to encrypt the uploaded pfx certificate.',
        ),
        'certificatePfx?': type('string').describe(
          'Input only. The uploaded PKCS12-formatted certificate to configure LDAPS with. It will enable the domain controllers in this domain to accept LDAPS connections (either LDAP over SSL/TLS or the StartTLS operation). A valid certificate chain must form a valid x.509 certificate chain (or be comprised of a single self-signed certificate. It must be encrypted with either: 1) PBES2 + PBKDF2 + AES256 encryption and SHA256 PRF; or 2) pbeWithSHA1And3-KeyTripleDES-CBC Private key must be included for the leaf / single self-signed certificate. Note: For a fqdn your-example-domain.com, the wildcard fqdn is *.your-example-domain.com. Specifically the leaf certificate must have: - Either a blank subject or a subject with CN matching the wildcard fqdn. - Exactly two SANs - the fqdn and wildcard fqdn. - Encipherment and digital key signature key usages. - Server authentication extended key usage (OID=1.3.6.1.5.5.7.3.1) - Private key must be in one of the following formats: RSA, ECDSA, ED25519. - Private key must have appropriate key length: 2048 for RSA, 256 for ECDSA - Signature algorithm of the leaf certificate cannot be MD2, MD5 or SHA1.',
        ),
        'state?': type("'STATE_UNSPECIFIED' | 'UPDATING' | 'ACTIVE' | 'FAILED'").describe(
          'Output only. The current state of this LDAPS settings.',
        ),
        'updateTime?': type('string').describe('Output only. Last update time.'),
      }),
    )
    .output(OperationSchema),
  getV1alpha1NameLocations: oc
    .route({
      method: 'GET',
      path: '/v1alpha1/{name}/locations',
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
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
        'filter?': type('string'),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
      }),
    )
    .output(ListLocationsResponseSchema),
  getV1alpha1NameOperations: oc
    .route({
      method: 'GET',
      path: '/v1alpha1/{name}/operations',
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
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
        'filter?': type('string'),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
      }),
    )
    .output(ListOperationsResponseSchema),
  postV1alpha1NameAttachTrust: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{name}:attachTrust',
      tags: ['projects'],
      description: 'Adds AD trust in a given domain. Operation',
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
        'trust?': TrustSchema,
      }),
    )
    .output(OperationSchema),
  postV1alpha1NameCancel: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{name}:cancel',
      tags: ['projects'],
      description:
        "Starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`. Clients can use Operations.GetOperation or other methods to check whether the cancellation succeeded or whether the operation completed despite cancellation. On successful cancellation, the operation is not deleted; instead, it becomes an operation with an Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.",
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
    .output(EmptySchema),
  postV1alpha1NameDetachTrust: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{name}:detachTrust',
      tags: ['projects'],
      description: 'Removes identified trust. Operation',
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
        'trust?': TrustSchema,
      }),
    )
    .output(OperationSchema),
  postV1alpha1NameReconfigureTrust: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{name}:reconfigureTrust',
      tags: ['projects'],
      description: 'Updates the dns conditional forwarder. Operation',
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
        'trust?': TrustSchema,
      }),
    )
    .output(OperationSchema),
  postV1alpha1NameResetAdminPassword: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{name}:resetAdminPassword',
      tags: ['projects'],
      description:
        'Resets managed identities admin password identified by managed_identities_admin_name',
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
    .output(ResetAdminPasswordResponseSchema),
  postV1alpha1NameRestore: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{name}:restore',
      tags: ['projects'],
      description: 'RestoreDomain restores domain backup mentioned in the RestoreDomainRequest',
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
        'backupId?': type('string').describe('Required. ID of the backup to be restored'),
      }),
    )
    .output(OperationSchema),
  postV1alpha1NameValidateTrust: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{name}:validateTrust',
      tags: ['projects'],
      description: 'Validate the trust state Operation',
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
        'trust?': TrustSchema,
      }),
    )
    .output(OperationSchema),
  getV1alpha1ParentBackups: oc
    .route({
      method: 'GET',
      path: '/v1alpha1/{parent}/backups',
      tags: ['projects'],
      description: 'Lists Backup in a given project.',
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
        'orderBy?': type('string'),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
      }),
    )
    .output(ListBackupsResponseSchema),
  postV1alpha1ParentBackups: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{parent}/backups',
      tags: ['projects'],
      description: 'Creates a Backup for a domain.',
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
        'backupId?': type('string'),
        'createTime?': type('string').describe('Output only. The time the backups was created.'),
        'description?': type('string').describe('Optional. A short description of the backup.'),
        'labels?': type({ '[string]': 'string' }).describe(
          'Optional. Resource labels to represent user provided metadata.',
        ),
        'name?': type('string').describe(
          'Output only. The unique name of the Backup in the form of projects/{project_id}/locations/global/domains/{domain_name}/backups/{name}',
        ),
        'state?': type(
          "'STATE_UNSPECIFIED' | 'CREATING' | 'ACTIVE' | 'FAILED' | 'DELETING'",
        ).describe('Output only. The current state of the backup.'),
        'statusMessage?': type('string').describe(
          'Output only. Additional information about the current status of this backup, if available.',
        ),
        'type?': type(
          "'TYPE_UNSPECIFIED' | 'ON_DEMAND' | 'SCHEDULED' | 'SCHEMA_EXTENSION'",
        ).describe('Output only. Indicates whether it’s an on-demand backup or scheduled.'),
        'updateTime?': type('string').describe('Output only. Last update time.'),
      }),
    )
    .output(OperationSchema),
  getV1alpha1ParentDomains: oc
    .route({
      method: 'GET',
      path: '/v1alpha1/{parent}/domains',
      tags: ['projects'],
      description: 'Lists Domains in a given project.',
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
        'orderBy?': type('string'),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
      }),
    )
    .output(ListDomainsResponseSchema),
  postV1alpha1ParentDomains: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{parent}/domains',
      tags: ['projects'],
      description: 'Creates a Microsoft AD Domain in a given project. Operation',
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
        'domainName?': type('string'),
        'auditLogsEnabled?': type('boolean').describe(
          'Optional. Configuration for audit logs. True if audit logs are enabled, else false. Default is audit logs disabled.',
        ),
        'authorizedNetworks?': type('string[]').describe(
          'Optional. The full names of the Google Compute Engine [networks](/compute/docs/networks-and-firewalls#networks) to which the instance is connected. Network can be added using UpdateDomain later. Domain is only available on network part of authorized_networks. Caller needs to make sure that CIDR subnets do not overlap between networks, else domain creation will fail.',
        ),
        'createTime?': type('string').describe(
          'Output only. The time the instance was created. Synthetic field is populated automatically by CCFE. go/ccfe-synthetic-field-user-guide',
        ),
        'fqdn?': type('string').describe(
          'Output only. Fully-qualified domain name of the exposed domain used by clients to connect to the service. Similar to what would be chosen for an Active Directory that is set up on an internal network.',
        ),
        'labels?': type({ '[string]': 'string' }).describe(
          'Optional. Resource labels to represent user provided metadata',
        ),
        'locations?': type('string[]').describe(
          'Required. Locations where domain needs to be provisioned. regions e.g. us-west1 or us-east4 Service supports up to 4 locations at once. Each location will use a /26 block.',
        ),
        'managedIdentitiesAdminName?': type('string').describe(
          'Optional. Name of customer-visible admin used to perform Active Directory operations. If not specified `setupadmin` would be used.',
        ),
        'name?': type('string').describe(
          'Output only. Unique name of the domain in this scope including projects and location using the form: `projects/{project_id}/locations/global/domains/{domain_name}`.',
        ),
        'reservedIpRange?': type('string').describe(
          'Required. The CIDR range of internal addresses that are reserved for this domain. Reserved networks must be /24 or larger. Ranges must be unique and non-overlapping with existing subnets in [Domain].[authorized_networks].',
        ),
        'state?': type(
          "'STATE_UNSPECIFIED' | 'CREATING' | 'READY' | 'UPDATING' | 'DELETING' | 'REPAIRING' | 'PERFORMING_MAINTENANCE' | 'DOWN'",
        ).describe('Output only. The current state of this domain.'),
        'statusMessage?': type('string').describe(
          'Output only. Additional information about the current status of this domain, if available.',
        ),
        'trusts?': type(TrustSchema)
          .array()
          .describe('Output only. The current trusts associated with the domain.'),
        'updateTime?': type('string').describe(
          'Output only. Last update time. Synthetic field is populated automatically by CCFE.',
        ),
      }),
    )
    .output(OperationSchema),
  getV1alpha1ParentPeerings: oc
    .route({
      method: 'GET',
      path: '/v1alpha1/{parent}/peerings',
      tags: ['projects'],
      description: 'Lists Peerings in a given project.',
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
        'orderBy?': type('string'),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
      }),
    )
    .output(ListPeeringsResponseSchema),
  postV1alpha1ParentPeerings: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{parent}/peerings',
      tags: ['projects'],
      description: 'Creates a Peering for Managed AD instance.',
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
        'peeringId?': type('string'),
        'authorizedNetwork?': type('string').describe(
          'Required. The full names of the Google Compute Engine [networks](/compute/docs/networks-and-firewalls#networks) to which the instance is connected. Caller needs to make sure that CIDR subnets do not overlap between networks, else peering creation will fail.',
        ),
        'createTime?': type('string').describe('Output only. The time the instance was created.'),
        'domainResource?': type('string').describe(
          'Required. Full domain resource path for the Managed AD Domain involved in peering. The resource path should be in the form: `projects/{project_id}/locations/global/domains/{domain_name}`',
        ),
        'labels?': type({ '[string]': 'string' }).describe(
          'Optional. Resource labels to represent user provided metadata.',
        ),
        'name?': type('string').describe(
          'Output only. Unique name of the peering in this scope including projects and location using the form: `projects/{project_id}/locations/global/peerings/{peering_id}`.',
        ),
        'state?': type(
          "'STATE_UNSPECIFIED' | 'CREATING' | 'CONNECTED' | 'DISCONNECTED' | 'DELETING'",
        ).describe('Output only. The current state of this Peering.'),
        'statusMessage?': type('string').describe(
          'Output only. Additional information about the current status of this peering, if available.',
        ),
        'updateTime?': type('string').describe('Output only. Last update time.'),
      }),
    )
    .output(OperationSchema),
  getV1alpha1ParentSqlIntegrations: oc
    .route({
      method: 'GET',
      path: '/v1alpha1/{parent}/sqlIntegrations',
      tags: ['projects'],
      description: 'Lists SQLIntegrations in a given domain.',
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
        'orderBy?': type('string'),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
      }),
    )
    .output(ListSQLIntegrationsResponseSchema),
  getV1alpha1ResourceGetIamPolicy: oc
    .route({
      method: 'GET',
      path: '/v1alpha1/{resource}:getIamPolicy',
      tags: ['projects'],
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
        'options.requestedPolicyVersion?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PolicySchema),
  postV1alpha1ResourceSetIamPolicy: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{resource}:setIamPolicy',
      tags: ['projects'],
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
        'policy?': PolicySchema,
      }),
    )
    .output(PolicySchema),
  postV1alpha1ResourceTestIamPermissions: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{resource}:testIamPermissions',
      tags: ['projects'],
      description:
        'Returns permissions that a caller has on the specified resource. If the resource does not exist, this will return an empty set of permissions, not a `NOT_FOUND` error. Note: This operation is designed to be used for building permission-aware UIs and command-line tools, not for authorization checking. This operation may "fail open" without warning.',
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
    .output(TestIamPermissionsResponseSchema),
}
