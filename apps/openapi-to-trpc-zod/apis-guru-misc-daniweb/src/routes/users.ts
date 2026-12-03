import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  EndpointGetUsersIDGroupsMessagesSchema,
  EndpointGetUsersIDGroupsSchema,
  EndpointGetUsersIDMetadataCollectionsSchema,
  EndpointGetUsersIDMetadataSchema,
  EndpointGetUsersIDPositionsSchema,
  EndpointGetUsersIDSchema,
  EndpointGetUsersIDSynergiesSchema,
  EndpointGetUsersNearbySchema,
  EndpointGetUsersSchema,
  EndpointPatchUsersIDSynergiesSchema,
  EndpointPatchUsersSchema,
  EndpointPostUsersIDMessagesSchema,
  EndpointPostUsersIDMetadataSchema,
  EndpointPostUsersInvitesSchema,
  EndpointPostUsersMetadataFiltersSchema,
  EndpointPostUsersSearchesSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(
      z.object({
        filter: z
          .enum(['connections', 'matches', 'skipped', 'muted'])
          .default('connections')
          .exactOptional(),
        order_by: z
          .enum(['id', 'last_activity', 'first_name', 'last_name', 'industry'])
          .default('id')
          .exactOptional(),
        bubbled: z.boolean().default(false).exactOptional(),
        offset: z.int32().default(0).exactOptional(),
        limit: z.int32().default(50).exactOptional(),
      }),
    )
    .output(EndpointGetUsersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersInvites: t.procedure.output(EndpointPostUsersInvitesSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersMetadataFilters: t.procedure
    .output(EndpointPostUsersMetadataFiltersSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersNearby: t.procedure
    .input(
      z.object({
        latitude: z.float32().exactOptional(),
        longitude: z.float32().exactOptional(),
        offset: z.int32().default(0).exactOptional(),
        limit: z.int32().default(50).exactOptional(),
      }),
    )
    .output(EndpointGetUsersNearbySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersSearches: t.procedure.output(EndpointPostUsersSearchesSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersID: t.procedure
    .input(z.object({ ID: z.array(z.int32().min(1)).max(100) }))
    .output(EndpointGetUsersIDSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIDGroups: t.procedure
    .input(z.object({ ID: z.int32().min(1) }))
    .output(EndpointGetUsersIDGroupsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIDGroupsMessages: t.procedure
    .input(
      z.object({
        ID: z.int32().min(1),
        offset: z.int32().default(0).exactOptional(),
        limit: z.int32().default(50).exactOptional(),
      }),
    )
    .output(EndpointGetUsersIDGroupsMessagesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIDMessages: t.procedure
    .input(z.object({ ID: z.int32().min(1) }))
    .output(EndpointPostUsersIDMessagesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIDMetadata: t.procedure
    .input(
      z.object({
        ID: z.int32().min(1),
        offset: z.int32().default(0).exactOptional(),
        limit: z.int32().default(50).exactOptional(),
      }),
    )
    .output(EndpointGetUsersIDMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIDMetadata: t.procedure
    .input(z.object({ ID: z.int32().min(1) }))
    .output(EndpointPostUsersIDMetadataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIDMetadataCollections: t.procedure
    .input(z.object({ ID: z.int32().min(1) }))
    .output(EndpointGetUsersIDMetadataCollectionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIDPositions: t.procedure
    .input(z.object({ ID: z.int32().min(1), bubbled: z.boolean().default(false).exactOptional() }))
    .output(EndpointGetUsersIDPositionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIDSynergies: t.procedure
    .input(z.object({ ID: z.array(z.int32().min(1)).max(100) }))
    .output(EndpointGetUsersIDSynergiesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersIDSynergies: t.procedure
    .input(z.object({ ID: z.int32().min(1) }))
    .output(EndpointPatchUsersIDSynergiesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsers: t.procedure.output(EndpointGetUsersSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchUsers: t.procedure.output(EndpointPatchUsersSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
