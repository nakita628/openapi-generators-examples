import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const sessionRouter = t.router({
  getSession: t.procedure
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
        numberE164CheckEnabled: z.boolean().default(true).exactOptional(),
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
        phoneNumberIdAny: z.array(z.string()).exactOptional(),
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
    .output(SessionPaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSession: t.procedure
    .input(CreateSessionDTOSchema)
    .output(SessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSessionId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(SessionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSessionId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(SessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSessionId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
