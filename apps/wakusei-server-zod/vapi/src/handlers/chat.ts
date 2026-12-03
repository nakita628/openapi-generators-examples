import { os } from '@orpc/server'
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

export const getChat = os
  .route({ method: 'GET', path: '/chat', tags: ['Chats'], summary: 'List Chats' })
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
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1),
        )
        .exactOptional(),
      sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
      sortBy: z.enum(['createdAt', 'duration', 'cost']).exactOptional(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(0).max(1000),
        )
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChat = os
  .route({
    method: 'POST',
    path: '/chat',
    tags: ['Chats'],
    summary: 'Create Chat',
    description:
      'Creates a new chat with optional SMS delivery via transport field. Requires at least one of: assistantId/assistant, sessionId, or previousChatId. Note: sessionId and previousChatId are mutually exclusive. Transport field enables SMS delivery with two modes: (1) New conversation - provide transport.phoneNumberId and transport.customer to create a new session, (2) Existing conversation - provide sessionId to use existing session data. Cannot specify both sessionId and transport fields together. The transport.useLLMGeneratedMessageForOutbound flag controls whether input is processed by LLM (true, default) or forwarded directly as SMS (false).',
    successDescription: 'Chat response - either non-streaming chat or streaming',
  })
  .input(CreateChatDTOSchema)
  .output(z.xor([ChatSchema, CreateChatStreamResponseSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChatId = os
  .route({ method: 'GET', path: '/chat/{id}', tags: ['Chats'], summary: 'Get Chat' })
  .input(z.object({ id: z.string() }))
  .output(ChatSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChatId = os
  .route({ method: 'DELETE', path: '/chat/{id}', tags: ['Chats'], summary: 'Delete Chat' })
  .input(z.object({ id: z.string() }))
  .output(ChatSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChatResponses = os
  .route({
    method: 'POST',
    path: '/chat/responses',
    tags: ['Chats'],
    summary: 'Create Chat (OpenAI Compatible)',
    successDescription: 'OpenAI Responses API format - either non-streaming or streaming',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
