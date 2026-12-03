import { os } from '@orpc/server'
import * as z from 'zod'
import { EventTypeForNdsGroupSchema, EventTypeForOrgSchema } from '../components'

export const getApiAtlasV2 = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2',
    tags: ['Root'],
    summary: 'Return the Status of This MongoDB Application',
    description:
      'This resource returns information about the MongoDB application along with API key meta data.',
  })
  .input(
    z.object({
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2AlertConfigsMatchersFieldNames = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/alertConfigs/matchers/fieldNames',
    tags: ['Alert Configurations'],
    summary: 'Return All Alert Configuration Matchers Field Names',
    description:
      'Get all field names that the `matchers.fieldName` parameter accepts when you create or update an Alert Configuration. You can successfully call this endpoint with any assigned role.',
  })
  .input(
    z.object({
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2Clusters = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/clusters',
    tags: ['Clusters'],
    summary: 'Return All Authorized Clusters in All Projects',
    description:
      'Returns the details for all clusters in all projects to which you have access. Clusters contain a group of hosts that maintain the same data set. The response does not include multi-cloud clusters.',
  })
  .input(
    z.object({
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2DefaultGroupLimits = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/defaultGroupLimits',
    tags: ['Limit Description'],
    summary: 'Return Descriptions of User-Configurable Project Limits',
    description:
      'Returns a list of all user-configurable, project-level limits, along with a description and their default and maximum values.',
  })
  .input(
    z.object({
      envelope: z.stringbool().default(false).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2DefaultGroupLimitsLimitName = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/defaultGroupLimits/{limitName}',
    tags: ['Limit Description'],
    summary: 'Return One User-Configurable Project Limit and Description',
    description:
      'Returns the description of one user-configurable, project-level limit, along with its default and maximum values.',
  })
  .input(
    z.object({
      limitName: z.enum([
        'MONGODB_USERS',
        'NUM_CLUSTERS',
        'NUM_SERVERLESS_MTMS',
        'NUM_USER_CUSTOM_ROLES',
        'MAX_NETWORK_PERMISSION_ENTRIES',
        'MAX_CROSS_REGION_NETWORK_PERMISSION_ENTRIES',
        'MAX_NODES_PER_PRIVATELINK_REGION',
        'BYTES_PROCESSED_QUERY',
        'BYTES_PROCESSED_DAILY',
        'BYTES_PROCESSED_WEEKLY',
        'BYTES_PROCESSED_MONTHLY',
        'NUM_PRIVATE_SERVICE_CONNECTIONS_PER_REGION_GROUP',
        'GCP_PSC_NAT_SUBNET_MASK',
      ]),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2EventTypes = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/eventTypes',
    tags: ['Events'],
    summary: 'Return All Event Types',
    description:
      'Returns a list of all event types, along with a description and additional metadata about each event.',
  })
  .input(
    z.object({
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2FederationSettingsFederationSettingsId = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/federationSettings/{federationSettingsId}',
    tags: ['Federated Authentication'],
    summary: 'Delete One Federation Settings Instance',
    description:
      'Deletes the federation settings instance and all associated data, including identity providers and domains. To use this resource, the requesting Service Account or API Key must have the Organization Owner role in the last remaining connected organization. **Note**: requests to this resource will fail if there is more than one connected organization in the federation.',
    successStatus: 204,
  })
  .input(
    z.object({
      federationSettingsId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['55fa922fb343282757d9554e'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2FederationSettingsFederationSettingsIdConnectedOrgConfigs = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/federationSettings/{federationSettingsId}/connectedOrgConfigs',
    tags: ['Federated Authentication'],
    summary: 'Return All Organization Configurations from One Federation',
    description:
      'Returns all connected organization configurations in the specified federation. To use this resource, the requesting Service Account or API Key must have the Organization Owner role in one of the connected organizations.',
  })
  .input(
    z.object({
      federationSettingsId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['55fa922fb343282757d9554e'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2FederationSettingsFederationSettingsIdConnectedOrgConfigsOrgId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/federationSettings/{federationSettingsId}/connectedOrgConfigs/{orgId}',
    tags: ['Federated Authentication'],
    summary: 'Return One Organization Configuration from One Federation',
    description:
      'Returns the specified connected organization configuration from the specified federation. To use this resource, the requesting Service Account or API Key must have the Organization Owner role in the connected organization.',
  })
  .input(
    z.object({
      federationSettingsId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['55fa922fb343282757d9554e'] }),
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2FederationSettingsFederationSettingsIdConnectedOrgConfigsOrgId = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/federationSettings/{federationSettingsId}/connectedOrgConfigs/{orgId}',
    tags: ['Federated Authentication'],
    summary: 'Remove One Organization Configuration from One Federation',
    description:
      'Removes one connected organization configuration from the specified federation. Note: This request fails if only one connected organization exists in the federation.',
    successStatus: 204,
  })
  .input(
    z.object({
      federationSettingsId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['55fa922fb343282757d9554e'] }),
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2FederationSettingsFederationSettingsIdConnectedOrgConfigsOrgId = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/federationSettings/{federationSettingsId}/connectedOrgConfigs/{orgId}',
    tags: ['Federated Authentication'],
    summary: 'Update One Organization Configuration in One Federation',
    description:
      "Updates one connected organization configuration from the specified federation.\n\n**Note** If the organization configuration has no associated identity provider, you can't use this resource to update role mappings or post authorization role grants.  \n\n**Note**: The `domainRestrictionEnabled` field defaults to false if not provided in the request. \n\n**Note**: If the `identityProviderId` field is not provided, you will disconnect the organization and the identity provider. \n\n**Note**: Currently connected data access identity providers missing from the `dataAccessIdentityProviderIds` field will be disconnected.",
  })
  .input(
    z.object({
      federationSettingsId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['55fa922fb343282757d9554e'] }),
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2FederationSettingsFederationSettingsIdConnectedOrgConfigsOrgIdRoleMappings =
  os
    .route({
      method: 'GET',
      path: '/api/atlas/v2/federationSettings/{federationSettingsId}/connectedOrgConfigs/{orgId}/roleMappings',
      tags: ['Federated Authentication'],
      summary: 'Return All Role Mappings from One Organization',
      description:
        'Returns all role mappings from the specified organization in the specified federation.',
    })
    .input(
      z.object({
        federationSettingsId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['55fa922fb343282757d9554e'] }),
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        envelope: z.stringbool().default(false).exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2FederationSettingsFederationSettingsIdConnectedOrgConfigsOrgIdRoleMappings =
  os
    .route({
      method: 'POST',
      path: '/api/atlas/v2/federationSettings/{federationSettingsId}/connectedOrgConfigs/{orgId}/roleMappings',
      tags: ['Federated Authentication'],
      summary: 'Create One Role Mapping in One Organization Configuration',
      description:
        'Adds one role mapping to the specified organization in the specified federation.',
    })
    .input(
      z.object({
        federationSettingsId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['55fa922fb343282757d9554e'] }),
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        envelope: z.stringbool().default(false).exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2FederationSettingsFederationSettingsIdConnectedOrgConfigsOrgIdRoleMappingsId =
  os
    .route({
      method: 'GET',
      path: '/api/atlas/v2/federationSettings/{federationSettingsId}/connectedOrgConfigs/{orgId}/roleMappings/{id}',
      tags: ['Federated Authentication'],
      summary: 'Return One Role Mapping from One Organization',
      description:
        'Returns one role mapping from the specified organization in the specified federation.',
    })
    .input(
      z.object({
        federationSettingsId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['55fa922fb343282757d9554e'] }),
        id: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        envelope: z.stringbool().default(false).exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiAtlasV2FederationSettingsFederationSettingsIdConnectedOrgConfigsOrgIdRoleMappingsId =
  os
    .route({
      method: 'PUT',
      path: '/api/atlas/v2/federationSettings/{federationSettingsId}/connectedOrgConfigs/{orgId}/roleMappings/{id}',
      tags: ['Federated Authentication'],
      summary: 'Update One Role Mapping in One Organization',
      description:
        'Updates one role mapping in the specified organization in the specified federation.',
    })
    .input(
      z.object({
        federationSettingsId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['55fa922fb343282757d9554e'] }),
        id: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        envelope: z.stringbool().default(false).exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2FederationSettingsFederationSettingsIdConnectedOrgConfigsOrgIdRoleMappingsId =
  os
    .route({
      method: 'DELETE',
      path: '/api/atlas/v2/federationSettings/{federationSettingsId}/connectedOrgConfigs/{orgId}/roleMappings/{id}',
      tags: ['Federated Authentication'],
      summary: 'Remove One Role Mapping from One Organization',
      description:
        'Removes one role mapping in the specified organization from the specified federation.',
      successStatus: 204,
    })
    .input(
      z.object({
        federationSettingsId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['55fa922fb343282757d9554e'] }),
        id: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        envelope: z.stringbool().default(false).exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2FederationSettingsFederationSettingsIdIdentityProviders = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/federationSettings/{federationSettingsId}/identityProviders',
    tags: ['Federated Authentication'],
    summary: 'Return All Identity Providers in One Federation',
    description:
      'Returns all identity providers with the provided protocol and type in the specified federation. If no protocol is specified, only SAML identity providers will be returned. If no `idpType` is specified, only WORKFORCE identity providers will be returned. To use this resource, the requesting Service Account or API Key must have the Organization Owner role in one of the connected organizations.',
  })
  .input(
    z.object({
      federationSettingsId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['55fa922fb343282757d9554e'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      protocol: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['SAML', 'OIDC']).default('SAML')),
        )
        .exactOptional(),
      idpType: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['WORKFORCE', 'WORKLOAD']).default('WORKFORCE')),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2FederationSettingsFederationSettingsIdIdentityProviders = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/federationSettings/{federationSettingsId}/identityProviders',
    tags: ['Federated Authentication'],
    summary: 'Create One Identity Provider',
    description:
      'Creates one identity provider within the specified federation. To use this resource, the requesting Service Account or API Key must have the Organization Owner role in one of the connected organizations.\n\n**Note**: This resource only supports the creation of OIDC identity providers.',
  })
  .input(
    z.object({
      federationSettingsId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['55fa922fb343282757d9554e'] }),
      envelope: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2FederationSettingsFederationSettingsIdIdentityProvidersIdentityProviderId =
  os
    .route({
      method: 'GET',
      path: '/api/atlas/v2/federationSettings/{federationSettingsId}/identityProviders/{identityProviderId}',
      tags: ['Federated Authentication'],
      summary: 'Return One Identity Provider by ID',
      description:
        "Returns one identity provider in the specified federation by the identity provider's id. To use this resource, the requesting Service Account or API Key must have the Organization Owner role in one of the connected organizations.",
    })
    .input(
      z.object({
        federationSettingsId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['55fa922fb343282757d9554e'] }),
        identityProviderId: z.string().meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        envelope: z.stringbool().default(false).exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2FederationSettingsFederationSettingsIdIdentityProvidersIdentityProviderId =
  os
    .route({
      method: 'DELETE',
      path: '/api/atlas/v2/federationSettings/{federationSettingsId}/identityProviders/{identityProviderId}',
      tags: ['Federated Authentication'],
      summary: 'Delete One Identity Provider',
      description:
        'Deletes one identity provider in the specified federation. To use this resource, the requesting Service Account or API Key must have the Organization Owner role for the connected organization. \n\n**Note**: Requests to this resource will fail if the identity provider is connected to more than one organization or is connected to an organization unowned by the requesting Service Account or API key. Before deleting an identity provider, confirm that no organization in your federation uses this identity provider.',
      successStatus: 204,
      successDescription: 'No Response',
    })
    .input(
      z.object({
        federationSettingsId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['55fa922fb343282757d9554e'] }),
        identityProviderId: z.string().meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        envelope: z.stringbool().default(false).exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2FederationSettingsFederationSettingsIdIdentityProvidersIdentityProviderId =
  os
    .route({
      method: 'PATCH',
      path: '/api/atlas/v2/federationSettings/{federationSettingsId}/identityProviders/{identityProviderId}',
      tags: ['Federated Authentication'],
      summary: 'Update One Identity Provider',
      description:
        'Updates one identity provider in the specified federation. To use this resource, the requesting Service Account or API Key must have the Organization Owner role in one of the connected organizations.\n\n**Note**: Changing authorization types and/or updating authorization claims can prevent current users and/or groups from accessing the database.\n\n**Note**: When deactivating a SAML identity provider connected to an organization, the requesting Service Account or API key must have the Organization Owner role for the organization. If the identity provider is connected to multiple organizations, the request will fail.',
    })
    .input(
      z.object({
        federationSettingsId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['55fa922fb343282757d9554e'] }),
        identityProviderId: z.string().meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        envelope: z.stringbool().default(false).exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2FederationSettingsFederationSettingsIdIdentityProvidersIdentityProviderIdJwks =
  os
    .route({
      method: 'DELETE',
      path: '/api/atlas/v2/federationSettings/{federationSettingsId}/identityProviders/{identityProviderId}/jwks',
      tags: ['Federated Authentication'],
      summary: 'Revoke JWKS from One OIDC Identity Provider',
      description:
        'Revokes the JWKS tokens from the requested OIDC identity provider. To use this resource, the requesting Service Account or API Key must have the Organization Owner role in one of the connected organizations. \n\n**Note**: Revoking your JWKS tokens immediately refreshes your IdP public keys from all your Atlas clusters, invalidating previously signed access tokens and logging out all users. You may need to restart your MongoDB clients. All organizations connected to the identity provider will be affected.',
      successStatus: 204,
      successDescription: 'No Response',
    })
    .input(
      z.object({
        federationSettingsId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['55fa922fb343282757d9554e'] }),
        identityProviderId: z.string().meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        envelope: z.stringbool().default(false).exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2FederationSettingsFederationSettingsIdIdentityProvidersIdentityProviderIdMetadataXml =
  os
    .route({
      method: 'GET',
      path: '/api/atlas/v2/federationSettings/{federationSettingsId}/identityProviders/{identityProviderId}/metadata.xml',
      tags: ['Federated Authentication'],
      summary: 'Return Metadata of One Identity Provider',
      description:
        'Returns the metadata of one identity provider in the specified federation. To use this resource, the requesting Service Account or API Key must have the Organization Owner role in one of the connected organizations.',
    })
    .input(
      z.object({
        federationSettingsId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['55fa922fb343282757d9554e'] }),
        identityProviderId: z
          .string()
          .regex(/^([a-f0-9]{20})$/)
          .meta({ examples: ['c2777a9eca931f29fc2f'] }),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2Groups = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups',
    tags: ['Projects'],
    summary: 'Return All Projects',
    description:
      'Returns details about all projects. Projects group clusters into logical collections that support an application environment, workload, or both. Each project can have its own users, teams, security, tags, and alert settings.',
  })
  .input(
    z.object({
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2Groups = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups',
    tags: ['Projects'],
    summary: 'Create One Project',
    description:
      'Creates one project. Projects group clusters into logical collections that support an application environment, workload, or both. Each project can have its own users, teams, security, tags, and alert settings.',
  })
  .input(
    z.object({
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      projectOwnerId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}',
    tags: ['Projects'],
    summary: 'Return One Project',
    description:
      'Returns details about the specified project. Projects group clusters into logical collections that support an application environment, workload, or both. Each project can have its own users, teams, security, tags, and alert settings.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupId = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/groups/{groupId}',
    tags: ['Projects'],
    summary: 'Remove One Project',
    description:
      'Removes the specified project. Projects group clusters into logical collections that support an application environment, workload, or both. Each project can have its own users, teams, security, tags, and alert settings. You can delete a project only if there are no Online Archives for the clusters in the project.',
    successStatus: 204,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2GroupsGroupId = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/groups/{groupId}',
    tags: ['Projects'],
    summary: 'Update One Project',
    description:
      'Updates the human-readable label that identifies the specified project, or the tags associated with the project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdAccess = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/access',
    tags: ['Projects'],
    summary: 'Add One MongoDB Cloud User to One Project',
    description:
      "Adds one MongoDB Cloud user to the specified project. If the MongoDB Cloud user is not a member of the project's organization, then the user must accept their invitation to the organization to access information within the specified project. If the MongoDB Cloud User is already a member of the project's organization, then they will be added to the project immediately and an invitation will not be returned by this resource.",
    deprecated: true,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      envelope: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdAccessList = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/accessList',
    tags: ['Project IP Access List'],
    summary: 'Return All Project IP Access List Entries',
    description:
      "Returns all access list entries from the specified project's IP access list. Each entry in the project's IP access list contains either one IP address or one CIDR-notated block of IP addresses. MongoDB Cloud only allows client connections to the cluster from entries in the project's IP access list. This resource replaces the whitelist resource. MongoDB Cloud removed whitelists in July 2021. Update your applications to use this new resource. The `/groups/{GROUP-ID}/accessList` endpoint manages the database IP access list. This endpoint is distinct from the `orgs/{ORG-ID}/apiKeys/{API-KEY-ID}/accesslist` endpoint, which manages the access list for MongoDB Cloud organizations.",
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdAccessList = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/accessList',
    tags: ['Project IP Access List'],
    summary: 'Add Entries to Project IP Access List',
    description:
      "Adds one or more access list entries to the specified project. MongoDB Cloud only allows client connections to the cluster from entries in the project's IP access list. Write each entry as either one IP address or one CIDR-notated block of IP addresses. This resource replaces the whitelist resource. MongoDB Cloud removed whitelists in July 2021. Update your applications to use this new resource. The `/groups/{GROUP-ID}/accessList` endpoint manages the database IP access list. This endpoint is distinct from the `orgs/{ORG-ID}/apiKeys/{API-KEY-ID}/accesslist` endpoint, which manages the access list for MongoDB Cloud organizations. This endpoint doesn't support concurrent `POST` requests. You must submit multiple `POST` requests synchronously.",
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdAccessListEntryValue = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/accessList/{entryValue}',
    tags: ['Project IP Access List'],
    summary: 'Return One Project IP Access List Entry',
    description:
      "Returns one access list entry from the specified project's IP access list. Each entry in the project's IP access list contains either one IP address or one CIDR-notated block of IP addresses. MongoDB Cloud only allows client connections to the cluster from entries in the project's IP access list. This resource replaces the whitelist resource. MongoDB Cloud removed whitelists in July 2021. Update your applications to use this new resource. This endpoint (`/groups/{GROUP-ID}/accessList`) manages the Project IP Access List. It doesn't manage the access list for MongoDB Cloud organizations. The Programmatic API Keys endpoint (`/orgs/{ORG-ID}/apiKeys/{API-KEY-ID}/accesslist`) manages those access lists.",
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      entryValue: z
        .string()
        .regex(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){7}[0-9a-f]{1,4}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){1,6}\:(%2[fF][0-9]{1,3})|(sg\-[a-f0-9]{8})?$/,
        )
        .meta({
          examples: [
            'IPv4: 192.0.2.0%2F24 or IPv6: 2001:db8:85a3:8d3:1319:8a2e:370:7348 or IPv4 CIDR: 198.51.100.0%2f24 or IPv6 CIDR: 2001:db8::%2f58 or AWS SG: sg-903004f8',
          ],
        }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdAccessListEntryValue = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/groups/{groupId}/accessList/{entryValue}',
    tags: ['Project IP Access List'],
    summary: 'Remove One Entry from One Project IP Access List',
    description:
      "Removes one access list entry from the specified project's IP access list. Each entry in the project's IP access list contains one IP address, one CIDR-notated block of IP addresses, or one AWS Security Group ID. MongoDB Cloud only allows client connections to the cluster from entries in the project's IP access list. This resource replaces the whitelist resource. MongoDB Cloud removed whitelists in July 2021. Update your applications to use this new resource. The `/groups/{GROUP-ID}/accessList` endpoint manages the database IP access list. This endpoint is distinct from the `orgs/{ORG-ID}/apiKeys/{API-KEY-ID}/accesslist` endpoint, which manages the access list for MongoDB Cloud organizations.",
    successStatus: 204,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      entryValue: z
        .string()
        .regex(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){7}[0-9a-f]{1,4}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){1,6}\:(%2[fF][0-9]{1,3})|(sg\-[a-f0-9]{8})?$/,
        )
        .meta({
          examples: [
            'IPv4: 192.0.2.0%2F24 or IPv6: 2001:db8:85a3:8d3:1319:8a2e:370:7348 or IPv4 CIDR: 198.51.100.0%2f24 or IPv6 CIDR: 2001:db8::%2f58 or AWS SG: sg-903004f8',
          ],
        }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdAccessListEntryValueStatus = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/accessList/{entryValue}/status',
    tags: ['Project IP Access List'],
    summary: 'Return Status of One Project IP Access List Entry',
    description:
      'Returns the status of one project IP access list entry. This resource checks if the provided project IP access list entry applies to all cloud providers serving clusters from the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      entryValue: z
        .string()
        .regex(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){7}[0-9a-f]{1,4}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){1,6}\:(%2[fF][0-9]{1,3})|(sg\-[a-f0-9]{8})?$/,
        )
        .meta({
          examples: [
            'IPv4: 192.0.2.0%2F24 or IPv6: 2001:db8:85a3:8d3:1319:8a2e:370:7348 or IPv4 CIDR: 198.51.100.0%2f24 or IPv6 CIDR: 2001:db8::%2f58 or AWS SG: sg-903004f8',
          ],
        }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdActivityFeed = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/activityFeed',
    tags: ['Activity Feed'],
    summary: 'Return Pre-Filtered Activity Feed Link for One Project',
    description:
      'Returns a pre-filtered activity feed link for the specified project based on the provided date range and event types. The returned link can be shared and opened to view the activity feed with the same filters applied.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      eventType: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(EventTypeForNdsGroupSchema).max(20),
        )
        .meta({
          description: 'List of event types to filter the activity feed.',
          externalDocs: {
            description: 'Event Types',
            url: 'https://www.mongodb.com/docs/atlas/reference/atlas-alert-event-types/',
          },
        })
        .exactOptional(),
      maxDate: z.iso
        .datetime({ offset: true })
        .meta({
          externalDocs: { description: 'ISO 8601', url: 'https://en.wikipedia.org/wiki/ISO_8601' },
        })
        .exactOptional(),
      minDate: z.iso
        .datetime({ offset: true })
        .meta({
          externalDocs: { description: 'ISO 8601', url: 'https://en.wikipedia.org/wiki/ISO_8601' },
        })
        .exactOptional(),
      clusterName: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).max(20),
        )
        .meta({ description: 'List of cluster names to filter the activity feed.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdAiModelApiCloudsCloudGeographiesGeographyModelGroupNamesModelGroupNameRateLimits =
  os
    .route({
      method: 'GET',
      path: '/api/atlas/v2/groups/{groupId}/aiModelApiClouds/{cloud}/geographies/{geography}/modelGroupNames/{modelGroupName}/rateLimits',
      tags: ['AI Model Rate Limits'],
      summary: 'Return Single AI Model Rate Limit for One Group',
      description: 'Retrieve a single scoped AI model rate limit for the given group.',
    })
    .input(
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        cloud: z.literal('ANY'),
        geography: z.literal('ANY'),
        modelGroupName: z.string(),
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2GroupsGroupIdAiModelApiCloudsCloudGeographiesGeographyModelGroupNamesModelGroupNameRateLimits =
  os
    .route({
      method: 'PATCH',
      path: '/api/atlas/v2/groups/{groupId}/aiModelApiClouds/{cloud}/geographies/{geography}/modelGroupNames/{modelGroupName}/rateLimits',
      tags: ['AI Model Rate Limits'],
      summary: 'Update AI Model Rate Limit',
      description: 'Update a scoped AI model rate limit for the given model group.',
    })
    .input(
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        cloud: z.literal('ANY'),
        geography: z.literal('ANY'),
        modelGroupName: z.string(),
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdAiModelApiCloudsCloudGeographiesGeographyModelGroupNamesModelGroupNameRateLimitsReset =
  os
    .route({
      method: 'POST',
      path: '/api/atlas/v2/groups/{groupId}/aiModelApiClouds/{cloud}/geographies/{geography}/modelGroupNames/{modelGroupName}/rateLimits:reset',
      tags: ['AI Model Rate Limits'],
      summary: 'Reset AI Model Rate Limit for One Model Group',
      description:
        'Reset the scoped AI model rate limit for the given model group to default values.',
    })
    .input(
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        cloud: z.literal('ANY'),
        geography: z.literal('ANY'),
        modelGroupName: z.string(),
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdAiModelApiKeys = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/aiModelApiKeys',
    tags: ['AI Model API Keys'],
    summary: 'Return AI Model API Keys for One Group',
    description: 'Retrieve AI model API keys for the given group.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdAiModelApiKeys = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/aiModelApiKeys',
    tags: ['AI Model API Keys'],
    summary: 'Create New AI Model API Key',
    description: 'Create a new AI model API key for the given group.',
    successStatus: 201,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdAiModelApiKeysApiKeyId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/aiModelApiKeys/{apiKeyId}',
    tags: ['AI Model API Keys'],
    summary: 'Return Single AI Model API Key for One Group',
    description: 'Retrieve a single AI model API key for the given group.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      apiKeyId: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdAiModelApiKeysApiKeyId = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/groups/{groupId}/aiModelApiKeys/{apiKeyId}',
    tags: ['AI Model API Keys'],
    summary: 'Delete Existing AI Model API Key',
    description: 'Delete an existing AI model API key in the given group.',
    successStatus: 204,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      apiKeyId: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2GroupsGroupIdAiModelApiKeysApiKeyId = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/groups/{groupId}/aiModelApiKeys/{apiKeyId}',
    tags: ['AI Model API Keys'],
    summary: 'Update Existing AI Model API Key',
    description:
      'Update an existing AI model API key in the given group. Only the name can be updated; scope is immutable after creation.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      apiKeyId: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdAiModelApiRateLimits = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/aiModelApiRateLimits',
    tags: ['AI Model Rate Limits'],
    summary: 'Return AI Model Rate Limits for One Group',
    description: 'Retrieve AI model rate limits for the given group.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdAiModelApiRateLimitsReset = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/aiModelApiRateLimits:reset',
    tags: ['AI Model Rate Limits'],
    summary: 'Reset AI Model Rate Limits for Group',
    description: 'Reset the AI Model rate limits for the given group to default values.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdAlertConfigs = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/alertConfigs',
    tags: ['Alert Configurations'],
    summary: 'Return All Alert Configurations in One Project',
    description:
      'Returns all alert configurations for one project. These alert configurations apply to any component in the project. Alert configurations define the triggers and notification methods for alerts. \n\nThis resource remains under revision and may change.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdAlertConfigs = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/alertConfigs',
    tags: ['Alert Configurations'],
    summary: 'Create One Alert Configuration in One Project',
    description:
      'Creates one alert configuration for the specified project. Alert configurations define the triggers and notification methods for alerts. \n\nThis resource remains under revision and may change.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdAlertConfigsAlertConfigId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/alertConfigs/{alertConfigId}',
    tags: ['Alert Configurations'],
    summary: 'Return One Alert Configuration from One Project',
    description:
      'Returns the specified alert configuration from the specified project. Use the Return All Alert Configurations for One Project endpoint to retrieve all alert configurations to which the authenticated user has access.\n\nThis resource remains under revision and may change.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      alertConfigId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiAtlasV2GroupsGroupIdAlertConfigsAlertConfigId = os
  .route({
    method: 'PUT',
    path: '/api/atlas/v2/groups/{groupId}/alertConfigs/{alertConfigId}',
    tags: ['Alert Configurations'],
    summary: 'Update One Alert Configuration in One Project',
    description:
      'Updates one alert configuration in the specified project. Alert configurations define the triggers and notification methods for alerts. \n\n**NOTE**: To enable or disable the alert configuration, see Toggle One State of One Alert Configuration in One Project.\n\nThis resource remains under revision and may change.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      alertConfigId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdAlertConfigsAlertConfigId = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/groups/{groupId}/alertConfigs/{alertConfigId}',
    tags: ['Alert Configurations'],
    summary: 'Remove One Alert Configuration from One Project',
    description:
      'Removes one alert configuration from the specified project. Use the Return All Alert Configurations for One Project endpoint to retrieve all alert configurations to which the authenticated user has access.\n\nThis resource remains under revision and may change.',
    successStatus: 204,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      alertConfigId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2GroupsGroupIdAlertConfigsAlertConfigId = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/groups/{groupId}/alertConfigs/{alertConfigId}',
    tags: ['Alert Configurations'],
    summary: 'Toggle State of One Alert Configuration in One Project',
    description:
      'Enables or disables the specified alert configuration in the specified project. The resource enables the specified alert configuration if currently enabled. The resource disables the specified alert configuration if currently disabled.\n\n**NOTE**: This endpoint updates only the enabled/disabled state for the alert configuration. To update more than just this configuration, see Update One Alert Configuration.\n\nThis resource remains under revision and may change.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      alertConfigId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdAlertConfigsAlertConfigIdAlerts = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/alertConfigs/{alertConfigId}/alerts',
    tags: ['Alerts'],
    summary: 'Return All Open Alerts for One Alert Configuration',
    description:
      'Returns all open alerts that the specified alert configuration triggers. These alert configurations apply to the specified project only. Alert configurations define the triggers and notification methods for alerts. Open alerts have been triggered but remain unacknowledged. Use the Return All Alert Configurations for One Project endpoint to retrieve all alert configurations to which the authenticated user has access.\n\nThis resource remains under revision and may change.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      alertConfigId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdAlerts = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/alerts',
    tags: ['Alerts'],
    summary: 'Return All Alerts from One Project',
    description:
      'Returns all alerts. These alerts apply to all components in one project. You receive an alert when a monitored component meets or exceeds a value you set.\n\nThis resource remains under revision and may change.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      status: z.enum(['OPEN', 'TRACKING', 'CLOSED']).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdAlertsAlertId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/alerts/{alertId}',
    tags: ['Alerts'],
    summary: 'Return One Alert from One Project',
    description:
      'Returns one alert. This alert applies to any component in one project. You receive an alert when a monitored component meets or exceeds a value you set. Use the Return All Alerts from One Project endpoint to retrieve all alerts to which the authenticated user has access.\n\nThis resource remains under revision and may change.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      alertId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2GroupsGroupIdAlertsAlertId = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/groups/{groupId}/alerts/{alertId}',
    tags: ['Alerts'],
    summary: 'Acknowledge One Alert from One Project',
    description:
      'Confirms receipt of one existing alert. This alert applies to any component in one project. Acknowledging an alert prevents successive notifications. You receive an alert when a monitored component meets or exceeds a value you set until you acknowledge the alert. Use the Return All Alerts from One Project endpoint to retrieve all alerts to which the authenticated user has access.\n\nThis resource remains under revision and may change.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      alertId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdAlertsAlertIdAlertConfigs = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/alerts/{alertId}/alertConfigs',
    tags: ['Alert Configurations'],
    summary: 'Return All Alert Configurations Set for One Alert',
    description:
      'Returns all alert configurations set for the specified alert. Use the Return All Alerts from One Project endpoint to retrieve all alerts to which the authenticated user has access.\n\nThis resource remains under revision and may change.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      alertId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdApiKeys = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/apiKeys',
    tags: ['Programmatic API Keys'],
    summary: 'Return All Organization API Keys Assigned to One Project',
    description:
      'Returns all organization API keys that you assigned to the specified project. Users with the Project Owner role in the project associated with the API key can use the organization API key to access the resources.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdApiKeys = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/apiKeys',
    tags: ['Programmatic API Keys'],
    summary: 'Create and Assign One Organization API Key to One Project',
    description:
      'Creates and assigns the specified organization API key to the specified project. Users with the Project Owner role in the project associated with the API key can use the organization API key to access the resources.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdApiKeysApiUserId = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/apiKeys/{apiUserId}',
    tags: ['Programmatic API Keys'],
    summary: 'Assign One Organization API Key to One Project',
    description:
      'Assigns the specified organization API key to the specified project. Users with the Project Owner role in the project associated with the API key can then use the organization API key to access the resources.',
    successStatus: 204,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      apiUserId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdApiKeysApiUserId = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/groups/{groupId}/apiKeys/{apiUserId}',
    tags: ['Programmatic API Keys'],
    summary: 'Unassign One Organization API Key from One Project',
    description: 'Removes one organization API key from the specified project.',
    successStatus: 204,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      apiUserId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2GroupsGroupIdApiKeysApiUserId = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/groups/{groupId}/apiKeys/{apiUserId}',
    tags: ['Programmatic API Keys'],
    summary: 'Update Organization API Key Roles for One Project',
    description:
      'Updates the roles of the organization API key that you specify for the project that you specify. You must specify at least one valid role for the project. The application removes any roles that you do not include in this request if they were previously set in the organization API key that you specify for the project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      apiUserId: z.string().regex(/^([a-f0-9]{24})$/),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      envelope: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdAuditLog = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/auditLog',
    tags: ['Auditing'],
    summary: 'Return Auditing Configuration for One Project',
    description:
      "Returns the auditing configuration for the specified project. The auditing configuration defines the events that MongoDB Cloud records in the audit log. This feature isn't available for `M0`, `M2`, `M5`, or serverless clusters.",
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2GroupsGroupIdAuditLog = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/groups/{groupId}/auditLog',
    tags: ['Auditing'],
    summary: 'Update Auditing Configuration for One Project',
    description:
      "Updates the auditing configuration for the specified project. The auditing configuration defines the events that MongoDB Cloud records in the audit log. This feature isn't available for `M0`, `M2`, `M5`, or serverless clusters.",
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdAwsCustomDNS = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/awsCustomDNS',
    tags: ['AWS Clusters DNS'],
    summary: 'Return One Custom DNS Configuration for Atlas Clusters on AWS',
    description: 'Returns the custom DNS configuration for AWS clusters in the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2GroupsGroupIdAwsCustomDNS = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/groups/{groupId}/awsCustomDNS',
    tags: ['AWS Clusters DNS'],
    summary: 'Update State of One Custom DNS Configuration for Atlas Clusters on AWS',
    description:
      'Enables or disables the custom DNS configuration for AWS clusters in the specified project. Enable custom DNS if you use AWS VPC peering and use your own DNS servers.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdBackupCloudProviderPrivateEndpoints = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/backup/{cloudProvider}/privateEndpoints',
    tags: ['Cloud Backups'],
    summary:
      'Return Object Storage Private Endpoints for Cloud Backups for One Cloud Provider in One Project',
    description:
      'Returns the private endpoints of the specified cloud provider for object storage backup operations.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      cloudProvider: z.literal('AWS'),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdBackupCloudProviderPrivateEndpoints = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/backup/{cloudProvider}/privateEndpoints',
    tags: ['Cloud Backups'],
    summary:
      'Create One Object Storage Private Endpoint for Cloud Backups for One Cloud Provider in One Project',
    description:
      'Creates a private endpoint in the specified region for secure, private connectivity between Atlas and cloud provider object storage services for backup operations.',
    successStatus: 201,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      cloudProvider: z.literal('AWS'),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      envelope: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdBackupCloudProviderPrivateEndpointsEndpointId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/backup/{cloudProvider}/privateEndpoints/{endpointId}',
    tags: ['Cloud Backups'],
    summary:
      'Return One Object Storage Private Endpoint for Cloud Backups for One Cloud Provider in One Project',
    description:
      'Returns one private endpoint, identified by its ID, for object storage backup operations.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      cloudProvider: z.literal('AWS'),
      endpointId: z.string().regex(/^([a-f0-9]{24})$/),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      envelope: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdBackupCloudProviderPrivateEndpointsEndpointId = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/groups/{groupId}/backup/{cloudProvider}/privateEndpoints/{endpointId}',
    tags: ['Cloud Backups'],
    summary:
      'Delete One Object Storage Private Endpoint for Cloud Backups for One Cloud Provider from One Project',
    description:
      'Deletes one private endpoint, identified by its ID, for object storage backup operations.',
    successStatus: 204,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      cloudProvider: z.literal('AWS'),
      endpointId: z.string().regex(/^([a-f0-9]{24})$/),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      envelope: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdBackupExportBuckets = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/backup/exportBuckets',
    tags: ['Cloud Backups'],
    summary: 'Return All Snapshot Export Buckets',
    description: 'Returns all Export Buckets associated with the specified Project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdBackupExportBuckets = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/backup/exportBuckets',
    tags: ['Cloud Backups'],
    summary: 'Create One Snapshot Export Bucket',
    description:
      'Creates a Snapshot Export Bucket for an AWS S3 Bucket, Azure Blob Storage Container, or Google Cloud Storage Bucket. Once created, an snapshots can be exported to the Export Bucket and its referenced AWS S3 Bucket, Azure Blob Storage Container, or Google Cloud Storage Bucket.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdBackupExportBucketsExportBucketId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/backup/exportBuckets/{exportBucketId}',
    tags: ['Cloud Backups'],
    summary: 'Return One Snapshot Export Bucket',
    description: 'Returns one Export Bucket associated with the specified Project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      exportBucketId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdBackupExportBucketsExportBucketId = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/groups/{groupId}/backup/exportBuckets/{exportBucketId}',
    tags: ['Cloud Backups'],
    summary: 'Delete One Snapshot Export Bucket',
    description:
      'Deletes an Export Bucket. Auto export must be disabled on all clusters in this Project exporting to this Export Bucket before revoking access.',
    successStatus: 204,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      exportBucketId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2GroupsGroupIdBackupExportBucketsExportBucketId = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/groups/{groupId}/backup/exportBuckets/{exportBucketId}',
    tags: ['Cloud Backups'],
    summary: 'Update One Export Bucket Private Networking Settings',
    description:
      'Updates the private networking settings for one snapshot export bucket in the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      exportBucketId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdBackupCompliancePolicy = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/backupCompliancePolicy',
    tags: ['Cloud Backups'],
    summary: 'Return Backup Compliance Policy Settings',
    description: 'Returns the Backup Compliance Policy settings with the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiAtlasV2GroupsGroupIdBackupCompliancePolicy = os
  .route({
    method: 'PUT',
    path: '/api/atlas/v2/groups/{groupId}/backupCompliancePolicy',
    tags: ['Cloud Backups'],
    summary: 'Update Backup Compliance Policy Settings',
    description: 'Updates the Backup Compliance Policy settings for the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      overwriteBackupPolicies: z.stringbool().default(true).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdBackupCompliancePolicy = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/groups/{groupId}/backupCompliancePolicy',
    tags: ['Cloud Backups'],
    summary: 'Disable Backup Compliance Policy Settings',
    description:
      'Disables the Backup Compliance Policy settings with the specified project. As a prerequisite, a support ticket needs to be file first, instructions in https://www.mongodb.com/docs/atlas/backup/cloud-backup/backup-compliance-policy/.',
    successStatus: 204,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdCloudProviderAccess = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/cloudProviderAccess',
    tags: ['Cloud Provider Access'],
    summary: 'Return All Cloud Provider Access Roles',
    description: 'Returns all cloud provider access roles with access to the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdCloudProviderAccess = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/cloudProviderAccess',
    tags: ['Cloud Provider Access'],
    summary: 'Create One Cloud Provider Access Role',
    description:
      'Creates one access role for the specified cloud provider. Some MongoDB Cloud features use these cloud provider access roles for authentication. For the GCP provider, if the project folder is not yet provisioned, Atlas will now create the role asynchronously. An intermediate role with status `IN_PROGRESS` will be returned, and the final service account will be provisioned. Once the GCP project is set up, subsequent requests will create the service account synchronously.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdCloudProviderAccessCloudProviderRoleId = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/groups/{groupId}/cloudProviderAccess/{cloudProvider}/{roleId}',
    tags: ['Cloud Provider Access'],
    summary: 'Deauthorize One Cloud Provider Access Role',
    description: 'Revokes access to the specified project for the specified access role.',
    successStatus: 204,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      cloudProvider: z.enum(['AWS', 'AZURE', 'GCP']),
      roleId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdCloudProviderAccessRoleId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/cloudProviderAccess/{roleId}',
    tags: ['Cloud Provider Access'],
    summary: 'Return One Cloud Provider Access Role',
    description:
      'Returns the access role with the specified id and with access to the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      roleId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2GroupsGroupIdCloudProviderAccessRoleId = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/groups/{groupId}/cloudProviderAccess/{roleId}',
    tags: ['Cloud Provider Access'],
    summary: 'Authorize One Cloud Provider Access Role',
    description:
      'Grants access to the specified project for the specified access role. This API endpoint is one step in a procedure to create unified access for MongoDB Cloud services. This is not required for GCP service account access.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      roleId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdClusterConfigurationsValidate = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/clusterConfigurations:validate',
    tags: ['Clusters'],
    summary: 'Validate One Cluster Configuration',
    description:
      'Checks if the given cluster configuration is valid and ready to be used to create or edit a cluster.',
    successDescription: 'Ok',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClusters = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters',
    tags: ['Clusters'],
    summary: 'Return All Clusters in One Project',
    description:
      'Returns the details for all clusters in the specific project to which you have access. Clusters contain a group of hosts that maintain the same data set. The response includes clusters with asymmetrically-sized shards. This feature is not  available for serverless clusters.\n\nThis endpoint can also be used on Flex clusters that were created using the [Create Cluster](https://www.mongodb.com/docs/atlas/reference/api-resources-spec/v2/#tag/Clusters/operation/createCluster) endpoint or former M2/M5 clusters that have been migrated to Flex clusters until January 2026. Please use the List Flex Clusters endpoint for Flex clusters instead.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      includeDeletedWithRetainedBackups: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdClusters = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/clusters',
    tags: ['Clusters'],
    summary: 'Create One Cluster in One Project',
    description:
      'Creates one cluster in the specified project. Clusters contain a group of hosts that maintain the same data set. This resource can create clusters with asymmetrically-sized shards. Each project supports up to 25 database deployments. This feature is not available for serverless clusters.\n\nPlease note that using an `instanceSize` of M2 or M5 will create a Flex cluster instead. Support for the `instanceSize` of M2 or M5 will be discontinued in January 2026. We recommend using the Create Flex Cluster API for such configurations moving forward.',
    successStatus: 201,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterName = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}',
    tags: ['Clusters'],
    summary: 'Return One Cluster from One Project',
    description:
      'Returns the details for one cluster in the specified project. Clusters contain a group of hosts that maintain the same data set. The response includes clusters with asymmetrically-sized shards. This feature is not available for serverless clusters.\n\nThis endpoint can also be used on Flex clusters that were created using the [Create Cluster](https://www.mongodb.com/docs/atlas/reference/api-resources-spec/v2/#tag/Clusters/operation/createCluster) endpoint or former M2/M5 clusters that have been migrated to Flex clusters until January 2026. Please use the Get Flex Cluster endpoint for Flex clusters instead.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdClustersClusterName = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}',
    tags: ['Clusters'],
    summary: 'Remove One Cluster from One Project',
    description:
      'Removes one cluster from the specified project. The cluster must have termination protection disabled in order to be deleted. This feature is not available for serverless clusters.\n\nThis endpoint can also be used on Flex clusters that were created using the [Create Cluster](https://www.mongodb.com/docs/atlas/reference/api-resources-spec/v2/#tag/Clusters/operation/createCluster) endpoint or former M2/M5 clusters that have been migrated to Flex clusters until January 2026. Please use the Delete Flex Cluster endpoint for Flex clusters instead.',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      retainBackups: z.stringbool().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2GroupsGroupIdClustersClusterName = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}',
    tags: ['Clusters'],
    summary: 'Update One Cluster in One Project',
    description:
      "Updates the details for one cluster in the specified project. Clusters contain a group of hosts that maintain the same data set. This resource can update clusters with asymmetrically-sized shards. To update a cluster's termination protection, the requesting Service Account or API Key must have the Project Owner role. For all other updates, the requesting Service Account or API Key must have the Project Cluster Manager role, the Project Cluster Resilience Tester role, or the Project Replica Set Manager role. You can't modify a paused cluster (`paused : true`). You must call this endpoint to set `paused : false`. After this endpoint responds with `paused : false`, you can call it again with the changes you want to make to the cluster. This feature is not available for serverless clusters.",
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameClusterViewDatabaseNameCollectionNameCollStatsMeasurements =
  os
    .route({
      method: 'GET',
      path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/{clusterView}/{databaseName}/{collectionName}/collStats/measurements',
      tags: ['Collection Level Metrics'],
      summary: 'Return Cluster-Level Query Latency',
      description:
        'Get a list of the Coll Stats Latency cluster-level measurements for the given namespace.',
    })
    .input(
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        clusterView: z.enum(['PRIMARY', 'SECONDARY', 'INDIVIDUAL_PROCESS']),
        databaseName: z.string().meta({ examples: ['mydb'] }),
        collectionName: z.string().meta({ examples: ['mycoll'] }),
        envelope: z.stringbool().default(false).exactOptional(),
        metrics: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z
                  .enum([
                    'READS_OPS',
                    'READS_LATENCY',
                    'AVERAGE_READS_LATENCY',
                    'READS_P50_VALUE',
                    'READS_P95_VALUE',
                    'READS_P99_VALUE',
                    'WRITES_OPS',
                    'WRITES_LATENCY',
                    'AVERAGE_WRITES_LATENCY',
                    'WRITES_P50_VALUE',
                    'WRITES_P95_VALUE',
                    'WRITES_P99_VALUE',
                    'COMMANDS_OPS',
                    'COMMANDS_LATENCY',
                    'AVERAGE_COMMANDS_LATENCY',
                    'COMMANDS_P50_VALUE',
                    'COMMANDS_P95_VALUE',
                    'COMMANDS_P99_VALUE',
                    'TOTAL_OPS',
                    'TOTAL_LATENCY',
                    'AVERAGE_TOTAL_OPS_LATENCY',
                    'TOTAL_OPS_P50_VALUE',
                    'TOTAL_OPS_P95_VALUE',
                    'TOTAL_OPS_P99_VALUE',
                  ])
                  .meta({ description: 'Metric requested for the given cluster' }),
              )
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        period: z
          .string()
          .meta({ examples: ['PT10H'] })
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameClusterViewCollStatsNamespaces = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/{clusterView}/collStats/namespaces',
    tags: ['Collection Level Metrics'],
    summary: 'Return Ranked Namespaces from One Cluster',
    description:
      'Return the subset of namespaces from the given cluster sorted by highest total execution time (descending) within the given time window.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      clusterView: z.enum(['PRIMARY', 'SECONDARY', 'INDIVIDUAL_PROCESS']),
      envelope: z.stringbool().default(false).exactOptional(),
      start: z.iso.datetime({ offset: true }).exactOptional(),
      end: z.iso.datetime({ offset: true }).exactOptional(),
      period: z
        .string()
        .meta({ examples: ['PT10H'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameAdaptiveSettings = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/adaptiveSettings',
    tags: ['Clusters'],
    summary: 'Return Adaptive Settings for One Cluster',
    description:
      'Returns the Adaptive Settings for the specified cluster, including client-provided overrides and the effective settings derived from those overrides and Atlas-managed defaults. To use this resource, the requesting Service Account or API Key must have the Project Read Only role.',
    successDescription: 'OK.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2GroupsGroupIdClustersClusterNameAdaptiveSettings = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/adaptiveSettings',
    tags: ['Clusters'],
    summary: 'Update Adaptive Settings for One Cluster',
    description:
      'Updates the client-provided Adaptive Settings overrides for the specified cluster and returns the resulting Adaptive Settings, including the effective settings derived from those overrides and Atlas-managed defaults. To use this resource, the requesting Service Account or API Key must have the Project Owner role.',
    successDescription: 'OK.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameAutoEmbeddingInference = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/autoEmbeddingInference',
    tags: ['Clusters'],
    summary: 'Return the Auto-Embedding Inference Scope for One Cluster',
    description:
      'Returns the configured and effective inference scope for Auto-Embedding indexes on the specified cluster.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2GroupsGroupIdClustersClusterNameAutoEmbeddingInference = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/autoEmbeddingInference',
    tags: ['Clusters'],
    summary: 'Update the Auto-Embedding Inference Scope for One Cluster',
    description:
      'Updates the explicit inference scope for Auto-Embedding indexes on the specified cluster.',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameAutoEmbeddingInferenceOperations = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/autoEmbeddingInference/operations',
    tags: ['Clusters'],
    summary: 'Return Auto-Embedding Inference Scope Operations for One Cluster',
    description: 'Returns tracked Auto-Embedding inference scope operations for one cluster.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameAutoEmbeddingInferenceOperationsOperationId =
  os
    .route({
      method: 'GET',
      path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/autoEmbeddingInference/operations/{operationId}',
      tags: ['Clusters'],
      summary: 'Return One Auto-Embedding Inference Scope Operation',
      description: 'Returns one tracked Auto-Embedding inference scope operation.',
    })
    .input(
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        operationId: z.string(),
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdClustersClusterNameAutoEmbeddingInferenceReset = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/autoEmbeddingInference:reset',
    tags: ['Clusters'],
    summary: 'Reset the Auto-Embedding Inference Scope for One Cluster',
    description:
      'Resets the explicit inference scope so that Atlas manages the Auto-Embedding scope.',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameAutoScalingConfiguration = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/autoScalingConfiguration',
    tags: ['Clusters'],
    summary: 'Return Auto Scaling Configuration for One Sharded Cluster',
    description:
      'Returns the internal configuration of AutoScaling for sharded clusters. This endpoint can be used for diagnostic purposes to ensure that sharded clusters updated from older APIs have gained support for AutoScaling each shard independently.',
    deprecated: true,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameBackupExports = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/backup/exports',
    tags: ['Cloud Backups'],
    summary: 'Return All Snapshot Export Jobs',
    description:
      'Returns all Cloud Backup Snapshot Export Jobs associated with the specified Atlas cluster.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdClustersClusterNameBackupExports = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/backup/exports',
    tags: ['Cloud Backups'],
    summary: 'Create One Snapshot Export Job',
    description:
      'Exports one backup Snapshot for dedicated Atlas cluster using Cloud Backups to an Export Bucket.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameBackupExportsExportId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/backup/exports/{exportId}',
    tags: ['Cloud Backups'],
    summary: 'Return One Snapshot Export Job',
    description:
      'Returns one Cloud Backup Snapshot Export Job associated with the specified Atlas cluster.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      exportId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameBackupRestoreJobs = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/backup/restoreJobs',
    tags: ['Cloud Backups'],
    summary: 'Return All Restore Jobs for One Cluster',
    description:
      'Returns all cloud backup restore jobs for one cluster from the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdClustersClusterNameBackupRestoreJobs = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/backup/restoreJobs',
    tags: ['Cloud Backups'],
    summary: 'Create One Restore Job of One Cluster',
    description:
      'Restores one snapshot of one cluster from the specified project. Atlas takes on-demand snapshots immediately and scheduled snapshots at regular intervals. If an on-demand snapshot with a status of `queued` or `inProgress` exists, before taking another snapshot, wait until Atlas completes processing the previously taken on-demand snapshot.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameBackupRestoreJobsRestoreJobId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/backup/restoreJobs/{restoreJobId}',
    tags: ['Cloud Backups'],
    summary: 'Return One Restore Job for One Cluster',
    description: 'Returns one cloud backup restore job for one cluster from the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      restoreJobId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdClustersClusterNameBackupRestoreJobsRestoreJobId = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/backup/restoreJobs/{restoreJobId}',
    tags: ['Cloud Backups'],
    summary: 'Cancel One Restore Job for One Cluster',
    description: 'Cancels one cloud backup restore job of one cluster from the specified project.',
    successStatus: 204,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      restoreJobId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameBackupSchedule = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/backup/schedule',
    tags: ['Cloud Backups'],
    summary: 'Return One Cloud Backup Schedule',
    description:
      'Returns the cloud backup schedule for the specified cluster within the specified project. This schedule defines when MongoDB Cloud takes scheduled snapshots and how long it stores those snapshots.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdClustersClusterNameBackupSchedule = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/backup/schedule',
    tags: ['Cloud Backups'],
    summary: 'Remove All Cloud Backup Schedules',
    description:
      'Removes all cloud backup schedules for the specified cluster. This schedule defines when MongoDB Cloud takes scheduled snapshots and how long it stores those snapshots.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2GroupsGroupIdClustersClusterNameBackupSchedule = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/backup/schedule',
    tags: ['Cloud Backups'],
    summary: 'Update Cloud Backup Schedule for One Cluster',
    description:
      'Updates the cloud backup schedule for one cluster within the specified project. This schedule defines when MongoDB Cloud takes scheduled snapshots and how long it stores those snapshots.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameBackupSnapshots = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/backup/snapshots',
    tags: ['Cloud Backups'],
    summary: 'Return All Replica Set Cloud Backups',
    description: 'Returns all snapshots of one cluster from the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      pointInTimeUtcSeconds: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      oplogTs: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      oplogInc: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdClustersClusterNameBackupSnapshots = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/backup/snapshots',
    tags: ['Cloud Backups'],
    summary: 'Take One On-Demand Snapshot',
    description:
      'Takes one on-demand snapshot for the specified cluster. Atlas takes on-demand snapshots immediately and scheduled snapshots at regular intervals. If an on-demand snapshot with a status of `queued` or `inProgress` exists, before taking another snapshot, wait until Atlas completes processing the previously taken on-demand snapshot.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameBackupSnapshotsSnapshotId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/backup/snapshots/{snapshotId}',
    tags: ['Cloud Backups'],
    summary: 'Return One Replica Set Cloud Backup',
    description: 'Returns one snapshot from the specified cluster.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      snapshotId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdClustersClusterNameBackupSnapshotsSnapshotId = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/backup/snapshots/{snapshotId}',
    tags: ['Cloud Backups'],
    summary: 'Remove One Replica Set Cloud Backup',
    description: 'Removes the specified snapshot.',
    successStatus: 204,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      snapshotId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2GroupsGroupIdClustersClusterNameBackupSnapshotsSnapshotId = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/backup/snapshots/{snapshotId}',
    tags: ['Cloud Backups'],
    summary: 'Update Expiration Date for One Cloud Backup',
    description:
      'Changes the expiration date for one cloud backup snapshot for one cluster in the specified project, the requesting Service Account or API Key must have the Project Backup Manager role.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      snapshotId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameBackupSnapshotsSnapshotIdDatabases = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/backup/snapshots/{snapshotId}/databases',
    tags: ['Cloud Backups'],
    summary: 'Return Databases in One Snapshot',
    description:
      'Returns the list of databases that exist in the specified snapshot. Use this to discover namespaces before creating a collection restore job.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      snapshotId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameBackupSnapshotsSnapshotIdDatabasesDatabaseName =
  os
    .route({
      method: 'GET',
      path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/backup/snapshots/{snapshotId}/databases/{databaseName}',
      tags: ['Cloud Backups'],
      summary: 'Return One Database in One Snapshot',
      description:
        'Returns one database that exists in the specified snapshot. Use this to confirm a known database exists before referencing it in a collection restore job.',
    })
    .input(
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        snapshotId: z.string().regex(/^([a-f0-9]{24})$/),
        databaseName: z.string(),
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameBackupSnapshotsSnapshotIdDatabasesDatabaseNameCollections =
  os
    .route({
      method: 'GET',
      path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/backup/snapshots/{snapshotId}/databases/{databaseName}/collections',
      tags: ['Cloud Backups'],
      summary: 'Return Collections in One Database in One Snapshot',
      description:
        'Returns the list of collections in the specified database that exist in the snapshot. Use this to discover namespaces before creating a collection restore job.',
    })
    .input(
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        snapshotId: z.string().regex(/^([a-f0-9]{24})$/),
        databaseName: z.string(),
        envelope: z.stringbool().default(false).exactOptional(),
        includeCount: z.stringbool().default(true).exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameBackupSnapshotsSnapshotIdDatabasesDatabaseNameCollectionsCollectionName =
  os
    .route({
      method: 'GET',
      path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/backup/snapshots/{snapshotId}/databases/{databaseName}/collections/{collectionName}',
      tags: ['Cloud Backups'],
      summary: 'Return One Collection in One Database in One Snapshot',
      description:
        'Returns one collection that exists in the specified database in the snapshot. Use this to confirm a known collection exists before referencing it in a collection restore job.',
    })
    .input(
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        snapshotId: z.string().regex(/^([a-f0-9]{24})$/),
        databaseName: z.string(),
        collectionName: z.string(),
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameBackupSnapshotsShardedClusterSnapshotId =
  os
    .route({
      method: 'GET',
      path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/backup/snapshots/shardedCluster/{snapshotId}',
      tags: ['Cloud Backups'],
      summary: 'Return One Sharded Cluster Cloud Backup',
      description: 'Returns one snapshot of one sharded cluster from the specified project.',
    })
    .input(
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        snapshotId: z.string().regex(/^([a-f0-9]{24})$/),
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdClustersClusterNameBackupSnapshotsShardedClusterSnapshotId =
  os
    .route({
      method: 'DELETE',
      path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/backup/snapshots/shardedCluster/{snapshotId}',
      tags: ['Cloud Backups'],
      summary: 'Remove One Sharded Cluster Cloud Backup',
      description: 'Removes one snapshot of one sharded cluster from the specified project.',
      successStatus: 204,
    })
    .input(
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        snapshotId: z.string().regex(/^([a-f0-9]{24})$/),
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameBackupSnapshotsShardedClusters = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/backup/snapshots/shardedClusters',
    tags: ['Cloud Backups'],
    summary: 'Return All Sharded Cluster Cloud Backups',
    description: 'Returns all snapshots of one sharded cluster from the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameBackupCheckpoints = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/backupCheckpoints',
    tags: ['Legacy Backup'],
    summary: 'Return All Legacy Backup Checkpoints',
    description: 'Returns all legacy backup checkpoints for one cluster in the specified project.',
    deprecated: true,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameBackupCheckpointsCheckpointId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/backupCheckpoints/{checkpointId}',
    tags: ['Legacy Backup'],
    summary: 'Return One Legacy Backup Checkpoint',
    description: 'Returns one legacy backup checkpoint for one cluster in the specified project.',
    deprecated: true,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      checkpointId: z.string().regex(/^([a-f0-9]{24})$/),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameCollStatsPinned = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/collStats/pinned',
    tags: ['Collection Level Metrics'],
    summary: 'Return Pinned Namespaces',
    description:
      "Returns a list of given cluster's pinned namespaces, a set of namespaces manually selected by users to collect query latency metrics on.",
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiAtlasV2GroupsGroupIdClustersClusterNameCollStatsPinned = os
  .route({
    method: 'PUT',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/collStats/pinned',
    tags: ['Collection Level Metrics'],
    summary: 'Pin Namespaces',
    description:
      'Pin provided list of namespaces for collection-level latency metrics collection for the given Group and Cluster. This initializes a pinned namespaces list or replaces any existing pinned namespaces list for the Group and Cluster.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2GroupsGroupIdClustersClusterNameCollStatsPinned = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/collStats/pinned',
    tags: ['Collection Level Metrics'],
    summary: 'Add Pinned Namespaces',
    description:
      'Add provided list of namespaces to existing pinned namespaces list for collection-level latency metrics collection for the given Group and Cluster.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2GroupsGroupIdClustersClusterNameCollStatsUnpin = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/collStats/unpin',
    tags: ['Collection Level Metrics'],
    summary: 'Unpin Namespaces',
    description:
      'Unpin provided list of namespaces for collection-level latency metrics collection for the given Group and Cluster.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameCollectionRestoreJobs = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/collectionRestoreJobs',
    tags: ['Cloud Backups'],
    summary: 'Return All Collection Restore Jobs for One Cluster',
    description: 'Returns all collection restore jobs for one cluster from the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdClustersClusterNameCollectionRestoreJobs = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/collectionRestoreJobs',
    tags: ['Cloud Backups'],
    summary: 'Create One Collection Restore Job',
    description:
      'Creates one collection-level restore job for one cluster from the specified project. Collection-level restores allow restoring specific databases or collections from a snapshot or point-in-time.',
    successStatus: 201,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameCollectionRestoreJobsJobId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/collectionRestoreJobs/{jobId}',
    tags: ['Cloud Backups'],
    summary: 'Return One Collection Restore Job for One Cluster',
    description: 'Returns one collection restore job for one cluster from the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      jobId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameCollectionRestoreJobsJobIdCollections = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/collectionRestoreJobs/{jobId}/collections',
    tags: ['Cloud Backups'],
    summary: 'Return All Collection States for One Collection Restore Job',
    description:
      'Returns all collection-level restore states for one collection restore job from the specified project. Note: If the restore job is in the INITIALIZING state, this endpoint returns an empty list because collection-level states have not yet been created.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      jobId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      state: z
        .enum([
          'NOT_STARTED',
          'IN_PROGRESS',
          'FINALIZING',
          'NOT_FOUND',
          'UNSUPPORTED',
          'SUCCESSFUL',
          'ROLLBACK',
          'NOT_RESTORED',
          'FAILED',
        ])
        .meta({ description: 'Current state of this collection within the restore job.' })
        .exactOptional(),
      sourceNamespace: z.string().exactOptional(),
      targetNamespace: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameCollectionRestoreJobsJobIdCollectionsSourceNamespace =
  os
    .route({
      method: 'GET',
      path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/collectionRestoreJobs/{jobId}/collections/{sourceNamespace}',
      tags: ['Cloud Backups'],
      summary: 'Return One Collection State for One Collection Restore Job',
      description:
        'Returns one collection-level restore state for one collection restore job from the specified project.',
    })
    .input(
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        jobId: z.string().regex(/^([a-f0-9]{24})$/),
        sourceNamespace: z.string(),
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdClustersClusterNameFtsIndexes = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/fts/indexes',
    tags: ['Atlas Search'],
    summary: 'Create One Atlas Search Index',
    description:
      'Creates one Atlas Search index on the specified collection. Atlas Search indexes define the fields on which to create the index and the analyzers to use when creating the index. Only clusters running MongoDB v4.2 or later can use Atlas Search.',
    deprecated: true,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameFtsIndexesDatabaseNameCollectionName = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/fts/indexes/{databaseName}/{collectionName}',
    tags: ['Atlas Search'],
    summary: 'Return All Atlas Search Indexes for One Collection',
    description:
      'Returns all Atlas Search indexes on the specified collection. Atlas Search indexes contain the indexed fields and the analyzers used to create the indexes.',
    deprecated: true,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      collectionName: z.string(),
      databaseName: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameFtsIndexesIndexId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/fts/indexes/{indexId}',
    tags: ['Atlas Search'],
    summary: 'Return One Atlas Search Index',
    description:
      'Returns one Atlas Search index in the specified project. You identify this index using its unique ID. Atlas Search index contains the indexed fields and the analyzers used to create the index.',
    deprecated: true,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      indexId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdClustersClusterNameFtsIndexesIndexId = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/fts/indexes/{indexId}',
    tags: ['Atlas Search'],
    summary: 'Remove One Atlas Search Index',
    description: 'Removes one Atlas Search index that you identified with its unique ID.',
    deprecated: true,
    successStatus: 204,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      indexId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2GroupsGroupIdClustersClusterNameFtsIndexesIndexId = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/fts/indexes/{indexId}',
    tags: ['Atlas Search'],
    summary: 'Update One Atlas Search Index',
    description:
      'Updates one Atlas Search index that you identified with its unique ID. Atlas Search indexes define the fields on which to create the index and the analyzers to use when creating the index.',
    deprecated: true,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      indexId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameGlobalWrites = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/globalWrites',
    tags: ['Global Clusters'],
    summary: 'Return One Managed Namespace in One Global Cluster',
    description:
      'Returns one managed namespace within the specified global cluster. A managed namespace identifies a collection using the database name, the dot separator, and the collection name.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdClustersClusterNameGlobalWritesCustomZoneMapping = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/globalWrites/customZoneMapping',
    tags: ['Global Clusters'],
    summary: 'Add One Custom Zone Mapping to One Global Cluster',
    description:
      'Creates one custom zone mapping for the specified global cluster. A custom zone mapping matches one ISO 3166-2 location code to a zone in your global cluster. By default, MongoDB Cloud maps each location code to the closest geographical zone.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdClustersClusterNameGlobalWritesCustomZoneMapping = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/globalWrites/customZoneMapping',
    tags: ['Global Clusters'],
    summary: 'Remove All Custom Zone Mappings from One Global Cluster',
    description:
      'Removes all custom zone mappings for the specified global cluster. A custom zone mapping matches one ISO 3166-2 location code to a zone in your global cluster. Removing the custom zone mappings restores the default mapping. By default, MongoDB Cloud maps each location code to the closest geographical zone.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdClustersClusterNameGlobalWritesManagedNamespaces = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/globalWrites/managedNamespaces',
    tags: ['Global Clusters'],
    summary: 'Create One Managed Namespace in One Global Cluster',
    description:
      'Creates one managed namespace within the specified global cluster. A managed namespace identifies a collection using the database name, the dot separator, and the collection name.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdClustersClusterNameGlobalWritesManagedNamespaces = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/globalWrites/managedNamespaces',
    tags: ['Global Clusters'],
    summary: 'Remove One Managed Namespace from One Global Cluster',
    description:
      'Removes one managed namespace within the specified global cluster. A managed namespace identifies a collection using the database name, the dot separator, and the collection name. Deleting a managed namespace does not remove the associated collection or data.',
  })
  .input(
    z.object({
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      db: z.string().exactOptional(),
      collection: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdClustersClusterNameIndex = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/index',
    tags: ['Rolling Index'],
    summary: 'Create One Rolling Index',
    description:
      'Creates an index on the cluster identified by its name in a rolling manner. Creating the index in this way allows index builds on one replica set member as a standalone at a time, starting with the secondary members. Creating indexes in this way requires at least one replica set election.',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameOnlineArchives = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/onlineArchives',
    tags: ['Online Archive'],
    summary: 'Return All Online Archives for One Cluster',
    description:
      'Returns details of all online archives. This archive stores data from one cluster within one project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdClustersClusterNameOnlineArchives = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/onlineArchives',
    tags: ['Online Archive'],
    summary: 'Create One Online Archive',
    description:
      'Creates one online archive. This archive stores data from one cluster within one project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameOnlineArchivesArchiveId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/onlineArchives/{archiveId}',
    tags: ['Online Archive'],
    summary: 'Return One Online Archive',
    description:
      'Returns one online archive for one cluster. This archive stores data from one cluster within one project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      archiveId: z.string().regex(/^([a-f0-9]{24})$/),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdClustersClusterNameOnlineArchivesArchiveId = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/onlineArchives/{archiveId}',
    tags: ['Online Archive'],
    summary: 'Remove One Online Archive',
    description:
      'Removes one online archive. This archive stores data from one cluster within one project.',
    successStatus: 204,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      archiveId: z.string().regex(/^([a-f0-9]{24})$/),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2GroupsGroupIdClustersClusterNameOnlineArchivesArchiveId = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/onlineArchives/{archiveId}',
    tags: ['Online Archive'],
    summary: 'Update One Online Archive',
    description:
      'Updates, pauses, or resumes one online archive. This archive stores data from one cluster within one project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      archiveId: z.string().regex(/^([a-f0-9]{24})$/),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameOnlineArchivesQueryLogsGz = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/onlineArchives/queryLogs.gz',
    tags: ['Online Archive'],
    summary: 'Download Online Archive Query Logs',
    description:
      'Downloads query logs for the specified online archive. The API does not support direct calls with the json response schema. You must request a gzip response schema using an accept header of the format: `Accept: application/vnd.atlas.YYYY-MM-DD+gzip`.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      startDate: z.coerce
        .bigint()
        .pipe(z.int64().min(1199145600n))
        .meta({ examples: [1636481348] })
        .exactOptional(),
      endDate: z.coerce
        .bigint()
        .pipe(z.int64().min(1199145600n))
        .meta({ examples: [1636481348] })
        .exactOptional(),
      archiveOnly: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameOutageSimulation = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/outageSimulation',
    tags: ['Cluster Outage Simulation'],
    summary: 'Return One Outage Simulation',
    description: 'Returns one outage simulation for one cluster.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdClustersClusterNameOutageSimulation = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/outageSimulation',
    tags: ['Cluster Outage Simulation'],
    summary: 'Start One Outage Simulation',
    description: 'Starts a cluster outage simulation.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdClustersClusterNameOutageSimulation = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/outageSimulation',
    tags: ['Cluster Outage Simulation'],
    summary: 'End One Outage Simulation',
    description: 'Ends a cluster outage simulation.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameOverloadSimulations = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/overloadSimulations',
    tags: ['Overload Protection Simulation'],
    summary: 'Return All Overload Protection Simulations',
    description: 'Returns all overload protection simulations for one cluster.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdClustersClusterNameOverloadSimulations = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/overloadSimulations',
    tags: ['Overload Protection Simulation'],
    summary: 'Create One Overload Protection Simulation',
    description:
      'Starts an overload protection simulation for one cluster. Returns a 409 if a simulation is already in progress or completed; DELETE the existing simulation before starting a new one.',
    successStatus: 201,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameOverloadSimulationsSimulationId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/overloadSimulations/{simulationId}',
    tags: ['Overload Protection Simulation'],
    summary: 'Return One Overload Protection Simulation',
    description: 'Returns the overload protection simulation for one cluster.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      simulationId: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdClustersClusterNameOverloadSimulationsSimulationId = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/overloadSimulations/{simulationId}',
    tags: ['Overload Protection Simulation'],
    summary: 'Delete One Overload Protection Simulation',
    description: 'Deletes the overload protection simulation for one cluster.',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      simulationId: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNamePerformanceAdvisorDropIndexSuggestions =
  os
    .route({
      method: 'GET',
      path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/performanceAdvisor/dropIndexSuggestions',
      tags: ['Performance Advisor'],
      summary: 'Return All Suggested Indexes to Drop',
      description:
        'Returns the indexes that the Performance Advisor suggests to drop. The Performance Advisor suggests dropping unused, redundant, and hidden indexes to improve write performance and increase storage space.',
    })
    .input(
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        envelope: z.stringbool().default(true).exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNamePerformanceAdvisorSchemaAdvice = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/performanceAdvisor/schemaAdvice',
    tags: ['Performance Advisor'],
    summary: 'Return Schema Advice',
    description:
      'Returns the schema suggestions that the Performance Advisor detects. The Performance Advisor provides holistic schema recommendations for your cluster by sampling documents in your most active collections and collections with slow-running queries.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(true).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNamePerformanceAdvisorSuggestedIndexes = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/performanceAdvisor/suggestedIndexes',
    tags: ['Performance Advisor'],
    summary: 'Return All Suggested Indexes',
    description:
      'Returns the indexes that the Performance Advisor suggests. The Performance Advisor monitors queries that MongoDB considers slow and suggests new indexes to improve query performance.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(true).exactOptional(),
      processIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .string()
              .regex(
                /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
              ),
          ),
        )
        .exactOptional(),
      namespaces: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      since: z.coerce.bigint().pipe(z.int64().min(1199145600000n)).exactOptional(),
      until: z.coerce.bigint().pipe(z.int64().min(1199145600000n)).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNamePrivateEndpointConnectionStrings = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/privateEndpointConnectionStrings',
    tags: ['Clusters'],
    summary: 'Return All Private Endpoint Connection Strings for One Cluster',
    description: 'Returns all private endpoint connection strings for the specified cluster.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      status: z.enum(['PENDING', 'AVAILABLE', 'FAILED']).exactOptional(),
      managementType: z.enum(['SELF_MANAGED', 'IMPORTED']).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdClustersClusterNamePrivateEndpointConnectionStrings = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/privateEndpointConnectionStrings',
    tags: ['Clusters'],
    summary: 'Create One Private Endpoint Connection String for One Cluster',
    description:
      'Creates one private endpoint connection string for the specified cluster. The new record is returned with `status = PENDING`; MongoDB Cloud publishes the DNS records asynchronously, so poll the record until it reports `AVAILABLE` before connecting with it.',
    successStatus: 201,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNamePrivateEndpointConnectionStringsConnectionStringId =
  os
    .route({
      method: 'GET',
      path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/privateEndpointConnectionStrings/{connectionStringId}',
      tags: ['Clusters'],
      summary: 'Return One Private Endpoint Connection String for One Cluster',
      description:
        'Returns one private endpoint connection string from the specified cluster. This endpoint treats `deleteRequested = true` records as not found.',
    })
    .input(
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string(),
        connectionStringId: z.string().regex(/^([a-f0-9]{24})$/),
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdClustersClusterNamePrivateEndpointConnectionStringsConnectionStringId =
  os
    .route({
      method: 'DELETE',
      path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/privateEndpointConnectionStrings/{connectionStringId}',
      tags: ['Clusters'],
      summary: 'Delete One Private Endpoint Connection String from One Cluster',
      description: 'Deletes one private endpoint connection string from the specified cluster.',
      successStatus: 204,
    })
    .input(
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string(),
        connectionStringId: z.string().regex(/^([a-f0-9]{24})$/),
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2GroupsGroupIdClustersClusterNamePrivateEndpointConnectionStringsConnectionStringId =
  os
    .route({
      method: 'PATCH',
      path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/privateEndpointConnectionStrings/{connectionStringId}',
      tags: ['Clusters'],
      summary: 'Update One Private Endpoint Connection String for One Cluster',
      description:
        'Updates one private endpoint connection string. Accepted while the record reports `PENDING`, `AVAILABLE`, or `FAILED`, and returns it with `status = PENDING` while MongoDB Cloud publishes the new DNS records. Only `name` and `privateEndpointIds` can change, and each one you omit keeps its current value. An imported record cannot be updated, and a request that carries a connection method property, a published field, or a lifecycle field is rejected.',
    })
    .input(
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string(),
        connectionStringId: z.string().regex(/^([a-f0-9]{24})$/),
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameProcessArgs = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/processArgs',
    tags: ['Clusters'],
    summary: 'Return Advanced Configuration Options for One Cluster',
    description:
      "Returns the advanced configuration details for one cluster in the specified project. Clusters contain a group of hosts that maintain the same data set. Advanced configuration details include the read/write concern, index and oplog limits, and other database settings. This feature isn't available for `M0` free clusters, `M2` and `M5` shared-tier clusters, flex clusters, or serverless clusters.",
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2GroupsGroupIdClustersClusterNameProcessArgs = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/processArgs',
    tags: ['Clusters'],
    summary: 'Update Advanced Configuration Options for One Cluster',
    description:
      "Updates the advanced configuration details for one cluster in the specified project. Clusters contain a group of hosts that maintain the same data set. Advanced configuration details include the read/write concern, index and oplog limits, and other database settings. This feature isn't available for `M0` free clusters, `M2` and `M5` shared-tier clusters, flex clusters, or serverless clusters.",
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdClustersClusterNameQuerySampling = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/querySampling',
    tags: ['Query Sampling'],
    summary: 'Create Query Sampling for One Namespace',
    description:
      'Starts query sampling on one namespace of the specified cluster. Sampled queries feed the shard key analysis for the namespace. The response reports the observed sampling state, in which `active` may still be false: the cluster applies the sampling configuration asynchronously.',
    successStatus: 201,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameQuerySamplingNamespace = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/querySampling/{namespace}',
    tags: ['Query Sampling'],
    summary: 'Return Query Sampling State for One Namespace',
    description:
      'Returns the query sampling state of one namespace of the specified cluster, including counters for the operations sampled so far. Returns 404 if query sampling is not configured on the namespace. `active` becomes true asynchronously after query sampling starts.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      namespace: z.string().meta({ examples: ['sales.orders'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdClustersClusterNameQuerySamplingNamespace = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/querySampling/{namespace}',
    tags: ['Query Sampling'],
    summary: 'Remove Query Sampling from One Namespace',
    description: 'Stops query sampling on one namespace of the specified cluster.',
    successStatus: 204,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      namespace: z.string().meta({ examples: ['sales.orders'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameQueryShapeInsightsQueryShapeHashDetails =
  os
    .route({
      method: 'GET',
      path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/queryShapeInsights/{queryShapeHash}/details',
      tags: ['Query Shape Insights'],
      summary: 'Return Query Shape Details',
      description: 'Returns the metadata and statistics summary for a given query shape hash.',
    })
    .input(
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        queryShapeHash: z.string().regex(/^([a-fA-F0-9]{64})$/),
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        since: z.coerce.bigint().pipe(z.int64().min(1199145600000n)).exactOptional(),
        until: z.coerce.bigint().pipe(z.int64().min(1199145600000n)).exactOptional(),
        processIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z
                  .string()
                  .regex(
                    /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
                  ),
              )
              .max(10),
          )
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameQueryShapeInsightsSummaries = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/queryShapeInsights/summaries',
    tags: ['Query Shape Insights'],
    summary: 'Return Query Statistic Summaries',
    description:
      'Returns a list of query shape statistics summaries for a given cluster. Query shape statistics provide performance insights about MongoDB queries, helping users identify problematic query patterns and potential optimizations.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      since: z.coerce.bigint().pipe(z.int64().min(1199145600000n)).exactOptional(),
      until: z.coerce.bigint().pipe(z.int64().min(1199145600000n)).exactOptional(),
      processIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(
              z
                .string()
                .regex(
                  /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
                ),
            )
            .max(10),
        )
        .exactOptional(),
      namespaces: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).max(10),
        )
        .exactOptional(),
      commands: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(z.enum(['find', 'distinct', 'aggregate', 'count', 'insert', 'update', 'delete']))
            .max(7)
            .refine((val) => new Set(val).size === val.length),
        )
        .meta({
          description:
            'MongoDB commands from which to retrieve query statistics. To include multiple commands, pass the parameter multiple times delimited with an ampersand (`&`) between each command. Omit this parameter to return results for all supported commands.',
        })
        .exactOptional(),
      nSummaries: z.coerce.bigint().pipe(z.int64().min(1n).max(100n)).default(100n).exactOptional(),
      series: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(
              z.enum([
                'TOTAL_EXECUTION_TIME',
                'AVG_EXECUTION_TIME',
                'EXECUTION_COUNT',
                'KEYS_EXAMINED',
                'DOCS_EXAMINED',
                'DOCS_RETURNED',
                'TOTAL_TIME_TO_RESPONSE',
                'AVG_TIME_TO_RESPONSE',
                'BYTES_READ',
                'CPU_TIME',
                'KEYS_EXAMINED_RETURNED',
                'DOCS_EXAMINED_RETURNED',
                'LAST_EXECUTION_TIME',
                'P50_EXECUTION_TIME',
                'P90_EXECUTION_TIME',
                'P99_EXECUTION_TIME',
                'DOCS_MATCHED',
                'DOCS_MODIFIED',
                'DOCS_UPSERTED',
                'DOCS_DELETED',
                'DOCS_INSERTED',
                'KEYS_INSERTED',
                'KEYS_DELETED',
              ]),
            )
            .max(23)
            .refine((val) => new Set(val).size === val.length),
        )
        .meta({
          description:
            'Query shape statistics data series to retrieve. A series represents a specific metric about query execution. To include multiple series, pass the parameter multiple times delimited with an ampersand (`&`) between each series. Omit this parameter to return results for all available series. The `P50_EXECUTION_TIME`, `P90_EXECUTION_TIME`, and `P99_EXECUTION_TIME` series are deprecated as the values they report may be inaccurate. They will be removed in a future release. The write command series (`DOCS_MATCHED`, `DOCS_MODIFIED`, `DOCS_UPSERTED`, `DOCS_DELETED`, `DOCS_INSERTED`, `KEYS_INSERTED`, `KEYS_DELETED`) return data only for clusters running MongoDB 9.0 or later with write query shape statistics enabled for the project.',
        })
        .exactOptional(),
      queryShapeHashes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().regex(/^([a-fA-F0-9]{64})$/)).max(10),
        )
        .meta({
          description:
            'A list of SHA256 hashes of desired query shapes, output by MongoDB commands like `$queryStats` and `$explain` or slow query logs. To include multiple series, pass the parameter multiple times delimited with an ampersand (`&`) between each series. Omit this parameter to return results for all available series.',
        })
        .exactOptional(),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameQueryShapes = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/queryShapes',
    tags: ['Query Shape Insights'],
    summary: 'Return All Query Shapes',
    description:
      'Returns a list of query shapes for one cluster. Query shapes may be filtered by their status; at present, this endpoint supports only the REJECTED status.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      status: z.literal('REJECTED').default('REJECTED').exactOptional(),
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameQueryShapesQueryShapeHash = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/queryShapes/{queryShapeHash}',
    tags: ['Query Shape Insights'],
    summary: 'Return One Query Shape',
    description:
      'Returns the details for a single query shape. This endpoint only returns query shapes with REJECTED status. If the specified query shape hash does not correspond to a rejected query shape, a 404 Not Found error is returned.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      queryShapeHash: z.string().regex(/^([a-fA-F0-9]{64})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2GroupsGroupIdClustersClusterNameQueryShapesQueryShapeHash = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/queryShapes/{queryShapeHash}',
    tags: ['Query Shape Insights'],
    summary: 'Update Query Shape Rejection Status',
    description:
      'Updates the rejection status of a query shape. Use this endpoint to reject a query shape (preventing it from executing on the cluster) or to unreject a previously rejected query shape (allowing it to execute again). This operation is idempotent: rejecting an already rejected query shape or unrejecting an already unrejected query shape will return 200 OK.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      queryShapeHash: z.string().regex(/^([a-fA-F0-9]{64})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdClustersClusterNameRestartPrimaries = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/restartPrimaries',
    tags: ['Clusters'],
    summary: 'Test Failover for One Cluster',
    description:
      "Starts a failover test for the specified cluster in the specified project. Clusters contain a group of hosts that maintain the same data set. A failover test checks how MongoDB Cloud handles the failure of the cluster's primary node. During the test, MongoDB Cloud shuts down the primary node and elects a new primary.",
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameRestoreJobs = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/restoreJobs',
    tags: ['Legacy Backup'],
    summary: 'Return All Legacy Backup Restore Jobs',
    description:
      "Returns all legacy backup restore jobs for one cluster in the specified project.\n\n Effective 23 March 2020, all new clusters can use only Cloud Backups. When you upgrade to 4.2, your backup system upgrades to cloud backup if it is currently set to legacy backup. After this upgrade, all your existing legacy backup snapshots remain available. They expire over time in accordance with your retention policy. Your backup policy resets to the default schedule. If you had a custom backup policy in place with legacy backups, you must re-create it with the procedure outlined in the Cloud Backup documentation. If you use the `BATCH-ID` query parameter, you can retrieve all restore jobs in the specified batch. When creating a restore job for a sharded cluster, MongoDB Cloud creates a separate job for each shard, plus another for the config server. Each of those jobs are part of a batch. However, a batch can't include a restore job for a replica set.",
    deprecated: true,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      batchId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdClustersClusterNameRestoreJobs = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/restoreJobs',
    tags: ['Legacy Backup'],
    summary: 'Create One Legacy Backup Restore Job',
    description:
      "Restores one legacy backup for one cluster in the specified project. Effective 23 March 2020, all new clusters can use only Cloud Backups. When you upgrade to 4.2, your backup system upgrades to cloud backup if it is currently set to legacy backup. After this upgrade, all your existing legacy backup snapshots remain available. They expire over time in accordance with your retention policy. Your backup policy resets to the default schedule. If you had a custom backup policy in place with legacy backups, you must re-create it with the procedure outlined in the Cloud Backup documentation. This endpoint doesn't support creating checkpoint restore jobs for sharded clusters, or creating restore jobs for queryable backup snapshots. If you create an automated restore job by specifying `delivery.methodName` of `AUTOMATED_RESTORE` in your request body, MongoDB Cloud removes all existing data on the target cluster prior to the restore.",
    deprecated: true,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameRestoreJobsJobId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/restoreJobs/{jobId}',
    tags: ['Legacy Backup'],
    summary: 'Return One Legacy Backup Restore Job',
    description:
      'Returns one legacy backup restore job for one cluster in the specified project.\n\n Effective 23 March 2020, all new clusters can use only Cloud Backups. When you upgrade to 4.2, your backup system upgrades to cloud backup if it is currently set to legacy backup. After this upgrade, all your existing legacy backup snapshots remain available. They expire over time in accordance with your retention policy. Your backup policy resets to the default schedule. If you had a custom backup policy in place with legacy backups, you must re-create it with the procedure outlined in the Cloud Backup documentation.',
    deprecated: true,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      jobId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameSearchDeployment = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/search/deployment',
    tags: ['Atlas Search'],
    summary: 'Return All Search Nodes',
    description: 'Returns the Search Nodes for the specified cluster.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdClustersClusterNameSearchDeployment = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/search/deployment',
    tags: ['Atlas Search'],
    summary: 'Create Search Nodes',
    description: 'Creates Search Nodes for the specified cluster.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdClustersClusterNameSearchDeployment = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/search/deployment',
    tags: ['Atlas Search'],
    summary: 'Delete Search Nodes',
    description: 'Deletes the Search Nodes for the specified cluster.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2GroupsGroupIdClustersClusterNameSearchDeployment = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/search/deployment',
    tags: ['Atlas Search'],
    summary: 'Update Search Nodes',
    description: 'Updates the Search Nodes for the specified cluster.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameSearchIndexes = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/search/indexes',
    tags: ['Atlas Search'],
    summary: 'Return All Atlas Search Indexes for One Cluster',
    description:
      'Returns all Atlas Search indexes on the specified cluster. Atlas Search indexes contain the indexed fields and the analyzers used to create the indexes.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdClustersClusterNameSearchIndexes = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/search/indexes',
    tags: ['Atlas Search'],
    summary: 'Create One Atlas Search Index',
    description:
      'Creates one Atlas Search index on the specified collection. Atlas Search indexes define the fields on which to create the index and the analyzers to use when creating the index. Only clusters running MongoDB v4.2 or later can use Atlas Search.',
    successStatus: 201,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameSearchIndexesDatabaseNameCollectionName =
  os
    .route({
      method: 'GET',
      path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/search/indexes/{databaseName}/{collectionName}',
      tags: ['Atlas Search'],
      summary: 'Return All Atlas Search Indexes for One Collection',
      description:
        'Returns all Atlas Search indexes on the specified collection. Atlas Search indexes contain the indexed fields and the analyzers used to create the indexes.',
    })
    .input(
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        collectionName: z.string(),
        databaseName: z.string(),
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameSearchIndexesDatabaseNameCollectionNameIndexName =
  os
    .route({
      method: 'GET',
      path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/search/indexes/{databaseName}/{collectionName}/{indexName}',
      tags: ['Atlas Search'],
      summary: 'Return One Atlas Search Index by Name',
      description:
        'Returns one Atlas Search index in the specified project. You identify this index using its database, collection and name. Atlas Search index contains the indexed fields and the analyzers used to create the index.',
    })
    .input(
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        collectionName: z.string(),
        databaseName: z.string(),
        indexName: z.string(),
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdClustersClusterNameSearchIndexesDatabaseNameCollectionNameIndexName =
  os
    .route({
      method: 'DELETE',
      path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/search/indexes/{databaseName}/{collectionName}/{indexName}',
      tags: ['Atlas Search'],
      summary: 'Remove One Atlas Search Index by Name',
      description:
        'Removes one Atlas Search index that you identified with its database, collection, and name. This deletion is eventually consistent.',
      successStatus: 204,
    })
    .input(
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        collectionName: z.string(),
        databaseName: z.string(),
        indexName: z.string(),
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2GroupsGroupIdClustersClusterNameSearchIndexesDatabaseNameCollectionNameIndexName =
  os
    .route({
      method: 'PATCH',
      path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/search/indexes/{databaseName}/{collectionName}/{indexName}',
      tags: ['Atlas Search'],
      summary: 'Update One Atlas Search Index by Name',
      description:
        'Updates one Atlas Search index that you identified with its database, collection name, and index name. Atlas Search indexes define the fields on which to create the index and the analyzers to use when creating the index.',
    })
    .input(
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        collectionName: z.string(),
        databaseName: z.string(),
        indexName: z.string(),
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameSearchIndexesIndexId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/search/indexes/{indexId}',
    tags: ['Atlas Search'],
    summary: 'Return One Atlas Search Index by ID',
    description:
      'Returns one Atlas Search index in the specified project. You identify this index using its unique ID. Atlas Search index contains the indexed fields and the analyzers used to create the index.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      indexId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdClustersClusterNameSearchIndexesIndexId = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/search/indexes/{indexId}',
    tags: ['Atlas Search'],
    summary: 'Remove One Atlas Search Index by ID',
    description:
      'Removes one Atlas Search index that you identified with its unique ID. This deletion is eventually consistent.',
    successStatus: 204,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      indexId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2GroupsGroupIdClustersClusterNameSearchIndexesIndexId = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/search/indexes/{indexId}',
    tags: ['Atlas Search'],
    summary: 'Update One Atlas Search Index by ID',
    description:
      'Updates one Atlas Search index that you identified with its unique ID. Atlas Search indexes define the fields on which to create the index and the analyzers to use when creating the index.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      indexId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameShardKeyAnalyses = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/shardKeyAnalyses',
    tags: ['Shard Key Analyzer'],
    summary: 'Return All Shard Key Analyses for One Cluster',
    description:
      'Returns all completed shard key analyses for the specified cluster, newest first. An analysis appears here only once the operation that produced it has succeeded, so attempts that failed or are still running are absent; read the operations sub-resource to see those. MongoDB Cloud retains an analysis for 30 days.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdClustersClusterNameShardKeyAnalyses = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/shardKeyAnalyses',
    tags: ['Shard Key Analyzer'],
    summary: 'Create One Shard Key Analysis for One Cluster',
    description:
      'Analyzes how well one candidate shard key would distribute one collection across the shards of the specified cluster. This endpoint accepts the request and returns immediately: the `Location` header carries the URI of the operation that tracks the analysis. Poll that operation until its `status` is terminal, then follow its `resultHref` to read the analysis. MongoDB Cloud validates and authorizes the request before accepting it, so a rejected submission returns a `4xx` status and never an operation in a failed state. A namespace that is well formed but absent cannot be detected before the analysis runs and surfaces as a failed operation.',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameShardKeyAnalysesAnalysisId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/shardKeyAnalyses/{analysisId}',
    tags: ['Shard Key Analyzer'],
    summary: 'Return One Shard Key Analysis for One Cluster',
    description:
      'Returns one completed shard key analysis for the specified cluster. This resource exists only once the operation that produced it has succeeded and reports no operation status of its own. MongoDB Cloud retains an analysis for 30 days.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      analysisId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameShardKeyAnalysesOperations = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/shardKeyAnalyses/operations',
    tags: ['Shard Key Analyzer'],
    summary: 'Return All Shard Key Analysis Operations for One Cluster',
    description:
      'Returns every shard key analysis attempt for the specified cluster, newest first, including attempts that are still running and attempts that failed. Neither of those produces an analysis, so this sub-resource is the only place they appear. MongoDB Cloud retains an operation for 30 days past its terminal state.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameShardKeyAnalysesOperationsOperationId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/shardKeyAnalyses/operations/{operationId}',
    tags: ['Shard Key Analyzer'],
    summary: 'Return One Shard Key Analysis Operation for One Cluster',
    description:
      'Returns the progress of one shard key analysis for the specified cluster. Poll this resource until `status` reaches a terminal value. On success it carries `resultHref`, the URI of the analysis it created; on failure it carries `error`. While the status is not terminal it carries `retryAfterSeconds`, how long to wait before polling again. MongoDB Cloud retains an operation for 30 days past its terminal state.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      operationId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameShardMetrics = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/shardMetrics',
    tags: ['Sharding Insights'],
    summary: 'Return All Shards in One Cluster',
    description:
      'Returns the size and load of every shard in one sharded cluster. Each shard reports the data it stores, the CPU utilization of its nodes, the read and write operations it served, and any conditions that MongoDB Cloud observed relative to the rest of the cluster. To retrieve more details about a shard such as the latency, cache throughput and open alerts, request with an exact replica set name.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameShardMetricsReplicaSetName = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/shardMetrics/{replicaSetName}',
    tags: ['Sharding Insights'],
    summary: 'Return One Shard in One Cluster',
    description:
      'Returns the size, load and open alerts of one shard in one sharded cluster. Returns everything the list method returns for this shard, plus its read latency, its WiredTiger cache throughput, its queued range deletion tasks, and the alerts open on its nodes.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      replicaSetName: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameShardMetricsReplicaSetNameMeasurements =
  os
    .route({
      method: 'GET',
      path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/shardMetrics/{replicaSetName}/measurements',
      tags: ['Sharding Insights'],
      summary: 'Return Measurements for One Shard',
      description:
        "Returns time series of the requested measurements for one shard of the specified sharded cluster. The series average the readings of the shard's member processes selected by `nodeType`. Responds with a 404 only when no shard with the given `replicaSetName` exists in the cluster; a shard that exists but has no readings yet returns series of `null` data points. Each series carries one data point per `granularity` interval, starting at `start` and not passing `end`. A data point's `value` is `null` when MongoDB Cloud has no reading for that interval; this includes the first minutes after a cluster or shard is created, before its metrics are collected, so `null` must not be read as zero load. Set `period`, or set both `start` and `end`; when neither is set, the response covers the last hour. A request whose window and `granularity` would produce more than 1000 data points per series is rejected.",
    })
    .input(
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        replicaSetName: z
          .string()
          .regex(/^[A-Za-z0-9][A-Za-z0-9_-]*$/)
          .meta({ examples: ['atlas-12vorz-shard-0'] }),
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        m: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z
                  .enum([
                    'SYSTEM_CPU',
                    'SYSTEM_MEMORY',
                    'SYSTEM_NETWORK',
                    'DISK_IOPS',
                    'DISK_LATENCY',
                    'DISK_THROUGHPUT',
                    'DISK_SPACE',
                    'CONNECTIONS',
                    'OPCOUNTERS',
                    'QUEUES',
                    'REPLICATION_LAG',
                  ])
                  .meta({ description: 'One measurement to return.' }),
              )
              .min(1)
              .max(20)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        granularity: z
          .enum(['PT30S', 'PT1M', 'PT3M', 'PT15M', 'PT1H', 'PT3H'])
          .meta({ examples: ['PT1M'] })
          .exactOptional(),
        period: z
          .string()
          .meta({ examples: ['PT10H'] })
          .exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        nodeType: z.enum(['ALL', 'PRIMARIES', 'SECONDARIES']).default('ALL').exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameShardMetricsListMeasurements = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/shardMetrics:listMeasurements',
    tags: ['Sharding Insights'],
    summary: 'Return Measurements for All Shards of One Cluster',
    description:
      "Returns time series of the requested measurements for every shard of the specified sharded cluster, one series per shard and measurement. Each shard's series averages the readings of its member processes selected by `nodeType`. Each series carries one data point per `granularity` interval, starting at `start` and not passing `end`. A data point's `value` is `null` when MongoDB Cloud has no reading for that interval; this includes the first minutes after a cluster or shard is created, before its metrics are collected, so `null` must not be read as zero load. Set `period`, or set both `start` and `end`; when neither is set, the response covers the last hour. A request whose window and `granularity` would produce more than 1000 data points per series is rejected.",
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      m: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(
              z
                .enum([
                  'SYSTEM_CPU',
                  'SYSTEM_MEMORY',
                  'SYSTEM_NETWORK',
                  'DISK_IOPS',
                  'DISK_LATENCY',
                  'DISK_THROUGHPUT',
                  'DISK_SPACE',
                  'CONNECTIONS',
                  'OPCOUNTERS',
                  'QUEUES',
                  'REPLICATION_LAG',
                ])
                .meta({ description: 'One measurement to return.' }),
            )
            .min(1)
            .max(20)
            .refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      granularity: z
        .enum(['PT30S', 'PT1M', 'PT3M', 'PT15M', 'PT1H', 'PT3H'])
        .meta({ examples: ['PT1M'] })
        .exactOptional(),
      period: z
        .string()
        .meta({ examples: ['PT10H'] })
        .exactOptional(),
      start: z.iso.datetime({ offset: true }).exactOptional(),
      end: z.iso.datetime({ offset: true }).exactOptional(),
      nodeType: z.enum(['ALL', 'PRIMARIES', 'SECONDARIES']).default('ALL').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameShardingInsights = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/shardingInsights',
    tags: ['Sharding Insights'],
    summary: 'Return Sharding Insights for One Cluster',
    description:
      'Returns the cluster-level sharding state of one sharded cluster: the number of shards, the balancer state, the availability of the config servers, and the configured balancing window.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameShardingRecommendations = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/shardingRecommendations',
    tags: ['Sharding Recommendations'],
    summary: 'Return Sharding Recommendations for One Cluster',
    description:
      "Returns the active Sharding Advisor recommendations for one cluster. Recommendations describe changes that may improve the cluster's data distribution, such as adding shards or sharding a collection, together with the monitored conditions that produced them.",
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameSnapshotSchedule = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/snapshotSchedule',
    tags: ['Legacy Backup'],
    summary: 'Return One Snapshot Schedule',
    description:
      'Returns the snapshot schedule for one cluster in the specified project.\n\n Effective 23 March 2020, all new clusters can use only Cloud Backups. When you upgrade to 4.2, your backup system upgrades to cloud backup if it is currently set to legacy backup. After this upgrade, all your existing legacy backup snapshots remain available. They expire over time in accordance with your retention policy. Your backup policy resets to the default schedule. If you had a custom backup policy in place with legacy backups, you must re-create it with the procedure outlined in the Cloud Backup documentation.',
    deprecated: true,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2GroupsGroupIdClustersClusterNameSnapshotSchedule = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/snapshotSchedule',
    tags: ['Legacy Backup'],
    summary: 'Update Snapshot Schedule for One Cluster',
    description:
      'Updates the snapshot schedule for one cluster in the specified project.\n\n Effective 23 March 2020, all new clusters can use only Cloud Backups. When you upgrade to 4.2, your backup system upgrades to cloud backup if it is currently set to legacy backup. After this upgrade, all your existing legacy backup snapshots remain available. They expire over time in accordance with your retention policy. Your backup policy resets to the default schedule. If you had a custom backup policy in place with legacy backups, you must re-create it with the procedure outlined in the Cloud Backup documentation.',
    deprecated: true,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameSnapshots = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/snapshots',
    tags: ['Legacy Backup'],
    summary: 'Return All Legacy Backup Snapshots',
    description:
      'Returns all legacy backup snapshots for one cluster in the specified project. Effective 23 March 2020, all new clusters can use only Cloud Backups. When you upgrade to 4.2, your backup system upgrades to cloud backup if it is currently set to legacy backup. After this upgrade, all your existing legacy backup snapshots remain available. They expire over time in accordance with your retention policy. Your backup policy resets to the default schedule. If you had a custom backup policy in place with legacy backups, you must re-create it with the procedure outlined in the Cloud Backup documentation.',
    deprecated: true,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      completed: z.enum(['all', 'true', 'false']).default('true').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameSnapshotsSnapshotId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/snapshots/{snapshotId}',
    tags: ['Legacy Backup'],
    summary: 'Return One Legacy Backup Snapshot',
    description:
      'Returns one legacy backup snapshot for one cluster in the specified project. Effective 23 March 2020, all new clusters can use only Cloud Backups. When you upgrade to 4.2, your backup system upgrades to cloud backup if it is currently set to legacy backup. After this upgrade, all your existing legacy backup snapshots remain available. They expire over time in accordance with your retention policy. Your backup policy resets to the default schedule. If you had a custom backup policy in place with legacy backups, you must re-create it with the procedure outlined in the Cloud Backup documentation.',
    deprecated: true,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      snapshotId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdClustersClusterNameSnapshotsSnapshotId = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/snapshots/{snapshotId}',
    tags: ['Legacy Backup'],
    summary: 'Remove One Legacy Backup Snapshot',
    description:
      'Removes one legacy backup snapshot for one cluster in the specified project. Effective 23 March 2020, all new clusters can use only Cloud Backups. When you upgrade to 4.2, your backup system upgrades to cloud backup if it is currently set to legacy backup. After this upgrade, all your existing legacy backup snapshots remain available. They expire over time in accordance with your retention policy. Your backup policy resets to the default schedule. If you had a custom backup policy in place with legacy backups, you must re-create it with the procedure outlined in the Cloud Backup documentation.',
    deprecated: true,
    successStatus: 204,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      snapshotId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2GroupsGroupIdClustersClusterNameSnapshotsSnapshotId = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/snapshots/{snapshotId}',
    tags: ['Legacy Backup'],
    summary: 'Update Expiration Date for One Legacy Backup Snapshot',
    description:
      'Changes the expiration date for one legacy backup snapshot for one cluster in the specified project. Effective 23 March 2020, all new clusters can use only Cloud Backups. When you upgrade to 4.2, your backup system upgrades to cloud backup if it is currently set to legacy backup. After this upgrade, all your existing legacy backup snapshots remain available. They expire over time in accordance with your retention policy. Your backup policy resets to the default schedule. If you had a custom backup policy in place with legacy backups, you must re-create it with the procedure outlined in the Cloud Backup documentation.',
    deprecated: true,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      snapshotId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameSqlInterface = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/sqlInterface',
    tags: ['Clusters'],
    summary: 'Return SQL Interface Status',
    description:
      'Returns the current SQL Interface status, either ON or OFF, for the specified cluster. If no status is configured, this resource returns OFF. The response also indicates whether SQL Interface is supported for this cluster.',
    successDescription: 'SQL Interface status successfully retrieved.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2GroupsGroupIdClustersClusterNameSqlInterface = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/sqlInterface',
    tags: ['Clusters'],
    summary: 'Update SQL Interface Status',
    description:
      "Enables or disables the SQL Interface for the specified cluster by setting its status to ON or OFF. Returns a conflict if SQL Interface can't be enabled for this cluster or project.",
    successDescription: 'SQL Interface status successfully updated.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersClusterNameStatus = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}/status',
    tags: ['Clusters'],
    summary: 'Return Status of All Cluster Operations',
    description:
      'Returns the status of all changes that you made to the specified cluster in the specified project. Use this resource to check the progress MongoDB Cloud has made in processing your changes. The response does not include the deployment of new dedicated clusters.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdClustersClusterNameGrantMongoDBEmployeeAccess = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}:grantMongoDBEmployeeAccess',
    tags: ['Clusters'],
    summary: 'Grant MongoDB Employee Cluster Access for One Cluster',
    description:
      'Grants MongoDB employee cluster access for the given duration and at the specified level for one cluster.',
    successStatus: 204,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdClustersClusterNamePinFeatureCompatibilityVersion = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}:pinFeatureCompatibilityVersion',
    tags: ['Clusters'],
    summary: 'Pin Feature Compatibility Version for One Cluster in One Project',
    description:
      'Pins the Feature Compatibility Version (FCV) to the current MongoDB version and sets the pin expiration date. If an FCV pin already exists for the cluster, calling this method will only update the expiration date of the existing pin and will not re-pin the FCV.',
    successStatus: 204,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdClustersClusterNameRevokeMongoDBEmployeeAccess = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}:revokeMongoDBEmployeeAccess',
    tags: ['Clusters'],
    summary: 'Revoke MongoDB Employee Cluster Access for One Cluster',
    description: 'Revokes a previously granted MongoDB employee cluster access.',
    successStatus: 204,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdClustersClusterNameUnpinFeatureCompatibilityVersion = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{clusterName}:unpinFeatureCompatibilityVersion',
    tags: ['Clusters'],
    summary: 'Unpin Feature Compatibility Version for One Cluster in One Project',
    description:
      'Unpins the current fixed Feature Compatibility Version (FCV). This feature is not available for clusters on rapid release.',
    successStatus: 204,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersHostNameLogsLogNameGz = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/{hostName}/logs/{logName}.gz',
    tags: ['Monitoring and Logs'],
    summary: 'Download Logs for One Cluster Host in One Project',
    description:
      "Returns a compressed (.gz) log file that contains a range of log messages for the specified host for the specified project. MongoDB updates process and audit logs from the cluster backend infrastructure every five minutes. Logs are stored in chunks approximately five minutes in length, but this duration may vary. If you poll the API for log files, we recommend polling every five minutes even though consecutive polls could contain some overlapping logs. This feature isn't available for `M0` free clusters, `M2`, `M5`, flex, or serverless clusters. The API does not support direct calls with the json response schema. You must request a gzip response schema using an accept header of the format: `Accept: application/vnd.atlas.YYYY-MM-DD+gzip`.",
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      hostName: z
        .string()
        .regex(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?$/,
        ),
      logName: z
        .enum(['mongodb', 'mongos', 'mongodb-audit-log', 'mongos-audit-log'])
        .meta({
          externalDocs: {
            description: 'Set up Database Auditing',
            url: 'https://docs.atlas.mongodb.com/database-auditing/',
          },
        }),
      envelope: z.stringbool().default(false).exactOptional(),
      endDate: z.coerce.bigint().pipe(z.int64().min(1199145600n)).exactOptional(),
      startDate: z.coerce.bigint().pipe(z.int64().min(1199145600n)).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdClustersProviderRegions = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/clusters/provider/regions',
    tags: ['Clusters'],
    summary: 'Return All Cloud Provider Regions',
    description:
      'Returns the list of regions available for the specified cloud provider at the specified tier.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      providers: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      tier: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdClustersTenantUpgrade = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/clusters/tenantUpgrade',
    tags: ['Clusters'],
    summary: 'Upgrade One Shared-Tier Cluster',
    description:
      'Upgrades a shared-tier cluster to a Flex or Dedicated (M10+) cluster in the specified project. Each project supports up to 25 clusters. \n\nThis endpoint can also be used to upgrade Flex clusters that were created using the [Create Cluster](https://www.mongodb.com/docs/atlas/reference/api-resources-spec/v2/#tag/Clusters/operation/createCluster) API or former M2/M5 clusters that have been migrated to Flex clusters, using `instanceSizeName` to “M2” or “M5” until January 2026. This functionality will be available until January 22, 2026, after which it will only be available for M0 clusters. Please use the Upgrade Flex Cluster endpoint instead.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdClustersTenantUpgradeToServerless = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/clusters/tenantUpgradeToServerless',
    tags: ['Clusters'],
    summary: 'Upgrade One Shared-Tier Cluster to One Serverless Instance',
    description:
      'This endpoint has been deprecated as of February 2025 as we no longer support the creation of new serverless instances. Please use the Upgrade Flex Cluster endpoint to upgrade Flex clusters.\n\n Upgrades a shared-tier cluster to a serverless instance in the specified project.',
    deprecated: true,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdCollStatsMetrics = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/collStats/metrics',
    tags: ['Collection Level Metrics'],
    summary: 'Return All Metric Names',
    description:
      'Returns all available Coll Stats Latency metric names and their respective units for the specified project at the time of request.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdContainers = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/containers',
    tags: ['Network Peering'],
    summary: 'Return All Network Peering Containers in One Project for One Cloud Provider',
    description:
      'Returns details about all network peering containers in the specified project for the specified cloud provider. If you do not specify the cloud provider, MongoDB Cloud returns details about all network peering containers in the project for Amazon Web Services (AWS).',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      providerName: z.enum(['AWS', 'AZURE', 'GCP']).default('AWS'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdContainers = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/containers',
    tags: ['Network Peering'],
    summary: 'Create One Network Peering Container',
    description:
      'Creates one new network peering container in the specified project. MongoDB Cloud can deploy Network Peering connections in a network peering container. GCP can have one container per project. AWS and Azure can have one container per cloud provider region.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdContainersContainerId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/containers/{containerId}',
    tags: ['Network Peering'],
    summary: 'Return One Network Peering Container',
    description:
      'Returns details about one network peering container in one specified project. Network peering containers contain network peering connections.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      containerId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdContainersContainerId = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/groups/{groupId}/containers/{containerId}',
    tags: ['Network Peering'],
    summary: 'Remove One Network Peering Container',
    description: 'Removes one network peering container in the specified project.',
    successStatus: 204,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      containerId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2GroupsGroupIdContainersContainerId = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/groups/{groupId}/containers/{containerId}',
    tags: ['Network Peering'],
    summary: 'Update One Network Peering Container',
    description:
      'Updates the network details and labels of one specified network peering container in the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      containerId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdContainersAll = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/containers/all',
    tags: ['Network Peering'],
    summary: 'Return All Network Peering Containers in One Project',
    description:
      'Returns details about all network peering containers in the specified project. Network peering containers contain network peering connections.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdCustomDBRolesRoles = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/customDBRoles/roles',
    tags: ['Custom Database Roles'],
    summary: 'Return All Custom Roles in One Project',
    description: 'Returns all custom roles for the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdCustomDBRolesRoles = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/customDBRoles/roles',
    tags: ['Custom Database Roles'],
    summary: 'Create One Custom Role',
    description: 'Creates one custom role in the specified project.',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdCustomDBRolesRolesRoleName = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/customDBRoles/roles/{roleName}',
    tags: ['Custom Database Roles'],
    summary: 'Return One Custom Role in One Project',
    description: 'Returns one custom role for the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      roleName: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdCustomDBRolesRolesRoleName = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/groups/{groupId}/customDBRoles/roles/{roleName}',
    tags: ['Custom Database Roles'],
    summary: 'Remove One Custom Role from One Project',
    description:
      "Removes one custom role from the specified project. You can't remove a custom role that would leave one or more child roles with no parent roles or actions. You also can't remove a custom role that would leave one or more database users without roles.",
    successStatus: 204,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      roleName: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2GroupsGroupIdCustomDBRolesRolesRoleName = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/groups/{groupId}/customDBRoles/roles/{roleName}',
    tags: ['Custom Database Roles'],
    summary: 'Update One Custom Role in One Project',
    description: 'Updates one custom role in the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      roleName: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdDataFederation = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/dataFederation',
    tags: ['Data Federation'],
    summary: 'Return All Federated Database Instances in One Project',
    description:
      'Returns the details of all federated database instances in the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      type: z.enum(['USER', 'ONLINE_ARCHIVE']).default('USER').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdDataFederation = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/dataFederation',
    tags: ['Data Federation'],
    summary: 'Create One Federated Database Instance in One Project',
    description: 'Creates one federated database instance in the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      skipRoleValidation: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdDataFederationTenantName = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/dataFederation/{tenantName}',
    tags: ['Data Federation'],
    summary: 'Return One Federated Database Instance in One Project',
    description:
      'Returns the details of one federated database instance within the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      tenantName: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdDataFederationTenantName = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/groups/{groupId}/dataFederation/{tenantName}',
    tags: ['Data Federation'],
    summary: 'Remove One Federated Database Instance from One Project',
    description: 'Removes one federated database instance from the specified project.',
    successStatus: 204,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      tenantName: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2GroupsGroupIdDataFederationTenantName = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/groups/{groupId}/dataFederation/{tenantName}',
    tags: ['Data Federation'],
    summary: 'Update One Federated Database Instance in One Project',
    description: 'Updates the details of one federated database instance in the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      tenantName: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      skipRoleValidation: z.stringbool(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdDataFederationTenantNameLimits = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/dataFederation/{tenantName}/limits',
    tags: ['Data Federation'],
    summary: 'Return All Query Limits for One Federated Database Instance',
    description:
      'Returns query limits for a federated databases instance in the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      tenantName: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdDataFederationTenantNameLimitsLimitName = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/dataFederation/{tenantName}/limits/{limitName}',
    tags: ['Data Federation'],
    summary: 'Return One Federated Database Instance Query Limit for One Project',
    description:
      'Returns the details of one query limit for the specified federated database instance in the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      tenantName: z.string(),
      limitName: z.enum([
        'bytesProcessed.query',
        'bytesProcessed.daily',
        'bytesProcessed.weekly',
        'bytesProcessed.monthly',
      ]),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdDataFederationTenantNameLimitsLimitName = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/groups/{groupId}/dataFederation/{tenantName}/limits/{limitName}',
    tags: ['Data Federation'],
    summary: 'Delete One Query Limit for One Federated Database Instance',
    description: 'Deletes one query limit for one federated database instance.',
    successStatus: 204,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      tenantName: z.string(),
      limitName: z.enum([
        'bytesProcessed.query',
        'bytesProcessed.daily',
        'bytesProcessed.weekly',
        'bytesProcessed.monthly',
      ]),
      envelope: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2GroupsGroupIdDataFederationTenantNameLimitsLimitName = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/groups/{groupId}/dataFederation/{tenantName}/limits/{limitName}',
    tags: ['Data Federation'],
    summary: 'Configure One Query Limit for One Federated Database Instance',
    description: 'Creates or updates one query limit for one federated database instance.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      tenantName: z.string(),
      limitName: z.enum([
        'bytesProcessed.query',
        'bytesProcessed.daily',
        'bytesProcessed.weekly',
        'bytesProcessed.monthly',
      ]),
      envelope: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdDataFederationTenantNameQueryLogsGz = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/dataFederation/{tenantName}/queryLogs.gz',
    tags: ['Data Federation'],
    summary: 'Download Query Logs for One Federated Database Instance',
    description:
      'Downloads the query logs for the specified federated database instance. The API does not support direct calls with the json response schema. You must request a gzip response schema using an accept header of the format: `Accept: application/vnd.atlas.YYYY-MM-DD+gzip`.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      tenantName: z.string(),
      endDate: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [1636481348] })
        .exactOptional(),
      startDate: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [1636466948] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdDatabaseUsers = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/databaseUsers',
    tags: ['Database Users'],
    summary: 'Return All Database Users in One Project',
    description: 'Returns all database users that belong to the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdDatabaseUsers = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/databaseUsers',
    tags: ['Database Users'],
    summary: 'Create One Database User in One Project',
    description:
      'Creates one database user in the specified project. This MongoDB Cloud supports a default limit of 100 and a maximum of 900 database users per project. If you require more than 900 database users on a project, contact Support.',
    successStatus: 201,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdDatabaseUsersDatabaseNameUsername = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/databaseUsers/{databaseName}/{username}',
    tags: ['Database Users'],
    summary: 'Return One Database User from One Project',
    description: 'Returns one database user that belong to the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      databaseName: z.string(),
      username: z
        .string()
        .meta({
          examples: [
            'SCRAM-SHA: dylan or AWS IAM: arn:aws:iam::123456789012:user/sales/enterprise/DylanBloggs or x.509/LDAP: CN=Dylan Bloggs,OU=Enterprise,OU=Sales,DC=Example,DC=COM or OIDC: IdPIdentifier/IdPGroupName',
          ],
        }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdDatabaseUsersDatabaseNameUsername = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/groups/{groupId}/databaseUsers/{databaseName}/{username}',
    tags: ['Database Users'],
    summary: 'Remove One Database User from One Project',
    description: 'Removes one database user from the specified project.',
    successStatus: 204,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      databaseName: z.string(),
      username: z
        .string()
        .meta({
          examples: [
            'SCRAM-SHA: dylan or AWS IAM: arn:aws:iam::123456789012:user/sales/enterprise/DylanBloggs or x.509/LDAP: CN=Dylan Bloggs,OU=Enterprise,OU=Sales,DC=Example,DC=COM or OIDC: IdPIdentifier/IdPGroupName',
          ],
        }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2GroupsGroupIdDatabaseUsersDatabaseNameUsername = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/groups/{groupId}/databaseUsers/{databaseName}/{username}',
    tags: ['Database Users'],
    summary: 'Update One Database User in One Project',
    description: 'Updates one database user that belongs to the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      databaseName: z.string(),
      username: z
        .string()
        .meta({
          examples: [
            'SCRAM-SHA: dylan or AWS IAM: arn:aws:iam::123456789012:user/sales/enterprise/DylanBloggs or x.509/LDAP: CN=Dylan Bloggs,OU=Enterprise,OU=Sales,DC=Example,DC=COM or OIDC: IdPIdentifier/IdPGroupName',
          ],
        }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdDatabaseUsersUsernameCerts = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/databaseUsers/{username}/certs',
    tags: ['X.509 Authentication'],
    summary: 'Return All X.509 Certificates Assigned to One Database User',
    description:
      'Returns all unexpired X.509 certificates for the specified MongoDB user. This MongoDB user belongs to one project. Atlas manages these certificates and the MongoDB user.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      username: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdDatabaseUsersUsernameCerts = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/databaseUsers/{username}/certs',
    tags: ['X.509 Authentication'],
    summary: 'Create One X.509 Certificate for One Database User',
    description:
      'Generates one X.509 certificate for the specified MongoDB user. Atlas manages the            certificate and MongoDB user that belong to one project.\n\n\nTo get MongoDB Cloud to generate a managed certificate for a database user, set `"x509Type" : "MANAGED"` on the desired MongoDB Database User.\n\nIf you are managing your own Certificate Authority (CA) in Self-Managed X.509 mode, you must generate certificates for database users using your own CA.',
    successStatus: 201,
    successDescription: 'This endpoint returns a PEM file with the certificate and private key.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      username: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdDbAccessHistoryClustersClusterName = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/dbAccessHistory/clusters/{clusterName}',
    tags: ['Access Tracking'],
    summary: 'Return Database Access History for One Cluster by Cluster Name',
    description:
      "Returns the access logs of one cluster identified by the cluster's name. Access logs contain a list of authentication requests made against your cluster. You can't use this feature on tenant-tier clusters (M0, M2, M5).",
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      authResult: z.stringbool().exactOptional(),
      end: z.coerce.bigint().pipe(z.int64().min(1199145600000n)).exactOptional(),
      ipAddress: z
        .string()
        .regex(/^((25[0-5]|(2[0-4]|1\d|[1-9]|)\d)(\.(?!$)|$)){4}|([0-9a-f]{1,4}:){7}[0-9a-f]{1,4}$/)
        .exactOptional(),
      nLogs: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0).max(20000),
        )
        .default(20000)
        .exactOptional(),
      start: z.coerce.bigint().pipe(z.int64().min(1199145600000n)).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdDbAccessHistoryProcessesHostname = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/dbAccessHistory/processes/{hostname}',
    tags: ['Access Tracking'],
    summary: 'Return Database Access History for One Cluster by Hostname',
    description:
      "Returns the access logs of one cluster identified by the cluster's hostname. Access logs contain a list of authentication requests made against your clusters. You can't use this feature on tenant-tier clusters (M0, M2, M5).",
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      hostname: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      authResult: z.stringbool().exactOptional(),
      end: z.coerce.bigint().pipe(z.int64().min(1199145600000n)).exactOptional(),
      ipAddress: z
        .string()
        .regex(/^((25[0-5]|(2[0-4]|1\d|[1-9]|)\d)(\.(?!$)|$)){4}|([0-9a-f]{1,4}:){7}[0-9a-f]{1,4}$/)
        .exactOptional(),
      nLogs: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0).max(20000),
        )
        .default(20000)
        .exactOptional(),
      start: z.coerce.bigint().pipe(z.int64().min(1199145600000n)).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdEncryptionAtRest = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/encryptionAtRest',
    tags: ['Encryption at Rest using Customer Key Management'],
    summary:
      'Return One Configuration for Encryption at Rest Using Customer-Managed Keys for One Project',
    description:
      "Returns the configuration for encryption at rest using the keys you manage through your cloud provider. MongoDB Cloud encrypts all storage even if you don't use your own key management.\n\n**LIMITED TO M10 OR GREATER:** MongoDB Cloud limits this feature to dedicated cluster tiers of M10 and greater.",
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2GroupsGroupIdEncryptionAtRest = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/groups/{groupId}/encryptionAtRest',
    tags: ['Encryption at Rest using Customer Key Management'],
    summary: 'Update Encryption at Rest Configuration in One Project',
    description:
      "Updates the configuration for encryption at rest using the keys you manage through your cloud provider. MongoDB Cloud encrypts all storage even if you don't use your own key management. This feature isn't available for `M0` free clusters, `M2`, `M5`, or serverless clusters.\n\n After you configure at least one Encryption at Rest using a Customer Key Management provider for the MongoDB Cloud project, Project Owners can enable Encryption at Rest using Customer Key Management for each MongoDB Cloud cluster for which they require encryption. The Encryption at Rest using Customer Key Management provider doesn't have to match the cluster cloud service provider. MongoDB Cloud doesn't automatically rotate user-managed encryption keys. Defer to your preferred Encryption at Rest using Customer Key Management provider's documentation and guidance for best practices on key rotation. MongoDB Cloud automatically creates a 90-day key rotation alert when you configure Encryption at Rest using Customer Key Management using your Key Management in an MongoDB Cloud project. MongoDB Cloud encrypts all storage whether or not you use your own key management.",
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdEncryptionAtRestCloudProviderPrivateEndpoints = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/encryptionAtRest/{cloudProvider}/privateEndpoints',
    tags: ['Encryption at Rest using Customer Key Management'],
    summary:
      'Return Private Endpoints for Encryption at Rest Using Customer Key Management for One Cloud Provider in One Project',
    description:
      'Returns the private endpoints of the specified cloud provider for encryption at rest using customer key management.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      cloudProvider: z.enum(['AZURE', 'AWS']),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdEncryptionAtRestCloudProviderPrivateEndpoints = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/encryptionAtRest/{cloudProvider}/privateEndpoints',
    tags: ['Encryption at Rest using Customer Key Management'],
    summary:
      'Create One Private Endpoint for Encryption at Rest Using Customer Key Management for One Cloud Provider in One Project',
    description:
      'Creates a private endpoint in the specified region for encryption at rest using customer key management.',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      cloudProvider: z.enum(['AZURE', 'AWS']),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdEncryptionAtRestCloudProviderPrivateEndpointsEndpointId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/encryptionAtRest/{cloudProvider}/privateEndpoints/{endpointId}',
    tags: ['Encryption at Rest using Customer Key Management'],
    summary:
      'Return One Private Endpoint for Encryption at Rest Using Customer Key Management for One Cloud Provider in One Project',
    description:
      'Returns one private endpoint, identified by its ID, for encryption at rest using Customer Key Management.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      cloudProvider: z.enum(['AZURE', 'AWS']),
      endpointId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdEncryptionAtRestCloudProviderPrivateEndpointsEndpointId =
  os
    .route({
      method: 'DELETE',
      path: '/api/atlas/v2/groups/{groupId}/encryptionAtRest/{cloudProvider}/privateEndpoints/{endpointId}',
      tags: ['Encryption at Rest using Customer Key Management'],
      summary:
        'Delete One Private Endpoint for Encryption at Rest Using Customer Key Management for One Cloud Provider from One Project',
      description:
        'Deletes one private endpoint, identified by its ID, for encryption at rest using Customer Key Management.',
      successStatus: 204,
    })
    .input(
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        cloudProvider: z.enum(['AZURE', 'AWS']),
        endpointId: z.string().regex(/^([a-f0-9]{24})$/),
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdEvents = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/events',
    tags: ['Events'],
    summary: 'Return Events from One Project',
    description:
      'Returns events for the specified project. Events identify significant database, billing, or security activities or status changes.\n\nThis resource remains under revision and may change.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      clusterNames: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)),
        )
        .exactOptional(),
      eventType: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(EventTypeForNdsGroupSchema),
        )
        .exactOptional(),
      excludedEventType: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(EventTypeForNdsGroupSchema),
        )
        .exactOptional(),
      includeRaw: z.stringbool().default(false).exactOptional(),
      maxDate: z.iso
        .datetime({ offset: true })
        .meta({
          externalDocs: { description: 'ISO 8601', url: 'https://en.wikipedia.org/wiki/ISO_8601' },
        })
        .exactOptional(),
      minDate: z.iso
        .datetime({ offset: true })
        .meta({
          externalDocs: { description: 'ISO 8601', url: 'https://en.wikipedia.org/wiki/ISO_8601' },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdEventsEventId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/events/{eventId}',
    tags: ['Events'],
    summary: 'Return One Event from One Project',
    description:
      'Returns one event for the specified project. Events identify significant database, billing, or security activities or status changes. Use the Return Events from One Project endpoint to retrieve all events to which the authenticated user has access.\n\nThis resource remains under revision and may change.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      eventId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      includeRaw: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdFlexClusters = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/flexClusters',
    tags: ['Flex Clusters'],
    summary: 'Return All Flex Clusters from One Project',
    description: 'Returns details for all flex clusters in the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdFlexClusters = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/flexClusters',
    tags: ['Flex Clusters'],
    summary: 'Create One Flex Cluster in One Project',
    description: 'Creates one flex cluster in the specified project.',
    successStatus: 201,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdFlexClustersName = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/flexClusters/{name}',
    tags: ['Flex Clusters'],
    summary: 'Return One Flex Cluster from One Project',
    description: 'Returns details for one flex cluster in the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      name: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdFlexClustersName = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/groups/{groupId}/flexClusters/{name}',
    tags: ['Flex Clusters'],
    summary: 'Remove One Flex Cluster from One Project',
    description:
      'Removes one flex cluster from the specified project. The flex cluster must have termination protection disabled in order to be deleted.',
    successStatus: 204,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      name: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2GroupsGroupIdFlexClustersName = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/groups/{groupId}/flexClusters/{name}',
    tags: ['Flex Clusters'],
    summary: 'Update One Flex Cluster in One Project',
    description: 'Updates one flex cluster in the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      name: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdFlexClustersNameBackupDownload = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/flexClusters/{name}/backup/download',
    tags: ['Flex Snapshots'],
    summary: 'Download One Flex Cluster Snapshot',
    description:
      'Requests one snapshot for the specified flex cluster. This resource returns a `snapshotURL` that you can use to download the snapshot. This `snapshotURL` remains active for four hours after you make the request.',
  })
  .input(
    z.object({
      name: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdFlexClustersNameBackupRestoreJobs = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/flexClusters/{name}/backup/restoreJobs',
    tags: ['Flex Restore Jobs'],
    summary: 'Return All Restore Jobs for One Flex Cluster',
    description: 'Returns all restore jobs for one flex cluster from the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      name: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdFlexClustersNameBackupRestoreJobs = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/flexClusters/{name}/backup/restoreJobs',
    tags: ['Flex Restore Jobs'],
    summary: 'Create One Restore Job for One Flex Cluster',
    description: 'Restores one snapshot of one flex cluster from the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      name: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdFlexClustersNameBackupRestoreJobsRestoreJobId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/flexClusters/{name}/backup/restoreJobs/{restoreJobId}',
    tags: ['Flex Restore Jobs'],
    summary: 'Return One Restore Job for One Flex Cluster',
    description: 'Returns one restore job for one flex cluster from the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      name: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      restoreJobId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdFlexClustersNameBackupSnapshots = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/flexClusters/{name}/backup/snapshots',
    tags: ['Flex Snapshots'],
    summary: 'Return All Snapshots for One Flex Cluster',
    description: 'Returns all snapshots of one flex cluster from the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      name: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdFlexClustersNameBackupSnapshotsSnapshotId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/flexClusters/{name}/backup/snapshots/{snapshotId}',
    tags: ['Flex Snapshots'],
    summary: 'Return One Snapshot for One Flex Cluster',
    description: 'Returns one snapshot of one flex cluster from the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      name: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      snapshotId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdFlexClustersTenantUpgrade = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/flexClusters:tenantUpgrade',
    tags: ['Flex Clusters'],
    summary: 'Upgrade One Flex Cluster',
    description: 'Upgrades a flex cluster to a dedicated cluster (M10+) in the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdHostsProcessIdFtsMetrics = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/hosts/{processId}/fts/metrics',
    tags: ['Monitoring and Logs'],
    summary: 'Return All Atlas Search Metric Types for One Process',
    description:
      'Returns all Atlas Search metric types available for one process in the specified project. You must have the Project Read Only or higher role to view the Atlas Search metric types.',
  })
  .input(
    z.object({
      processId: z
        .string()
        .regex(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
        )
        .meta({ examples: ['my.host.name.com:27017'] }),
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdHostsProcessIdFtsMetricsIndexesDatabaseNameCollectionNameIndexNameMeasurements =
  os
    .route({
      method: 'GET',
      path: '/api/atlas/v2/groups/{groupId}/hosts/{processId}/fts/metrics/indexes/{databaseName}/{collectionName}/{indexName}/measurements',
      tags: ['Monitoring and Logs'],
      summary: 'Return Atlas Search Metrics for One Index in One Namespace',
      description:
        'Returns the Atlas Search metrics data series within the provided time range for one namespace and index name on the specified process. You must have the Project Read Only or higher role to view the Atlas Search metric types.',
    })
    .input(
      z.object({
        processId: z
          .string()
          .regex(
            /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
          )
          .meta({ examples: ['my.host.name.com:27017'] }),
        indexName: z.string().meta({ examples: ['myindex'] }),
        databaseName: z.string().meta({ examples: ['mydb'] }),
        collectionName: z.string().meta({ examples: ['mycoll'] }),
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        granularity: z.string().meta({ examples: ['PT1M'] }),
        period: z
          .string()
          .meta({ examples: ['PT10H'] })
          .exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        envelope: z.stringbool().default(false).exactOptional(),
        metrics: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'INDEX_SIZE_ON_DISK',
                  'NUMBER_OF_DELETES',
                  'NUMBER_OF_ERROR_QUERIES',
                  'NUMBER_OF_GETMORE_COMMANDS',
                  'NUMBER_OF_INDEX_FIELDS',
                  'NUMBER_OF_INSERTS',
                  'NUMBER_OF_SUCCESS_QUERIES',
                  'NUMBER_OF_UPDATES',
                  'REPLICATION_LAG',
                  'TOTAL_NUMBER_OF_QUERIES',
                ]),
              )
              .max(10)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
            description:
              'List that contains the measurements that MongoDB Atlas reports for the associated data series.',
          }),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdHostsProcessIdFtsMetricsIndexesDatabaseNameCollectionNameMeasurements =
  os
    .route({
      method: 'GET',
      path: '/api/atlas/v2/groups/{groupId}/hosts/{processId}/fts/metrics/indexes/{databaseName}/{collectionName}/measurements',
      tags: ['Monitoring and Logs'],
      summary: 'Return All Atlas Search Index Metrics for One Namespace',
      description:
        'Returns the Atlas Search index metrics within the specified time range for one namespace in the specified process.',
    })
    .input(
      z.object({
        processId: z
          .string()
          .regex(
            /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
          )
          .meta({ examples: ['my.host.name.com:27017'] }),
        databaseName: z.string().meta({ examples: ['mydb'] }),
        collectionName: z.string().meta({ examples: ['mycoll'] }),
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        granularity: z.string().meta({ examples: ['PT1M'] }),
        period: z
          .string()
          .meta({ examples: ['PT10H'] })
          .exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        envelope: z.stringbool().default(false).exactOptional(),
        metrics: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'INDEX_SIZE_ON_DISK',
                  'NUMBER_OF_DELETES',
                  'NUMBER_OF_ERROR_QUERIES',
                  'NUMBER_OF_GETMORE_COMMANDS',
                  'NUMBER_OF_INDEX_FIELDS',
                  'NUMBER_OF_INSERTS',
                  'NUMBER_OF_SUCCESS_QUERIES',
                  'NUMBER_OF_UPDATES',
                  'REPLICATION_LAG',
                  'TOTAL_NUMBER_OF_QUERIES',
                ]),
              )
              .max(10)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({
            description:
              'List that contains the measurements that MongoDB Atlas reports for the associated data series.',
          }),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdHostsProcessIdFtsMetricsMeasurements = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/hosts/{processId}/fts/metrics/measurements',
    tags: ['Monitoring and Logs'],
    summary: 'Return Atlas Search Hardware and Status Metrics',
    description:
      'Returns the Atlas Search hardware and status data series within the provided time range for one process in the specified project. You must have the Project Read Only or higher role to view the Atlas Search metric types.',
  })
  .input(
    z.object({
      processId: z
        .string()
        .regex(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
        )
        .meta({ examples: ['my.host.name.com:27017'] }),
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      granularity: z.string().meta({ examples: ['PT1M'] }),
      period: z
        .string()
        .meta({ examples: ['PT10H'] })
        .exactOptional(),
      start: z.iso.datetime({ offset: true }).exactOptional(),
      end: z.iso.datetime({ offset: true }).exactOptional(),
      envelope: z.stringbool().default(false).exactOptional(),
      metrics: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(
              z.enum([
                'FTS_DISK_USAGE',
                'FTS_PROCESS_CPU_KERNEL',
                'FTS_PROCESS_CPU_USER',
                'FTS_PROCESS_NORMALIZED_CPU_KERNEL',
                'FTS_PROCESS_NORMALIZED_CPU_USER',
                'FTS_PROCESS_RESIDENT_MEMORY',
                'FTS_PROCESS_SHARED_MEMORY',
                'FTS_PROCESS_VIRTUAL_MEMORY',
                'JVM_CURRENT_MEMORY',
                'JVM_MAX_MEMORY',
                'PAGE_FAULTS',
              ]),
            )
            .max(10)
            .refine((val) => new Set(val).size === val.length),
        )
        .meta({
          description:
            "List that contains the metrics that you want MongoDB Atlas to report for the associated data series. If you don't set this parameter, this resource returns all hardware and status metrics for the associated data series.",
        }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdIntegrations = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/integrations',
    tags: ['Third-Party Integrations'],
    summary: 'Return All Active Third-Party Service Integrations',
    description:
      'Returns the settings that permit integrations with all configured third-party services. These settings apply to all databases managed in one MongoDB Cloud project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdIntegrationsIntegrationType = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/integrations/{integrationType}',
    tags: ['Third-Party Integrations'],
    summary: 'Return One Third-Party Service Integration',
    description:
      'Returns the settings for configuring integration with one third-party service. These settings apply to all databases managed in one MongoDB Cloud project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      integrationType: z.enum([
        'PAGER_DUTY',
        'SLACK',
        'DATADOG',
        'NEW_RELIC',
        'OPS_GENIE',
        'VICTOR_OPS',
        'WEBHOOK',
        'HIP_CHAT',
        'PROMETHEUS',
        'MICROSOFT_TEAMS',
      ]),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdIntegrationsIntegrationType = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/integrations/{integrationType}',
    tags: ['Third-Party Integrations'],
    summary: 'Create One Third-Party Service Integration',
    description:
      'Adds the settings for configuring one third-party service integration. These settings apply to all databases managed in the specified MongoDB Cloud project. Each project can have only one configuration per `{INTEGRATION-TYPE}`.',
  })
  .input(
    z.object({
      integrationType: z.enum([
        'PAGER_DUTY',
        'SLACK',
        'DATADOG',
        'NEW_RELIC',
        'OPS_GENIE',
        'VICTOR_OPS',
        'WEBHOOK',
        'HIP_CHAT',
        'PROMETHEUS',
        'MICROSOFT_TEAMS',
      ]),
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiAtlasV2GroupsGroupIdIntegrationsIntegrationType = os
  .route({
    method: 'PUT',
    path: '/api/atlas/v2/groups/{groupId}/integrations/{integrationType}',
    tags: ['Third-Party Integrations'],
    summary: 'Update One Third-Party Service Integration',
    description:
      'Updates the settings for configuring integration with one third-party service. These settings apply to all databases managed in one MongoDB Cloud project.',
  })
  .input(
    z.object({
      integrationType: z.enum([
        'PAGER_DUTY',
        'SLACK',
        'DATADOG',
        'NEW_RELIC',
        'OPS_GENIE',
        'VICTOR_OPS',
        'WEBHOOK',
        'HIP_CHAT',
        'PROMETHEUS',
        'MICROSOFT_TEAMS',
      ]),
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdIntegrationsIntegrationType = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/groups/{groupId}/integrations/{integrationType}',
    tags: ['Third-Party Integrations'],
    summary: 'Remove One Third-Party Service Integration',
    description:
      "Removes the settings that permit configuring one third-party service integration. These settings apply to all databases managed in one MongoDB Cloud project. If you delete an integration from a project, you remove that integration configuration only for that project. This action doesn't affect any other project or organization's configured `{INTEGRATION-TYPE}` integrations.",
    successStatus: 204,
  })
  .input(
    z.object({
      integrationType: z.enum([
        'PAGER_DUTY',
        'SLACK',
        'DATADOG',
        'NEW_RELIC',
        'OPS_GENIE',
        'VICTOR_OPS',
        'WEBHOOK',
        'HIP_CHAT',
        'PROMETHEUS',
        'MICROSOFT_TEAMS',
      ]),
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdInvites = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/invites',
    tags: ['Projects'],
    summary: 'Return All Invitations in One Project',
    description: 'Returns all pending invitations to the specified project.',
    deprecated: true,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      username: z.email().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdInvites = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/invites',
    tags: ['Projects'],
    summary: 'Create Invitation for One MongoDB Cloud User in One Project',
    description:
      'Invites one MongoDB Cloud user to join the specified project. The MongoDB Cloud user must accept the invitation to access information within the specified project.',
    deprecated: true,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      envelope: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2GroupsGroupIdInvites = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/groups/{groupId}/invites',
    tags: ['Projects'],
    summary: 'Update One Invitation in One Project',
    description:
      'Updates the details of one pending invitation to the specified project. To specify which invitation to update, provide the username of the invited user.',
    deprecated: true,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdInvitesInvitationId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/invites/{invitationId}',
    tags: ['Projects'],
    summary: 'Return One Invitation in One Project by Invitation ID',
    description: 'Returns the details of one pending invitation to the specified project.',
    deprecated: true,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      invitationId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdInvitesInvitationId = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/groups/{groupId}/invites/{invitationId}',
    tags: ['Projects'],
    summary: 'Remove One Invitation from One Project',
    description:
      "Cancels one pending invitation sent to the specified MongoDB Cloud user to join a project. You can't cancel an invitation that the user accepted. Note: deleting a project invitation does not delete an organization invitation even if they were created together.",
    deprecated: true,
    successStatus: 204,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      invitationId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2GroupsGroupIdInvitesInvitationId = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/groups/{groupId}/invites/{invitationId}',
    tags: ['Projects'],
    summary: 'Update One Invitation in One Project by Invitation ID',
    description:
      'Updates the details of one pending invitation to the specified project. To specify which invitation to update, provide the unique identification string for that invitation. Use the Return All Project Invitations endpoint to retrieve IDs for all pending project invitations.',
    deprecated: true,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      invitationId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdIpAddresses = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/ipAddresses',
    tags: ['Projects'],
    summary: 'Return All IP Addresses for One Project',
    description: 'Returns all IP addresses for this project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdLimits = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/limits',
    tags: ['Projects'],
    summary: 'Return All Limits for One Project',
    description: 'Returns all the limits for the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdLimitsLimitName = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/limits/{limitName}',
    tags: ['Projects'],
    summary: 'Return One Limit for One Project',
    description: 'Returns the specified limit for the specified project.',
  })
  .input(
    z.object({
      limitName: z.enum([
        'atlas.project.security.databaseAccess.users',
        'atlas.project.deployment.clusters',
        'atlas.project.deployment.serverlessMTMs',
        'atlas.project.security.databaseAccess.customRoles',
        'atlas.project.security.networkAccess.entries',
        'atlas.project.security.networkAccess.crossRegionEntries',
        'atlas.project.deployment.nodesPerPrivateLinkRegion',
        'dataFederation.bytesProcessed.query',
        'dataFederation.bytesProcessed.daily',
        'dataFederation.bytesProcessed.weekly',
        'dataFederation.bytesProcessed.monthly',
        'atlas.project.deployment.privateServiceConnectionsPerRegionGroup',
        'atlas.project.deployment.privateServiceConnectionsSubnetMask',
      ]),
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdLimitsLimitName = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/groups/{groupId}/limits/{limitName}',
    tags: ['Projects'],
    summary: 'Remove One Project Limit',
    description:
      'Removes the specified project limit. Depending on the limit, Atlas either resets the limit to its default value or removes the limit entirely.',
    successStatus: 204,
  })
  .input(
    z.object({
      limitName: z.enum([
        'atlas.project.security.databaseAccess.users',
        'atlas.project.deployment.clusters',
        'atlas.project.deployment.serverlessMTMs',
        'atlas.project.security.databaseAccess.customRoles',
        'atlas.project.security.networkAccess.entries',
        'atlas.project.security.networkAccess.crossRegionEntries',
        'atlas.project.deployment.nodesPerPrivateLinkRegion',
        'dataFederation.bytesProcessed.query',
        'dataFederation.bytesProcessed.daily',
        'dataFederation.bytesProcessed.weekly',
        'dataFederation.bytesProcessed.monthly',
        'atlas.project.deployment.privateServiceConnectionsPerRegionGroup',
        'atlas.project.deployment.privateServiceConnectionsSubnetMask',
      ]),
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2GroupsGroupIdLimitsLimitName = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/groups/{groupId}/limits/{limitName}',
    tags: ['Projects'],
    summary: 'Set One Project Limit',
    description:
      'Sets the specified project limit. \n\n**NOTE**: Increasing the following configuration limits might lead to slower response times in the MongoDB Cloud UI or increased user management overhead leading to authentication or authorization re-architecture. If possible, we recommend that you create additional projects to gain access to more of these resources for a more sustainable growth pattern.',
  })
  .input(
    z.object({
      limitName: z.enum([
        'atlas.project.security.databaseAccess.users',
        'atlas.project.deployment.clusters',
        'atlas.project.deployment.serverlessMTMs',
        'atlas.project.security.databaseAccess.customRoles',
        'atlas.project.security.networkAccess.entries',
        'atlas.project.security.networkAccess.crossRegionEntries',
        'atlas.project.deployment.nodesPerPrivateLinkRegion',
        'dataFederation.bytesProcessed.query',
        'dataFederation.bytesProcessed.daily',
        'dataFederation.bytesProcessed.weekly',
        'dataFederation.bytesProcessed.monthly',
        'atlas.project.deployment.privateServiceConnectionsPerRegionGroup',
        'atlas.project.deployment.privateServiceConnectionsSubnetMask',
      ]),
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdLiveMigrations = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/liveMigrations',
    tags: ['Cloud Migration Service'],
    summary: 'Create One Migration for One Local Managed Cluster to MongoDB Atlas',
    description:
      'Migrate one cluster that Cloud or Ops Manager manages to MongoDB Atlas.\n\n Please make sure to validate your migration before initiating it.\n\n You can use this API endpoint for push live migrations only. Your API Key must have the Organization Owner role to successfully call this resource.\n\n **NOTE**: Migrating time-series collections is not yet supported on MongoDB 6.0 or higher. Migrations on MongoDB 6.0 or higher will skip any time-series collections on the source cluster.',
    successStatus: 201,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdLiveMigrationsLiveMigrationId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/liveMigrations/{liveMigrationId}',
    tags: ['Cloud Migration Service'],
    summary: 'Return One Migration Job',
    description:
      'Return details of one cluster migration job. Each push live migration job uses one migration host. Your API Key must have the Organization Member role to successfully call this resource.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      liveMigrationId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['6296fb4c7c7aa997cf94e9a8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiAtlasV2GroupsGroupIdLiveMigrationsLiveMigrationIdCutover = os
  .route({
    method: 'PUT',
    path: '/api/atlas/v2/groups/{groupId}/liveMigrations/{liveMigrationId}/cutover',
    tags: ['Cloud Migration Service'],
    summary: 'Cut Over One Migrated Cluster',
    description:
      'Cut over the migrated cluster to MongoDB Atlas. Confirm when the cut over completes. When the cut over completes, MongoDB Atlas completes the live migration process and stops synchronizing with the source cluster. Your API Key must have the Organization Owner role to successfully call this resource.',
    successStatus: 202,
    successDescription: 'Accepted.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      liveMigrationId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['6296fb4c7c7aa997cf94e9a8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdLiveMigrationsValidate = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/liveMigrations/validate',
    tags: ['Cloud Migration Service'],
    summary: 'Validate One Migration Request',
    description:
      'Verifies whether the provided credentials, available disk space, MongoDB versions, and so on meet the requirements of the migration request. If the check passes, the migration can proceed. Your API Key must have the Organization Owner role to successfully call this resource.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdLiveMigrationsValidateValidationId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/liveMigrations/validate/{validationId}',
    tags: ['Cloud Migration Service'],
    summary: 'Return One Migration Validation Job',
    description:
      'Return the status of one migration validation job. Your API Key must have the Organization Owner role to successfully call this resource.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      validationId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['507f1f77bcf86cd799439011'] }),
      envelope: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdLogIntegrations = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/logIntegrations',
    tags: ['Push-Based Log Export'],
    summary: 'Return All Active Log Integrations',
    description:
      'Returns all log integration configurations for the project. Optionally filter by integration type.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      integrationType: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdLogIntegrations = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/logIntegrations',
    tags: ['Push-Based Log Export'],
    summary: 'Create One Log Integration',
    description: 'Creates a new log integration configuration identified by a unique ID.',
    successStatus: 201,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdLogIntegrationsId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/logIntegrations/{id}',
    tags: ['Push-Based Log Export'],
    summary: 'Return One Log Integration',
    description: 'Returns the configuration for one log integration identified by its unique ID.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      id: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiAtlasV2GroupsGroupIdLogIntegrationsId = os
  .route({
    method: 'PUT',
    path: '/api/atlas/v2/groups/{groupId}/logIntegrations/{id}',
    tags: ['Push-Based Log Export'],
    summary: 'Update One Log Integration',
    description: 'Updates the configuration for one log integration identified by its unique ID.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      id: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdLogIntegrationsId = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/groups/{groupId}/logIntegrations/{id}',
    tags: ['Push-Based Log Export'],
    summary: 'Remove One Log Integration',
    description: 'Removes the configuration for one log integration identified by its unique ID.',
    successStatus: 204,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      id: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdMaintenanceWindow = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/maintenanceWindow',
    tags: ['Maintenance Windows'],
    summary: 'Return One Maintenance Window for One Project',
    description:
      "Returns the maintenance window for the specified project. MongoDB Cloud starts those maintenance activities when needed. You can't change your maintenance window until the current maintenance efforts complete. The maintenance procedure that MongoDB Cloud performs requires at least one replica set election during the maintenance window per replica set. Maintenance always begins as close to the scheduled hour as possible, but in-progress cluster updates or unexpected system issues could delay the start time.",
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdMaintenanceWindow = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/groups/{groupId}/maintenanceWindow',
    tags: ['Maintenance Windows'],
    summary: 'Reset One Maintenance Window for One Project',
    description:
      "Resets the maintenance window for the specified project. Urgent maintenance activities such as security patches can't wait for your chosen window. MongoDB Cloud starts those maintenance activities when needed. After you schedule maintenance for your cluster, you can't change your maintenance window until the current maintenance efforts complete. The maintenance procedure that MongoDB Cloud performs requires at least one replica set election during the maintenance window per replica set. Maintenance always begins as close to the scheduled hour as possible, but in-progress cluster updates or unexpected system issues could delay the start time.",
    successStatus: 204,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2GroupsGroupIdMaintenanceWindow = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/groups/{groupId}/maintenanceWindow',
    tags: ['Maintenance Windows'],
    summary: 'Update One Maintenance Window for One Project',
    description:
      "Updates the maintenance window for the specified project. Urgent maintenance activities such as security patches can't wait for your chosen window. MongoDB Cloud starts those maintenance activities when needed. After you schedule maintenance for your cluster, you can't change your maintenance window until the current maintenance efforts complete. The maintenance procedure that MongoDB Cloud performs requires at least one replica set election during the maintenance window per replica set. Maintenance always begins as close to the scheduled hour as possible, but in-progress cluster updates or unexpected system issues could delay the start time. Updating the maintenance window will reset any maintenance deferrals for this project.",
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdMaintenanceWindowAutoDefer = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/maintenanceWindow/autoDefer',
    tags: ['Maintenance Windows'],
    summary: 'Toggle Automatic Deferral of Maintenance for One Project',
    description:
      'Toggles automatic deferral of the maintenance window for the specified project. When automatic deferral is enabled, all maintenance windows are deferred for one week. This endpoint controls the same underlying feature as the `autoDeferOnceEnabled` field in the PATCH `/maintenanceWindow` endpoint. The difference is that this endpoint toggles the current value (switches from enabled to disabled or vice versa), while the `autoDeferOnceEnabled` field allows you to set a specific value. For most use cases, the PATCH endpoint with `autoDeferOnceEnabled` is recommended because it allows setting an explicit value rather than toggling.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdMaintenanceWindowDefer = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/maintenanceWindow/defer',
    tags: ['Maintenance Windows'],
    summary: 'Defer One Maintenance Window for One Project',
    description:
      "Defers the maintenance window for the specified project. Urgent maintenance activities such as security patches can't wait for your chosen window. MongoDB Cloud starts those maintenance activities when needed. After you schedule maintenance for your cluster, you can't change your maintenance window until the current maintenance efforts complete. The maintenance procedure that MongoDB Cloud performs requires at least one replica set election during the maintenance window per replica set. Maintenance always begins as close to the scheduled hour as possible, but in-progress cluster updates or unexpected system issues could delay the start time. You can only defer maintenance within a limited time window before the scheduled maintenance starts; deferral requests made outside of this window return an error.",
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdManagedSlowMs = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/managedSlowMs',
    tags: ['Performance Advisor'],
    summary: 'Return Managed Slow Operation Threshold Status',
    description: 'Get whether the Managed Slow MS feature is enabled.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdManagedSlowMsDisable = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/groups/{groupId}/managedSlowMs/disable',
    tags: ['Performance Advisor'],
    summary: 'Disable Managed Slow Operation Threshold',
    description:
      'Disables the slow operation threshold that MongoDB Cloud calculated for the specified project. The threshold determines which operations the Performance Advisor and Query Profiler considers slow. When enabled, MongoDB Cloud uses the average execution time for operations on your cluster to determine slow-running queries. As a result, the threshold is more pertinent to your cluster workload. The slow operation threshold is enabled by default for dedicated clusters (M10+). When disabled, MongoDB Cloud considers any operation that takes longer than 100 milliseconds to be slow.',
    successStatus: 204,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdManagedSlowMsEnable = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/managedSlowMs/enable',
    tags: ['Performance Advisor'],
    summary: 'Enable Managed Slow Operation Threshold',
    description:
      'Enables MongoDB Cloud to use its slow operation threshold for the specified project. The threshold determines which operations the Performance Advisor and Query Profiler considers slow. When enabled, MongoDB Cloud uses the average execution time for operations on your cluster to determine slow-running queries. As a result, the threshold is more pertinent to your cluster workload. The slow operation threshold is enabled by default for dedicated clusters (M10+). When disabled, MongoDB Cloud considers any operation that takes longer than 100 milliseconds to be slow.',
    successStatus: 204,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdMcpConfigs = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/mcpConfigs',
    tags: ['Remote MCP Configurations'],
    summary: 'Return All MCP Configurations for One Project',
    description: 'Returns all MCP configurations associated with the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdMcpConfigs = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/mcpConfigs',
    tags: ['Remote MCP Configurations'],
    summary: 'Create One MCP Configuration for One Project',
    description:
      'Creates an MCP configuration for the specified project. Returns the configuration ID and ingress credentials.',
    successStatus: 201,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdMcpConfigsMcpConfigId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/mcpConfigs/{mcpConfigId}',
    tags: ['Remote MCP Configurations'],
    summary: 'Return One MCP Configuration for One Project',
    description: 'Returns the MCP configuration with the specified ID for the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      mcpConfigId: z
        .string()
        .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .meta({ examples: ['b9254bc4-d6cc-4325-abf4-fb9d2a9de00a'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdMcpConfigsMcpConfigId = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/groups/{groupId}/mcpConfigs/{mcpConfigId}',
    tags: ['Remote MCP Configurations'],
    summary: 'Delete One MCP Configuration for One Project',
    description: 'Deletes the MCP configuration with the specified ID for the specified project.',
    successStatus: 204,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      mcpConfigId: z
        .string()
        .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .meta({ examples: ['b9254bc4-d6cc-4325-abf4-fb9d2a9de00a'] }),
      cascading: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2GroupsGroupIdMcpConfigsMcpConfigId = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/groups/{groupId}/mcpConfigs/{mcpConfigId}',
    tags: ['Remote MCP Configurations'],
    summary: 'Update One MCP Configuration for One Project',
    description:
      'Updates the specified MCP configuration for the project. Supports partial updates: only provided fields are changed.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      mcpConfigId: z
        .string()
        .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .meta({ examples: ['b9254bc4-d6cc-4325-abf4-fb9d2a9de00a'] }),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdMcpConfigsMcpConfigIdSecrets = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/mcpConfigs/{mcpConfigId}/secrets',
    tags: ['Remote MCP Configurations'],
    summary: 'Return All Secrets for One Project MCP Configuration',
    description:
      'Returns metadata for all secrets on the ingress service account of the specified project-level MCP configuration. Secret values are never returned.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      mcpConfigId: z
        .string()
        .regex(/^[a-fA-F0-9]{24}$/)
        .meta({ examples: ['32b6e34b3d91647adeabc012'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdMcpConfigsMcpConfigIdSecrets = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/mcpConfigs/{mcpConfigId}/secrets',
    tags: ['Remote MCP Configurations'],
    summary: 'Create One Secret for One Project MCP Configuration',
    description:
      'Creates a new secret on the ingress service account of the specified project-level MCP configuration. The plain-text secret value is returned only in this response and is never shown again.',
    successStatus: 201,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      mcpConfigId: z
        .string()
        .regex(/^[a-fA-F0-9]{24}$/)
        .meta({ examples: ['32b6e34b3d91647adeabc012'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdMcpConfigsMcpConfigIdSecretsSecretId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/mcpConfigs/{mcpConfigId}/secrets/{secretId}',
    tags: ['Remote MCP Configurations'],
    summary: 'Return One Secret for One Project MCP Configuration',
    description:
      'Returns metadata for the specified secret on the ingress service account of a project-level MCP configuration. The secret value is never returned.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      mcpConfigId: z
        .string()
        .regex(/^[a-fA-F0-9]{24}$/)
        .meta({ examples: ['32b6e34b3d91647adeabc012'] }),
      secretId: z
        .string()
        .regex(/^[a-fA-F0-9]{24}$/)
        .meta({ examples: ['32b6e34b3d91647adeabc013'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdMcpConfigsMcpConfigIdSecretsSecretId = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/groups/{groupId}/mcpConfigs/{mcpConfigId}/secrets/{secretId}',
    tags: ['Remote MCP Configurations'],
    summary: 'Delete One Secret for One Project MCP Configuration',
    description:
      'Deletes the specified secret from the ingress service account of the specified project-level MCP configuration.',
    successStatus: 204,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      mcpConfigId: z
        .string()
        .regex(/^[a-fA-F0-9]{24}$/)
        .meta({ examples: ['32b6e34b3d91647adeabc012'] }),
      secretId: z
        .string()
        .regex(/^[a-fA-F0-9]{24}$/)
        .meta({ examples: ['32b6e34b3d91647adeabc013'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdMetricIntegrations = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/metricIntegrations',
    tags: ['Metric Integrations'],
    summary: 'Return All Active Metric Integrations',
    description:
      'Returns all metric integration configurations for the project. Optionally filter by integration type and provider type.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      integrationType: z.string().exactOptional(),
      providerType: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdMetricIntegrations = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/metricIntegrations',
    tags: ['Metric Integrations'],
    summary: 'Create One Metric Integration',
    description: 'Creates a new metric integration configuration identified by a unique ID.',
    successStatus: 201,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdMetricIntegrationsMetricIntegrationId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/metricIntegrations/{metricIntegrationId}',
    tags: ['Metric Integrations'],
    summary: 'Return One Metric Integration',
    description:
      'Returns the configuration for one metric integration identified by its unique ID.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      metricIntegrationId: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiAtlasV2GroupsGroupIdMetricIntegrationsMetricIntegrationId = os
  .route({
    method: 'PUT',
    path: '/api/atlas/v2/groups/{groupId}/metricIntegrations/{metricIntegrationId}',
    tags: ['Metric Integrations'],
    summary: 'Update One Metric Integration',
    description:
      'Updates the configuration for one metric integration identified by its unique ID.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      metricIntegrationId: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdMetricIntegrationsMetricIntegrationId = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/groups/{groupId}/metricIntegrations/{metricIntegrationId}',
    tags: ['Metric Integrations'],
    summary: 'Remove One Metric Integration',
    description:
      'Removes the configuration for one metric integration identified by its unique ID.',
    successStatus: 204,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      metricIntegrationId: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdMongoDBVersions = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/mongoDBVersions',
    tags: ['Projects'],
    summary: 'Return All Available MongoDB LTS Versions for Clusters in One Project',
    description:
      'Returns the MongoDB Long Term Support Major Versions available to new clusters in this project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      cloudProvider: z.enum(['AWS', 'AZURE', 'GCP', 'TENANT']).exactOptional(),
      instanceSize: z
        .string()
        .meta({ examples: ['M10'] })
        .exactOptional(),
      defaultStatus: z.literal('DEFAULT').exactOptional(),
      itemsPerPage: z.coerce
        .bigint()
        .pipe(z.int64().min(1n))
        .default(100n)
        .meta({ examples: [100] })
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdMongosTopologies = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/mongosTopologies',
    tags: ['Clusters'],
    summary: 'Return All Dedicated Mongos Topologies for One Project',
    description:
      'Returns the dedicated mongos topologies in the specified project, including topologies staged before their cluster exists.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdMongosTopologies = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/mongosTopologies',
    tags: ['Clusters'],
    summary: 'Add One Dedicated Mongos Topology to One Cluster',
    description:
      'Attaches a dedicated mongos topology to an existing sharded cluster, triggering the transition from colocated to dedicated mongos. When no cluster with the given name exists yet, the topology is staged and adopted when the cluster is created.',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdMongosTopologiesClusterName = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/mongosTopologies/{clusterName}',
    tags: ['Clusters'],
    summary: 'Return One Dedicated Mongos Topology for One Cluster',
    description:
      'Returns the dedicated mongos topology for the specified cluster, or a topology staged before its cluster exists. Only a topology that is dedicated or transitioning to dedicated is returned; a cluster whose mongos are colocated or transitioning back to colocated has no topology resource.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdMongosTopologiesClusterName = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/groups/{groupId}/mongosTopologies/{clusterName}',
    tags: ['Clusters'],
    summary: 'Remove the Dedicated Mongos Topology from One Cluster',
    description:
      'Removes the dedicated mongos topology from the specified cluster, transitioning it back to colocated mongos. This does not delete the cluster.',
    successStatus: 204,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2GroupsGroupIdMongosTopologiesClusterName = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/groups/{groupId}/mongosTopologies/{clusterName}',
    tags: ['Clusters'],
    summary: 'Update the Dedicated Mongos Topology for One Cluster',
    description:
      'Updates the dedicated mongos tier (instance size or region placements) for the specified cluster. Either field may be omitted and keeps its current value.',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdPeers = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/peers',
    tags: ['Network Peering'],
    summary: 'Return All Network Peering Connections in One Project',
    description:
      'Returns details about all network peering connections in the specified project. Network peering allows multiple cloud-hosted applications to securely connect to the same project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      providerName: z.enum(['AWS', 'AZURE', 'GCP']).default('AWS').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdPeers = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/peers',
    tags: ['Network Peering'],
    summary: 'Create One Network Peering Connection',
    description:
      'Creates one new network peering connection in the specified project. Network peering allows multiple cloud-hosted applications to securely connect to the same project. To learn more about considerations and prerequisites, see the Network Peering Documentation.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdPeersPeerId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/peers/{peerId}',
    tags: ['Network Peering'],
    summary: 'Return One Network Peering Connection in One Project',
    description:
      'Returns details about one specified network peering connection in the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      peerId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdPeersPeerId = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/groups/{groupId}/peers/{peerId}',
    tags: ['Network Peering'],
    summary: 'Remove One Network Peering Connection',
    description:
      'Removes one network peering connection in the specified project. If you remove the last network peering connection associated with a project, MongoDB Cloud also removes any AWS security groups from the project IP access list.',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      peerId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2GroupsGroupIdPeersPeerId = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/groups/{groupId}/peers/{peerId}',
    tags: ['Network Peering'],
    summary: 'Update One Network Peering Connection',
    description: 'Updates one specified network peering connection in the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      peerId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdPrivateEndpointCloudProviderEndpointService = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/privateEndpoint/{cloudProvider}/endpointService',
    tags: ['Private Endpoint Services'],
    summary: 'Return All Private Endpoint Services for One Provider',
    description:
      'Returns the name, interfaces, and state of all private endpoint services for the specified cloud service provider. This cloud service provider manages the private endpoint service for the project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      cloudProvider: z.enum(['AWS', 'AZURE', 'GCP']).default('AWS'),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdPrivateEndpointCloudProviderEndpointServiceEndpointServiceId =
  os
    .route({
      method: 'GET',
      path: '/api/atlas/v2/groups/{groupId}/privateEndpoint/{cloudProvider}/endpointService/{endpointServiceId}',
      tags: ['Private Endpoint Services'],
      summary: 'Return One Private Endpoint Service for One Provider',
      description:
        'Returns the name, interfaces, and state of the specified private endpoint service from one project. The cloud service provider hosted this private endpoint service that belongs to the project.',
    })
    .input(
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        cloudProvider: z.enum(['AWS', 'AZURE', 'GCP']).default('AWS'),
        endpointServiceId: z.string().regex(/^([a-f0-9]{24})$/),
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdPrivateEndpointCloudProviderEndpointServiceEndpointServiceId =
  os
    .route({
      method: 'DELETE',
      path: '/api/atlas/v2/groups/{groupId}/privateEndpoint/{cloudProvider}/endpointService/{endpointServiceId}',
      tags: ['Private Endpoint Services'],
      summary: 'Remove One Private Endpoint Service for One Provider',
      description:
        'Removes one private endpoint service from the specified project. This cloud service provider manages the private endpoint service that belongs to the project.',
      successStatus: 204,
    })
    .input(
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        cloudProvider: z.enum(['AWS', 'AZURE', 'GCP']).default('AWS'),
        endpointServiceId: z.string().regex(/^([a-f0-9]{24})$/),
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdPrivateEndpointCloudProviderEndpointServiceEndpointServiceIdEndpoint =
  os
    .route({
      method: 'POST',
      path: '/api/atlas/v2/groups/{groupId}/privateEndpoint/{cloudProvider}/endpointService/{endpointServiceId}/endpoint',
      tags: ['Private Endpoint Services'],
      summary: 'Create One Private Endpoint for One Provider',
      description:
        'Creates one private endpoint for the specified cloud service provider. This cloud service provider manages the private endpoint service, which in turn manages the private endpoints for the project. To learn more about considerations, limitations, and prerequisites, see the MongoDB documentation for setting up a private endpoint.',
    })
    .input(
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        cloudProvider: z.enum(['AWS', 'AZURE', 'GCP']).default('AWS'),
        endpointServiceId: z.string().regex(/^([a-f0-9]{24})$/),
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdPrivateEndpointCloudProviderEndpointServiceEndpointServiceIdEndpointEndpointId =
  os
    .route({
      method: 'GET',
      path: '/api/atlas/v2/groups/{groupId}/privateEndpoint/{cloudProvider}/endpointService/{endpointServiceId}/endpoint/{endpointId}',
      tags: ['Private Endpoint Services'],
      summary: 'Return One Private Endpoint for One Provider',
      description:
        'Returns the connection state of the specified private endpoint. The private endpoint service manages this private endpoint which belongs to one project hosted from one cloud service provider.',
    })
    .input(
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        cloudProvider: z.enum(['AWS', 'AZURE', 'GCP']).default('AWS'),
        endpointId: z
          .string()
          .regex(
            /^vpce-[0-9a-f]{17}|^%2[fF]subscriptions%2[fF][0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}%2[fF]resource[gG]roups%2[fF]([-\w._()]+)%2[fF]providers%2[fF]Microsoft\.Network%2[fF]privateEndpoints%2[fF]([-\w._()]+)/,
          ),
        endpointServiceId: z.string().regex(/^([a-f0-9]{24})$/),
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdPrivateEndpointCloudProviderEndpointServiceEndpointServiceIdEndpointEndpointId =
  os
    .route({
      method: 'DELETE',
      path: '/api/atlas/v2/groups/{groupId}/privateEndpoint/{cloudProvider}/endpointService/{endpointServiceId}/endpoint/{endpointId}',
      tags: ['Private Endpoint Services'],
      summary: 'Remove One Private Endpoint for One Provider',
      description:
        'Removes one private endpoint from the specified project and private endpoint service, as managed by the specified cloud service provider. When the last private endpoint is removed from a given private endpoint service, that private endpoint service is also removed.',
      successStatus: 204,
    })
    .input(
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        cloudProvider: z.enum(['AWS', 'AZURE', 'GCP']).default('AWS'),
        endpointId: z
          .string()
          .regex(
            /^vpce-[0-9a-f]{17}|^%2[fF]subscriptions%2[fF][0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}%2[fF]resource[gG]roups%2[fF]([-\w._()]+)%2[fF]providers%2[fF]Microsoft\.Network%2[fF]privateEndpoints%2[fF]([-\w._()]+)/,
          ),
        endpointServiceId: z.string().regex(/^([a-f0-9]{24})$/),
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdPrivateEndpointEndpointService = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/privateEndpoint/endpointService',
    tags: ['Private Endpoint Services'],
    summary: 'Create One Private Endpoint Service for One Provider',
    description:
      "Creates one private endpoint service for the specified cloud service provider. This cloud service provider manages the private endpoint service for the project. When you create a private endpoint service, MongoDB Cloud creates a network container in the project for the cloud provider for which you create the private endpoint service if one doesn't already exist. To learn more about private endpoint terminology in MongoDB Cloud, see Private Endpoint Concepts.",
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2GroupsGroupIdPrivateEndpointEndpointServiceEndpointServiceId = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/groups/{groupId}/privateEndpoint/endpointService/{endpointServiceId}',
    tags: ['Private Endpoint Services'],
    summary: 'Update One Private Endpoint Service for One Provider',
    description:
      'Updates the specified private endpoint service for the project. The cloud service provider manages the private endpoint service that belongs to the project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      endpointServiceId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdPrivateEndpointRegionalMode = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/privateEndpoint/regionalMode',
    tags: ['Private Endpoint Services'],
    summary: 'Return Regionalized Private Endpoint Status',
    description:
      'Checks whether each region in the specified cloud service provider can create multiple private endpoints per region. The cloud service provider manages the private endpoint for the project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2GroupsGroupIdPrivateEndpointRegionalMode = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/groups/{groupId}/privateEndpoint/regionalMode',
    tags: ['Private Endpoint Services'],
    summary: 'Toggle Regionalized Private Endpoint Status',
    description:
      'Enables or disables the ability to create multiple private endpoints per region in all cloud service providers in one project. The cloud service provider manages the private endpoints for the project. Connection strings to existing multi-region and global sharded clusters change when you enable this setting. You must update your applications to use the new connection strings. This might cause downtime. Once enabled, you cannot create replica sets. To use this resource, all clusters in the deployment must be sharded clusters.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdPrivateEndpointServerlessInstanceInstanceNameEndpoint = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/privateEndpoint/serverless/instance/{instanceName}/endpoint',
    tags: ['Serverless Private Endpoints'],
    summary: 'Return All Private Endpoints for One Serverless Instance',
    description:
      'Returns all private endpoints for one serverless instance. You must have at least the Project Read Only role for the project to successfully call this resource.\n\nThis feature does not work for Flex clusters. To continue using Private Endpoints once Serverless is replaced by Flex, please use a Dedicated cluster instead. This endpoint will be sunset on January 22, 2026.',
    deprecated: true,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      instanceName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdPrivateEndpointServerlessInstanceInstanceNameEndpoint = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/privateEndpoint/serverless/instance/{instanceName}/endpoint',
    tags: ['Serverless Private Endpoints'],
    summary: 'Create One Private Endpoint for One Serverless Instance',
    description:
      "Creates one private endpoint for one serverless instance. \n\n A new endpoint won't be immediately available after creation.  Read the steps in the linked tutorial for detailed guidance.\n\nThis feature does not work for Flex clusters. To continue using Private Endpoints once Serverless is replaced by Flex, please use a Dedicated cluster instead. This endpoint will be sunset on January 22, 2026.",
    deprecated: true,
    successStatus: 201,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      instanceName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdPrivateEndpointServerlessInstanceInstanceNameEndpointEndpointId =
  os
    .route({
      method: 'GET',
      path: '/api/atlas/v2/groups/{groupId}/privateEndpoint/serverless/instance/{instanceName}/endpoint/{endpointId}',
      tags: ['Serverless Private Endpoints'],
      summary: 'Return One Private Endpoint for One Serverless Instance',
      description:
        'Return one private endpoint for one serverless instance. Identify this endpoint using its unique ID. You must have at least the Project Read Only role for the project to successfully call this resource.\n\nThis feature does not work for Flex clusters. To continue using Private Endpoints once Serverless is replaced by Flex, please use a Dedicated cluster instead. This endpoint will be sunset on January 22, 2026.',
      deprecated: true,
    })
    .input(
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        instanceName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        endpointId: z.string().regex(/^([a-f0-9]{24})$/),
        envelope: z.stringbool().default(false).exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdPrivateEndpointServerlessInstanceInstanceNameEndpointEndpointId =
  os
    .route({
      method: 'DELETE',
      path: '/api/atlas/v2/groups/{groupId}/privateEndpoint/serverless/instance/{instanceName}/endpoint/{endpointId}',
      tags: ['Serverless Private Endpoints'],
      summary: 'Remove One Private Endpoint for One Serverless Instance',
      description:
        'Remove one private endpoint from one serverless instance. \n\nThis feature does not work for Flex clusters. To continue using Private Endpoints once Serverless is replaced by Flex, please use a Dedicated cluster instead. This endpoint will be sunset on January 22, 2026.',
      deprecated: true,
      successStatus: 204,
    })
    .input(
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        instanceName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        endpointId: z.string().regex(/^([a-f0-9]{24})$/),
        envelope: z.stringbool().default(false).exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2GroupsGroupIdPrivateEndpointServerlessInstanceInstanceNameEndpointEndpointId =
  os
    .route({
      method: 'PATCH',
      path: '/api/atlas/v2/groups/{groupId}/privateEndpoint/serverless/instance/{instanceName}/endpoint/{endpointId}',
      tags: ['Serverless Private Endpoints'],
      summary: 'Update One Private Endpoint for One Serverless Instance',
      description:
        'Updates one private endpoint for one serverless instance. \n\nThis feature does not work for Flex clusters. To continue using Private Endpoints once Serverless is replaced by Flex, please use a Dedicated cluster instead. This endpoint will be sunset on January 22, 2026.',
      deprecated: true,
    })
    .input(
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        instanceName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
        endpointId: z.string().regex(/^([a-f0-9]{24})$/),
        envelope: z.stringbool().default(false).exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdPrivateIpMode = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/privateIpMode',
    tags: ['Network Peering'],
    summary: 'Verify Connect via Peering-Only Mode for One Project',
    description:
      'Verifies if someone set the specified project to **Connect via Peering Only** mode.',
    deprecated: true,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2GroupsGroupIdPrivateIpMode = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/groups/{groupId}/privateIpMode',
    tags: ['Network Peering'],
    summary: 'Disable Connect via Peering-Only Mode for One Project',
    description: 'Disables Connect via Peering Only mode for the specified project.',
    deprecated: true,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdPrivateNetworkSettingsEndpointIds = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/privateNetworkSettings/endpointIds',
    tags: ['Data Federation'],
    summary:
      'Return All Federated Database Instance and Online Archive Private Endpoints in One Project',
    description:
      'Returns all private endpoints for Federated Database Instances and Online Archives in the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdPrivateNetworkSettingsEndpointIds = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/privateNetworkSettings/endpointIds',
    tags: ['Data Federation'],
    summary:
      'Create One Federated Database Instance and Online Archive Private Endpoint for One Project',
    description:
      "Adds one private endpoint for Federated Database Instances and Online Archives to the specified projects. If the endpoint ID already exists and the associated comment is unchanged, Atlas Data Federation makes no change to the endpoint ID list. If the endpoint ID already exists and the associated comment is changed, Atlas Data Federation updates the comment value only in the endpoint ID list. If the endpoint ID doesn't exist, Atlas Data Federation appends the new endpoint to the list of endpoints in the endpoint ID list. Each region has an associated service name for the various endpoints. For the latest list of supported regions and their service names, see the external documentation.",
    successStatus: 201,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdPrivateNetworkSettingsEndpointIdsEndpointId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/privateNetworkSettings/endpointIds/{endpointId}',
    tags: ['Data Federation'],
    summary:
      'Return One Federated Database Instance and Online Archive Private Endpoint in One Project',
    description:
      'Returns the specified private endpoint for Federated Database Instances or Online Archives in the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      endpointId: z.string().regex(/^vpce-[0-9a-f]{17}$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdPrivateNetworkSettingsEndpointIdsEndpointId = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/groups/{groupId}/privateNetworkSettings/endpointIds/{endpointId}',
    tags: ['Data Federation'],
    summary:
      'Remove One Federated Database Instance and Online Archive Private Endpoint from One Project',
    description:
      'Removes one private endpoint for Federated Database Instances and Online Archives in the specified project.',
    successStatus: 204,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      endpointId: z.string().regex(/^vpce-[0-9a-f]{17}$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdProcesses = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/processes',
    tags: ['Monitoring and Logs'],
    summary: 'Return All MongoDB Processes in One Project',
    description:
      'Returns details of all processes for the specified project. A MongoDB process can be either a `mongod` or `mongos`.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdProcessesProcessId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/processes/{processId}',
    tags: ['Monitoring and Logs'],
    summary: 'Return One MongoDB Process by ID',
    description: 'Returns the processes for the specified host for the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      processId: z
        .string()
        .regex(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
        )
        .meta({ examples: ['mongodb.example.com:27017'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdProcessesProcessIdDatabaseNameCollectionNameCollStatsMeasurements =
  os
    .route({
      method: 'GET',
      path: '/api/atlas/v2/groups/{groupId}/processes/{processId}/{databaseName}/{collectionName}/collStats/measurements',
      tags: ['Collection Level Metrics'],
      summary: 'Return Host-Level Query Latency',
      description:
        'Get a list of the Coll Stats Latency process-level measurements for the given namespace.',
    })
    .input(
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        processId: z
          .string()
          .regex(
            /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
          )
          .meta({ examples: ['my.host.name.com:27017'] }),
        databaseName: z.string().meta({ examples: ['mydb'] }),
        collectionName: z.string().meta({ examples: ['mycoll'] }),
        envelope: z.stringbool().default(false).exactOptional(),
        metrics: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z
                  .enum([
                    'READS_OPS',
                    'READS_LATENCY',
                    'AVERAGE_READS_LATENCY',
                    'READS_P50_VALUE',
                    'READS_P95_VALUE',
                    'READS_P99_VALUE',
                    'WRITES_OPS',
                    'WRITES_LATENCY',
                    'AVERAGE_WRITES_LATENCY',
                    'WRITES_P50_VALUE',
                    'WRITES_P95_VALUE',
                    'WRITES_P99_VALUE',
                    'COMMANDS_OPS',
                    'COMMANDS_LATENCY',
                    'AVERAGE_COMMANDS_LATENCY',
                    'COMMANDS_P50_VALUE',
                    'COMMANDS_P95_VALUE',
                    'COMMANDS_P99_VALUE',
                    'TOTAL_OPS',
                    'TOTAL_LATENCY',
                    'AVERAGE_TOTAL_OPS_LATENCY',
                    'TOTAL_OPS_P50_VALUE',
                    'TOTAL_OPS_P95_VALUE',
                    'TOTAL_OPS_P99_VALUE',
                  ])
                  .meta({ description: 'Metric requested for the given process' }),
              )
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        period: z
          .string()
          .meta({ examples: ['PT10H'] })
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdProcessesProcessIdCollStatsNamespaces = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/processes/{processId}/collStats/namespaces',
    tags: ['Collection Level Metrics'],
    summary: 'Return Ranked Namespaces from One Host',
    description:
      'Return the subset of namespaces from the given process ranked by highest total execution time (descending) within the given time window.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      processId: z
        .string()
        .regex(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
        )
        .meta({ examples: ['my.host.name.com:27017'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      start: z.iso.datetime({ offset: true }).exactOptional(),
      end: z.iso.datetime({ offset: true }).exactOptional(),
      period: z
        .string()
        .meta({ examples: ['PT10H'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdProcessesProcessIdDatabases = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/processes/{processId}/databases',
    tags: ['Monitoring and Logs'],
    summary: 'Return Available Databases for One MongoDB Process',
    description:
      'Returns the list of databases running on the specified host for the specified project. `M0` free clusters, `M2`, `M5`, serverless, and Flex clusters have some operational limits. The MongoDB Cloud process must be a `mongod`.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      processId: z
        .string()
        .regex(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
        )
        .meta({ examples: ['mongodb.example.com:27017'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdProcessesProcessIdDatabasesDatabaseName = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/processes/{processId}/databases/{databaseName}',
    tags: ['Monitoring and Logs'],
    summary: 'Return One Database for One MongoDB Process',
    description: 'Returns one database running on the specified host for the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      databaseName: z.string(),
      processId: z
        .string()
        .regex(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
        )
        .meta({ examples: ['mongodb.example.com:27017'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdProcessesProcessIdDatabasesDatabaseNameMeasurements = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/processes/{processId}/databases/{databaseName}/measurements',
    tags: ['Monitoring and Logs'],
    summary: 'Return Measurements for One Database in One MongoDB Process',
    description:
      "Returns the measurements of one database for the specified host for the specified project. Returns the database's on-disk storage space based on the MongoDB `dbStats` command output. To calculate some metric series, Atlas takes the rate between every two adjacent points. For these metric series, the first data point has a null value because Atlas can't calculate a rate for the first data point given the query time range. Atlas retrieves database metrics every 20 minutes but reduces frequency when necessary to optimize database performance.",
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      databaseName: z.string(),
      processId: z
        .string()
        .regex(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
        )
        .meta({ examples: ['mongodb.example.com:27017'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      m: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(
              z
                .enum([
                  'DATABASE_AVERAGE_OBJECT_SIZE',
                  'DATABASE_COLLECTION_COUNT',
                  'DATABASE_DATA_SIZE',
                  'DATABASE_STORAGE_SIZE',
                  'DATABASE_INDEX_SIZE',
                  'DATABASE_INDEX_COUNT',
                  'DATABASE_EXTENT_COUNT',
                  'DATABASE_OBJECT_COUNT',
                  'DATABASE_VIEW_COUNT',
                ])
                .meta({ description: 'One measurement requested for this MongoDB process.' }),
            )
            .min(1)
            .max(10)
            .refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      granularity: z.string().meta({ examples: ['PT1M'] }),
      period: z
        .string()
        .meta({ examples: ['PT10H'] })
        .exactOptional(),
      start: z.iso.datetime({ offset: true }).exactOptional(),
      end: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdProcessesProcessIdDisks = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/processes/{processId}/disks',
    tags: ['Monitoring and Logs'],
    summary: 'Return Available Disks for One MongoDB Process',
    description:
      'Returns the list of disks or partitions for the specified host for the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      processId: z
        .string()
        .regex(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
        )
        .meta({ examples: ['mongodb.example.com:27017'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdProcessesProcessIdDisksPartitionName = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/processes/{processId}/disks/{partitionName}',
    tags: ['Monitoring and Logs'],
    summary: 'Return Measurements for One Disk',
    description:
      'Returns measurement details for one disk or partition for the specified host for the specified project.',
  })
  .input(
    z.object({
      partitionName: z.string(),
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      processId: z
        .string()
        .regex(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
        )
        .meta({ examples: ['mongodb.example.com:27017'] }),
      envelope: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdProcessesProcessIdDisksPartitionNameMeasurements = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/processes/{processId}/disks/{partitionName}/measurements',
    tags: ['Monitoring and Logs'],
    summary: 'Return Measurements of One Disk for One MongoDB Process',
    description:
      'Returns the measurements of one disk or partition for the specified host for the specified project. Returned value can be one of the following:\n- Throughput of I/O operations for the disk partition used for the MongoDB process\n- Percentage of time during which requests the partition issued and serviced\n- Latency per operation type of the disk partition used for the MongoDB process\n- Amount of free and used disk space on the disk partition used for the MongoDB process.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      partitionName: z.string(),
      processId: z
        .string()
        .regex(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
        )
        .meta({ examples: ['mongodb.example.com:27017'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      m: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(
              z
                .enum([
                  'DISK_PARTITION_IOPS_READ',
                  'MAX_DISK_PARTITION_IOPS_READ',
                  'DISK_PARTITION_IOPS_WRITE',
                  'MAX_DISK_PARTITION_IOPS_WRITE',
                  'DISK_PARTITION_IOPS_TOTAL',
                  'MAX_DISK_PARTITION_IOPS_TOTAL',
                  'DISK_PARTITION_LATENCY_READ',
                  'MAX_DISK_PARTITION_LATENCY_READ',
                  'DISK_PARTITION_LATENCY_WRITE',
                  'MAX_DISK_PARTITION_LATENCY_WRITE',
                  'DISK_PARTITION_SPACE_FREE',
                  'MAX_DISK_PARTITION_SPACE_FREE',
                  'DISK_PARTITION_SPACE_USED',
                  'MAX_DISK_PARTITION_SPACE_USED',
                  'DISK_PARTITION_SPACE_PERCENT_FREE',
                  'MAX_DISK_PARTITION_SPACE_PERCENT_FREE',
                  'DISK_PARTITION_SPACE_PERCENT_USED',
                  'MAX_DISK_PARTITION_SPACE_PERCENT_USED',
                  'DISK_PARTITION_THROUGHPUT_READ',
                  'DISK_PARTITION_THROUGHPUT_WRITE',
                  'DISK_QUEUE_DEPTH',
                ])
                .meta({ description: 'One measurement requested for this MongoDB process.' }),
            )
            .min(1)
            .max(10)
            .refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      granularity: z.string().meta({ examples: ['PT1M'] }),
      period: z
        .string()
        .meta({ examples: ['PT10H'] })
        .exactOptional(),
      start: z.iso.datetime({ offset: true }).exactOptional(),
      end: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdProcessesProcessIdMeasurements = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/processes/{processId}/measurements',
    tags: ['Monitoring and Logs'],
    summary: 'Return Measurements for One MongoDB Process',
    description:
      'Returns disk, partition, or host measurements per process for the specified host for the specified project. Returned value can be one of the following:\n- Throughput of I/O operations for the disk partition used for the MongoDB process\n- Percentage of time during which requests the partition issued and serviced\n- Latency per operation type of the disk partition used for the MongoDB process\n- Amount of free and used disk space on the disk partition used for the MongoDB process\n- Measurements for the host, such as CPU usage or number of I/O operations.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      processId: z
        .string()
        .regex(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
        )
        .meta({ examples: ['mongodb.example.com:27017'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      m: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(
              z
                .enum([
                  'ASSERT_MSG',
                  'ASSERT_REGULAR',
                  'ASSERT_USER',
                  'ASSERT_WARNING',
                  'BACKGROUND_FLUSH_AVG',
                  'CACHE_BYTES_READ_INTO',
                  'CACHE_BYTES_WRITTEN_FROM',
                  'CACHE_DIRTY_BYTES',
                  'CACHE_USED_BYTES',
                  'CACHE_FILL_RATIO',
                  'DIRTY_FILL_RATIO',
                  'COMPUTED_MEMORY',
                  'CONNECTIONS',
                  'CURSORS_TOTAL_OPEN',
                  'CURSORS_TOTAL_TIMED_OUT',
                  'DB_DATA_SIZE_TOTAL',
                  'DB_STORAGE_TOTAL',
                  'DOCUMENT_METRICS_DELETED',
                  'DOCUMENT_METRICS_INSERTED',
                  'DOCUMENT_METRICS_RETURNED',
                  'DOCUMENT_METRICS_UPDATED',
                  'EXTRA_INFO_PAGE_FAULTS',
                  'FTS_DISK_UTILIZATION',
                  'FTS_MEMORY_MAPPED',
                  'FTS_MEMORY_RESIDENT',
                  'FTS_MEMORY_VIRTUAL',
                  'FTS_PROCESS_CPU_KERNEL',
                  'FTS_PROCESS_CPU_USER',
                  'FTS_PROCESS_NORMALIZED_CPU_KERNEL',
                  'FTS_PROCESS_NORMALIZED_CPU_USER',
                  'GLOBAL_ACCESSES_NOT_IN_MEMORY',
                  'GLOBAL_LOCK_CURRENT_QUEUE_READERS',
                  'GLOBAL_LOCK_CURRENT_QUEUE_TOTAL',
                  'GLOBAL_LOCK_CURRENT_QUEUE_WRITERS',
                  'GLOBAL_PAGE_FAULT_EXCEPTIONS_THROWN',
                  'INDEX_COUNTERS_BTREE_ACCESSES',
                  'INDEX_COUNTERS_BTREE_HITS',
                  'INDEX_COUNTERS_BTREE_MISS_RATIO',
                  'INDEX_COUNTERS_BTREE_MISSES',
                  'JOURNALING_COMMITS_IN_WRITE_LOCK',
                  'JOURNALING_MB',
                  'JOURNALING_WRITE_DATA_FILES_MB',
                  'MAX_PROCESS_CPU_CHILDREN_KERNEL',
                  'MAX_PROCESS_CPU_CHILDREN_USER',
                  'MAX_PROCESS_CPU_KERNEL',
                  'MAX_PROCESS_CPU_USER',
                  'MAX_PROCESS_NORMALIZED_CPU_CHILDREN_KERNEL',
                  'MAX_PROCESS_NORMALIZED_CPU_CHILDREN_USER',
                  'MAX_PROCESS_NORMALIZED_CPU_KERNEL',
                  'MAX_PROCESS_NORMALIZED_CPU_USER',
                  'MAX_SWAP_USAGE_FREE',
                  'MAX_SWAP_USAGE_USED',
                  'MAX_SYSTEM_CPU_GUEST',
                  'MAX_SYSTEM_CPU_IOWAIT',
                  'MAX_SYSTEM_CPU_IRQ',
                  'MAX_SYSTEM_CPU_KERNEL',
                  'MAX_SYSTEM_CPU_SOFTIRQ',
                  'MAX_SYSTEM_CPU_STEAL',
                  'MAX_SYSTEM_CPU_USER',
                  'MAX_SYSTEM_MEMORY_AVAILABLE',
                  'MAX_SYSTEM_MEMORY_FREE',
                  'MAX_SYSTEM_MEMORY_USED',
                  'MAX_SYSTEM_NETWORK_IN',
                  'MAX_SYSTEM_NETWORK_OUT',
                  'MAX_SYSTEM_NORMALIZED_CPU_GUEST',
                  'MAX_SYSTEM_NORMALIZED_CPU_IOWAIT',
                  'MAX_SYSTEM_NORMALIZED_CPU_IRQ',
                  'MAX_SYSTEM_NORMALIZED_CPU_KERNEL',
                  'MAX_SYSTEM_NORMALIZED_CPU_NICE',
                  'MAX_SYSTEM_NORMALIZED_CPU_SOFTIRQ',
                  'MAX_SYSTEM_NORMALIZED_CPU_STEAL',
                  'MAX_SYSTEM_NORMALIZED_CPU_USER',
                  'MEMORY_MAPPED',
                  'MEMORY_RESIDENT',
                  'MEMORY_VIRTUAL',
                  'NETWORK_BYTES_IN',
                  'NETWORK_BYTES_OUT',
                  'NETWORK_NUM_REQUESTS',
                  'OP_EXECUTION_TIME_COMMANDS',
                  'OP_EXECUTION_TIME_READS',
                  'OP_EXECUTION_TIME_WRITES',
                  'OPCOUNTER_CMD',
                  'OPCOUNTER_DELETE',
                  'OPCOUNTER_TTL_DELETED',
                  'OPCOUNTER_GETMORE',
                  'OPCOUNTER_INSERT',
                  'OPCOUNTER_QUERY',
                  'OPCOUNTER_REPL_CMD',
                  'OPCOUNTER_REPL_DELETE',
                  'OPCOUNTER_REPL_INSERT',
                  'OPCOUNTER_REPL_UPDATE',
                  'OPCOUNTER_UPDATE',
                  'OPERATIONS_SCAN_AND_ORDER',
                  'OPERATIONS_QUERIES_KILLED',
                  'OPLOG_MASTER_LAG_TIME_DIFF',
                  'OPLOG_MASTER_TIME',
                  'OPLOG_RATE_GB_PER_HOUR',
                  'OPLOG_SLAVE_LAG_MASTER_TIME',
                  'OPLOG_REPLICATION_LAG_TIME',
                  'PROCESS_CPU_CHILDREN_KERNEL',
                  'PROCESS_CPU_CHILDREN_USER',
                  'PROCESS_CPU_KERNEL',
                  'PROCESS_CPU_USER',
                  'PROCESS_NORMALIZED_CPU_CHILDREN_KERNEL',
                  'PROCESS_NORMALIZED_CPU_CHILDREN_USER',
                  'PROCESS_NORMALIZED_CPU_KERNEL',
                  'PROCESS_NORMALIZED_CPU_USER',
                  'QUERY_EXECUTOR_SCANNED',
                  'QUERY_EXECUTOR_SCANNED_OBJECTS',
                  'QUERY_TARGETING_SCANNED_OBJECTS_PER_RETURNED',
                  'QUERY_TARGETING_SCANNED_PER_RETURNED',
                  'RESTARTS_IN_LAST_HOUR',
                  'SWAP_USAGE_FREE',
                  'SWAP_USAGE_USED',
                  'SYSTEM_CPU_GUEST',
                  'SYSTEM_CPU_IOWAIT',
                  'SYSTEM_CPU_IRQ',
                  'SYSTEM_CPU_KERNEL',
                  'SYSTEM_CPU_NICE',
                  'SYSTEM_CPU_SOFTIRQ',
                  'SYSTEM_CPU_STEAL',
                  'SYSTEM_CPU_USER',
                  'SYSTEM_MEMORY_AVAILABLE',
                  'SYSTEM_MEMORY_FREE',
                  'SYSTEM_MEMORY_USED',
                  'SYSTEM_NETWORK_IN',
                  'SYSTEM_NETWORK_OUT',
                  'SYSTEM_NORMALIZED_CPU_GUEST',
                  'SYSTEM_NORMALIZED_CPU_IOWAIT',
                  'SYSTEM_NORMALIZED_CPU_IRQ',
                  'SYSTEM_NORMALIZED_CPU_KERNEL',
                  'SYSTEM_NORMALIZED_CPU_NICE',
                  'SYSTEM_NORMALIZED_CPU_SOFTIRQ',
                  'SYSTEM_NORMALIZED_CPU_STEAL',
                  'SYSTEM_NORMALIZED_CPU_USER',
                  'TICKETS_AVAILABLE_READS',
                  'TICKETS_AVAILABLE_WRITE',
                  'OPERATION_THROTTLING_REJECTED_OPERATIONS',
                  'QUERY_SPILL_TO_DISK_DURING_SORT',
                  'STORAGE_READ_IOPS',
                  'STORAGE_WRITE_IOPS',
                  'STORAGE_READ_LATENCY',
                  'STORAGE_WRITE_LATENCY',
                  'STORAGE_BYTES_READ',
                  'STORAGE_BYTES_WRITTEN',
                  'STORAGE_THROUGHPUT_UTILIZATION',
                  'STORAGE_SPACE_USED',
                  'STORAGE_SPACE_FREE',
                  'STORAGE_SPACE_PERCENT_FREE',
                  'STORAGE_SPACE_PERCENT_USED',
                  'CATALOG_ACTIVE_COLLECTIONS_AND_INDEXES',
                  'QUERY_SPILL_FILE_SPILLED_SIZE',
                  'AVG_MAJORITY_WRITE_CONCERN_WRITE_TIME',
                  'TRANSACTIONS_CURRENT_ACTIVE',
                  'TRANSACTIONS_CURRENT_INACTIVE',
                  'TRANSACTIONS_CURRENT_OPEN',
                  'TRANSACTIONS_ABORTED',
                  'TRANSACTIONS_COMMITTED',
                  'TRANSACTIONS_STARTED',
                  'CACHE_PRESSURE_PERCENTAGE',
                  'INGRESS_QUEUE_WAIT_TIME',
                  'CONNECTION_RATE_LIMITING_OFFERED_CONNECTIONS',
                  'CONNECTION_RATE_LIMITING_SUCCESSFUL_CONNECTIONS',
                  'CONNECTION_RATE_LIMITING_REJECTED_CONNECTIONS',
                  'CONNECTION_RATE_LIMITING_INTERRUPTED_IN_QUEUE',
                  'CONNECTION_RATE_LIMITING_AVERAGE_TIME_QUEUED',
                  'OPERATION_RATE_LIMITING_OFFERED_OPERATIONS',
                  'OPERATION_RATE_LIMITING_SUCCESSFUL_OPERATIONS',
                  'OPERATION_RATE_LIMITING_REJECTED_OPERATIONS',
                  'OPERATION_RATE_LIMITING_QUEUED_OPERATIONS',
                  'OPERATION_RATE_LIMITING_CURRENT_QUEUE_DEPTH',
                  'OPERATION_RATE_LIMITING_QUEUE_TIME_AVG',
                ])
                .meta({ description: 'One measurement requested for this MongoDB process.' }),
            )
            .min(1)
            .max(10)
            .refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      period: z
        .string()
        .meta({ examples: ['PT10H'] })
        .exactOptional(),
      granularity: z.string().meta({ examples: ['PT1M'] }),
      start: z.iso.datetime({ offset: true }).exactOptional(),
      end: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdProcessesProcessIdPerformanceAdvisorNamespaces = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/processes/{processId}/performanceAdvisor/namespaces',
    tags: ['Performance Advisor'],
    summary: 'Return All Namespaces for One Host',
    description:
      "Returns up to 20 namespaces for collections experiencing slow queries on the specified host. If you specify a secondary member of a replica set that hasn't received any database read operations, the endpoint doesn't return any namespaces.",
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      processId: z
        .string()
        .regex(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
        ),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      duration: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      since: z.coerce.bigint().pipe(z.int64().min(1199145600000n)).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdProcessesProcessIdPerformanceAdvisorSlowQueryLogs = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/processes/{processId}/performanceAdvisor/slowQueryLogs',
    tags: ['Performance Advisor'],
    summary: 'Return Slow Queries',
    description:
      'Returns log lines for slow queries that the Performance Advisor and Query Profiler identified. The Performance Advisor monitors queries that MongoDB considers slow and suggests new indexes to improve query performance. MongoDB Cloud bases the threshold for slow queries on the average time of operations on your cluster. This enables workload-relevant recommendations.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      processId: z
        .string()
        .regex(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
        ),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      duration: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      namespaces: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      nLogs: z.coerce.bigint().pipe(z.int64().min(0n).max(20000n)).default(20000n).exactOptional(),
      since: z.coerce.bigint().pipe(z.int64().min(1199145600000n)).exactOptional(),
      includeMetrics: z.stringbool().default(false).exactOptional(),
      includeReplicaState: z.stringbool().default(false).exactOptional(),
      includeOpType: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdProcessesProcessIdPerformanceAdvisorSuggestedIndexes = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/processes/{processId}/performanceAdvisor/suggestedIndexes',
    tags: ['Performance Advisor'],
    summary: 'Return All Suggested Indexes',
    description:
      'Returns the indexes that the Performance Advisor suggests. The Performance Advisor monitors queries that MongoDB considers slow and suggests new indexes to improve query performance.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      processId: z
        .string()
        .regex(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}|([0-9a-f]{1,4}\:){7}([0-9a-f]{1,4})|(([a-z0-9]+\.){1,10}[a-z]+)?(\:[0-9]{4,5})$/,
        ),
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      duration: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      namespaces: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      nExamples: z.coerce.bigint().pipe(z.int64()).default(5n).exactOptional(),
      nIndexes: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      since: z.coerce.bigint().pipe(z.int64().min(1199145600000n)).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdPushBasedLogExport = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/pushBasedLogExport',
    tags: ['Push-Based Log Export'],
    summary: 'Return One Push-Based Log Export Configuration in One Project',
    description:
      'Fetches the current project level settings for the push-based log export feature.',
    deprecated: true,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdPushBasedLogExport = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/pushBasedLogExport',
    tags: ['Push-Based Log Export'],
    summary: 'Create One Push-Based Log Export Configuration in One Project',
    description: 'Configures the project level settings for the push-based log export feature.',
    deprecated: true,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdPushBasedLogExport = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/groups/{groupId}/pushBasedLogExport',
    tags: ['Push-Based Log Export'],
    summary: 'Disable Push-Based Log Export for One Project',
    description:
      'Disables the push-based log export feature by resetting the project level settings to its default configuration.',
    deprecated: true,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2GroupsGroupIdPushBasedLogExport = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/groups/{groupId}/pushBasedLogExport',
    tags: ['Push-Based Log Export'],
    summary: 'Update One Push-Based Log Export Configuration in One Project',
    description: 'Updates the project level settings for the push-based log export feature.',
    deprecated: true,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdSampleDatasetLoadName = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/sampleDatasetLoad/{name}',
    tags: ['Clusters'],
    summary: 'Load Sample Dataset into One Cluster',
    description: 'Requests loading the MongoDB sample dataset into the specified cluster.',
    successStatus: 201,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      name: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdSampleDatasetLoadSampleDatasetId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/sampleDatasetLoad/{sampleDatasetId}',
    tags: ['Clusters'],
    summary: 'Return Status of Sample Dataset Load for One Cluster',
    description: 'Checks the progress of loading the sample dataset into one cluster.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      sampleDatasetId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdSandboxSandboxConfigIdGenerateClusterDescription = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/sandbox/{sandboxConfigId}:generateClusterDescription',
    tags: ['Sandbox'],
    summary: 'Return Cluster Description from Sandbox Template Configuration',
    description:
      'Return cluster description from sandbox template configuration for M0 and M10 clusters only. Results from this endpoint can be put directly into the /clusters endpoint. View https://www.mongodb.com/docs/api/doc/atlas-admin-api-v2/operation/operation-creategroupcluster for more information. For Flex clusters, please visit https://www.mongodb.com/docs/api/doc/atlas-admin-api-v2/operation/operation-creategroupflexcluster for an example.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      sandboxConfigId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['507f1f77bcf86cd799439011'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdServerless = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/serverless',
    tags: ['Serverless Instances'],
    summary: 'Return All Serverless Instances in One Project',
    description:
      'Returns details for all serverless instances in the specified project.\n\nThis endpoint also lists Flex clusters that were created using the [Create Serverless Instance](https://www.mongodb.com/docs/atlas/reference/api-resources-spec/v2/#tag/Serverless-Instances/operation/createServerlessInstance) endpoint or former Serverless instances that have been migrated to Flex clusters, until January 15, 2026 after which this endpoint will begin returning an empty list. The endpoint will be removed entirely on January 15, 2027. Continuous backups are not supported and `serverlessContinuousBackupEnabled` will not take effect on these clusters. Please use the List Flex Clusters endpoint instead.',
    deprecated: true,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdServerlessClusterNamePerformanceAdvisorAutoIndexing = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/serverless/{clusterName}/performanceAdvisor/autoIndexing',
    tags: ['Performance Advisor'],
    summary: 'Return Serverless Auto-Indexing Status',
    description:
      'Get whether the Serverless Auto Indexing feature is enabled. This endpoint returns a value for Flex clusters that were created with the Create Serverless Instance endpoint or Flex clusters that were migrated from Serverless instances. However, the value returned is not indicative of the Auto Indexing state as Auto Indexing is unavailable for Flex clusters. This endpoint will be sunset on January 22, 2026.',
    deprecated: true,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdServerlessClusterNamePerformanceAdvisorAutoIndexing = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/serverless/{clusterName}/performanceAdvisor/autoIndexing',
    tags: ['Performance Advisor'],
    summary: 'Set Serverless Auto-Indexing Status',
    description:
      'Set whether the Serverless Auto Indexing feature is enabled. This endpoint sets a value for Flex clusters that were created with the Create Serverless Instance endpoint or Flex clusters that were migrated from Serverless instances. However, the value returned is not indicative of the Auto Indexing state as Auto Indexing is unavailable for Flex clusters. This endpoint will be sunset on January 22, 2026.',
    deprecated: true,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clusterName: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      enable: z.stringbool(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdServerlessName = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/serverless/{name}',
    tags: ['Serverless Instances'],
    summary: 'Return One Serverless Instance from One Project',
    description:
      'Returns details for one serverless instance in the specified project.\n\nThis API can also be used on Flex clusters that were created with the [Create Serverless Instance](https://www.mongodb.com/docs/atlas/reference/api-resources-spec/v2/#tag/Serverless-Instances/operation/createServerlessInstance) endpoint or Flex clusters that were migrated from Serverless instances. Continuous backups are not supported and `serverlessContinuousBackupEnabled` will not take effect on these clusters. This endpoint will be sunset on January 15, 2027. Please use the Get Flex Cluster endpoint instead.',
    deprecated: true,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      name: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdServiceAccounts = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/serviceAccounts',
    tags: ['Service Accounts'],
    summary: 'Return All Project Service Accounts',
    description:
      'Returns all Service Accounts for the specified Project. By default, system-managed Service Accounts are excluded. Set `includeSystemManaged=true` to include them.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      envelope: z.stringbool().default(false).exactOptional(),
      includeSystemManaged: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdServiceAccounts = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/serviceAccounts',
    tags: ['Service Accounts'],
    summary: 'Create One Project Service Account',
    description:
      'Creates one Service Account for the specified Project. The Service Account will automatically be added as an Organization Member to the Organization that the specified Project is a part of.',
    successStatus: 201,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdServiceAccountsClientId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/serviceAccounts/{clientId}',
    tags: ['Service Accounts'],
    summary: 'Return One Project Service Account',
    description: 'Returns one Service Account in the specified Project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clientId: z
        .string()
        .regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)
        .meta({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdServiceAccountsClientId = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/groups/{groupId}/serviceAccounts/{clientId}',
    tags: ['Service Accounts'],
    summary: 'Remove One Project Service Account',
    description:
      'Removes the specified Service Account from the specified project. The Service Account will still be a part of the Organization it was created in, and the credentials will remain active until expired or manually revoked.',
    successStatus: 204,
  })
  .input(
    z.object({
      clientId: z
        .string()
        .regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)
        .meta({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2GroupsGroupIdServiceAccountsClientId = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/groups/{groupId}/serviceAccounts/{clientId}',
    tags: ['Service Accounts'],
    summary: 'Update One Project Service Account',
    description: 'Updates one Service Account in the specified Project.',
  })
  .input(
    z.object({
      clientId: z
        .string()
        .regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)
        .meta({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdServiceAccountsClientIdAccessList = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/serviceAccounts/{clientId}/accessList',
    tags: ['Service Accounts'],
    summary: 'Return All Access List Entries for One Project Service Account',
    description:
      'Returns all access list entries that you configured for the specified Service Account for the project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clientId: z
        .string()
        .regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)
        .meta({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdServiceAccountsClientIdAccessList = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/serviceAccounts/{clientId}/accessList',
    tags: ['Service Accounts'],
    summary: 'Add Access List Entries for One Project Service Account',
    description:
      'Add Access List Entries for the specified Service Account for the project. Resources require all API requests to originate from IP addresses on the API access list.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clientId: z
        .string()
        .regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)
        .meta({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdServiceAccountsClientIdAccessListIpAddress = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/groups/{groupId}/serviceAccounts/{clientId}/accessList/{ipAddress}',
    tags: ['Service Accounts'],
    summary: 'Remove One Access List Entry from One Project Service Account',
    description:
      'Removes the specified access list entry from the specified Service Account for the project. A Service Account cannot remove its own IP address from its access list.',
    successStatus: 204,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clientId: z
        .string()
        .regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)
        .meta({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
      ipAddress: z
        .string()
        .regex(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){7}[0-9a-f]{1,4}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){1,6}\:(%2[fF][0-9]{1,3})?$/,
        )
        .meta({ examples: ['192.0.2.0%2F24'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdServiceAccountsClientIdSecrets = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/serviceAccounts/{clientId}/secrets',
    tags: ['Service Accounts'],
    summary: 'Create One Project Service Account Secret',
    description: 'Create a secret for the specified Service Account in the specified Project.',
    successStatus: 201,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      clientId: z
        .string()
        .regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)
        .meta({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdServiceAccountsClientIdSecretsSecretId = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/groups/{groupId}/serviceAccounts/{clientId}/secrets/{secretId}',
    tags: ['Service Accounts'],
    summary: 'Delete One Project Service Account Secret',
    description: 'Deletes the specified Service Account secret.',
    successStatus: 204,
  })
  .input(
    z.object({
      clientId: z
        .string()
        .regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)
        .meta({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
      secretId: z.string(),
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdServiceAccountsClientIdInvite = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/serviceAccounts/{clientId}:invite',
    tags: ['Service Accounts'],
    summary: 'Assign One Service Account to One Project',
    description: 'Assigns the specified Service Account to the specified Project.',
  })
  .input(
    z.object({
      clientId: z
        .string()
        .regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)
        .meta({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdSettings = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/settings',
    tags: ['Projects'],
    summary: 'Return Project Settings',
    description: "Returns details about the specified project's settings.",
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2GroupsGroupIdSettings = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/groups/{groupId}/settings',
    tags: ['Projects'],
    summary: 'Update Project Settings',
    description:
      'Updates the settings of the specified project. You can update any of the options available. MongoDB cloud only updates the options provided in the request.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdStandbyLinks = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/standbyLinks',
    tags: ['Standby Links'],
    summary: 'Return All Standby Links for One Project',
    description:
      'Returns all standby links for the specified project. Each standby link represents a disaster recovery relationship between an active cluster and a standby cluster.',
  })
  .input(
    z.object({
      groupId: z.string().regex(/^[a-fA-F0-9]{24}$/),
      envelope: z.stringbool().default(false).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdStandbyLinks = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/standbyLinks',
    tags: ['Standby Links'],
    summary: 'Create Standby Link',
    description:
      'Creates a disaster recovery standby link between an active cluster and a standby cluster. Both clusters must not already be part of a standby link system and must be single-region clusters.',
    successStatus: 201,
    successDescription: 'Standby link created successfully.',
  })
  .input(
    z.object({
      groupId: z.string().regex(/^[a-fA-F0-9]{24}$/),
      envelope: z.stringbool().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdStandbyLinksStandbyLinkId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/standbyLinks/{standbyLinkId}',
    tags: ['Standby Links'],
    summary: 'Return One Standby Link',
    description:
      'Returns detailed information about a specific standby link including status, group ID, and cluster unique IDs.',
    successDescription: 'Standby link retrieved successfully.',
  })
  .input(
    z.object({
      groupId: z.string().regex(/^[a-fA-F0-9]{24}$/),
      standbyLinkId: z.string().regex(/^[a-fA-F0-9]{24}$/),
      envelope: z.stringbool().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdStandbyLinksStandbyLinkId = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/groups/{groupId}/standbyLinks/{standbyLinkId}',
    tags: ['Standby Links'],
    summary: 'Delete Standby Link',
    description:
      'Terminates an existing standby link and converts the active and standby clusters back to regular clusters.',
    successStatus: 204,
    successDescription: 'Standby link deleted successfully.',
  })
  .input(
    z.object({
      groupId: z.string().regex(/^[a-fA-F0-9]{24}$/),
      standbyLinkId: z.string().regex(/^[a-fA-F0-9]{24}$/),
      envelope: z.stringbool().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdStandbyLinksStandbyLinkIdFailovers = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/standbyLinks/{standbyLinkId}/failovers',
    tags: ['Standby Links'],
    summary: 'Return All Standby Link Failovers',
    description:
      'Returns all failover operations for the specified standby link. Each failover represents a planned or unplanned process to promote a standby cluster to an active cluster.',
  })
  .input(
    z.object({
      groupId: z.string().regex(/^[a-fA-F0-9]{24}$/),
      standbyLinkId: z.string().regex(/^[a-fA-F0-9]{24}$/),
      envelope: z.stringbool().default(false).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdStandbyLinksStandbyLinkIdFailovers = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/standbyLinks/{standbyLinkId}/failovers',
    tags: ['Standby Links'],
    summary: 'Create Standby Link Failover',
    description:
      'Creates a new failover operation to promote a standby cluster or reverse cluster roles. The standby link must be in ACTIVE status to initiate a failover.',
    successStatus: 201,
    successDescription: 'Failover operation created successfully.',
  })
  .input(
    z.object({
      groupId: z.string().regex(/^[a-fA-F0-9]{24}$/),
      standbyLinkId: z.string().regex(/^[a-fA-F0-9]{24}$/),
      envelope: z.stringbool().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdStandbyLinksStandbyLinkIdFailoversFailoverId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/standbyLinks/{standbyLinkId}/failovers/{failoverId}',
    tags: ['Standby Links'],
    summary: 'Return One Standby Link Failover',
    description:
      'Returns the current status and details of a specific failover operation for a standby link.',
    successDescription: 'Failover operation retrieved successfully.',
  })
  .input(
    z.object({
      groupId: z.string().regex(/^[a-fA-F0-9]{24}$/),
      standbyLinkId: z.string().regex(/^[a-fA-F0-9]{24}$/),
      failoverId: z.string().regex(/^[a-fA-F0-9]{24}$/),
      envelope: z.stringbool().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdStandbyLinksStandbyLinkIdInspectFailoverReadiness = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/standbyLinks/{standbyLinkId}:inspectFailoverReadiness',
    tags: ['Standby Links'],
    summary: 'Inspect Failover Readiness for One Standby Link',
    description:
      'Returns the failover readiness metrics for the specified standby link in the specified project. The response includes the readiness snapshot identifiers, estimated data loss and failover time values. Use this endpoint to assess potential data loss before triggering an unplanned failover.',
  })
  .input(
    z.object({
      groupId: z.string().regex(/^[a-fA-F0-9]{24}$/),
      standbyLinkId: z.string().regex(/^[a-fA-F0-9]{24}$/),
      envelope: z.stringbool().exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdStreams = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/streams',
    tags: ['Streams'],
    summary: 'Return All Stream Workspaces in One Project',
    description: 'Returns all stream workspaces for the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdStreams = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/streams',
    tags: ['Streams'],
    summary: 'Create One Stream Workspace',
    description: 'Creates one stream workspace in the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdStreamsTenantName = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/streams/{tenantName}',
    tags: ['Streams'],
    summary: 'Return One Stream Workspace',
    description: 'Returns the details of one stream workspace within the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      tenantName: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      includeConnections: z.stringbool().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdStreamsTenantName = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/groups/{groupId}/streams/{tenantName}',
    tags: ['Streams'],
    summary: 'Delete One Stream Workspace',
    description: 'Delete one stream workspace in the specified project.',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      tenantName: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2GroupsGroupIdStreamsTenantName = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/groups/{groupId}/streams/{tenantName}',
    tags: ['Streams'],
    summary: 'Update One Stream Workspace',
    description: 'Update one stream workspace in the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      tenantName: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdStreamsTenantNameAuditLogs = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/streams/{tenantName}/auditLogs',
    tags: ['Streams'],
    summary: 'Download Audit Logs for One Atlas Stream Processing Workspace',
    description:
      'Downloads the audit logs for the specified Atlas Streams Processing workspace or stream processor. By default, logs cover periods of 30 days. The API does not support direct calls with the json response schema. You must request a gzip response schema using an accept header of the format: `Accept: application/vnd.atlas.YYYY-MM-DD+gzip`.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      tenantName: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      endDate: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [1636481348] })
        .exactOptional(),
      startDate: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [1636466948] })
        .exactOptional(),
      spName: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdStreamsTenantNameConnections = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/streams/{tenantName}/connections',
    tags: ['Streams'],
    summary: 'Return All Connections of the Stream Workspaces',
    description: 'Returns all connections of the stream workspace for the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      tenantName: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdStreamsTenantNameConnections = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/streams/{tenantName}/connections',
    tags: ['Streams'],
    summary: 'Create One Stream Connection',
    description: 'Creates one connection for a stream workspace in the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      tenantName: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdStreamsTenantNameConnectionsConnectionName = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/streams/{tenantName}/connections/{connectionName}',
    tags: ['Streams'],
    summary: 'Return One Stream Connection',
    description:
      'Returns the details of one stream connection within the specified stream workspace.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      tenantName: z.string(),
      connectionName: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdStreamsTenantNameConnectionsConnectionName = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/groups/{groupId}/streams/{tenantName}/connections/{connectionName}',
    tags: ['Streams'],
    summary: 'Delete One Stream Connection',
    description: 'Delete one connection of the specified stream workspace.',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      tenantName: z.string(),
      connectionName: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2GroupsGroupIdStreamsTenantNameConnectionsConnectionName = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/groups/{groupId}/streams/{tenantName}/connections/{connectionName}',
    tags: ['Streams'],
    summary: 'Update One Stream Connection',
    description:
      'Update one connection for the specified stream workspace in the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      tenantName: z.string(),
      connectionName: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdStreamsTenantNameConnectionsConnectionNameFailoverConnections =
  os
    .route({
      method: 'GET',
      path: '/api/atlas/v2/groups/{groupId}/streams/{tenantName}/connections/{connectionName}/failoverConnections',
      tags: ['Streams'],
      summary: 'Return All Stream Failover Connections',
      description:
        'Returns all failover connections for the specified connection in a stream workspace.',
    })
    .input(
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        tenantName: z.string(),
        connectionName: z.string(),
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        pageNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdStreamsTenantNameConnectionsConnectionNameFailoverConnections =
  os
    .route({
      method: 'POST',
      path: '/api/atlas/v2/groups/{groupId}/streams/{tenantName}/connections/{connectionName}/failoverConnections',
      tags: ['Streams'],
      summary: 'Create One Failover Stream Connection',
      description:
        'Creates one failover connection for a stream workspace in the specified project.',
      successStatus: 201,
    })
    .input(
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        tenantName: z.string(),
        connectionName: z.string(),
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdStreamsTenantNameConnectionsConnectionNameFailoverConnectionsFailoverConnectionId =
  os
    .route({
      method: 'GET',
      path: '/api/atlas/v2/groups/{groupId}/streams/{tenantName}/connections/{connectionName}/failoverConnections/{failoverConnectionId}',
      tags: ['Streams'],
      summary: 'Return One Stream Failover Connection',
      description: 'Get one failover connection of the specified stream workspace.',
    })
    .input(
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        tenantName: z.string(),
        connectionName: z.string(),
        failoverConnectionId: z.string(),
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdStreamsTenantNameConnectionsConnectionNameFailoverConnectionsFailoverConnectionId =
  os
    .route({
      method: 'DELETE',
      path: '/api/atlas/v2/groups/{groupId}/streams/{tenantName}/connections/{connectionName}/failoverConnections/{failoverConnectionId}',
      tags: ['Streams'],
      summary: 'Delete One Stream Failover Connection',
      description: 'Delete one failover connection of the specified stream workspace.',
      successStatus: 204,
    })
    .input(
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        tenantName: z.string(),
        connectionName: z.string(),
        failoverConnectionId: z.string(),
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2GroupsGroupIdStreamsTenantNameConnectionsConnectionNameFailoverConnectionsFailoverConnectionId =
  os
    .route({
      method: 'PATCH',
      path: '/api/atlas/v2/groups/{groupId}/streams/{tenantName}/connections/{connectionName}/failoverConnections/{failoverConnectionId}',
      tags: ['Streams'],
      summary: 'Update One Stream Failover Connection',
      description: 'Update one failover connection of the specified stream workspace.',
    })
    .input(
      z.object({
        groupId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
        tenantName: z.string(),
        connectionName: z.string(),
        failoverConnectionId: z.string(),
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdStreamsTenantNameProcessor = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/streams/{tenantName}/processor',
    tags: ['Streams'],
    summary: 'Create One Stream Processor',
    description: 'Create one Stream Processor within the specified stream workspace.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      tenantName: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdStreamsTenantNameProcessorProcessorName = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/streams/{tenantName}/processor/{processorName}',
    tags: ['Streams'],
    summary: 'Return One Stream Processor',
    description: 'Get one Stream Processor within the specified stream workspace.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      tenantName: z.string(),
      processorName: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdStreamsTenantNameProcessorProcessorName = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/groups/{groupId}/streams/{tenantName}/processor/{processorName}',
    tags: ['Streams'],
    summary: 'Delete One Stream Processor',
    description: 'Delete a Stream Processor within the specified stream workspace.',
    successStatus: 204,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      tenantName: z.string(),
      processorName: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2GroupsGroupIdStreamsTenantNameProcessorProcessorName = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/groups/{groupId}/streams/{tenantName}/processor/{processorName}',
    tags: ['Streams'],
    summary: 'Update One Stream Processor',
    description: 'Modify one existing Stream Processor within the specified stream workspace.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      tenantName: z.string(),
      processorName: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdStreamsTenantNameProcessorProcessorNameStart = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/streams/{tenantName}/processor/{processorName}:start',
    tags: ['Streams'],
    summary: 'Start One Stream Processor',
    description: 'Start a Stream Processor within the specified stream workspace.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      tenantName: z.string(),
      processorName: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdStreamsTenantNameProcessorProcessorNameStartWith = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/streams/{tenantName}/processor/{processorName}:startWith',
    tags: ['Streams'],
    summary: 'Start One Stream Processor With Options',
    description: 'Start a Stream Processor within the specified stream workspace.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      tenantName: z.string(),
      processorName: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdStreamsTenantNameProcessorProcessorNameStop = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/streams/{tenantName}/processor/{processorName}:stop',
    tags: ['Streams'],
    summary: 'Stop One Stream Processor',
    description: 'Stop a Stream Processor within the specified stream workspace.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      tenantName: z.string(),
      processorName: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdStreamsTenantNameProcessors = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/streams/{tenantName}/processors',
    tags: ['Streams'],
    summary: 'Return All Stream Processors in One Stream Workspace',
    description:
      'Returns all Stream Processors within the specified stream workspace, including information on which processors are failover-eligible.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      tenantName: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdStreamsTenantNameDownloadOperationalLogs = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/streams/{tenantName}:downloadOperationalLogs',
    tags: ['Streams'],
    summary: 'Download Operational Logs for One Atlas Stream Processing Workspace',
    description:
      'Downloads the operational logs for the specified Atlas Streams Processing workspace or stream processor. By default, logs cover periods of 30 days. The API does not support direct calls with the json response schema. You must request a gzip response schema using an accept header of the format: "Accept: application/vnd.atlas.2025-03-12+gzip".',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      tenantName: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      endDate: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [1636481348] })
        .exactOptional(),
      startDate: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [1636466948] })
        .exactOptional(),
      spName: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdStreamsAccountDetails = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/streams/accountDetails',
    tags: ['Streams'],
    summary: 'Return Account ID and VPC ID for One Project and Region',
    description: 'Returns the Account ID, and the VPC ID for the group and region specified.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      cloudProvider: z.string(),
      regionName: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdStreamsActiveVpcPeeringConnections = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/streams/activeVpcPeeringConnections',
    tags: ['Streams'],
    summary: 'Return All Active Incoming VPC Peering Connections',
    description: 'Returns a list of active incoming VPC Peering Connections.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdStreamsPrivateLinkConnections = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/streams/privateLinkConnections',
    tags: ['Streams'],
    summary: 'Return All Private Link Connections',
    description: 'Returns all Private Link connections for the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdStreamsPrivateLinkConnections = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/streams/privateLinkConnections',
    tags: ['Streams'],
    summary: 'Create One Private Link Connection',
    description: 'Creates one Private Link in the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdStreamsPrivateLinkConnectionsConnectionId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/streams/privateLinkConnections/{connectionId}',
    tags: ['Streams'],
    summary: 'Return One Private Link Connection',
    description: 'Returns the details of one Private Link connection within the project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      connectionId: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdStreamsPrivateLinkConnectionsConnectionId = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/groups/{groupId}/streams/privateLinkConnections/{connectionId}',
    tags: ['Streams'],
    summary: 'Delete One Private Link Connection',
    description: 'Deletes one Private Link in the specified project.',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      connectionId: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2GroupsGroupIdStreamsPrivateLinkConnectionsConnectionId = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/groups/{groupId}/streams/privateLinkConnections/{connectionId}',
    tags: ['Streams'],
    summary: 'Update One Private Link Connection',
    description: 'Updates one Private Link connection in the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      connectionId: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdStreamsVpcPeeringConnections = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/streams/vpcPeeringConnections',
    tags: ['Streams'],
    summary: 'Return All VPC Peering Connections',
    description: 'Returns a list of incoming VPC Peering Connections.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      requesterAccountId: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdStreamsVpcPeeringConnectionsId = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/groups/{groupId}/streams/vpcPeeringConnections/{id}',
    tags: ['Streams'],
    summary: 'Delete One VPC Peering Connection',
    description: 'Deletes an incoming VPC Peering connection.',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      id: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdStreamsVpcPeeringConnectionsIdAccept = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/streams/vpcPeeringConnections/{id}:accept',
    tags: ['Streams'],
    summary: 'Accept One Incoming VPC Peering Connection',
    description: 'Requests the acceptance of an incoming VPC Peering connection.',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      id: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdStreamsVpcPeeringConnectionsIdReject = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/streams/vpcPeeringConnections/{id}:reject',
    tags: ['Streams'],
    summary: 'Reject One Incoming VPC Peering Connection',
    description: 'Requests the rejection of an incoming VPC Peering connection.',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      id: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdStreamsWithSampleConnections = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/streams:withSampleConnections',
    tags: ['Streams'],
    summary: 'Create One Stream Workspace with Sample Connections',
    description: 'Creates one stream workspace in the specified project with sample connections.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdStreamsWorkspacePrivateEndpoints = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/streamsWorkspacePrivateEndpoints',
    tags: ['Streams'],
    summary: 'Return All Workspace Private Endpoints for Atlas Stream Processing',
    description:
      'Returns all private endpoints registered for Atlas Stream Processing in the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdStreamsWorkspacePrivateEndpoints = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/streamsWorkspacePrivateEndpoints',
    tags: ['Streams'],
    summary: 'Create One Workspace Private Endpoint for Atlas Stream Processing',
    description: 'Registers one VPC endpoint for Atlas Stream Processing in the specified project.',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdStreamsWorkspacePrivateEndpointsEndpointId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/streamsWorkspacePrivateEndpoints/{endpointId}',
    tags: ['Streams'],
    summary: 'Return One Workspace Private Endpoint for Atlas Stream Processing',
    description:
      'Returns one private endpoint registered for Atlas Stream Processing in the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      endpointId: z
        .string()
        .regex(/^vpce-[a-z0-9]{17}$/)
        .meta({ examples: ['vpce-0abc123def4567890'] }),
      envelope: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdStreamsWorkspacePrivateEndpointsEndpointId = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/groups/{groupId}/streamsWorkspacePrivateEndpoints/{endpointId}',
    tags: ['Streams'],
    summary: 'Remove One Workspace Private Endpoint for Atlas Stream Processing',
    description:
      'Removes one private endpoint registered for Atlas Stream Processing in the specified project.',
    successStatus: 204,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      endpointId: z
        .string()
        .regex(/^vpce-[a-z0-9]{17}$/)
        .meta({ examples: ['vpce-0abc123def4567890'] }),
      envelope: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdTeams = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/teams',
    tags: ['Teams'],
    summary: 'Return All Teams in One Project',
    description:
      'Returns all teams to which the authenticated user has access in the project specified using its unique 24-hexadecimal digit identifier. All members of the team share the same project access.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdTeams = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/teams',
    tags: ['Teams'],
    summary: 'Add Multiple Teams to One Project',
    description:
      'Adds multiple teams to the specified project. All members of a team share the same project access. MongoDB Cloud limits the number of users to a maximum of 100 teams per project and a maximum of 250 teams per organization.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdTeamsTeamId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/teams/{teamId}',
    tags: ['Teams'],
    summary: 'Return One Team in One Project',
    description:
      'Returns one team to which the authenticated user has access in the project specified using its unique 24-hexadecimal digit identifier. All members of the team share the same project access.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      teamId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdTeamsTeamId = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/groups/{groupId}/teams/{teamId}',
    tags: ['Teams'],
    summary: 'Remove One Team from One Project',
    description:
      'Removes one team specified using its unique 24-hexadecimal digit identifier from the project specified using its unique 24-hexadecimal digit identifier.',
    successStatus: 204,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      teamId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2GroupsGroupIdTeamsTeamId = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/groups/{groupId}/teams/{teamId}',
    tags: ['Teams'],
    summary: 'Update Team Roles in One Project',
    description:
      'Updates the project roles assigned to the specified team. You can grant team roles for specific projects and grant project access roles to users in the team. All members of the team share the same project access.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      teamId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdUserSecurity = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/userSecurity',
    tags: ['LDAP Configuration'],
    summary: 'Return LDAP or X.509 Configuration',
    description: 'Returns the current LDAP configuration for the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2GroupsGroupIdUserSecurity = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/groups/{groupId}/userSecurity',
    tags: ['LDAP Configuration'],
    summary: 'Update LDAP or X.509 Configuration',
    description:
      'Edits the LDAP configuration for the specified project.\n\nUpdating this configuration triggers a rolling restart of the database.',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdUserSecurityCustomerX509 = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/groups/{groupId}/userSecurity/customerX509',
    tags: ['X.509 Authentication'],
    summary: 'Disable Customer-Managed X.509',
    description:
      'Clears the customer-managed X.509 settings on a project, including the uploaded Certificate Authority, which disables self-managed X.509.\n\n Updating this configuration triggers a rolling restart of the database. You must have the Project Owner role to use this endpoint.',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdUserSecurityLdapUserToDNMapping = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/groups/{groupId}/userSecurity/ldap/userToDNMapping',
    tags: ['LDAP Configuration'],
    summary: 'Remove LDAP User to DN Mapping',
    description:
      'Removes the current LDAP Distinguished Name mapping captured in the ``userToDNMapping`` document from the LDAP configuration for the specified project.',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdUserSecurityLdapVerify = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/userSecurity/ldap/verify',
    tags: ['LDAP Configuration'],
    summary: 'Verify LDAP Configuration in One Project',
    description: 'Verifies the LDAP configuration for the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdUserSecurityLdapVerifyRequestId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/userSecurity/ldap/verify/{requestId}',
    tags: ['LDAP Configuration'],
    summary: 'Return Status of LDAP Configuration Verification in One Project',
    description:
      'Returns the status of one request to verify one LDAP configuration for the specified project.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      requestId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdUsers = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/users',
    tags: ['MongoDB Cloud Users'],
    summary: 'Return All MongoDB Cloud Users in One Project',
    description:
      'Returns details about the pending and active MongoDB Cloud users associated with the specified project. \n\n**Note**: This resource cannot be used to view details about users invited via the deprecated Invite One MongoDB Cloud User to Join One Project endpoint.\n\n**Note**: To return both pending and active users, use v2-{2025-02-19} or later. If using a deprecated version, only active users will be returned.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      flattenTeams: z.stringbool().default(false).exactOptional(),
      includeOrgUsers: z.stringbool().default(false).exactOptional(),
      orgMembershipStatus: z
        .string()
        .meta({ examples: ['ACTIVE'] })
        .exactOptional(),
      orgMembershipStatuses: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(z.enum(['PENDING', 'ACTIVE', 'INVITATION_EXPIRED', 'INVITATION_REJECTED']))
            .max(4),
        )
        .exactOptional(),
      username: z.email().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdUsers = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/users',
    tags: ['MongoDB Cloud Users'],
    summary: 'Add One MongoDB Cloud User to One Project',
    description:
      "Adds one MongoDB Cloud user to one project. \n- If the user has a pending invitation to join the project's organization, MongoDB Cloud modifies it and grants project access. \n- If the user doesn't have an invitation to join the organization, MongoDB Cloud sends a new invitation that grants the user organization and project access. \n- If the user is already active in the project's organization, MongoDB Cloud grants access to the project. \n- Replaces `INVITATION_EXPIRED` and `INVITATION_REJECTED` user with the same email. A conflict, if and only if, there is an existing `PENDING` or `ACTIVE` user. \n",
    successStatus: 201,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsGroupIdUsersUserId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/{groupId}/users/{userId}',
    tags: ['MongoDB Cloud Users'],
    summary: 'Return One MongoDB Cloud User in One Project',
    description:
      'Returns information about the specified MongoDB Cloud user within the context of the specified project. \n\n**Note**: You can only use this resource to fetch information about MongoDB Cloud human users. To return information about an API Key, use the [Return One Organization API Key](#tag/Programmatic-API-Keys/operation/getApiKey) endpoint.\n\n**Note**: This resource does not return information about pending users invited via the deprecated [Invite One MongoDB Cloud User to Join One Project](#tag/Projects/operation/createProjectInvitation) endpoint.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      userId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      orgMembershipStatuses: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(z.enum(['PENDING', 'ACTIVE', 'INVITATION_EXPIRED', 'INVITATION_REJECTED']))
            .max(4),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2GroupsGroupIdUsersUserId = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/groups/{groupId}/users/{userId}',
    tags: ['MongoDB Cloud Users'],
    summary: 'Remove One MongoDB Cloud User from One Project',
    description:
      'Removes one MongoDB Cloud user from the specified project. You can remove an active user or a user that has not yet accepted the invitation to join the organization.\n\n**Note**: This resource cannot be used to remove pending users invited via the deprecated Invite One MongoDB Cloud User to Join One Project endpoint.\n\n**Note**: To remove pending or active users, use v2-{2025-02-19} or later. If using a deprecated version, only active users can be removed.',
    successStatus: 204,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      userId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiAtlasV2GroupsGroupIdUsersUserIdRoles = os
  .route({
    method: 'PUT',
    path: '/api/atlas/v2/groups/{groupId}/users/{userId}/roles',
    tags: ['Projects'],
    summary: 'Update Project Roles for One MongoDB Cloud User',
    description:
      'Updates the roles of the specified user in the specified project. To specify the user to update, provide the unique 24-hexadecimal digit string that identifies the user in the specified project.',
    deprecated: true,
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      userId: z.string().regex(/^([a-f0-9]{24})$/),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      envelope: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdUsersUserIdAddRole = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/users/{userId}:addRole',
    tags: ['MongoDB Cloud Users'],
    summary: 'Add One Project Role to One MongoDB Cloud User',
    description:
      'Adds one project-level role to the MongoDB Cloud user. You can add a role to an active user or a user that has been invited to join the project. \n\n**Note**: This resource cannot be used to add a role to users invited using the deprecated Invite One MongoDB Cloud User to Join One Project endpoint.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      userId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdUsersUserIdRemoveRole = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}/users/{userId}:removeRole',
    tags: ['MongoDB Cloud Users'],
    summary: 'Remove One Project Role from One MongoDB Cloud User',
    description:
      "Removes one project-level role from the MongoDB Cloud user. You can remove a role from an active user or a user that has been invited to join the project. To replace a user's only role, add the new role before removing the old role. A user must have at least one role at all times. \n\n**Note**: This resource cannot be used to remove a role from users invited using the deprecated Invite One MongoDB Cloud User to Join One Project endpoint.",
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      userId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2GroupsGroupIdMigrate = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/groups/{groupId}:migrate',
    tags: ['Projects'],
    summary: 'Migrate One Project to Another Organization',
    description:
      'Migrates a project from its current organization to another organization. All project users and their roles will be copied to the same project in the destination organization. You must include an organization API key with the Organization Owner role for the destination organization to verify access to the destination organization when you authenticate with Programmatic API Keys. Otherwise, the requesting user must have the Organization Owner role in both organizations.',
  })
  .input(
    z.object({
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] }),
      envelope: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2GroupsByNameGroupName = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/groups/byName/{groupName}',
    tags: ['Projects'],
    summary: 'Return One Project by Name',
    description:
      'Returns details about the specified project. Projects group clusters into logical collections that support an application environment, workload, or both. Each project can have its own users, teams, security, tags, and alert settings.',
  })
  .input(
    z.object({
      groupName: z.string().min(1).max(64),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2Orgs = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/orgs',
    tags: ['Organizations'],
    summary: 'Return All Organizations',
    description:
      'Returns all organizations to which the requesting Service Account or API Key has access.',
  })
  .input(
    z.object({
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      name: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2Orgs = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/orgs',
    tags: ['Organizations'],
    summary: 'Create One Organization',
    description:
      "Creates one organization in MongoDB Cloud and links it to the requesting Service Account's or API Key's organization. The requesting Service Account's or API Key's organization must be a paying organization. To learn more, see Configure a Paying Organization in the MongoDB Atlas documentation. Optionally, if `federationSettingsId` is provided, the new Organization will be linked to the federation. The requesting Service Account or API Key must be an Organization Owner in the federation.",
    successStatus: 201,
  })
  .input(
    z.object({
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2OrgsOrgId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/orgs/{orgId}',
    tags: ['Organizations'],
    summary: 'Return One Organization',
    description:
      'Returns one organization to which the requesting Service Account or API Key has access.',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2OrgsOrgId = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/orgs/{orgId}',
    tags: ['Organizations'],
    summary: 'Remove One Organization',
    description:
      'Removes one specified organization. MongoDB Cloud imposes the following limits on this resource:\n\n - Organizations with active projects cannot be removed.\n - All projects in the organization must be removed before you can remove the organization.',
    successStatus: 204,
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      envelope: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2OrgsOrgId = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/orgs/{orgId}',
    tags: ['Organizations'],
    summary: 'Update One Organization',
    description: 'Updates one organization.',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2OrgsOrgIdActivityFeed = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/orgs/{orgId}/activityFeed',
    tags: ['Activity Feed'],
    summary: 'Return Pre-Filtered Activity Feed Link for One Organization',
    description:
      'Returns a pre-filtered activity feed link for the specified organization based on the provided date range and event types. The returned link can be shared and opened to view the activity feed with the same filters applied.',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      eventType: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(EventTypeForOrgSchema).max(20),
        )
        .meta({
          description: 'List of event types to filter the activity feed.',
          externalDocs: {
            description: 'Event Types',
            url: 'https://www.mongodb.com/docs/atlas/reference/atlas-alert-event-types/',
          },
        })
        .exactOptional(),
      maxDate: z.iso
        .datetime({ offset: true })
        .meta({
          externalDocs: { description: 'ISO 8601', url: 'https://en.wikipedia.org/wiki/ISO_8601' },
        })
        .exactOptional(),
      minDate: z.iso
        .datetime({ offset: true })
        .meta({
          externalDocs: { description: 'ISO 8601', url: 'https://en.wikipedia.org/wiki/ISO_8601' },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2OrgsOrgIdAiModelApiCloudsCloudGeographiesGeographyModelGroupNamesModelGroupNameRateLimits =
  os
    .route({
      method: 'GET',
      path: '/api/atlas/v2/orgs/{orgId}/aiModelApiClouds/{cloud}/geographies/{geography}/modelGroupNames/{modelGroupName}/rateLimits',
      tags: ['AI Model Rate Limits'],
      summary: 'Return Single AI Model Rate Limit for One Organization',
      description: 'Retrieve a single scoped AI model rate limit for the given organization.',
    })
    .input(
      z.object({
        orgId: z
          .string()
          .regex(/^([a-f0-9]{24})$/)
          .meta({ examples: ['4888442a3354817a7320eb61'] }),
        cloud: z.literal('ANY'),
        geography: z.literal('ANY'),
        modelGroupName: z.string(),
        envelope: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            externalDocs: {
              description: 'Prettyprint',
              url: 'https://en.wikipedia.org/wiki/Prettyprint',
            },
          })
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2OrgsOrgIdAiModelApiKeys = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/orgs/{orgId}/aiModelApiKeys',
    tags: ['AI Model API Keys'],
    summary: 'Return AI Model API Keys for One Organization',
    description: 'Retrieve AI model API keys for the given organization.',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2OrgsOrgIdAiModelApiKeysApiKeyId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/orgs/{orgId}/aiModelApiKeys/{apiKeyId}',
    tags: ['AI Model API Keys'],
    summary: 'Return Single AI Model API Key for One Organization',
    description: 'Retrieve a single AI model API key for the given organization.',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      apiKeyId: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2OrgsOrgIdAiModelApiRateLimits = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/orgs/{orgId}/aiModelApiRateLimits',
    tags: ['AI Model Rate Limits'],
    summary: 'Return AI Model Rate Limits for One Organization',
    description: 'Retrieve AI model rate limits for the given organization.',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2OrgsOrgIdApiKeys = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/orgs/{orgId}/apiKeys',
    tags: ['Programmatic API Keys'],
    summary: 'Return All Organization API Keys',
    description:
      "Returns all organization API keys for the specified organization. The organization API keys grant programmatic access to an organization. You can't use the API key to log into MongoDB Cloud through the console.",
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2OrgsOrgIdApiKeys = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/orgs/{orgId}/apiKeys',
    tags: ['Programmatic API Keys'],
    summary: 'Create One Organization API Key',
    description:
      "Creates one API key for the specified organization. An organization API key grants programmatic access to an organization. You can't use the API key to log into the console.",
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2OrgsOrgIdApiKeysApiUserId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/orgs/{orgId}/apiKeys/{apiUserId}',
    tags: ['Programmatic API Keys'],
    summary: 'Return One Organization API Key',
    description:
      "Returns one organization API key. The organization API keys grant programmatic access to an organization. You can't use the API key to log into MongoDB Cloud through the user interface.",
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      apiUserId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2OrgsOrgIdApiKeysApiUserId = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/orgs/{orgId}/apiKeys/{apiUserId}',
    tags: ['Programmatic API Keys'],
    summary: 'Remove One Organization API Key',
    description:
      'Removes one organization API key from the specified organization. When you remove an API key from an organization, MongoDB Cloud also removes that key from any projects that use that key.',
    successStatus: 204,
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      apiUserId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2OrgsOrgIdApiKeysApiUserId = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/orgs/{orgId}/apiKeys/{apiUserId}',
    tags: ['Programmatic API Keys'],
    summary: 'Update One Organization API Key',
    description:
      'Updates one organization API key in the specified organization. The organization API keys  grant programmatic access to an organization.',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      apiUserId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2OrgsOrgIdApiKeysApiUserIdAccessList = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/orgs/{orgId}/apiKeys/{apiUserId}/accessList',
    tags: ['Programmatic API Keys'],
    summary: 'Return All Access List Entries for One Organization API Key',
    description:
      'Returns all access list entries that you configured for the specified organization API key.',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      apiUserId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2OrgsOrgIdApiKeysApiUserIdAccessList = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/orgs/{orgId}/apiKeys/{apiUserId}/accessList',
    tags: ['Programmatic API Keys'],
    summary: 'Create One Access List Entry for One Organization API Key',
    description:
      'Creates the access list entries for the specified organization API key. Resources require all API requests originate from IP addresses on the API access list.',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      apiUserId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2OrgsOrgIdApiKeysApiUserIdAccessListIpAddress = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/orgs/{orgId}/apiKeys/{apiUserId}/accessList/{ipAddress}',
    tags: ['Programmatic API Keys'],
    summary: 'Return One Access List Entry for One Organization API Key',
    description:
      'Returns one access list entry for the specified organization API key. Resources require  all API requests originate from IP addresses on the API access list.',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      ipAddress: z
        .string()
        .regex(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){7}[0-9a-f]{1,4}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){1,6}\:(%2[fF][0-9]{1,3})?$/,
        )
        .meta({ examples: ['192.0.2.0%2F24'] }),
      apiUserId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2OrgsOrgIdApiKeysApiUserIdAccessListIpAddress = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/orgs/{orgId}/apiKeys/{apiUserId}/accessList/{ipAddress}',
    tags: ['Programmatic API Keys'],
    summary: 'Remove One Access List Entry for One Organization API Key',
    description:
      'Removes the specified access list entry from the specified organization API key. Resources require all API requests originate from the IP addresses on the API access list. In addition, you cannot remove the requesting IP address from the requesting organization API key.',
    successStatus: 204,
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      apiUserId: z.string().regex(/^([a-f0-9]{24})$/),
      ipAddress: z
        .string()
        .regex(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){7}[0-9a-f]{1,4}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){1,6}\:(%2[fF][0-9]{1,3})?$/,
        )
        .meta({ examples: ['192.0.2.0%2F24'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2OrgsOrgIdAssociatedInvoices = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/orgs/{orgId}/associatedInvoices',
    tags: ['Invoices'],
    summary: 'Return Associated Invoices',
    description:
      'Returns a list of invoice IDs for the specified organization and month/year. Optionally includes invoices from linked organizations.',
    successDescription: 'Associated invoices retrieved successfully',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      month: z.coerce.bigint().pipe(z.int64().min(1n).max(12n)).exactOptional(),
      year: z.coerce.bigint().pipe(z.int64().min(2000n)).exactOptional(),
      includeLinkedOrgs: z.stringbool().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2OrgsOrgIdBillingCostExplorerUsage = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/orgs/{orgId}/billing/costExplorer/usage',
    tags: ['Invoices'],
    summary: 'Create One Cost Explorer Query Process',
    description:
      'Creates a query process within the Cost Explorer for the given parameters. A token is returned that can be used to poll the status of the query and eventually retrieve the results.',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      envelope: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2OrgsOrgIdBillingCostExplorerUsageToken = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/orgs/{orgId}/billing/costExplorer/usage/{token}',
    tags: ['Invoices'],
    summary: 'Return Usage Details for One Cost Explorer Query',
    description:
      "Returns the usage details for a Cost Explorer query, if the query is finished and the data is ready to be viewed. If the data is not ready, a 'processing' response will indicate that another request should be sent later to view the data.",
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      token: z
        .string()
        .length(64)
        .meta({ examples: ['4ABBE973862346D40F3AE859D4BE96E0F895764EB14EAB039E7B82F9D638C05C'] }),
      envelope: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2OrgsOrgIdDelegationSettings = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/orgs/{orgId}/delegationSettings',
    tags: ['Organizations'],
    summary: 'Return Delegation Settings for One Organization',
    description: 'Returns the delegation settings for the specified organization.',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2OrgsOrgIdDelegationSettings = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/orgs/{orgId}/delegationSettings',
    tags: ['Organizations'],
    summary: 'Update Delegation Settings for One Organization',
    description:
      'Updates the delegation settings for the specified organization. Only fields present in the request body are updated; omitted fields retain their current values.',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2OrgsOrgIdEvents = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/orgs/{orgId}/events',
    tags: ['Events'],
    summary: 'Return Events from One Organization',
    description:
      'Returns events for the specified organization. Events identify significant database, billing, or security activities or status changes. \n\nThis resource remains under revision and may change.',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      eventType: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(EventTypeForOrgSchema),
        )
        .exactOptional(),
      includeRaw: z.stringbool().default(false).exactOptional(),
      maxDate: z.iso
        .datetime({ offset: true })
        .meta({
          externalDocs: { description: 'ISO 8601', url: 'https://en.wikipedia.org/wiki/ISO_8601' },
        })
        .exactOptional(),
      minDate: z.iso
        .datetime({ offset: true })
        .meta({
          externalDocs: { description: 'ISO 8601', url: 'https://en.wikipedia.org/wiki/ISO_8601' },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2OrgsOrgIdEventsEventId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/orgs/{orgId}/events/{eventId}',
    tags: ['Events'],
    summary: 'Return One Event from One Organization',
    description:
      'Returns one event for the specified organization. Events identify significant database, billing, or security activities or status changes. Use the Return Events from One Organization endpoint to retrieve all events to which the authenticated user has access.\n\nThis resource remains under revision and may change.',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      eventId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      includeRaw: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2OrgsOrgIdFederationSettings = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/orgs/{orgId}/federationSettings',
    tags: ['Federated Authentication'],
    summary: 'Return Federation Settings for One Organization',
    description:
      'Returns information about the federation settings for the specified organization.',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2OrgsOrgIdGroups = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/orgs/{orgId}/groups',
    tags: ['Organizations'],
    summary: 'Return All Projects in One Organization',
    description:
      'Returns multiple projects in the specified organization. Each organization can have multiple projects. Use projects to:\n\n- Isolate different environments, such as development, test, or production environments, from each other.\n- Associate different MongoDB Cloud users or teams with different environments, or give different permission to MongoDB Cloud users in different environments.\n- Maintain separate cluster security configurations.\n- Create different alert settings.',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      name: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2OrgsOrgIdInvites = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/orgs/{orgId}/invites',
    tags: ['Organizations'],
    summary: 'Return All Invitations in One Organization',
    description:
      'Returns all pending invitations to the specified organization. \n\n**Note**: Invitation management APIs are deprecated. Use Return All MongoDB Cloud Users in One Organization and filter by `orgMembershipStatus` to return all pending users.',
    deprecated: true,
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      username: z.email().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2OrgsOrgIdInvites = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/orgs/{orgId}/invites',
    tags: ['Organizations'],
    summary: 'Create Invitation for One MongoDB Cloud User in One Organization',
    description:
      'Invites one MongoDB Cloud user to join the specified organization. The user must accept the invitation to access information within the specified organization.\n\n**Note**: Invitation management APIs are deprecated. Use Add One MongoDB Cloud User to One Organization to invite a user.',
    deprecated: true,
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2OrgsOrgIdInvites = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/orgs/{orgId}/invites',
    tags: ['Organizations'],
    summary: 'Update One Invitation in One Organization',
    description:
      'Updates the details of one pending invitation to the specified organization. To specify which invitation, provide the username of the invited user. \n\n**Note**:  Invitation management are deprecated. Use Update One MongoDB Cloud User in One Organization to update a pending user.',
    deprecated: true,
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2OrgsOrgIdInvitesInvitationId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/orgs/{orgId}/invites/{invitationId}',
    tags: ['Organizations'],
    summary: 'Return One Invitation in One Organization by Invitation ID',
    description:
      'Returns the details of one pending invitation to the specified organization.\n\n**Note**: Invitation management APIs are deprecated. Use Return One MongoDB Cloud User in One Organization to return a pending user.',
    deprecated: true,
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      invitationId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2OrgsOrgIdInvitesInvitationId = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/orgs/{orgId}/invites/{invitationId}',
    tags: ['Organizations'],
    summary: 'Remove One Invitation from One Organization',
    description:
      "Cancels one pending invitation sent to the specified MongoDB Cloud user to join an organization. You can't cancel an invitation that the user accepted.\n\n**Note**: Invitation management APIs are deprecated. Use Remove One MongoDB Cloud User From One Organization to remove a pending user.",
    deprecated: true,
    successStatus: 204,
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      invitationId: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2OrgsOrgIdInvitesInvitationId = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/orgs/{orgId}/invites/{invitationId}',
    tags: ['Organizations'],
    summary: 'Update One Invitation in One Organization by Invitation ID',
    description:
      'Updates the details of one pending invitation to the specified organization. To specify which invitation, provide the unique identification string for that invitation. Use the Return All Organization Invitations endpoint to retrieve IDs for all pending organization invitations. \n\n**Note**: Invitation management APIs are deprecated. Use Update One MongoDB Cloud User in One Organization to update a pending user.',
    deprecated: true,
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      invitationId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2OrgsOrgIdInvoices = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/orgs/{orgId}/invoices',
    tags: ['Invoices'],
    summary: 'Return All Invoices for One Organization',
    description:
      "Returns all invoices that MongoDB issued to the specified organization. This list includes all invoices regardless of invoice status. If you have a cross-organization setup, you can view linked invoices if you have the Organization Billing Admin or Organization Owner role.\nTo compute the total owed amount of the invoices - sum up total owed of each invoice. It could be computed as a sum of owed amount of each payment included into the invoice. To compute payment's owed amount - use formula `totalBilledCents` * `unitPrice` + `salesTax` - `startingBalanceCents`.",
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      viewLinkedInvoices: z.stringbool().default(true).exactOptional(),
      statusNames: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(
              z.enum([
                'PENDING',
                'CLOSED',
                'FORGIVEN',
                'FAILED',
                'PAID',
                'FREE',
                'PREPAID',
                'INVOICED',
              ]),
            )
            .refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      fromDate: z.iso
        .date()
        .meta({ examples: ['2023-01-01'] })
        .exactOptional(),
      toDate: z.iso
        .date()
        .meta({ examples: ['2023-01-01'] })
        .exactOptional(),
      sortBy: z.enum(['START_DATE', 'END_DATE']).default('END_DATE').exactOptional(),
      orderBy: z.enum(['desc', 'asc']).default('desc').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2OrgsOrgIdInvoicesInvoiceId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/orgs/{orgId}/invoices/{invoiceId}',
    tags: ['Invoices'],
    summary: 'Return One Invoice for One Organization',
    description:
      "Returns one invoice that MongoDB issued to the specified organization. A unique 24-hexadecimal digit string identifies the invoice. You can choose to receive this invoice in JSON or CSV format. If you have a cross-organization setup, you can query for a linked invoice if you have the Organization Billing Admin or Organization Owner role.\nTo compute the total owed amount of the invoice - sum up total owed amount of each payment included into the invoice. To compute payment's owed amount - use formula `totalBilledCents` * `unitPrice` + `salesTax` - `startingBalanceCents`.",
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      invoiceId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2OrgsOrgIdInvoicesInvoiceIdCsv = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/orgs/{orgId}/invoices/{invoiceId}/csv',
    tags: ['Invoices'],
    summary: 'Return One Invoice as CSV for One Organization',
    description:
      "Returns one invoice that MongoDB issued to the specified organization in CSV format. A unique 24-hexadecimal digit string identifies the invoice. If you have a cross-organization setup, you can query for a linked invoice if you have the Organization Billing Admin or Organization Owner Role.\n To compute the total owed amount of the invoice - sum up total owed amount of each payment included into the invoice. To compute payment's owed amount - use formula `totalBilledCents` * `unitPrice` + `salesTax` - `startingBalanceCents`.",
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      invoiceId: z.string().regex(/[0-9a-f]+/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2OrgsOrgIdInvoicesInvoiceIdLineItemsSearch = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/orgs/{orgId}/invoices/{invoiceId}/lineItems:search',
    tags: ['Invoices'],
    summary: 'Return All Line Items for One Invoice by Invoice ID',
    description:
      'Query the `lineItems` of the specified invoice and return the result JSON. A unique 24-hexadecimal digit string identifies the invoice.',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      invoiceId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2OrgsOrgIdInvoicesInvoiceIdReports = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/orgs/{orgId}/invoices/{invoiceId}/reports',
    tags: ['Invoices'],
    summary: 'Return All Invoice Reports for One Invoice',
    description:
      'Returns all unexpired reports for the specified invoice, newest first. Listed reports never include a download URL; retrieve a single report to obtain one.',
    successDescription: 'Reports listed successfully',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      invoiceId: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2OrgsOrgIdInvoicesInvoiceIdReports = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/orgs/{orgId}/invoices/{invoiceId}/reports',
    tags: ['Invoices'],
    summary: 'Create One Invoice Report',
    description:
      'Requests asynchronous generation of a report for the specified invoice. Returns a report identifier that can be used to poll the report status.',
    successStatus: 201,
    successDescription: 'Report generation requested successfully',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      invoiceId: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2OrgsOrgIdInvoicesInvoiceIdReportsReportId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/orgs/{orgId}/invoices/{invoiceId}/reports/{reportId}',
    tags: ['Invoices'],
    summary: 'Return One Invoice Report',
    description: 'Returns the status and details of a previously requested invoice report.',
    successDescription: 'Report retrieved successfully',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      invoiceId: z.string(),
      reportId: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2OrgsOrgIdInvoicesInvoiceIdGenerateAndDownloadReport = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/orgs/{orgId}/invoices/{invoiceId}:generateAndDownloadReport',
    tags: ['Invoices'],
    summary: 'Generate and Download Invoice Report',
    description: 'Generates and downloads a report for the specified invoice.',
    successDescription: 'Report generated successfully',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      invoiceId: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2OrgsOrgIdInvoicesPending = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/orgs/{orgId}/invoices/pending',
    tags: ['Invoices'],
    summary: 'Return All Pending Invoices for One Organization',
    description:
      'Returns all invoices accruing charges for the current billing cycle for the specified organization. If you have a cross-organization setup, you can view linked invoices if you have the Organization Billing Admin or Organization Owner Role.',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2OrgsOrgIdLiveMigrationsAvailableProjects = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/orgs/{orgId}/liveMigrations/availableProjects',
    tags: ['Cloud Migration Service'],
    summary: 'Return All Projects Available for Migration',
    description: 'Return all projects that you can migrate to the specified organization.',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2OrgsOrgIdLiveMigrationsLinkTokens = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/orgs/{orgId}/liveMigrations/linkTokens',
    tags: ['Cloud Migration Service'],
    summary: 'Create One Link-Token',
    description:
      'Create one link-token that contains all the information required to complete the link. MongoDB Atlas uses the link-token for push live migrations only. Live migration (push) allows you to securely push data from Cloud Manager or Ops Manager into MongoDB Atlas. Your API Key must have the Organization Owner role to successfully call this resource.',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2OrgsOrgIdLiveMigrationsLinkTokens = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/orgs/{orgId}/liveMigrations/linkTokens',
    tags: ['Cloud Migration Service'],
    summary: 'Remove One Link-Token',
    description:
      'Remove one organization link and its associated public API key. MongoDB Atlas uses the link-token for push live migrations only. Live migrations (push) let you securely push data from Cloud Manager or Ops Manager into MongoDB Atlas. Your API Key must have the Organization Owner role to successfully call this resource.',
    successStatus: 204,
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      envelope: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2OrgsOrgIdLogIntegrations = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/orgs/{orgId}/logIntegrations',
    tags: ['Push-Based Log Export'],
    summary: 'Return All Organization Log Integrations',
    description: 'Returns all log integration configurations for the organization.',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2OrgsOrgIdLogIntegrations = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/orgs/{orgId}/logIntegrations',
    tags: ['Push-Based Log Export'],
    summary: 'Create One Organization Log Integration',
    description:
      'Creates a new organization-level log integration configuration identified by a unique ID.',
    successStatus: 201,
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2OrgsOrgIdLogIntegrationsLogIntegrationId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/orgs/{orgId}/logIntegrations/{logIntegrationId}',
    tags: ['Push-Based Log Export'],
    summary: 'Return One Organization Log Integration',
    description:
      'Returns the configuration for one organization-level log integration identified by its unique ID.',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      logIntegrationId: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiAtlasV2OrgsOrgIdLogIntegrationsLogIntegrationId = os
  .route({
    method: 'PUT',
    path: '/api/atlas/v2/orgs/{orgId}/logIntegrations/{logIntegrationId}',
    tags: ['Push-Based Log Export'],
    summary: 'Update One Organization Log Integration',
    description:
      'Updates one organization-level log integration configuration identified by its unique ID. Read endpoints redact header values; a redacted value sent back unchanged leaves the stored value in place, so supply a header value in full only when changing it.',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      logIntegrationId: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2OrgsOrgIdLogIntegrationsLogIntegrationId = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/orgs/{orgId}/logIntegrations/{logIntegrationId}',
    tags: ['Push-Based Log Export'],
    summary: 'Remove One Organization Log Integration',
    description:
      'Removes one organization-level log integration configuration identified by its unique ID.',
    successStatus: 204,
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      logIntegrationId: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2OrgsOrgIdMaintenanceSettings = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/orgs/{orgId}/maintenanceSettings',
    tags: ['Organizations'],
    summary: 'Return Maintenance Settings for One Organization',
    description: 'Returns maintenance settings for the specified organization.',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2OrgsOrgIdMaintenanceSettings = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/orgs/{orgId}/maintenanceSettings',
    tags: ['Organizations'],
    summary: 'Update Maintenance Settings for One Organization',
    description:
      'Updates maintenance settings for the specified organization. Omit optional fields from the request body to leave their current values unchanged. Specify null on an optional field to reset it to its default value.',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2OrgsOrgIdMaintenanceSettingsReset = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/orgs/{orgId}/maintenanceSettings:reset',
    tags: ['Organizations'],
    summary: 'Reset Maintenance Settings for One Organization',
    description:
      'Resets maintenance settings for the specified organization to their default values. Restores the wave assignment mode to the default manual mode.',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2OrgsOrgIdMcpConfigs = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/orgs/{orgId}/mcpConfigs',
    tags: ['Remote MCP Configurations'],
    summary: 'Return All MCP Configurations for One Organization',
    description: 'Returns all MCP configurations associated with the specified organization.',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2OrgsOrgIdMcpConfigs = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/orgs/{orgId}/mcpConfigs',
    tags: ['Remote MCP Configurations'],
    summary: 'Create One MCP Configuration for One Organization',
    description:
      'Creates an MCP configuration for the specified organization. Returns the configuration ID and ingress credentials.',
    successStatus: 201,
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2OrgsOrgIdMcpConfigsMcpConfigId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/orgs/{orgId}/mcpConfigs/{mcpConfigId}',
    tags: ['Remote MCP Configurations'],
    summary: 'Return One MCP Configuration for One Organization',
    description:
      'Returns the MCP configuration with the specified ID for the specified organization.',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      mcpConfigId: z
        .string()
        .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .meta({ examples: ['b9254bc4-d6cc-4325-abf4-fb9d2a9de00a'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2OrgsOrgIdMcpConfigsMcpConfigId = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/orgs/{orgId}/mcpConfigs/{mcpConfigId}',
    tags: ['Remote MCP Configurations'],
    summary: 'Delete One MCP Configuration for One Organization',
    description:
      'Deletes the MCP configuration with the specified ID for the specified organization.',
    successStatus: 204,
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      mcpConfigId: z
        .string()
        .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .meta({ examples: ['b9254bc4-d6cc-4325-abf4-fb9d2a9de00a'] }),
      cascading: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2OrgsOrgIdMcpConfigsMcpConfigId = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/orgs/{orgId}/mcpConfigs/{mcpConfigId}',
    tags: ['Remote MCP Configurations'],
    summary: 'Update One MCP Configuration for One Organization',
    description:
      'Updates the specified MCP configuration for the organization. Supports partial updates: only provided fields are changed.',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      mcpConfigId: z
        .string()
        .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .meta({ examples: ['b9254bc4-d6cc-4325-abf4-fb9d2a9de00a'] }),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2OrgsOrgIdMcpConfigsMcpConfigIdSecrets = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/orgs/{orgId}/mcpConfigs/{mcpConfigId}/secrets',
    tags: ['Remote MCP Configurations'],
    summary: 'Return All Secrets for One Organization MCP Configuration',
    description:
      'Returns metadata for all secrets on the ingress service account of the specified organization-level MCP configuration. Secret values are never returned.',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      mcpConfigId: z
        .string()
        .regex(/^[a-fA-F0-9]{24}$/)
        .meta({ examples: ['32b6e34b3d91647adeabc012'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2OrgsOrgIdMcpConfigsMcpConfigIdSecrets = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/orgs/{orgId}/mcpConfigs/{mcpConfigId}/secrets',
    tags: ['Remote MCP Configurations'],
    summary: 'Create One Secret for One Organization MCP Configuration',
    description:
      'Creates a new secret on the ingress service account of the specified organization-level MCP configuration. The plain-text secret value is returned only in this response and is never shown again.',
    successStatus: 201,
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      mcpConfigId: z
        .string()
        .regex(/^[a-fA-F0-9]{24}$/)
        .meta({ examples: ['32b6e34b3d91647adeabc012'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2OrgsOrgIdMcpConfigsMcpConfigIdSecretsSecretId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/orgs/{orgId}/mcpConfigs/{mcpConfigId}/secrets/{secretId}',
    tags: ['Remote MCP Configurations'],
    summary: 'Return One Secret for One Organization MCP Configuration',
    description:
      'Returns metadata for the specified secret on the ingress service account of an organization-level MCP configuration. The secret value is never returned.',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      mcpConfigId: z
        .string()
        .regex(/^[a-fA-F0-9]{24}$/)
        .meta({ examples: ['32b6e34b3d91647adeabc012'] }),
      secretId: z
        .string()
        .regex(/^[a-fA-F0-9]{24}$/)
        .meta({ examples: ['32b6e34b3d91647adeabc013'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2OrgsOrgIdMcpConfigsMcpConfigIdSecretsSecretId = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/orgs/{orgId}/mcpConfigs/{mcpConfigId}/secrets/{secretId}',
    tags: ['Remote MCP Configurations'],
    summary: 'Delete One Secret for One Organization MCP Configuration',
    description:
      'Deletes the specified secret from the ingress service account of the specified organization-level MCP configuration.',
    successStatus: 204,
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      mcpConfigId: z
        .string()
        .regex(/^[a-fA-F0-9]{24}$/)
        .meta({ examples: ['32b6e34b3d91647adeabc012'] }),
      secretId: z
        .string()
        .regex(/^[a-fA-F0-9]{24}$/)
        .meta({ examples: ['32b6e34b3d91647adeabc013'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2OrgsOrgIdNonCompliantResources = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/orgs/{orgId}/nonCompliantResources',
    tags: ['Resource Policies'],
    summary: 'Return All Non-Compliant Resources',
    description: 'Return all non-compliant resources for an organization.',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2OrgsOrgIdResourcePolicies = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/orgs/{orgId}/resourcePolicies',
    tags: ['Resource Policies'],
    summary: 'Return All Atlas Resource Policies',
    description: 'Return all Atlas Resource Policies for the organization.',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2OrgsOrgIdResourcePolicies = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/orgs/{orgId}/resourcePolicies',
    tags: ['Resource Policies'],
    summary: 'Create One Atlas Resource Policy',
    description: 'Create one Atlas Resource Policy for an organization.',
    successStatus: 201,
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2OrgsOrgIdResourcePoliciesResourcePolicyId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/orgs/{orgId}/resourcePolicies/{resourcePolicyId}',
    tags: ['Resource Policies'],
    summary: 'Return One Atlas Resource Policy',
    description: 'Return one Atlas Resource Policy for an organization.',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      resourcePolicyId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({
          description:
            'Unique 24-hexadecimal character string that identifies the atlas resource policy.',
          examples: ['32b6e34b3d91647abb20e7b8'],
          readOnly: true,
        }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2OrgsOrgIdResourcePoliciesResourcePolicyId = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/orgs/{orgId}/resourcePolicies/{resourcePolicyId}',
    tags: ['Resource Policies'],
    summary: 'Delete One Atlas Resource Policy',
    description: 'Delete one Atlas Resource Policy for an organization.',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      resourcePolicyId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({
          description:
            'Unique 24-hexadecimal character string that identifies the atlas resource policy.',
          examples: ['32b6e34b3d91647abb20e7b8'],
          readOnly: true,
        }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2OrgsOrgIdResourcePoliciesResourcePolicyId = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/orgs/{orgId}/resourcePolicies/{resourcePolicyId}',
    tags: ['Resource Policies'],
    summary: 'Update One Atlas Resource Policy',
    description: 'Update one Atlas Resource Policy for an organization.',
    successDescription: 'Ok',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      resourcePolicyId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({
          description:
            'Unique 24-hexadecimal character string that identifies the atlas resource policy.',
          examples: ['32b6e34b3d91647abb20e7b8'],
          readOnly: true,
        }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2OrgsOrgIdResourcePoliciesValidate = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/orgs/{orgId}/resourcePolicies:validate',
    tags: ['Resource Policies'],
    summary: 'Validate One Atlas Resource Policy',
    description: 'Validate one Atlas Resource Policy for an organization.',
    successDescription: 'Ok',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2OrgsOrgIdSandboxConfig = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/orgs/{orgId}/sandboxConfig',
    tags: ['Sandbox'],
    summary: 'Return Sandbox Configuration IDs for an Organization',
    description: 'Return an array of sandbox configuration IDs for an organization.',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2OrgsOrgIdSandboxConfig = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/orgs/{orgId}/sandboxConfig',
    tags: ['Sandbox'],
    summary: 'Create One Sandbox Configuration for an Organization',
    description: 'Create one sandbox configuration for an organization.',
    successStatus: 201,
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2OrgsOrgIdSandboxConfigSandboxConfigId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/orgs/{orgId}/sandboxConfig/{sandboxConfigId}',
    tags: ['Sandbox'],
    summary: 'Return Default Sandbox Configuration for One Organization',
    description: 'Return the default sandbox configuration for an organization.',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      sandboxConfigId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['507f1f77bcf86cd799439011'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2OrgsOrgIdSandboxConfigSandboxConfigId = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/orgs/{orgId}/sandboxConfig/{sandboxConfigId}',
    tags: ['Sandbox'],
    summary: 'Delete the Default Sandbox Configuration and Disable Sandbox',
    description:
      'Delete the default sandbox configuration and disable sandbox for an organization.',
    successStatus: 204,
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      sandboxConfigId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['507f1f77bcf86cd799439011'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2OrgsOrgIdSandboxConfigSandboxConfigId = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/orgs/{orgId}/sandboxConfig/{sandboxConfigId}',
    tags: ['Sandbox'],
    summary: 'Update an Existing Sandbox Configuration',
    description: 'Update an existing sandbox configuration for an organization.',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      sandboxConfigId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['507f1f77bcf86cd799439011'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2OrgsOrgIdServiceAccounts = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/orgs/{orgId}/serviceAccounts',
    tags: ['Service Accounts'],
    summary: 'Return All Organization Service Accounts',
    description:
      'Returns all Service Accounts for the specified Organization. By default, system-managed Service Accounts are excluded. Set `includeSystemManaged=true` to include them.',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      envelope: z.stringbool().default(false).exactOptional(),
      includeSystemManaged: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2OrgsOrgIdServiceAccounts = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/orgs/{orgId}/serviceAccounts',
    tags: ['Service Accounts'],
    summary: 'Create One Organization Service Account',
    description: 'Creates one Service Account for the specified Organization.',
    successStatus: 201,
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2OrgsOrgIdServiceAccountsClientId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/orgs/{orgId}/serviceAccounts/{clientId}',
    tags: ['Service Accounts'],
    summary: 'Return One Organization Service Account',
    description: 'Returns the specified Service Account.',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      clientId: z
        .string()
        .regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)
        .meta({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2OrgsOrgIdServiceAccountsClientId = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/orgs/{orgId}/serviceAccounts/{clientId}',
    tags: ['Service Accounts'],
    summary: 'Delete One Organization Service Account',
    description: 'Deletes the specified Service Account.',
    successStatus: 204,
  })
  .input(
    z.object({
      clientId: z
        .string()
        .regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)
        .meta({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2OrgsOrgIdServiceAccountsClientId = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/orgs/{orgId}/serviceAccounts/{clientId}',
    tags: ['Service Accounts'],
    summary: 'Update One Organization Service Account',
    description: 'Updates the specified Service Account in the specified Organization.',
  })
  .input(
    z.object({
      clientId: z
        .string()
        .regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)
        .meta({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2OrgsOrgIdServiceAccountsClientIdAccessList = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/orgs/{orgId}/serviceAccounts/{clientId}/accessList',
    tags: ['Service Accounts'],
    summary: 'Return All Access List Entries for One Organization Service Account',
    description:
      'Returns all access list entries that you configured for the specified Service Account for the organization.',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      clientId: z
        .string()
        .regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)
        .meta({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2OrgsOrgIdServiceAccountsClientIdAccessList = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/orgs/{orgId}/serviceAccounts/{clientId}/accessList',
    tags: ['Service Accounts'],
    summary: 'Add Access List Entries for One Organization Service Account',
    description:
      'Add Access List Entries for the specified Service Account for the organization. Resources require all API requests to originate from IP addresses on the API access list.',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      clientId: z
        .string()
        .regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)
        .meta({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2OrgsOrgIdServiceAccountsClientIdAccessListIpAddress = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/orgs/{orgId}/serviceAccounts/{clientId}/accessList/{ipAddress}',
    tags: ['Service Accounts'],
    summary: 'Remove One Access List Entry from One Organization Service Account',
    description:
      'Removes the specified access list entry from the specified Service Account for the organization. A Service Account cannot remove its own IP address from its access list.',
    successStatus: 204,
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      clientId: z
        .string()
        .regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)
        .meta({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
      ipAddress: z
        .string()
        .regex(
          /^([0-9]{1,3}\.){3}[0-9]{1,3}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){7}[0-9a-f]{1,4}(%2[fF][0-9]{1,3})?|([0-9a-f]{1,4}\:){1,6}\:(%2[fF][0-9]{1,3})?$/,
        )
        .meta({ examples: ['192.0.2.0%2F24'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2OrgsOrgIdServiceAccountsClientIdGroups = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/orgs/{orgId}/serviceAccounts/{clientId}/groups',
    tags: ['Service Accounts'],
    summary: 'Return All Service Account Project Assignments',
    description: 'Returns a list of all projects the specified Service Account is a part of.',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      clientId: z
        .string()
        .regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)
        .meta({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      envelope: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2OrgsOrgIdServiceAccountsClientIdSecrets = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/orgs/{orgId}/serviceAccounts/{clientId}/secrets',
    tags: ['Service Accounts'],
    summary: 'Create One Organization Service Account Secret',
    description: 'Create a secret for the specified Service Account.',
    successStatus: 201,
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      clientId: z
        .string()
        .regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)
        .meta({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2OrgsOrgIdServiceAccountsClientIdSecretsSecretId = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/orgs/{orgId}/serviceAccounts/{clientId}/secrets/{secretId}',
    tags: ['Service Accounts'],
    summary: 'Delete One Organization Service Account Secret',
    description: 'Deletes the specified Service Account secret.',
    successStatus: 204,
  })
  .input(
    z.object({
      clientId: z
        .string()
        .regex(/^mdb_sa_id_[a-fA-F\d]{24}$/)
        .meta({ examples: ['mdb_sa_id_1234567890abcdef12345678'] }),
      secretId: z.string(),
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2OrgsOrgIdSettings = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/orgs/{orgId}/settings',
    tags: ['Organizations'],
    summary: 'Return Settings for One Organization',
    description: "Returns details about the specified organization's settings.",
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2OrgsOrgIdSettings = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/orgs/{orgId}/settings',
    tags: ['Organizations'],
    summary: 'Update Settings for One Organization',
    description: "Updates the organization's settings.",
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2OrgsOrgIdTeams = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/orgs/{orgId}/teams',
    tags: ['Teams'],
    summary: 'Return All Teams in One Organization',
    description:
      'Returns all teams that belong to the specified organization. Teams enable you to grant project access roles to MongoDB Cloud users. MongoDB Cloud only returns teams for which you have access.',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2OrgsOrgIdTeams = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/orgs/{orgId}/teams',
    tags: ['Teams'],
    summary: 'Create One Team in One Organization',
    description:
      'Creates one team in the specified organization. Teams enable you to grant project access roles to MongoDB Cloud users. MongoDB Cloud limits the number of teams to a maximum of 250 teams per organization.',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2OrgsOrgIdTeamsTeamId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/orgs/{orgId}/teams/{teamId}',
    tags: ['Teams'],
    summary: 'Return One Team by ID',
    description:
      'Returns one team that you identified using its unique 24-hexadecimal digit ID. This team belongs to one organization. Teams enable you to grant project access roles to MongoDB Cloud users.',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      teamId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2OrgsOrgIdTeamsTeamId = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/orgs/{orgId}/teams/{teamId}',
    tags: ['Teams'],
    summary: 'Remove One Team from One Organization',
    description:
      'Removes one team specified using its unique 24-hexadecimal digit identifier from the organization specified using its unique 24-hexadecimal digit identifier.',
    successStatus: 204,
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      teamId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2OrgsOrgIdTeamsTeamId = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/orgs/{orgId}/teams/{teamId}',
    tags: ['Teams'],
    summary: 'Rename One Team',
    description:
      'Renames one team in the specified organization. Teams enable you to grant project access roles to MongoDB Cloud users.',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      teamId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2OrgsOrgIdTeamsTeamIdUsers = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/orgs/{orgId}/teams/{teamId}/users',
    tags: ['MongoDB Cloud Users'],
    summary: 'Return All MongoDB Cloud Users Assigned to One Team',
    description:
      'Returns details about the pending and active MongoDB Cloud users associated with the specified team in the organization. Teams enable you to grant project access roles to MongoDB Cloud users. \n\n**Note**: This resource cannot be used to view details about users invited via the deprecated [Invite One MongoDB Cloud User to Join One Project](#tag/Projects/operation/createProjectInvitation) endpoint.\n\n**Note**: To return both pending and active users, use v2-{2025-02-19} or later. If using a deprecated version, only active users will be returned.',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      teamId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      username: z.email().exactOptional(),
      orgMembershipStatus: z
        .string()
        .meta({ examples: ['ACTIVE'] })
        .exactOptional(),
      orgMembershipStatuses: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(z.enum(['PENDING', 'ACTIVE', 'INVITATION_EXPIRED', 'INVITATION_REJECTED']))
            .max(4),
        )
        .exactOptional(),
      userId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2OrgsOrgIdTeamsTeamIdUsers = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/orgs/{orgId}/teams/{teamId}/users',
    tags: ['Teams'],
    summary: 'Assign MongoDB Cloud Users in One Organization to One Team',
    description:
      'Adds one or more MongoDB Cloud users from the specified organization to the specified team. Teams enable you to grant project access roles to MongoDB Cloud users. You can assign up to 250 MongoDB Cloud users from one organization to one team.\n\n**Note**: This endpoint is deprecated. Use [Add One MongoDB Cloud User to One Team](#tag/MongoDB-Cloud-Users/operation/addUserToTeam) to add an active or pending user to a team.',
    deprecated: true,
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      teamId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2OrgsOrgIdTeamsTeamIdUsersUserId = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/orgs/{orgId}/teams/{teamId}/users/{userId}',
    tags: ['Teams'],
    summary: 'Remove One MongoDB Cloud User from One Team',
    description:
      'Removes one MongoDB Cloud user from the specified team. This team belongs to one organization. Teams enable you to grant project access roles to MongoDB Cloud users. \n\n**Note**: This endpoint is deprecated. Use [Remove One MongoDB Cloud User from One Team](#tag/MongoDB-Cloud-Users/operation/removeUserFromTeam) to remove an active or pending user from a team.',
    deprecated: true,
    successStatus: 204,
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      teamId: z.string().regex(/^([a-f0-9]{24})$/),
      userId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2OrgsOrgIdTeamsTeamIdAddUser = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/orgs/{orgId}/teams/{teamId}:addUser',
    tags: ['MongoDB Cloud Users'],
    summary: 'Add One MongoDB Cloud User to One Team',
    description:
      'Adds one MongoDB Cloud user to one team. You can add an active user or a user that has not yet accepted the invitation to join the organization. \n\n**Note**: This resource cannot be used to add a user invited via the deprecated Invite One MongoDB Cloud User to Join One Project endpoint. \n\nA user whose only organization invitation has `EXPIRED` or been `REJECTED` is treated as not belonging to the organization (`USER_NOT_IN_ORG`); re-invite them to the organization first (which creates a new pending invitation), then add them to the team.',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      teamId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2OrgsOrgIdTeamsTeamIdRemoveUser = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/orgs/{orgId}/teams/{teamId}:removeUser',
    tags: ['MongoDB Cloud Users'],
    summary: 'Remove One MongoDB Cloud User from One Team',
    description:
      'Removes one MongoDB Cloud user from one team. You can remove an active user or a user that has not yet accepted the invitation to join the organization.\n\n**Note**: This resource cannot be used to remove a user invited via the deprecated Invite One MongoDB Cloud User to Join One Project endpoint.',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      teamId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2OrgsOrgIdTeamsByNameTeamName = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/orgs/{orgId}/teams/byName/{teamName}',
    tags: ['Teams'],
    summary: 'Return One Team by Name',
    description:
      'Returns one team that you identified using its human-readable name. This team belongs to one organization. Teams enable you to grant project access roles to MongoDB Cloud users.',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      teamName: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2OrgsOrgIdUsers = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/orgs/{orgId}/users',
    tags: ['MongoDB Cloud Users'],
    summary: 'Return All MongoDB Cloud Users in One Organization',
    description:
      'Returns details about the pending and active MongoDB Cloud users associated with the specified organization. \n\n**Note**: This resource cannot be used to view details about users invited via the deprecated Invite One MongoDB Cloud User to Join One Project endpoint.\n\n**Note**: To return both pending and active users, use v2-{2025-02-19} or later. If using a deprecated version, only active users will be returned.',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      username: z.email().exactOptional(),
      orgMembershipStatus: z
        .string()
        .meta({ examples: ['ACTIVE'] })
        .exactOptional(),
      orgMembershipStatuses: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(z.enum(['PENDING', 'ACTIVE', 'INVITATION_EXPIRED', 'INVITATION_REJECTED']))
            .max(4),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2OrgsOrgIdUsers = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/orgs/{orgId}/users',
    tags: ['MongoDB Cloud Users'],
    summary: 'Add One MongoDB Cloud User to One Organization',
    description:
      'Invites one new or existing MongoDB Cloud user to join the organization. The invitation to join the organization will be sent to the username provided and must be accepted within 30 days. \n\n**Note**: If the user does not have an existing MongoDB Cloud account, they will be prompted to finish setting up an account upon accepting the invitation. If the user already has an account, they will still receive an invitation to access the organization. \n\nReplaces `INVITATION_EXPIRED` and `INVITATION_REJECTED` user with the same email. A conflict, if and only if, there is an existing `PENDING` or `ACTIVE` user.',
    successStatus: 201,
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2OrgsOrgIdUsersUserId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/orgs/{orgId}/users/{userId}',
    tags: ['MongoDB Cloud Users'],
    summary: 'Return One MongoDB Cloud User in One Organization',
    description:
      'Returns information about the specified MongoDB Cloud user within the context of the specified organization. \n\n**Note**: This resource can only be used to fetch information about MongoDB Cloud human users. To return information about an API Key, use the [Return One Organization API Key](#tag/Programmatic-API-Keys/operation/getApiKey) endpoint.\n\n**Note**: This resource does not return information about pending users invited via the deprecated [Invite One MongoDB Cloud User to Join One Project](#tag/Projects/operation/createProjectInvitation) endpoint.',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      userId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      orgMembershipStatuses: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(z.enum(['PENDING', 'ACTIVE', 'INVITATION_EXPIRED', 'INVITATION_REJECTED']))
            .max(4),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAtlasV2OrgsOrgIdUsersUserId = os
  .route({
    method: 'DELETE',
    path: '/api/atlas/v2/orgs/{orgId}/users/{userId}',
    tags: ['MongoDB Cloud Users'],
    summary: 'Remove One MongoDB Cloud User from One Organization',
    description:
      'Removes one MongoDB Cloud user in the specified organization. You can remove an active user or a user that has not yet accepted the invitation to join the organization. \n\n**Note**: This resource cannot be used to remove pending users invited via the deprecated Invite One MongoDB Cloud User to Join One Project endpoint.\n\n**Note**: To remove pending or active users, use v2-{2025-02-19} or later. If using a deprecated version, only active users can be removed.',
    successStatus: 204,
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      userId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAtlasV2OrgsOrgIdUsersUserId = os
  .route({
    method: 'PATCH',
    path: '/api/atlas/v2/orgs/{orgId}/users/{userId}',
    tags: ['MongoDB Cloud Users'],
    summary: 'Update One MongoDB Cloud User in One Organization',
    description:
      'Updates one MongoDB Cloud user in the specified organization. You can update an active user or a user that has not yet accepted the invitation to join the organization. \n\n**Note**: Only include the fields you wish to update in the request body. Supplying a field with an empty value will reset that field on the user.\n\n**Note**: This resource cannot be used to update pending users invited via the deprecated Invite One MongoDB Cloud User to Join One Project endpoint.',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      userId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiAtlasV2OrgsOrgIdUsersUserIdRoles = os
  .route({
    method: 'PUT',
    path: '/api/atlas/v2/orgs/{orgId}/users/{userId}/roles',
    tags: ['Organizations'],
    summary: 'Update Organization Roles for One MongoDB Cloud User',
    description:
      'Updates the roles of the specified user in the specified organization. To specify the user to update, provide the unique 24-hexadecimal digit string that identifies the user in the specified organization.',
    deprecated: true,
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      userId: z.string().regex(/^([a-f0-9]{24})$/),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      envelope: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2OrgsOrgIdUsersUserIdAddRole = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/orgs/{orgId}/users/{userId}:addRole',
    tags: ['MongoDB Cloud Users'],
    summary: 'Add One Organization Role to One MongoDB Cloud User',
    description:
      'Adds one organization-level role to the MongoDB Cloud user. You can add a role to an active user or a user that has not yet accepted the invitation to join the organization. \n\n**Note**: This operation is atomic.\n\n**Note**: This resource cannot be used to add a role to users invited using the deprecated Invite One MongoDB Cloud User to Join One Project endpoint.',
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      userId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2OrgsOrgIdUsersUserIdRemoveRole = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/orgs/{orgId}/users/{userId}:removeRole',
    tags: ['MongoDB Cloud Users'],
    summary: 'Remove One Organization Role from One MongoDB Cloud User',
    description:
      "Removes one organization-level role from the MongoDB Cloud user. You can remove a role from an active user or a user that has not yet accepted the invitation to join the organization. To replace a user's only role, add the new role before removing the old role. A user must have at least one role at all times.\n\n**Note**: This operation is atomic.\n\n**Note**: This resource cannot be used to remove a role from users invited using the deprecated Invite One MongoDB Cloud User to Join One Project endpoint.",
  })
  .input(
    z.object({
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['4888442a3354817a7320eb61'] }),
      userId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2RateLimits = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/rateLimits',
    tags: ['Rate Limiting'],
    summary: 'Return All Rate Limits',
    description: 'Get all rate limits for all v2 Atlas Administration API endpoint sets.',
  })
  .input(
    z.object({
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      envelope: z.stringbool().default(false).exactOptional(),
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] })
        .exactOptional(),
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] })
        .exactOptional(),
      userId: z
        .string()
        .meta({ examples: ['mdb_sa_id_1234567890abcdef12345678'] })
        .exactOptional(),
      ipAddress: z
        .string()
        .regex(/^((25[0-5]|(2[0-4]|1\d|[1-9]|)\d)(\.(?!$)|$)){4}|([0-9a-f]{1,4}:){7}[0-9a-f]{1,4}$/)
        .meta({ examples: ['127.0.0.1'] })
        .exactOptional(),
      name: z
        .string()
        .meta({ examples: ['Rate Limits Inspection'] })
        .exactOptional(),
      endpointPath: z
        .string()
        .meta({ examples: ['/api/atlas/v2/clusters'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2RateLimitsEndpointSetId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/rateLimits/{endpointSetId}',
    tags: ['Rate Limiting'],
    summary: 'Return One Rate Limit',
    description: 'Get one rate limit endpoint set.',
  })
  .input(
    z.object({
      endpointSetId: z.string().meta({ examples: ['rateLimitsInspection_group'] }),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
      envelope: z.stringbool().default(false).exactOptional(),
      groupId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] })
        .exactOptional(),
      orgId: z
        .string()
        .regex(/^([a-f0-9]{24})$/)
        .meta({ examples: ['32b6e34b3d91647abb20e7b8'] })
        .exactOptional(),
      userId: z
        .string()
        .meta({ examples: ['mdb_sa_id_1234567890abcdef12345678'] })
        .exactOptional(),
      ipAddress: z
        .string()
        .regex(/^((25[0-5]|(2[0-4]|1\d|[1-9]|)\d)(\.(?!$)|$)){4}|([0-9a-f]{1,4}:){7}[0-9a-f]{1,4}$/)
        .meta({ examples: ['127.0.0.1'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2SkuServices = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/skuServices',
    tags: ['Invoices'],
    summary: 'Return All Stock Keeping Unit Services',
    description:
      'Returns all launched SKU services. SKU services are the customer-facing categories that SKUs are grouped under on MongoDB invoices.',
  })
  .input(
    z.object({
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2Skus = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/skus',
    tags: ['Invoices'],
    summary: 'Return All Stock Keeping Units',
    description:
      'Returns all available SKUs (Stock Keeping Units) that can appear on MongoDB invoices. SKUs represent different products and services offered by MongoDB.',
  })
  .input(
    z.object({
      envelope: z.stringbool().default(false).exactOptional(),
      includeCount: z.stringbool().default(true).exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      pageNum: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2SkusSkuId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/skus/{skuId}',
    tags: ['Invoices'],
    summary: 'Return One Stock Keeping Unit',
    description:
      'Returns details about a single SKU (Stock Keeping Unit) by its identifier. SKUs represent different products and services offered by MongoDB.',
  })
  .input(
    z.object({
      skuId: z.string(),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2UnauthControlPlaneIPAddresses = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/unauth/controlPlaneIPAddresses',
    tags: ['Root'],
    summary: 'Return All Control Plane IP Addresses',
    description: 'Returns all control plane IP addresses.',
  })
  .input(z.object({ envelope: z.stringbool().default(false).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2UnauthEphemeralClustersClusterId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/unauth/ephemeralClusters/{clusterId}',
    tags: ['Ephemeral Clusters'],
    summary: 'Return One Ephemeral Atlas Cluster',
    description:
      'Returns the details for one Atlas Ephemeral cluster.\n\nTo learn more about Ephemeral clusters, see [Create an Atlas Ephemeral Cluster](https://dochub.mongodb.org/core/create-ephemeral-cluster) in the MongoDB Atlas documentation.',
  })
  .input(z.object({ clusterId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2UnauthEphemeralClustersCreate = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/unauth/ephemeralClusters:create',
    tags: ['Ephemeral Clusters'],
    summary: 'Create One Ephemeral Atlas Cluster',
    description:
      "Creates an Atlas Ephemeral cluster and returns its connection and claim details.\n\nAn Ephemeral cluster is a temporary Free cluster that you can create and connect to without an Atlas account. Atlas pauses the cluster 2 days after creation and deletes it 7 days after creation unless you claim it to an Atlas account.\n\nClaiming an Ephemeral cluster converts it into a standard Free cluster with no expiration date and moves it into a new or existing Atlas organization. Until you claim the cluster, you can read and write its data but can't perform administrative operations, such as scaling the cluster, adding database users, or changing network access.\n\nAtlas deploys all Ephemeral clusters to AWS `us-east-1` and allows connections from any IP address (`0.0.0.0/0`). To learn more about Ephemeral clusters, see [Create an Atlas Ephemeral Cluster](https://dochub.mongodb.org/core/create-ephemeral-cluster) in the MongoDB Atlas documentation.",
    successStatus: 201,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAtlasV2Users = os
  .route({
    method: 'POST',
    path: '/api/atlas/v2/users',
    tags: ['MongoDB Cloud Users'],
    summary: 'Create One MongoDB Cloud User',
    description:
      "Creates one MongoDB Cloud user account. A MongoDB Cloud user account grants access to only the MongoDB Cloud application. To grant database access, create a database user. MongoDB Cloud sends an email to the users you specify, inviting them to join the project. Invited users don't have access to the project until they accept the invitation. Invitations expire after 30 days.\n\n MongoDB Cloud limits MongoDB Cloud user membership to a maximum of 250 MongoDB Cloud users per team. MongoDB Cloud limits MongoDB Cloud user membership to 500 MongoDB Cloud users per project and 500 MongoDB Cloud users per organization, which includes the combined membership of all projects in the organization. MongoDB Cloud raises an error if an operation exceeds these limits. For example, if you have an organization with five projects, and each project has 100 MongoDB Cloud users, and each MongoDB Cloud user belongs to only one project, you can't add any MongoDB Cloud users to this organization without first removing existing MongoDB Cloud users from the organization.",
    deprecated: true,
  })
  .input(
    z.object({
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2UsersUserId = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/users/{userId}',
    tags: ['MongoDB Cloud Users'],
    summary: 'Return One MongoDB Cloud User by ID',
    description:
      "Returns the details for one MongoDB Cloud user account with the specified unique identifier for the user. You can't use this endpoint to return information on an API Key. To return information about an API Key, use the Return One Organization API Key endpoint. You can always retrieve your own user account. If you are the owner of a MongoDB Cloud organization or project, you can also retrieve the user profile for any user with membership in that organization or project.",
    deprecated: true,
  })
  .input(
    z.object({
      userId: z.string().regex(/^([a-f0-9]{24})$/),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAtlasV2UsersByNameUserName = os
  .route({
    method: 'GET',
    path: '/api/atlas/v2/users/byName/{userName}',
    tags: ['MongoDB Cloud Users'],
    summary: 'Return One MongoDB Cloud User by Username',
    description:
      "Returns the details for one MongoDB Cloud user account with the specified username. You can't use this endpoint to return information about an API Key. To return information about an API Key, use the Return One Organization API Key endpoint.",
    deprecated: true,
  })
  .input(
    z.object({
      userName: z
        .string()
        .regex(
          /^[a-z0-9!#$%&'*+\/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+\/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/,
        ),
      envelope: z.stringbool().default(false).exactOptional(),
      pretty: z
        .stringbool()
        .default(false)
        .meta({
          externalDocs: {
            description: 'Prettyprint',
            url: 'https://en.wikipedia.org/wiki/Prettyprint',
          },
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
