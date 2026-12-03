import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, ObjsSubteamSchema } from '../components'

export const postUsergroupsEnable = os
  .route({
    method: 'POST',
    path: '/usergroups.enable',
    tags: ['usergroups'],
    description: 'Enable a User Group',
    successDescription: 'Typical success response',
  })
  .output(
    type({ ok: DefsOkTrueSchema, usergroup: ObjsSubteamSchema, '+': 'reject' }).describe(
      'Schema for successful response from usergroups.enable method',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
