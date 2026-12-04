import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      offset: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    }),
  )
  .output(z.array(RuleSchema))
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
  .input(z.object({ id: z.string() }))
  .output(RuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
