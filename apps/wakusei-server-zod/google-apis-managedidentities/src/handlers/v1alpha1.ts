import { os } from '@orpc/server'
import * as z from 'zod'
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
} from '../components'

export const postV1alpha1DomainCheckMigrationPermission = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{domain}:checkMigrationPermission',
    tags: ['projects'],
    description: 'AuditMigration API gets the current state of DomainMigration',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      domain: z.string(),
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
  .output(CheckMigrationPermissionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1DomainDisableMigration = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{domain}:disableMigration',
    tags: ['projects'],
    description: 'Disable Domain Migration',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      domain: z.string(),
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
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1DomainDomainJoinMachine = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{domain}:domainJoinMachine',
    tags: ['projects'],
    description: 'DomainJoinMachine API joins a Compute Engine VM to the domain',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      domain: z.string(),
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
      force: z
        .boolean()
        .meta({
          description:
            'Optional. force if True, forces domain join even if the computer account already exists.',
        })
        .exactOptional(),
      ouName: z
        .string()
        .meta({ description: 'Optional. OU name where the VM needs to be domain joined' })
        .exactOptional(),
      vmIdToken: z
        .string()
        .meta({
          description:
            'Required. Full instance id token of compute engine VM to verify instance identity. More about this: https://cloud.google.com/compute/docs/instances/verifying-instance-identity#request_signature',
        })
        .exactOptional(),
    }),
  )
  .output(DomainJoinMachineResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1DomainEnableMigration = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{domain}:enableMigration',
    tags: ['projects'],
    description: 'Enable Domain Migration',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      domain: z.string(),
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
      migratingDomains: z
        .array(OnPremDomainDetailsSchema)
        .meta({ description: 'Required. List of the on-prem domains to be migrated.' })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1DomainExtendSchema = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{domain}:extendSchema',
    tags: ['projects'],
    description: 'Extend Schema for Domain',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      domain: z.string(),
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
        .meta({ description: 'Required. Description for Schema Change.' })
        .exactOptional(),
      fileContents: z
        .string()
        .meta({ description: 'File uploaded as a byte stream input.' })
        .exactOptional(),
      gcsPath: z
        .string()
        .meta({
          description:
            'File stored in Cloud Storage bucket and represented in the form projects/{project_id}/buckets/{bucket_name}/objects/{object_name} File should be in the same project as the domain.',
        })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1alpha1Name = os
  .route({
    method: 'GET',
    path: '/v1alpha1/{name}',
    tags: ['projects'],
    description: 'Gets details of a single Peering.',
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
  .output(PeeringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1alpha1Name = os
  .route({
    method: 'DELETE',
    path: '/v1alpha1/{name}',
    tags: ['projects'],
    description: 'Deletes identified Peering.',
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
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1alpha1Name = os
  .route({
    method: 'PATCH',
    path: '/v1alpha1/{name}',
    tags: ['projects'],
    description: 'Updates the labels for specified Peering.',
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
      authorizedNetwork: z
        .string()
        .meta({
          description:
            'Required. The full names of the Google Compute Engine [networks](/compute/docs/networks-and-firewalls#networks) to which the instance is connected. Caller needs to make sure that CIDR subnets do not overlap between networks, else peering creation will fail.',
        })
        .exactOptional(),
      createTime: z
        .string()
        .meta({ description: 'Output only. The time the instance was created.', readOnly: true })
        .exactOptional(),
      domainResource: z
        .string()
        .meta({
          description:
            'Required. Full domain resource path for the Managed AD Domain involved in peering. The resource path should be in the form: `projects/{project_id}/locations/global/domains/{domain_name}`',
        })
        .exactOptional(),
      labels: z
        .record(z.string(), z.string())
        .meta({ description: 'Optional. Resource labels to represent user provided metadata.' })
        .exactOptional(),
      state: z
        .enum(['STATE_UNSPECIFIED', 'CREATING', 'CONNECTED', 'DISCONNECTED', 'DELETING'])
        .meta({ description: 'Output only. The current state of this Peering.', readOnly: true })
        .exactOptional(),
      statusMessage: z
        .string()
        .meta({
          description:
            'Output only. Additional information about the current status of this peering, if available.',
          readOnly: true,
        })
        .exactOptional(),
      updateTime: z
        .string()
        .meta({ description: 'Output only. Last update time.', readOnly: true })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1alpha1NameLdapssettings = os
  .route({
    method: 'GET',
    path: '/v1alpha1/{name}/ldapssettings',
    tags: ['projects'],
    description: 'Gets the domain ldaps settings.',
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
  .output(LDAPSSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1alpha1NameLdapssettings = os
  .route({
    method: 'PATCH',
    path: '/v1alpha1/{name}/ldapssettings',
    tags: ['projects'],
    description: 'Patches a single ldaps settings.',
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
      certificate: CertificateSchema.exactOptional(),
      certificatePassword: z
        .string()
        .meta({
          description: 'Input only. The password used to encrypt the uploaded pfx certificate.',
        })
        .exactOptional(),
      certificatePfx: z
        .string()
        .meta({
          description:
            'Input only. The uploaded PKCS12-formatted certificate to configure LDAPS with. It will enable the domain controllers in this domain to accept LDAPS connections (either LDAP over SSL/TLS or the StartTLS operation). A valid certificate chain must form a valid x.509 certificate chain (or be comprised of a single self-signed certificate. It must be encrypted with either: 1) PBES2 + PBKDF2 + AES256 encryption and SHA256 PRF; or 2) pbeWithSHA1And3-KeyTripleDES-CBC Private key must be included for the leaf / single self-signed certificate. Note: For a fqdn your-example-domain.com, the wildcard fqdn is *.your-example-domain.com. Specifically the leaf certificate must have: - Either a blank subject or a subject with CN matching the wildcard fqdn. - Exactly two SANs - the fqdn and wildcard fqdn. - Encipherment and digital key signature key usages. - Server authentication extended key usage (OID=1.3.6.1.5.5.7.3.1) - Private key must be in one of the following formats: RSA, ECDSA, ED25519. - Private key must have appropriate key length: 2048 for RSA, 256 for ECDSA - Signature algorithm of the leaf certificate cannot be MD2, MD5 or SHA1.',
        })
        .exactOptional(),
      state: z
        .enum(['STATE_UNSPECIFIED', 'UPDATING', 'ACTIVE', 'FAILED'])
        .meta({
          description: 'Output only. The current state of this LDAPS settings.',
          readOnly: true,
        })
        .exactOptional(),
      updateTime: z
        .string()
        .meta({ description: 'Output only. Last update time.', readOnly: true })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1alpha1NameLocations = os
  .route({
    method: 'GET',
    path: '/v1alpha1/{name}/locations',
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(ListLocationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1alpha1NameOperations = os
  .route({
    method: 'GET',
    path: '/v1alpha1/{name}/operations',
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(ListOperationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1NameAttachTrust = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{name}:attachTrust',
    tags: ['projects'],
    description: 'Adds AD trust in a given domain. Operation',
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
      trust: TrustSchema.exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1NameCancel = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{name}:cancel',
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
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1NameDetachTrust = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{name}:detachTrust',
    tags: ['projects'],
    description: 'Removes identified trust. Operation',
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
      trust: TrustSchema.exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1NameReconfigureTrust = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{name}:reconfigureTrust',
    tags: ['projects'],
    description: 'Updates the dns conditional forwarder. Operation',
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
      trust: TrustSchema.exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1NameResetAdminPassword = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{name}:resetAdminPassword',
    tags: ['projects'],
    description:
      'Resets managed identities admin password identified by managed_identities_admin_name',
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
  .output(ResetAdminPasswordResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1NameRestore = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{name}:restore',
    tags: ['projects'],
    description: 'RestoreDomain restores domain backup mentioned in the RestoreDomainRequest',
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
      backupId: z
        .string()
        .meta({ description: 'Required. ID of the backup to be restored' })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1NameValidateTrust = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{name}:validateTrust',
    tags: ['projects'],
    description: 'Validate the trust state Operation',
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
      trust: TrustSchema.exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1alpha1ParentBackups = os
  .route({
    method: 'GET',
    path: '/v1alpha1/{parent}/backups',
    tags: ['projects'],
    description: 'Lists Backup in a given project.',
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
      orderBy: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(ListBackupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1ParentBackups = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{parent}/backups',
    tags: ['projects'],
    description: 'Creates a Backup for a domain.',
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
      backupId: z.string().exactOptional(),
      createTime: z
        .string()
        .meta({ description: 'Output only. The time the backups was created.', readOnly: true })
        .exactOptional(),
      description: z
        .string()
        .meta({ description: 'Optional. A short description of the backup.' })
        .exactOptional(),
      labels: z
        .record(z.string(), z.string())
        .meta({ description: 'Optional. Resource labels to represent user provided metadata.' })
        .exactOptional(),
      name: z
        .string()
        .meta({
          description:
            'Output only. The unique name of the Backup in the form of projects/{project_id}/locations/global/domains/{domain_name}/backups/{name}',
          readOnly: true,
        })
        .exactOptional(),
      state: z
        .enum(['STATE_UNSPECIFIED', 'CREATING', 'ACTIVE', 'FAILED', 'DELETING'])
        .meta({ description: 'Output only. The current state of the backup.', readOnly: true })
        .exactOptional(),
      statusMessage: z
        .string()
        .meta({
          description:
            'Output only. Additional information about the current status of this backup, if available.',
          readOnly: true,
        })
        .exactOptional(),
      type: z
        .enum(['TYPE_UNSPECIFIED', 'ON_DEMAND', 'SCHEDULED', 'SCHEMA_EXTENSION'])
        .meta({
          description: 'Output only. Indicates whether it’s an on-demand backup or scheduled.',
          readOnly: true,
        })
        .exactOptional(),
      updateTime: z
        .string()
        .meta({ description: 'Output only. Last update time.', readOnly: true })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1alpha1ParentDomains = os
  .route({
    method: 'GET',
    path: '/v1alpha1/{parent}/domains',
    tags: ['projects'],
    description: 'Lists Domains in a given project.',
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
      orderBy: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(ListDomainsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1ParentDomains = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{parent}/domains',
    tags: ['projects'],
    description: 'Creates a Microsoft AD Domain in a given project. Operation',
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
      domainName: z.string().exactOptional(),
      auditLogsEnabled: z
        .boolean()
        .meta({
          description:
            'Optional. Configuration for audit logs. True if audit logs are enabled, else false. Default is audit logs disabled.',
        })
        .exactOptional(),
      authorizedNetworks: z
        .array(z.string())
        .meta({
          description:
            'Optional. The full names of the Google Compute Engine [networks](/compute/docs/networks-and-firewalls#networks) to which the instance is connected. Network can be added using UpdateDomain later. Domain is only available on network part of authorized_networks. Caller needs to make sure that CIDR subnets do not overlap between networks, else domain creation will fail.',
        })
        .exactOptional(),
      createTime: z
        .string()
        .meta({
          description:
            'Output only. The time the instance was created. Synthetic field is populated automatically by CCFE. go/ccfe-synthetic-field-user-guide',
        })
        .exactOptional(),
      fqdn: z
        .string()
        .meta({
          description:
            'Output only. Fully-qualified domain name of the exposed domain used by clients to connect to the service. Similar to what would be chosen for an Active Directory that is set up on an internal network.',
        })
        .exactOptional(),
      labels: z
        .record(z.string(), z.string())
        .meta({ description: 'Optional. Resource labels to represent user provided metadata' })
        .exactOptional(),
      locations: z
        .array(z.string())
        .meta({
          description:
            'Required. Locations where domain needs to be provisioned. regions e.g. us-west1 or us-east4 Service supports up to 4 locations at once. Each location will use a /26 block.',
        })
        .exactOptional(),
      managedIdentitiesAdminName: z
        .string()
        .meta({
          description:
            'Optional. Name of customer-visible admin used to perform Active Directory operations. If not specified `setupadmin` would be used.',
        })
        .exactOptional(),
      name: z
        .string()
        .meta({
          description:
            'Output only. Unique name of the domain in this scope including projects and location using the form: `projects/{project_id}/locations/global/domains/{domain_name}`.',
        })
        .exactOptional(),
      reservedIpRange: z
        .string()
        .meta({
          description:
            'Required. The CIDR range of internal addresses that are reserved for this domain. Reserved networks must be /24 or larger. Ranges must be unique and non-overlapping with existing subnets in [Domain].[authorized_networks].',
        })
        .exactOptional(),
      state: z
        .enum([
          'STATE_UNSPECIFIED',
          'CREATING',
          'READY',
          'UPDATING',
          'DELETING',
          'REPAIRING',
          'PERFORMING_MAINTENANCE',
          'DOWN',
        ])
        .meta({ description: 'Output only. The current state of this domain.' })
        .exactOptional(),
      statusMessage: z
        .string()
        .meta({
          description:
            'Output only. Additional information about the current status of this domain, if available.',
        })
        .exactOptional(),
      trusts: z
        .array(TrustSchema)
        .meta({ description: 'Output only. The current trusts associated with the domain.' })
        .exactOptional(),
      updateTime: z
        .string()
        .meta({
          description:
            'Output only. Last update time. Synthetic field is populated automatically by CCFE.',
        })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1alpha1ParentPeerings = os
  .route({
    method: 'GET',
    path: '/v1alpha1/{parent}/peerings',
    tags: ['projects'],
    description: 'Lists Peerings in a given project.',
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
      orderBy: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(ListPeeringsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1ParentPeerings = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{parent}/peerings',
    tags: ['projects'],
    description: 'Creates a Peering for Managed AD instance.',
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
      peeringId: z.string().exactOptional(),
      authorizedNetwork: z
        .string()
        .meta({
          description:
            'Required. The full names of the Google Compute Engine [networks](/compute/docs/networks-and-firewalls#networks) to which the instance is connected. Caller needs to make sure that CIDR subnets do not overlap between networks, else peering creation will fail.',
        })
        .exactOptional(),
      createTime: z
        .string()
        .meta({ description: 'Output only. The time the instance was created.', readOnly: true })
        .exactOptional(),
      domainResource: z
        .string()
        .meta({
          description:
            'Required. Full domain resource path for the Managed AD Domain involved in peering. The resource path should be in the form: `projects/{project_id}/locations/global/domains/{domain_name}`',
        })
        .exactOptional(),
      labels: z
        .record(z.string(), z.string())
        .meta({ description: 'Optional. Resource labels to represent user provided metadata.' })
        .exactOptional(),
      name: z
        .string()
        .meta({
          description:
            'Output only. Unique name of the peering in this scope including projects and location using the form: `projects/{project_id}/locations/global/peerings/{peering_id}`.',
          readOnly: true,
        })
        .exactOptional(),
      state: z
        .enum(['STATE_UNSPECIFIED', 'CREATING', 'CONNECTED', 'DISCONNECTED', 'DELETING'])
        .meta({ description: 'Output only. The current state of this Peering.', readOnly: true })
        .exactOptional(),
      statusMessage: z
        .string()
        .meta({
          description:
            'Output only. Additional information about the current status of this peering, if available.',
          readOnly: true,
        })
        .exactOptional(),
      updateTime: z
        .string()
        .meta({ description: 'Output only. Last update time.', readOnly: true })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1alpha1ParentSqlIntegrations = os
  .route({
    method: 'GET',
    path: '/v1alpha1/{parent}/sqlIntegrations',
    tags: ['projects'],
    description: 'Lists SQLIntegrations in a given domain.',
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
      orderBy: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(ListSQLIntegrationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1alpha1ResourceGetIamPolicy = os
  .route({
    method: 'GET',
    path: '/v1alpha1/{resource}:getIamPolicy',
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(PolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1ResourceSetIamPolicy = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{resource}:setIamPolicy',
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
      policy: PolicySchema.exactOptional(),
    }),
  )
  .output(PolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1ResourceTestIamPermissions = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{resource}:testIamPermissions',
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
  .output(TestIamPermissionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
