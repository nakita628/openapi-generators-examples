import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, ObjsSubteamSchema } from '../components'

export const postUsergroupsCreate = os
  .route({
    method: 'POST',
    path: '/usergroups.create',
    tags: ['usergroups'],
    description: 'Create a User Group',
    successDescription: 'Typical success response',
  })
  .output(
    type({ ok: DefsOkTrueSchema, usergroup: ObjsSubteamSchema, '+': 'reject' }).describe(
      'Schema for successful response from usergroups.create method',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
