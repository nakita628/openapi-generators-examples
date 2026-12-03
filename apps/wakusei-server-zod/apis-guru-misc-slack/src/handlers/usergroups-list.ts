import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, ObjsSubteamSchema } from '../components'

export const getUsergroupsList = os
  .route({
    method: 'GET',
    path: '/usergroups.list',
    tags: ['usergroups'],
    description: 'List all User Groups for a team',
    successDescription: 'Typical success response',
  })
  .input(
    z.object({
      include_users: z.stringbool().exactOptional(),
      token: z.string(),
      include_count: z.stringbool().exactOptional(),
      include_disabled: z.stringbool().exactOptional(),
    }),
  )
  .output(
    z
      .strictObject({ ok: DefsOkTrueSchema, usergroups: z.array(ObjsSubteamSchema) })
      .meta({ description: 'Schema for successful response from usergroups.list method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
