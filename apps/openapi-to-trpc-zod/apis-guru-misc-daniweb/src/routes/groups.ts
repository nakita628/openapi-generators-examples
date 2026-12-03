import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  EndpointDeleteGroupsIDMembershipsSchema,
  EndpointDeleteGroupsMessagesIDSchema,
  EndpointGetGroupsIDMembershipsSchema,
  EndpointGetGroupsIDMessagesSchema,
  EndpointGetGroupsIDSchema,
  EndpointGetGroupsIDStatusesSchema,
  EndpointGetGroupsMessagesIDMetadataCollectionsSchema,
  EndpointGetGroupsMessagesIDMetadataSchema,
  EndpointGetGroupsMessagesIDSchema,
  EndpointGetGroupsSchema,
  EndpointGetGroupsStatusesSchema,
  EndpointPatchGroupsIDMembershipsSchema,
  EndpointPatchGroupsIDSchema,
  EndpointPostGroupsIDMembershipsSchema,
  EndpointPostGroupsIDMessagesSchema,
  EndpointPostGroupsIDSchedulesSchema,
  EndpointPostGroupsMessagesIDMetadataSchema,
  EndpointPostGroupsMessagesMetadataFiltersSchema,
  EndpointPostGroupsSchedulesSchema,
  EndpointPostGroupsSchema,
} from '../components'

const t = initTRPC.create()

export const groupsRouter = t.router({
  getGroups: t.procedure
    .input(
      z.object({
        offset: z.int32().default(0).exactOptional(),
        limit: z.int32().default(50).exactOptional(),
      }),
    )
    .output(EndpointGetGroupsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroups: t.procedure.output(EndpointPostGroupsSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postGroupsMessagesMetadataFilters: t.procedure
    .output(EndpointPostGroupsMessagesMetadataFiltersSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsMessagesID: t.procedure
    .input(z.object({ ID: z.array(z.int32().min(1)).max(100) }))
    .output(EndpointGetGroupsMessagesIDSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsMessagesID: t.procedure
    .input(z.object({ ID: z.array(z.int32().min(1)).max(100) }))
    .output(EndpointDeleteGroupsMessagesIDSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsMessagesIDMetadata: t.procedure
    .input(
      z.object({
        ID: z.int32().min(1),
        offset: z.int32().default(0).exactOptional(),
        limit: z.int32().default(50).exactOptional(),
      }),
    )
    .output(EndpointGetGroupsMessagesIDMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsMessagesIDMetadata: t.procedure
    .input(z.object({ ID: z.int32().min(1) }))
    .output(EndpointPostGroupsMessagesIDMetadataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsMessagesIDMetadataCollections: t.procedure
    .input(z.object({ ID: z.int32().min(1) }))
    .output(EndpointGetGroupsMessagesIDMetadataCollectionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsSchedules: t.procedure.output(EndpointPostGroupsSchedulesSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGroupsStatuses: t.procedure
    .input(
      z.object({
        existing_membership: z.boolean().default(false).exactOptional(),
        offset: z.int32().default(0).exactOptional(),
        limit: z.int32().default(50).exactOptional(),
      }),
    )
    .output(EndpointGetGroupsStatusesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsID: t.procedure
    .input(z.object({ ID: z.array(z.int32().min(1)).max(100) }))
    .output(EndpointGetGroupsIDSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGroupsID: t.procedure
    .input(z.object({ ID: z.int32().min(1) }))
    .output(EndpointPatchGroupsIDSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsIDMemberships: t.procedure
    .input(
      z.object({
        ID: z.array(z.int32().min(1)).max(100),
        moderators_only: z.boolean().default(false).exactOptional(),
        offset: z.int32().default(0).exactOptional(),
      }),
    )
    .output(EndpointGetGroupsIDMembershipsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsIDMemberships: t.procedure
    .input(z.object({ ID: z.int32().min(1) }))
    .output(EndpointPostGroupsIDMembershipsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsIDMemberships: t.procedure
    .input(z.object({ ID: z.int32().min(1) }))
    .output(EndpointDeleteGroupsIDMembershipsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGroupsIDMemberships: t.procedure
    .input(z.object({ ID: z.int32().min(1) }))
    .output(EndpointPatchGroupsIDMembershipsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsIDMessages: t.procedure
    .input(
      z.object({
        ID: z.int32().min(1),
        gt_message_id: z.int32().exactOptional(),
        exclude_self: z.boolean().default(false).exactOptional(),
        include_deleted: z.boolean().default(false).exactOptional(),
        date: z.string().exactOptional(),
        bubbled: z.boolean().default(false).exactOptional(),
        record_seen: z.boolean().default(false).exactOptional(),
        timeout: z.int32().default(0).exactOptional(),
        offset: z.int32().default(0).exactOptional(),
        limit: z.int32().default(50).exactOptional(),
      }),
    )
    .output(EndpointGetGroupsIDMessagesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsIDMessages: t.procedure
    .input(z.object({ ID: z.int32().min(1) }))
    .output(EndpointPostGroupsIDMessagesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsIDSchedules: t.procedure
    .input(z.object({ ID: z.array(z.int32().min(1)).max(100) }))
    .output(EndpointPostGroupsIDSchedulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsIDStatuses: t.procedure
    .input(z.object({ ID: z.array(z.int32().min(1)).max(100) }))
    .output(EndpointGetGroupsIDStatusesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
