import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, ObjsSubteamSchema } from '../components'

export const postUsergroupsDisable = os
  .route({
    method: 'POST',
    path: '/usergroups.disable',
    tags: ['usergroups'],
    description: 'Disable an existing User Group',
    successDescription: 'Typical success response',
  })
  .output(
    type({ ok: DefsOkTrueSchema, usergroup: ObjsSubteamSchema, '+': 'reject' }).describe(
      'Schema for successful response from usergroups.disable method',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
