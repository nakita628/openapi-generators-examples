import { os } from '@orpc/server'
import * as z from 'zod'

export const postAgentWorkersCreateAgentToken = os
  .route({
    method: 'POST',
    path: '/agent_workers/create_agent_token',
    tags: ['agent_workers'],
    summary: 'create agent token',
    successDescription: 'agent token created',
  })
  .input(z.object({ worker_group: z.string(), tags: z.array(z.string()), exp: z.int() }))
  .output(z.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAgentWorkersBlacklistToken = os
  .route({
    method: 'POST',
    path: '/agent_workers/blacklist_token',
    tags: ['agent_workers'],
    summary: 'blacklist agent token (requires super admin)',
    successDescription: 'token blacklisted successfully',
  })
  .input(
    z.object({
      token: z.string().meta({ description: 'The agent token to blacklist' }),
      expires_at: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Optional expiration date for the blacklist entry' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAgentWorkersRemoveBlacklistToken = os
  .route({
    method: 'POST',
    path: '/agent_workers/remove_blacklist_token',
    tags: ['agent_workers'],
    summary: 'remove agent token from blacklist (requires super admin)',
    successDescription: 'token removed from blacklist successfully',
  })
  .input(
    z.object({
      token: z.string().meta({ description: 'The agent token to remove from blacklist' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAgentWorkersListBlacklistedTokens = os
  .route({
    method: 'GET',
    path: '/agent_workers/list_blacklisted_tokens',
    tags: ['agent_workers'],
    summary: 'list blacklisted agent tokens (requires super admin)',
    successDescription: 'list of blacklisted tokens',
  })
  .input(z.object({ include_expired: z.stringbool().default(false).exactOptional() }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAgentWorkersGetMinVersion = os
  .route({
    method: 'GET',
    path: '/agent_workers/get_min_version',
    tags: ['agent_workers'],
    summary: 'get minimum worker version across all workers',
    successDescription: 'minimum worker version',
  })
  .output(
    z
      .string()
      .meta({ description: 'Minimum semantic version across all workers (e.g. "1.583.0")' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
