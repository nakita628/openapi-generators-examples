import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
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
    .input(
      v.object({
        ID: v.pipe(
          v.array(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
          ),
          v.maxLength(100),
        ),
      }),
    )
    .output(EndpointGetGroupsMessagesIDSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsMessagesID: t.procedure
    .input(
      v.object({
        ID: v.pipe(
          v.array(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
          ),
          v.maxLength(100),
        ),
      }),
    )
    .output(EndpointDeleteGroupsMessagesIDSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsMessagesIDMetadata: t.procedure
    .input(
      v.object({
        ID: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
      }),
    )
    .output(EndpointGetGroupsMessagesIDMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsMessagesIDMetadata: t.procedure
    .input(
      v.object({
        ID: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      }),
    )
    .output(EndpointPostGroupsMessagesIDMetadataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsMessagesIDMetadataCollections: t.procedure
    .input(
      v.object({
        ID: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      }),
    )
    .output(EndpointGetGroupsMessagesIDMetadataCollectionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsSchedules: t.procedure.output(EndpointPostGroupsSchedulesSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGroupsStatuses: t.procedure
    .input(
      v.object({
        existing_membership: v.optional(v.boolean(), false),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
      }),
    )
    .output(EndpointGetGroupsStatusesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsID: t.procedure
    .input(
      v.object({
        ID: v.pipe(
          v.array(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
          ),
          v.maxLength(100),
        ),
      }),
    )
    .output(EndpointGetGroupsIDSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGroupsID: t.procedure
    .input(
      v.object({
        ID: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      }),
    )
    .output(EndpointPatchGroupsIDSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsIDMemberships: t.procedure
    .input(
      v.object({
        ID: v.pipe(
          v.array(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
          ),
          v.maxLength(100),
        ),
        moderators_only: v.optional(v.boolean(), false),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
      }),
    )
    .output(EndpointGetGroupsIDMembershipsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsIDMemberships: t.procedure
    .input(
      v.object({
        ID: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      }),
    )
    .output(EndpointPostGroupsIDMembershipsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsIDMemberships: t.procedure
    .input(
      v.object({
        ID: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      }),
    )
    .output(EndpointDeleteGroupsIDMembershipsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGroupsIDMemberships: t.procedure
    .input(
      v.object({
        ID: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      }),
    )
    .output(EndpointPatchGroupsIDMembershipsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsIDMessages: t.procedure
    .input(
      v.object({
        ID: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        gt_message_id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        exclude_self: v.optional(v.boolean(), false),
        include_deleted: v.optional(v.boolean(), false),
        date: v.optional(v.string()),
        bubbled: v.optional(v.boolean(), false),
        record_seen: v.optional(v.boolean(), false),
        timeout: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
      }),
    )
    .output(EndpointGetGroupsIDMessagesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsIDMessages: t.procedure
    .input(
      v.object({
        ID: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      }),
    )
    .output(EndpointPostGroupsIDMessagesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsIDSchedules: t.procedure
    .input(
      v.object({
        ID: v.pipe(
          v.array(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
          ),
          v.maxLength(100),
        ),
      }),
    )
    .output(EndpointPostGroupsIDSchedulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsIDStatuses: t.procedure
    .input(
      v.object({
        ID: v.pipe(
          v.array(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
          ),
          v.maxLength(100),
        ),
      }),
    )
    .output(EndpointGetGroupsIDStatusesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
