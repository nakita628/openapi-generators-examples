import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, ObjsTeamProfileFieldSchema } from '../components'

export const getTeamProfileGet = os
  .route({
    method: 'GET',
    path: '/team.profile.get',
    tags: ['team.profile', 'team'],
    description: "Retrieve a team's profile.",
    successDescription: 'Typical success response',
  })
  .input(z.object({ token: z.string(), visibility: z.string().exactOptional() }))
  .output(
    z
      .strictObject({
        ok: DefsOkTrueSchema,
        profile: z.strictObject({
          fields: z
            .array(ObjsTeamProfileFieldSchema)
            .refine((val) => new Set(val).size === val.length),
        }),
      })
      .meta({ description: 'Schema for successful response from team.profile.get method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
