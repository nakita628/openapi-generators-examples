import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ matomoId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4AddonProvidersAddonMatomoTokenValidate: t.procedure
    .input(v.partial(v.object({ keycloakToken: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4AddonProvidersConfigProviderAddonsConfigurationProviderId: t.procedure
    .input(v.object({ configurationProviderId: v.string() }))
    .output(AddonConfigProviderViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnv: t.procedure
    .input(v.object({ configurationProviderId: v.string() }))
    .output(v.array(EnvVarSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4AddonProvidersConfigProviderAddonsConfigurationProviderIdEnv: t.procedure
    .input(v.object({ configurationProviderId: v.string(), body: v.array(WannabeEnvVarSchema) }))
    .output(v.array(EnvVarSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroups: t.procedure
    .input(v.object({ ownerId: v.string() }))
    .output(v.array(NetworkGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NetworkgroupsOrganisationsOwnerIdNetworkgroups: t.procedure
    .input(v.object({ ownerId: v.string(), body: WannabeNetworkGroupSchema }))
    .output(NetworkGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupId: t.procedure
    .input(v.object({ ownerId: v.string(), networkGroupId: v.string() }))
    .output(NetworkGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupId: t.procedure
    .input(v.object({ ownerId: v.string(), networkGroupId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdExternalPeers: t.procedure
    .input(
      v.object({
        ownerId: v.string(),
        networkGroupId: v.string(),
        body: WannabeExternalPeerSchema,
      }),
    )
    .output(PeerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdExternalPeersPeerId:
    t.procedure
      .input(v.object({ ownerId: v.string(), networkGroupId: v.string(), peerId: v.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembers: t.procedure
    .input(v.object({ ownerId: v.string(), networkGroupId: v.string() }))
    .output(v.array(Schema1Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembers: t.procedure
    .input(
      v.object({
        ownerId: v.string(),
        networkGroupId: v.string(),
        email: v.string(),
        job: v.optional(v.string()),
        role: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMemberId: t.procedure
    .input(v.object({ ownerId: v.string(), networkGroupId: v.string(), memberId: v.string() }))
    .output(Schema1Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdMembersMemberId: t.procedure
    .input(v.object({ ownerId: v.string(), networkGroupId: v.string(), memberId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeers: t.procedure
    .input(v.object({ ownerId: v.string(), networkGroupId: v.string() }))
    .output(v.array(PeerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerId: t.procedure
    .input(v.object({ ownerId: v.string(), networkGroupId: v.string(), peerId: v.string() }))
    .output(PeerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerId: t.procedure
    .input(v.object({ ownerId: v.string(), networkGroupId: v.string(), peerId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfiguration:
    t.procedure
      .input(v.object({ ownerId: v.string(), networkGroupId: v.string(), peerId: v.string() }))
      .output(WireGuardConfigurationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdPeersPeerIdWireguardConfigurationStream:
    t.procedure
      .input(v.object({ ownerId: v.string(), networkGroupId: v.string(), peerId: v.string() }))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV4NetworkgroupsOrganisationsOwnerIdNetworkgroupsNetworkGroupIdStream: t.procedure
    .input(v.object({ ownerId: v.string(), networkGroupId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
