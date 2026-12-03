import { os } from '@orpc/server'
import * as z from 'zod'

export const getMesh = os
  .route({
    method: 'GET',
    path: '/mesh',
    tags: ['Analyse'],
    summary: 'Merge sites into a super layer.',
    description:
      "A merge of 'area' calculations for a network to create a single super layer. Stronger signals are promoted over weaker ones. The same colour key must be used.",
    successDescription: 'Request OK',
  })
  .input(z.object({ network: z.string(), name: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
