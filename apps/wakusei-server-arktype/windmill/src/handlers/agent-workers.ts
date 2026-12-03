import { os } from '@orpc/server'
import { type } from 'arktype'

export const postAgentWorkersCreateAgentToken = os
  .route({
    method: 'POST',
    path: '/agent_workers/create_agent_token',
    tags: ['agent_workers'],
    summary: 'create agent token',
    successDescription: 'agent token created',
  })
  .input(type({ worker_group: 'string', tags: 'string[]', exp: 'number.integer' }))
  .output(type('string'))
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
    type({
      token: type('string').describe('The agent token to blacklist'),
      'expires_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Optional expiration date for the blacklist entry'),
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
  .input(type({ token: type('string').describe('The agent token to remove from blacklist') }))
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
    type({
      'include_expired?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type(
      type({
        token: type('string').describe('The blacklisted token (without prefix)'),
        expires_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('When the blacklist entry expires'),
        blacklisted_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('When the token was blacklisted'),
        blacklisted_by: type('string').describe('Email of the user who blacklisted the token'),
      }),
    ).array(),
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
  .output(type('string').describe('Minimum semantic version across all workers (e.g. "1.583.0")'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
