import { os } from '@orpc/server'
import * as z from 'zod'
import { FormatQueryOutputBodySchema } from '../components'

export const getFormatQuery = os
  .route({
    method: 'GET',
    path: '/format_query',
    tags: ['query'],
    summary: 'Format a PromQL query',
    successDescription: 'Query formatted successfully.',
  })
  .input(z.object({ query: z.string() }))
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
