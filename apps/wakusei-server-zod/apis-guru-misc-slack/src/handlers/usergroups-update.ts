import { os } from '@orpc/server'
import * as z from 'zod'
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
    z
      .strictObject({ ok: DefsOkTrueSchema, usergroup: ObjsSubteamSchema })
      .meta({ description: 'Schema for successful response from usergroups.update method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
