import { os } from '@orpc/server'
import * as v from 'valibot'

export const postAgentWorkersCreateAgentToken = os
  .route({
    method: 'POST',
    path: '/agent_workers/create_agent_token',
    tags: ['agent_workers'],
    summary: 'create agent token',
    successDescription: 'agent token created',
  })
  .input(
    v.object({
      worker_group: v.string(),
      tags: v.array(v.string()),
      exp: v.pipe(v.number(), v.integer()),
    }),
  )
  .output(v.string())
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
    v.object({
      token: v.pipe(v.string(), v.description('The agent token to blacklist')),
      expires_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Optional expiration date for the blacklist entry'),
        ),
      ),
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
    v.object({
      token: v.pipe(v.string(), v.description('The agent token to remove from blacklist')),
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
  .input(
    v.object({
      include_expired: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(
    v.array(
      v.object({
        token: v.pipe(v.string(), v.description('The blacklisted token (without prefix)')),
        expires_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the blacklist entry expires'),
        ),
        blacklisted_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the token was blacklisted'),
        ),
        blacklisted_by: v.pipe(
          v.string(),
          v.description('Email of the user who blacklisted the token'),
        ),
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
    v.pipe(
      v.string(),
      v.description('Minimum semantic version across all workers (e.g. "1.583.0")'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
