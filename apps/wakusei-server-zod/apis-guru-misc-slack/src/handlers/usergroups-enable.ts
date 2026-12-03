import { os } from '@orpc/server'
import * as z from 'zod'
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
    z
      .strictObject({ ok: DefsOkTrueSchema, usergroup: ObjsSubteamSchema })
      .meta({ description: 'Schema for successful response from usergroups.enable method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
