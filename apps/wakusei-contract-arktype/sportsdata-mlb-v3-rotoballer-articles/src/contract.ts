import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { ArticleSchema } from './components'

export const contract = {
  getFormatRotoBallerArticles: oc
    .route({ method: 'GET', path: '/{format}/RotoBallerArticles', summary: 'RotoBaller Articles' })
    .input(type({ format: type("'xml' | 'json'") }))
    .output(type(ArticleSchema).array()),
  getFormatRotoBallerArticlesByDateDate: oc
    .route({
      method: 'GET',
      path: '/{format}/RotoBallerArticlesByDate/{date}',
      summary: 'RotoBaller Articles By Date',
    })
    .input(type({ format: type("'xml' | 'json'"), date: type('string') }))
    .output(type(ArticleSchema).array()),
  getFormatRotoBallerArticlesByPlayerIDPlayerid: oc
    .route({
      method: 'GET',
      path: '/{format}/RotoBallerArticlesByPlayerID/{playerid}',
      summary: 'RotoBaller Articles By Player',
    })
    .input(type({ format: type("'xml' | 'json'"), playerid: type('string') }))
    .output(type(ArticleSchema).array()),
}
