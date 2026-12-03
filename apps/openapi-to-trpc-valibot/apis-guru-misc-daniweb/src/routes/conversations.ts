import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  EndpointGetConversationsIDMessagesSchema,
  EndpointGetConversationsIDSchema,
  EndpointGetConversationsIDStatusesSchema,
  EndpointGetConversationsStatusesSchema,
  EndpointPatchConversationsIDStatusesSchema,
  EndpointPostConversationsIDMessagesSchema,
  EndpointPostConversationsIDSchedulesSchema,
  EndpointPostConversationsIDSearchesSchema,
  EndpointPostConversationsSchedulesSchema,
  EndpointPostConversationsSearchesSchema,
} from '../components'

const t = initTRPC.create()

export const conversationsRouter = t.router({
  postConversationsSchedules: t.procedure
    .output(EndpointPostConversationsSchedulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsSearches: t.procedure
    .output(EndpointPostConversationsSearchesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsStatuses: t.procedure
    .input(
      v.object({
        filter: v.optional(v.picklist(['new', 'introductions', 'unreplied', 'notifications'])),
        include_archived: v.optional(v.boolean(), false),
        bubbled: v.optional(v.boolean(), false),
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
    .output(EndpointGetConversationsStatusesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsID: t.procedure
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
    .output(EndpointGetConversationsIDSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsIDMessages: t.procedure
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
    .output(EndpointGetConversationsIDMessagesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsIDMessages: t.procedure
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
    .output(EndpointPostConversationsIDMessagesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsIDSchedules: t.procedure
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
    .output(EndpointPostConversationsIDSchedulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsIDSearches: t.procedure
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
    .output(EndpointPostConversationsIDSearchesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsIDStatuses: t.procedure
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
    .output(EndpointGetConversationsIDStatusesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchConversationsIDStatuses: t.procedure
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
    .output(EndpointPatchConversationsIDStatusesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
