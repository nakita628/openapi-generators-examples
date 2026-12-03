import { os } from '@orpc/server'
import * as v from 'valibot'
import { ArticleSchema } from '../components'

export const getFormatRotoBallerArticles = os
  .route({ method: 'GET', path: '/{format}/RotoBallerArticles', summary: 'RotoBaller Articles' })
  .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }))
  .output(v.array(ArticleSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatRotoBallerArticlesByDateDate = os
  .route({
    method: 'GET',
    path: '/{format}/RotoBallerArticlesByDate/{date}',
    summary: 'RotoBaller Articles by Date',
  })
  .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), date: v.string() }))
  .output(v.array(ArticleSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatRotoBallerArticlesByPlayerIDPlayerid = os
  .route({
    method: 'GET',
    path: '/{format}/RotoBallerArticlesByPlayerID/{playerid}',
    summary: 'RotoBaller Articles by Player',
  })
  .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), playerid: v.string() }))
  .output(v.array(ArticleSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
