import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AddonConfigProviderViewSchema,
  EnvVarSchema,
  NetworkGroupSchema,
  PeerSchema,
  Schema1Schema,
  WireGuardConfigurationSchema,
} from '../components'

export const getV4AddonProvidersAddonMatomoAddonsMatomoId = os
  .route({
    method: 'GET',
    path: '/v4/addon-providers/addon-matomo/addons/{matomoId}',
    tags: ['all', 'addons'],
    summary: 'Get Matomo addon',
  })
  .input(z.object({ matomoId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV4AddonProvidersAddonMatomoTokenValidate = os
  .route({
    method: 'GET',
    path: '/v4/addon-providers/addon-matomo/token/validate',
    tags: ['all'],
    summary: 'Validate a keycloak token',
  })
  .input(z.object({ keycloakToken: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV4AddonProvidersConfigProviderAddonsConfigurationProviderId = os
  .route({
    method: 'GET',
    path: '/v4/addon-providers/config-provider/addons/{configurationProviderId}',
    tags: ['all', 'addons'],
    summary: 'Get Addon provider configuration',
    successDescription: 'requested config provider object',
  })
  .input(z.object({ configurationProviderId: z.string() }))
  .output(AddonConfigProviderViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnv = os
  .route({
    method: 'GET',
    path: '/v4/addon-providers/config-provider/addons/{configurationProviderId}/env',
    tags: ['all', 'addons'],
    summary: "Get provider's addon environment",
    successDescription: 'config provider environment variables',
  })
  .input(z.object({ configurationProviderId: z.string() }))
  .output(z.array(EnvVarSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnv = os
  .route({
    method: 'PUT',
    path: '/v4/addon-providers/config-provider/addons/{configurationProviderId}/env',
    tags: ['all', 'addons'],
    summary: "Update provider's addon environment",
    successDescription: 'updated config providers environment variables',
  })
  .input(z.object({ configurationProviderId: z.string() }))
  .output(z.array(EnvVarSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV4NetworkgroupsOrganisationsOwnerIdNetworkgroups = os
  .route({
    method: 'GET',
    path: '/v4/networkgroups/organisations/{ownerId}/networkgroups',
    tags: ['all', 'organisations', 'networkgroups'],
    summary: 'List Network Groups',
    description: 'Lists Network Groups from an owner.',
    successDescription: 'Success',
  })
  .input(z.object({ ownerId: z.string() }))
  .output(z.array(NetworkGroupSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV4NetworkgroupsOrganisationsOwnerIdNetworkgroups = os
  .route({
    method: 'POST',
    path: '/v4/networkgroups/organisations/{ownerId}/networkgroups',
    tags: ['all', 'organisations', 'networkgroups'],
    summary: 'Create Network Group',
    description: 'Creates a Network Group.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(z.object({ ownerId: z.string() }))
  .output(NetworkGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupId = os
  .route({
    method: 'GET',
    path: '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}',
    tags: ['all', 'organisations', 'networkgroups'],
    summary: 'Get Network Group',
    description: 'Gets details of a Network Group.',
    successDescription: 'Success',
  })
  .input(z.object({ ownerId: z.string(), networkGroupId: z.string() }))
  .output(NetworkGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupId = os
  .route({
    method: 'DELETE',
    path: '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}',
    tags: ['all', 'organisations', 'networkgroups'],
    summary: 'Delete Network Group',
    description: 'Deletes a Network Group.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ ownerId: z.string(), networkGroupId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdExternalPeers = os
  .route({
    method: 'POST',
    path: '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/external-peers',
    tags: ['all', 'organisations', 'networkgroups'],
    summary: 'Add external peer',
    description: 'Adds an external peer to a Network Group.',
    successDescription: 'Success',
  })
  .input(z.object({ ownerId: z.string(), networkGroupId: z.string() }))
  .output(PeerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdExternalPeersPeerId =
  os
    .route({
      method: 'DELETE',
      path: '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/external-peers/{peerId}',
      tags: ['all', 'organisations', 'networkgroups'],
      summary: 'Remove external peer',
      description: 'Removes an external peer from a Network Group.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(z.object({ ownerId: z.string(), networkGroupId: z.string(), peerId: z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembers = os
  .route({
    method: 'GET',
    path: '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/members',
    tags: ['all', 'organisations', 'networkgroups'],
    summary: 'List members',
    description: 'Lists members in a Network Group.',
    successDescription: 'Success',
  })
  .input(z.object({ ownerId: z.string(), networkGroupId: z.string() }))
  .output(z.array(Schema1Schema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembers = os
  .route({
    method: 'POST',
    path: '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/members',
    tags: ['all', 'organisations', 'networkgroups'],
    summary: 'Add member',
    description: 'Adds a member to a Network Group.',
    successStatus: 202,
  })
  .input(
    z.object({
      ownerId: z.string(),
      networkGroupId: z.string(),
      email: z.string(),
      job: z.string().exactOptional(),
      role: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMemberId = os
  .route({
    method: 'GET',
    path: '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/members/{memberId}',
    tags: ['all', 'organisations', 'networkgroups'],
    summary: 'Get member',
    description: 'Gets details of a Network Group member.',
    successDescription: 'Success',
  })
  .input(z.object({ ownerId: z.string(), networkGroupId: z.string(), memberId: z.string() }))
  .output(Schema1Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMemberId =
  os
    .route({
      method: 'DELETE',
      path: '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/members/{memberId}',
      tags: ['all', 'organisations', 'networkgroups'],
      summary: 'Remove member',
      description: 'Removes a member from a Network Group.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(z.object({ ownerId: z.string(), networkGroupId: z.string(), memberId: z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeers = os
  .route({
    method: 'GET',
    path: '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/peers',
    tags: ['all', 'organisations', 'networkgroups'],
    summary: 'List peers',
    description: 'Lists peers in a Network Group.',
    successDescription: 'Success',
  })
  .input(z.object({ ownerId: z.string(), networkGroupId: z.string() }))
  .output(z.array(PeerSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerId = os
  .route({
    method: 'GET',
    path: '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/peers/{peerId}',
    tags: ['all', 'organisations', 'networkgroups'],
    summary: 'Get peer',
    description: 'Gets details of a Network Group peer.',
    successDescription: 'Success',
  })
  .input(z.object({ ownerId: z.string(), networkGroupId: z.string(), peerId: z.string() }))
  .output(PeerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerId = os
  .route({
    method: 'DELETE',
    path: '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/peers/{peerId}',
    tags: ['all', 'organisations', 'networkgroups'],
    summary: 'Remove peer',
    description: 'Removes a peer from a Network Group.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ ownerId: z.string(), networkGroupId: z.string(), peerId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfiguration =
  os
    .route({
      method: 'GET',
      path: '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/peers/{peerId}/wireguard/configuration',
      tags: ['all', 'organisations', 'networkgroups'],
      summary: 'Get WireGuard® configuration',
      description:
        'Gets the current WireGuard® tunnel configuration file for a Network Group peer.',
      successDescription: 'Success',
    })
    .input(z.object({ ownerId: z.string(), networkGroupId: z.string(), peerId: z.string() }))
    .output(WireGuardConfigurationSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfigurationStream =
  os
    .route({
      method: 'GET',
      path: '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/peers/{peerId}/wireguard/configuration/stream',
      tags: ['all', 'organisations', 'networkgroups'],
      summary: 'Get WireGuard® configuration',
      description:
        'Gets the current WireGuard® tunnel configuration file for a Network Group peer as a Server Sent Event.',
      successDescription: 'Success',
    })
    .input(z.object({ ownerId: z.string(), networkGroupId: z.string(), peerId: z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdStream = os
  .route({
    method: 'GET',
    path: '/v4/networkgroups/organisations/{ownerId}/networkgroups/{networkGroupId}/stream',
    tags: ['all', 'organisations', 'networkgroups'],
    summary: 'Network Group SSE',
    description: 'Retrieves the current Network Group details as a Server Sent Event.',
    successDescription: 'Success',
  })
  .input(z.object({ ownerId: z.string(), networkGroupId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
