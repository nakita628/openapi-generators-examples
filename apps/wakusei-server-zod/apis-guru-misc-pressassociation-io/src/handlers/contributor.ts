import { os } from '@orpc/server'
import * as z from 'zod'

export const getContributor = os
  .route({
    method: 'GET',
    path: '/contributor',
    tags: ['Contributor'],
    summary: 'Contributor Collection',
    description: 'Return a collection of Contributors.',
  })
  .input(
    z.object({
      updatedAfter: z
        .string()
        .regex(/date-time/)
        .default('2015-05-05T00:00:00.000Z')
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(100)
        .exactOptional(),
      aliases: z.stringbool().default(true).exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContributorContributorId = os
  .route({
    method: 'GET',
    path: '/contributor/{contributorId}',
    tags: ['Contributor'],
    summary: 'Contributor Detail',
    description: 'Return the content of the selected contributor.',
  })
  .input(
    z.object({ contributorId: z.string(), aliases: z.stringbool().default(true).exactOptional() }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
