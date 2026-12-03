import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        filter: z.enum(['new', 'introductions', 'unreplied', 'notifications']).exactOptional(),
        include_archived: z.boolean().default(false).exactOptional(),
        bubbled: z.boolean().default(false).exactOptional(),
        offset: z.int32().default(0).exactOptional(),
        limit: z.int32().default(50).exactOptional(),
      }),
    )
    .output(EndpointGetConversationsStatusesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsID: t.procedure
    .input(z.object({ ID: z.array(z.int32().min(1)).max(100) }))
    .output(EndpointGetConversationsIDSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsIDMessages: t.procedure
    .input(
      z.object({
        ID: z.int32().min(1),
        gt_message_id: z.int32().exactOptional(),
        exclude_self: z.boolean().default(false).exactOptional(),
        date: z.string().exactOptional(),
        bubbled: z.boolean().default(false).exactOptional(),
        record_seen: z.boolean().default(false).exactOptional(),
        timeout: z.int32().default(0).exactOptional(),
        offset: z.int32().default(0).exactOptional(),
        limit: z.int32().default(50).exactOptional(),
      }),
    )
    .output(EndpointGetConversationsIDMessagesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsIDMessages: t.procedure
    .input(z.object({ ID: z.int32().min(1) }))
    .output(EndpointPostConversationsIDMessagesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsIDSchedules: t.procedure
    .input(z.object({ ID: z.array(z.int32().min(1)).max(100) }))
    .output(EndpointPostConversationsIDSchedulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsIDSearches: t.procedure
    .input(z.object({ ID: z.array(z.int32().min(1)).max(100) }))
    .output(EndpointPostConversationsIDSearchesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsIDStatuses: t.procedure
    .input(z.object({ ID: z.array(z.int32().min(1)).max(100) }))
    .output(EndpointGetConversationsIDStatusesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchConversationsIDStatuses: t.procedure
    .input(z.object({ ID: z.int32().min(1) }))
    .output(EndpointPatchConversationsIDStatusesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
