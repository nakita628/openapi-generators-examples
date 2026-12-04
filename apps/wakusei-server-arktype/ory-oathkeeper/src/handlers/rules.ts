import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(type(RuleSchema).array())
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
  .input(type({ id: type('string') }))
  .output(RuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
