import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, ObjsTeamProfileFieldSchema } from '../components'

export const getTeamProfileGet = os
  .route({
    method: 'GET',
    path: '/team.profile.get',
    tags: ['team.profile', 'team'],
    description: "Retrieve a team's profile.",
    successDescription: 'Typical success response',
  })
  .input(type({ token: type('string'), 'visibility?': type('string') }))
  .output(
    type({
      ok: DefsOkTrueSchema,
      profile: type({
        fields: type(ObjsTeamProfileFieldSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '+': 'reject',
      }),
      '+': 'reject',
    }).describe('Schema for successful response from team.profile.get method'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
