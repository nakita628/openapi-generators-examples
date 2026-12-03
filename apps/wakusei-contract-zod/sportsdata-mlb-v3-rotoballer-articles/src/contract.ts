import { oc } from '@orpc/contract'
import * as z from 'zod'
import { ArticleSchema } from './components'

export const contract = {
  getFormatRotoBallerArticles: oc
    .route({ method: 'GET', path: '/{format}/RotoBallerArticles', summary: 'RotoBaller Articles' })
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml') }))
    .output(z.array(ArticleSchema)),
  getFormatRotoBallerArticlesByDateDate: oc
    .route({
      method: 'GET',
      path: '/{format}/RotoBallerArticlesByDate/{date}',
      summary: 'RotoBaller Articles By Date',
    })
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), date: z.string() }))
    .output(z.array(ArticleSchema)),
  getFormatRotoBallerArticlesByPlayerIDPlayerid: oc
    .route({
      method: 'GET',
      path: '/{format}/RotoBallerArticlesByPlayerID/{playerid}',
      summary: 'RotoBaller Articles By Player',
    })
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), playerid: z.string() }))
    .output(z.array(ArticleSchema)),
}
