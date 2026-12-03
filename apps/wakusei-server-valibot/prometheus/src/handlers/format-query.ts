import { os } from '@orpc/server'
import * as v from 'valibot'
import { FormatQueryOutputBodySchema } from '../components'

export const getFormatQuery = os
  .route({
    method: 'GET',
    path: '/format_query',
    tags: ['query'],
    summary: 'Format a PromQL query',
    successDescription: 'Query formatted successfully.',
  })
  .input(v.object({ query: v.string() }))
  .output(FormatQueryOutputBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFormatQuery = os
  .route({
    method: 'POST',
    path: '/format_query',
    tags: ['query'],
    summary: 'Format a PromQL query',
    successDescription: 'Query formatting completed successfully.',
  })
  .output(FormatQueryOutputBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
