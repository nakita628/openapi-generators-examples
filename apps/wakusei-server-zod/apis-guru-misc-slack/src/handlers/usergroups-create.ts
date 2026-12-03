import { os } from '@orpc/server'
import * as z from 'zod'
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
    z
      .strictObject({ ok: DefsOkTrueSchema, usergroup: ObjsSubteamSchema })
      .meta({ description: 'Schema for successful response from usergroups.create method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
