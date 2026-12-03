import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AddonConfigProviderViewSchema,
  EnvVarSchema,
  NetworkGroupSchema,
  PeerSchema,
  Schema1Schema,
  WannabeEnvVarSchema,
  WannabeExternalPeerSchema,
  WannabeNetworkGroupSchema,
  WireGuardConfigurationSchema,
} from '../components'

const t = initTRPC.create()

export const v4Router = t.router({
  getV4AddonProvidersAddonMatomoAddonsMatomoId: t.procedure
    .input(z.object({ matomoId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4AddonProvidersAddonMatomoTokenValidate: t.procedure
    .input(z.object({ keycloakToken: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4AddonProvidersConfigProviderAddonsConfigurationProviderId: t.procedure
    .input(z.object({ configurationProviderId: z.string() }))
    .output(AddonConfigProviderViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnv: t.procedure
    .input(z.object({ configurationProviderId: z.string() }))
    .output(z.array(EnvVarSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnv: t.procedure
    .input(z.object({ configurationProviderId: z.string(), body: z.array(WannabeEnvVarSchema) }))
    .output(z.array(EnvVarSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroups: t.procedure
    .input(z.object({ ownerId: z.string() }))
    .output(z.array(NetworkGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NetworkgroupsOrganisationsOwnerIdNetworkgroups: t.procedure
    .input(z.object({ ownerId: z.string(), body: WannabeNetworkGroupSchema }))
    .output(NetworkGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupId: t.procedure
    .input(z.object({ ownerId: z.string(), networkGroupId: z.string() }))
    .output(NetworkGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupId: t.procedure
    .input(z.object({ ownerId: z.string(), networkGroupId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdExternalPeers: t.procedure
    .input(
      z.object({
        ownerId: z.string(),
        networkGroupId: z.string(),
        body: WannabeExternalPeerSchema,
      }),
    )
    .output(PeerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdExternalPeersPeerId:
    t.procedure
      .input(z.object({ ownerId: z.string(), networkGroupId: z.string(), peerId: z.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembers: t.procedure
    .input(z.object({ ownerId: z.string(), networkGroupId: z.string() }))
    .output(z.array(Schema1Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembers: t.procedure
    .input(
      z.object({
        ownerId: z.string(),
        networkGroupId: z.string(),
        email: z.string(),
        job: z.string().exactOptional(),
        role: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMemberId: t.procedure
    .input(z.object({ ownerId: z.string(), networkGroupId: z.string(), memberId: z.string() }))
    .output(Schema1Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMemberId: t.procedure
    .input(z.object({ ownerId: z.string(), networkGroupId: z.string(), memberId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeers: t.procedure
    .input(z.object({ ownerId: z.string(), networkGroupId: z.string() }))
    .output(z.array(PeerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerId: t.procedure
    .input(z.object({ ownerId: z.string(), networkGroupId: z.string(), peerId: z.string() }))
    .output(PeerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerId: t.procedure
    .input(z.object({ ownerId: z.string(), networkGroupId: z.string(), peerId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfiguration:
    t.procedure
      .input(z.object({ ownerId: z.string(), networkGroupId: z.string(), peerId: z.string() }))
      .output(WireGuardConfigurationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfigurationStream:
    t.procedure
      .input(z.object({ ownerId: z.string(), networkGroupId: z.string(), peerId: z.string() }))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdStream: t.procedure
    .input(z.object({ ownerId: z.string(), networkGroupId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
