import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ChatPaginatedResponseSchema,
  ChatSchema,
  CreateChatDTOSchema,
  CreateChatStreamResponseSchema,
  OpenAIResponsesRequestSchema,
  ResponseCompletedEventSchema,
  ResponseErrorEventSchema,
  ResponseObjectSchema,
  ResponseTextDeltaEventSchema,
  ResponseTextDoneEventSchema,
} from '../components'

const t = initTRPC.create()

export const chatRouter = t.router({
  getChat: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        assistantId: z.string().exactOptional(),
        assistantIdAny: z
          .string()
          .meta({ examples: ['assistant-1,assistant-2,assistant-3'] })
          .exactOptional(),
        squadId: z.string().exactOptional(),
        sessionId: z.string().exactOptional(),
        previousChatId: z.string().exactOptional(),
        idAny: z.string().exactOptional(),
        page: z.number().min(1).exactOptional(),
        sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
        sortBy: z.enum(['createdAt', 'duration', 'cost']).exactOptional(),
        limit: z.number().min(0).max(1000).exactOptional(),
        createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(ChatPaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChat: t.procedure
    .input(CreateChatDTOSchema)
    .output(z.xor([ChatSchema, CreateChatStreamResponseSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ChatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChatId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ChatSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatResponses: t.procedure
    .input(OpenAIResponsesRequestSchema)
    .output(
      z.xor([
        ResponseObjectSchema,
        ResponseTextDeltaEventSchema,
        ResponseTextDoneEventSchema,
        ResponseCompletedEventSchema,
        ResponseErrorEventSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
