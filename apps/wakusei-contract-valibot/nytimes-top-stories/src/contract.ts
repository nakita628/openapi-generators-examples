import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { ArticleSchema } from './components'

export const contract = {
  getSectionFormat: oc
    .route({
      method: 'GET',
      path: '/{section}.{format}',
      tags: ['Stories'],
      summary: 'Top Stories',
      description:
        'The Top Stories API returns a list of articles and associated images currently on the specified section.  Support JSON and JSONP.\n',
      successDescription: 'An array of articles',
    })
    .input(
      v.object({
        section: v.picklist([
          'home',
          'opinion',
          'world',
          'national',
          'politics',
          'upshot',
          'nyregion',
          'business',
          'technology',
          'science',
          'health',
          'sports',
          'arts',
          'books',
          'movies',
          'theater',
          'sundayreview',
          'fashion',
          'tmagazine',
          'food',
          'travel',
          'magazine',
          'realestate',
          'automobiles',
          'obituaries',
          'insider',
        ]),
        format: v.picklist(['json', 'jsonp']),
        callback: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ results: v.array(ArticleSchema) }))),
}
