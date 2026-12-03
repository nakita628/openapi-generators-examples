import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        ownerId: v.string(),
        userId: v.pipe(
          v.pipe(v.string(), v.regex(/^usr-[0-9a-v]{20}$/)),
          v.metadata({ examples: ['usr-5k6m7n8p9q0r1s2t3u4v'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOwnersOwnerIdMembersUserId: t.procedure
    .input(
      v.object({
        ownerId: v.string(),
        userId: v.pipe(
          v.pipe(v.string(), v.regex(/^usr-[0-9a-v]{20}$/)),
          v.metadata({ examples: ['usr-5k6m7n8p9q0r1s2t3u4v'] }),
        ),
        role: TeamMemberRoleSchema,
      }),
    )
    .output(TeamMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOwners: t.procedure
    .input(
      v.object({
        name: v.optional(v.array(v.string())),
        email: v.optional(v.array(v.string())),
        cursor: v.optional(v.string()),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 20),
          v.description('Defaults to 20'),
        ),
      }),
    )
    .output(v.array(OwnerWithCursorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOwnersOwnerId: t.procedure
    .input(v.object({ ownerId: v.string() }))
    .output(OwnerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOwnersOwnerIdMembers: t.procedure
    .input(v.object({ ownerId: v.string() }))
    .output(TeamMembersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOwnersOwnerIdAuditLogs: t.procedure
    .input(
      v.object({
        ownerId: v.string(),
        startTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2023-01-01T00:00:00Z'] }),
          ),
        ),
        endTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2023-12-31T23:59:59Z'] }),
          ),
        ),
        cursor: v.optional(v.string()),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 20),
          v.description('Defaults to 20'),
        ),
      }),
    )
    .output(v.array(AuditLogWithCursorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
