import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AuditLogWithCursorSchema,
  OwnerSchema,
  OwnerWithCursorSchema,
  TeamMemberRoleSchema,
  TeamMemberSchema,
  TeamMembersSchema,
} from '../components'

const t = initTRPC.create()

export const ownersRouter = t.router({
  deleteOwnersOwnerIdMembersUserId: t.procedure
    .input(
      z.object({
        ownerId: z.string(),
        userId: z
          .string()
          .regex(/^usr-[0-9a-v]{20}$/)
          .meta({ examples: ['usr-5k6m7n8p9q0r1s2t3u4v'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOwnersOwnerIdMembersUserId: t.procedure
    .input(
      z.object({
        ownerId: z.string(),
        userId: z
          .string()
          .regex(/^usr-[0-9a-v]{20}$/)
          .meta({ examples: ['usr-5k6m7n8p9q0r1s2t3u4v'] }),
        role: TeamMemberRoleSchema,
      }),
    )
    .output(TeamMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOwners: t.procedure
    .input(
      z.object({
        name: z.array(z.string()).exactOptional(),
        email: z.array(z.string()).exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(z.array(OwnerWithCursorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOwnersOwnerId: t.procedure
    .input(z.object({ ownerId: z.string() }))
    .output(OwnerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOwnersOwnerIdMembers: t.procedure
    .input(z.object({ ownerId: z.string() }))
    .output(TeamMembersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOwnersOwnerIdAuditLogs: t.procedure
    .input(
      z.object({
        ownerId: z.string(),
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-01-01T00:00:00Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-12-31T23:59:59Z'] })
          .exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(1000)
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(z.array(AuditLogWithCursorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
