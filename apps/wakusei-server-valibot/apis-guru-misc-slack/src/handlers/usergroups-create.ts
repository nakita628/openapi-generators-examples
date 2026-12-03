import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.pipe(
      v.strictObject({ ok: DefsOkTrueSchema, usergroup: ObjsSubteamSchema }),
      v.description('Schema for successful response from usergroups.create method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
