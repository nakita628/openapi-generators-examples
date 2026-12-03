import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { DocSchema } from './components'

export const contract = {
  getArticlesearchJson: oc
    .route({
      method: 'GET',
      path: '/articlesearch.json',
      tags: ['Stories'],
      summary: 'Article Search',
      description: 'Article Search requests use the following URI structure:\n',
      successDescription: 'The docs requested by the article search.',
    })
    .input(
      type({
        'q?': type('string'),
        'fq?': type('string'),
        'begin_date?': type('string'),
        'end_date?': type('string'),
        'sort?': type("'newest' | 'oldest'"),
        'fl?': type('string'),
        'hl?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 10'),
        'facet_field?': type('string'),
        'facet_filter?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        'response?': type({
          'docs?': type(DocSchema).array(),
          'meta?': type({
            'hits?': 'number.integer',
            'offset?': 'number.integer',
            'time?': 'number.integer',
          }),
        }),
      }),
    ),
}
