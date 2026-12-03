import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, ObjsSubteamSchema } from '../components'

export const postUsergroupsUpdate = os
  .route({
    method: 'POST',
    path: '/usergroups.update',
    tags: ['usergroups'],
    description: 'Update an existing User Group',
    successDescription: 'Typical success response',
  })
  .output(
    v.pipe(
      v.strictObject({ ok: DefsOkTrueSchema, usergroup: ObjsSubteamSchema }),
      v.description('Schema for successful response from usergroups.update method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
