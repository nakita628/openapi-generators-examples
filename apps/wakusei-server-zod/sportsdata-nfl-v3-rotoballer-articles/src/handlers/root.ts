import { os } from '@orpc/server'
import * as z from 'zod'
import { ArticleSchema } from '../components'

export const getFormatRotoBallerArticles = os
  .route({ method: 'GET', path: '/{format}/RotoBallerArticles', summary: 'RotoBaller Articles' })
  .input(z.object({ format: z.enum(['xml', 'json']).default('xml') }))
  .output(z.array(ArticleSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatRotoBallerArticlesByDateDate = os
  .route({
    method: 'GET',
    path: '/{format}/RotoBallerArticlesByDate/{date}',
    summary: 'RotoBaller Articles by Date',
  })
  .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), date: z.string() }))
  .output(z.array(ArticleSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatRotoBallerArticlesByPlayerIDPlayerid = os
  .route({
    method: 'GET',
    path: '/{format}/RotoBallerArticlesByPlayerID/{playerid}',
    summary: 'RotoBaller Articles by Player',
  })
  .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), playerid: z.string() }))
  .output(z.array(ArticleSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
