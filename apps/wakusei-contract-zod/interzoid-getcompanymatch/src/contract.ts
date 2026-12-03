import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getGetcompanymatch: oc
    .route({
      method: 'GET',
      path: '/getcompanymatch',
      tags: ['Company Name Similarity Key'],
      summary: 'Gets a similarity key for matching purposes for company name data',
      description: 'Gets a similarity key for matching purposes for company name data',
      successDescription: 'Generated similarity key for company name data',
    })
    .input(z.object({ license: z.string(), company: z.string() }))
    .output(
      z.object({
        Code: z.string().exactOptional(),
        Credits: z.string().exactOptional(),
        Simkey: z.string().exactOptional(),
      }),
    ),
}
