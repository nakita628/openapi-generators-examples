import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, ObjsUserSchema } from '../components'

export const getUsersInfo = os
  .route({
    method: 'GET',
    path: '/users.info',
    tags: ['users'],
    description: 'Gets information about a user.',
    successDescription: 'Typical success response',
  })
  .input(
    z.object({
      token: z.string(),
      include_locale: z.stringbool().exactOptional(),
      user: z.string().exactOptional(),
    }),
  )
  .output(
    z
      .looseObject({ ok: DefsOkTrueSchema, user: ObjsUserSchema })
      .meta({ description: 'Schema for successful response from users.info method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
