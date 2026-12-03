import { os } from '@orpc/server'
import * as v from 'valibot'
import { ParseQueryOutputBodySchema } from '../components'

export const getParseQuery = os
  .route({
    method: 'GET',
    path: '/parse_query',
    tags: ['query'],
    summary: 'Parse a PromQL query',
    successDescription: 'Query parsed successfully.',
  })
  .input(v.object({ query: v.string() }))
  .output(ParseQueryOutputBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postParseQuery = os
  .route({
    method: 'POST',
    path: '/parse_query',
    tags: ['query'],
    summary: 'Parse a PromQL query',
    successDescription: 'Query parsed successfully via POST.',
  })
  .output(ParseQueryOutputBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
