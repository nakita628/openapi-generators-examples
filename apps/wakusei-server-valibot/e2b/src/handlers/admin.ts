import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AdminBuildCancelResultSchema,
  AdminSandboxKillResultSchema,
  AdminSandboxSchema,
  AdminTeamRunningSandboxCountsSchema,
  CreatedTeamAPIKeySchema,
  TeamAPIKeySchema,
} from '../components'

export const postAdminTeamsTeamIDSandboxesKill = os
  .route({
    method: 'POST',
    path: '/admin/teams/{teamID}/sandboxes/kill',
    tags: ['admin'],
    summary: 'Kill all sandboxes for a team',
    description: 'Kills all sandboxes for the specified team',
    successDescription: 'Successfully killed sandboxes',
  })
  .input(
    v.object({
      teamID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(AdminSandboxKillResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminSandboxesRunningCounts = os
  .route({
    method: 'GET',
    path: '/admin/sandboxes/running-counts',
    tags: ['admin'],
    summary: 'Count running sandboxes by team',
    description:
      'Returns a shared snapshot normally refreshed after five seconds. A\nsandbox transitioning out of running can remain counted until removal.\n',
    successDescription: 'Running sandbox counts keyed by team ID',
  })
  .output(AdminTeamRunningSandboxCountsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminSandboxesSandboxID = os
  .route({
    method: 'GET',
    path: '/admin/sandboxes/{sandboxID}',
    tags: ['admin'],
    summary: "Get a sandbox's team and state",
    description:
      'Reads the team and state of a sandbox from its latest lifecycle event.\nThe state lags the sandbox while that event is in flight. A sandbox\nwhose events have expired is not found.\n',
    successDescription: 'The sandbox, its team and its state',
  })
  .input(v.object({ sandboxID: v.string() }))
  .output(AdminSandboxSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminTeamsTeamIDBuildsCancel = os
  .route({
    method: 'POST',
    path: '/admin/teams/{teamID}/builds/cancel',
    tags: ['admin'],
    summary: 'Cancel all builds for a team',
    description: 'Cancels all in-progress and pending builds for the specified team',
    successDescription: 'Successfully cancelled builds',
  })
  .input(
    v.object({
      teamID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(AdminBuildCancelResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminTeamsTeamIDApiKeys = os
  .route({
    method: 'GET',
    path: '/admin/teams/{teamID}/api-keys',
    tags: ['admin'],
    summary: 'List team API keys as admin',
    description:
      "Lists a team's API keys for internal service workflows. Unlike `GET /api-keys`, it does not resolve the team, so it also answers for a banned team.",
    successDescription: "Successfully returned the team's API keys",
  })
  .input(
    v.object({
      teamID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(TeamAPIKeySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminTeamsTeamIDApiKeys = os
  .route({
    method: 'POST',
    path: '/admin/teams/{teamID}/api-keys',
    tags: ['admin'],
    summary: 'Create team API key as admin',
    description: 'Creates a team API key for internal service workflows.',
    successStatus: 201,
    successDescription: 'Team API key created successfully',
  })
  .input(
    v.object({
      teamID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.description('Name of the API key')),
    }),
  )
  .output(CreatedTeamAPIKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminTeamsTeamIDApiKeysApiKeyID = os
  .route({
    method: 'DELETE',
    path: '/admin/teams/{teamID}/api-keys/{apiKeyID}',
    tags: ['admin'],
    summary: 'Delete team API key as admin',
    description: 'Deletes a team API key for internal service workflows.',
    successStatus: 204,
    successDescription: 'Team API key deleted successfully',
  })
  .input(
    v.object({
      teamID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      apiKeyID: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
