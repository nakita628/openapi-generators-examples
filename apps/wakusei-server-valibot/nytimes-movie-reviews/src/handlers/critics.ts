import { os } from '@orpc/server'
import * as v from 'valibot'
import { CriticSchema } from '../components'

export const getCriticsResourceTypeJson = os
  .route({
    method: 'GET',
    path: '/critics/{resource-type}.json',
    successDescription: 'An array of Movie Critics',
  })
  .input(v.object({ 'resource-type': v.string() }))
  .output(
    v.partial(
      v.object({
        copyright: v.string(),
        num_results: v.pipe(v.number(), v.integer()),
        results: v.array(CriticSchema),
        status: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
