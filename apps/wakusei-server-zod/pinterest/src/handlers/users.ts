import { os } from '@orpc/server'
import * as z from 'zod'
import { InterestSchema } from '../components'

export const getUsersUsernameInterestsFollow = os
  .route({
    method: 'GET',
    path: '/users/{username}/interests/follow',
    tags: ['user_account'],
    summary: 'List following interests',
    description: "Get a list of a user's following interests in one place.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      username: z.string().regex(/(?!^\d+$)^.+$/),
      bookmark: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(25)
        .exactOptional(),
    }),
  )
  .output(
    z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(InterestSchema) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
