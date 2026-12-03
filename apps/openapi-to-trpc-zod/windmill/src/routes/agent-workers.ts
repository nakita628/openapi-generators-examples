import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const agentWorkersRouter = t.router({
  postAgentWorkersCreateAgentToken: t.procedure
    .input(z.object({ worker_group: z.string(), tags: z.array(z.string()), exp: z.int() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgentWorkersBlacklistToken: t.procedure
    .input(
      z.object({
        token: z.string().meta({ description: 'The agent token to blacklist' }),
        expires_at: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Optional expiration date for the blacklist entry' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgentWorkersRemoveBlacklistToken: t.procedure
    .input(
      z.object({
        token: z.string().meta({ description: 'The agent token to remove from blacklist' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgentWorkersListBlacklistedTokens: t.procedure
    .input(z.object({ include_expired: z.boolean().default(false).exactOptional() }))
    .output(
      z.array(
        z.object({
          token: z.string().meta({ description: 'The blacklisted token (without prefix)' }),
          expires_at: z.iso
            .datetime({ offset: true })
            .meta({ description: 'When the blacklist entry expires' }),
          blacklisted_at: z.iso
            .datetime({ offset: true })
            .meta({ description: 'When the token was blacklisted' }),
          blacklisted_by: z
            .string()
            .meta({ description: 'Email of the user who blacklisted the token' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgentWorkersGetMinVersion: t.procedure
    .output(
      z
        .string()
        .meta({ description: 'Minimum semantic version across all workers (e.g. "1.583.0")' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
