import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ASTResponseSchema,
  AnalyzeQueryResponseSchema,
  FluxSuggestionSchema,
  FluxSuggestionsSchema,
  LanguageRequestSchema,
  QuerySchema,
} from '../components'

export const postQuery = os
  .route({
    method: 'POST',
    path: '/query',
    tags: ['Query'],
    summary: 'Query InfluxDB',
    successDescription: 'Query results',
  })
  .input(z.object({ org: z.string().exactOptional(), orgID: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQueryAnalyze = os
  .route({
    method: 'POST',
    path: '/query/analyze',
    tags: ['Query'],
    summary: 'Analyze an InfluxQL or Flux query',
    successDescription: 'Query analyze results. Errors will be empty if the query is valid.',
  })
  .input(QuerySchema)
  .output(AnalyzeQueryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQueryAst = os
  .route({
    method: 'POST',
    path: '/query/ast',
    tags: ['Query'],
    summary: 'Generate an Abstract Syntax Tree (AST) from a query',
    description: 'Analyzes flux query and generates a query specification.',
    successDescription: 'Abstract syntax tree of the flux query.',
  })
  .input(LanguageRequestSchema)
  .output(ASTResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQuerySuggestions = os
  .route({
    method: 'GET',
    path: '/query/suggestions',
    tags: ['Query'],
    summary: 'Retrieve query suggestions',
    successDescription: 'Suggestions for next functions in call chain',
  })
  .output(FluxSuggestionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQuerySuggestionsName = os
  .route({
    method: 'GET',
    path: '/query/suggestions/{name}',
    tags: ['Query'],
    summary: 'Retrieve query suggestions for a branching suggestion',
    successDescription: 'Suggestions for next functions in call chain',
  })
  .input(z.object({ name: z.string() }))
  .output(FluxSuggestionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
