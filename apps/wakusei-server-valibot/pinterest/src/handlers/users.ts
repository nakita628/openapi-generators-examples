import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      username: v.pipe(v.string(), v.regex(/(?!^\d+$)^.+$/)),
      bookmark: v.optional(v.string()),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
    }),
  )
  .output(
    v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(InterestSchema) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
