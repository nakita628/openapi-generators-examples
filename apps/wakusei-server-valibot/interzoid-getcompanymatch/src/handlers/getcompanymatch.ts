import { os } from '@orpc/server'
import * as v from 'valibot'

export const getGetcompanymatch = os
  .route({
    method: 'GET',
    path: '/getcompanymatch',
    tags: ['Company Name Similarity Key'],
    summary: 'Gets a similarity key for matching purposes for company name data',
    description: 'Gets a similarity key for matching purposes for company name data',
    successDescription: 'Generated similarity key for company name data',
  })
  .input(v.object({ license: v.string(), company: v.string() }))
  .output(v.partial(v.object({ Code: v.string(), Credits: v.string(), Simkey: v.string() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
