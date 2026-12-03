import { os } from '@orpc/server'
import { type } from 'arktype'
import { ChatCompletionRequestSchema, ToolExecuteRequestSchema } from '../components'

export const getChatTools = os
  .route({
    method: 'GET',
    path: '/chat/tools',
    tags: ['Chat'],
    summary: 'Get available tools',
    description:
      '**Access:** Admin role required.\n\nReturns OpenAI-compatible tool definitions for function calling.',
    successDescription: 'Successful Response',
  })
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChatExecute = os
  .route({
    method: 'POST',
    path: '/chat/execute',
    tags: ['Chat'],
    summary: 'Execute a tool',
    description: '**Access:** Admin role required.\n\nExecute a tool function call from an LLM.',
    successDescription: 'Successful Response',
  })
  .input(ToolExecuteRequestSchema)
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChatCompletion = os
  .route({
    method: 'POST',
    path: '/chat/completion',
    tags: ['Chat'],
    summary: 'Chat completion with tool calling',
    description:
      '**Access:** Admin role required.\n\nSend a chat message to the configured GenAI provider with tool calling support. The LLM can call Frigate tools to answer questions about your cameras and events.',
    successDescription: 'Successful Response',
  })
  .input(ChatCompletionRequestSchema)
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
