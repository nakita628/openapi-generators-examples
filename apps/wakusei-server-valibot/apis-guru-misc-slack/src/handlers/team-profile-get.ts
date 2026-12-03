import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, ObjsTeamProfileFieldSchema } from '../components'

export const getTeamProfileGet = os
  .route({
    method: 'GET',
    path: '/team.profile.get',
    tags: ['team.profile', 'team'],
    description: "Retrieve a team's profile.",
    successDescription: 'Typical success response',
  })
  .input(v.object({ token: v.string(), visibility: v.optional(v.string()) }))
  .output(
    v.pipe(
      v.strictObject({
        ok: DefsOkTrueSchema,
        profile: v.strictObject({
          fields: v.pipe(
            v.array(ObjsTeamProfileFieldSchema),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      }),
      v.description('Schema for successful response from team.profile.get method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
