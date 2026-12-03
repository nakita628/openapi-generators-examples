import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.pipe(
      v.strictObject({ ok: DefsOkTrueSchema, usergroup: ObjsSubteamSchema }),
      v.description('Schema for successful response from usergroups.enable method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
