import { os } from '@orpc/server'
import * as v from 'valibot'
import { RuleSchema } from '../components'

export const getRules = os
  .route({
    method: 'GET',
    path: '/rules',
    tags: ['api'],
    summary: 'List All Rules',
    description:
      'This method returns an array of all rules that are stored in the backend. This is useful if you want to get a full\nview of what rules you have currently in place.',
    successDescription: 'A list of rules',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.metadata({ format: 'int64', type: 'integer' }),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.metadata({ format: 'int64', type: 'integer' }),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      ),
    }),
  )
  .output(v.array(RuleSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRulesId = os
  .route({
    method: 'GET',
    path: '/rules/{id}',
    tags: ['api'],
    summary: 'Retrieve a Rule',
    description:
      'Use this method to retrieve a rule from the storage. If it does not exist you will receive a 404 error.',
    successDescription: 'A rule',
  })
  .input(v.object({ id: v.string() }))
  .output(RuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
