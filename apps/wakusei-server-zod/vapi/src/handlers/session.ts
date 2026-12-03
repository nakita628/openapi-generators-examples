import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AssistantMessageSchema,
  CreateSessionDTOSchema,
  DeveloperMessageSchema,
  SessionPaginatedResponseSchema,
  SessionSchema,
  SystemMessageSchema,
  ToolMessageSchema,
  UserMessageSchema,
} from '../components'

export const getSession = os
  .route({ method: 'GET', path: '/session', tags: ['Sessions'], summary: 'List Sessions' })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().max(40).exactOptional(),
      assistantId: z.string().exactOptional(),
      assistantIdAny: z
        .string()
        .meta({ examples: ['assistant-1,assistant-2,assistant-3'] })
        .exactOptional(),
      squadId: z.string().exactOptional(),
      workflowId: z.string().exactOptional(),
      numberE164CheckEnabled: z.stringbool().default(true).exactOptional(),
      extension: z
        .string()
        .max(10)
        .meta({ examples: [null] })
        .exactOptional(),
      assistantOverrides: z.any().exactOptional(),
      squadOverrides: z.any().exactOptional(),
      number: z.string().min(3).max(40).exactOptional(),
      sipUri: z.string().exactOptional(),
      email: z.string().max(40).exactOptional(),
      externalId: z.string().max(40).exactOptional(),
      customerNumberAny: z
        .string()
        .meta({ examples: ['+1234567890,+0987654321'] })
        .exactOptional(),
      idAny: z.string().exactOptional(),
      phoneNumberId: z.string().exactOptional(),
      phoneNumberIdAny: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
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
  .output(SessionPaginatedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSession = os
  .route({
    method: 'POST',
    path: '/session',
    tags: ['Sessions'],
    summary: 'Create Session',
    successStatus: 201,
  })
  .input(CreateSessionDTOSchema)
  .output(SessionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSessionId = os
  .route({ method: 'GET', path: '/session/{id}', tags: ['Sessions'], summary: 'Get Session' })
  .input(z.object({ id: z.uuid() }))
  .output(SessionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSessionId = os
  .route({ method: 'DELETE', path: '/session/{id}', tags: ['Sessions'], summary: 'Delete Session' })
  .input(z.object({ id: z.uuid() }))
  .output(SessionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSessionId = os
  .route({ method: 'PATCH', path: '/session/{id}', tags: ['Sessions'], summary: 'Update Session' })
  .input(
    z.object({
      id: z.uuid(),
      name: z
        .string()
        .max(40)
        .meta({
          description: 'This is the new name for the session. Maximum length is 40 characters.',
        })
        .exactOptional(),
      status: z
        .enum(['active', 'completed'])
        .meta({ description: 'This is the new status for the session.' })
        .exactOptional(),
      expirationSeconds: z
        .number()
        .min(60)
        .max(2592000)
        .meta({
          description:
            'Session expiration time in seconds. Defaults to 24 hours (86400 seconds) if not set.',
          examples: [86400],
        })
        .exactOptional(),
      messages: z
        .array(
          z.xor([
            SystemMessageSchema,
            UserMessageSchema,
            AssistantMessageSchema,
            ToolMessageSchema,
            DeveloperMessageSchema,
          ]),
        )
        .meta({ description: 'This is the updated array of chat messages.' })
        .exactOptional(),
    }),
  )
  .output(SessionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
