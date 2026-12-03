import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        section: type.enumerated(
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
        ),
        format: type("'json' | 'jsonp'"),
        'callback?': type('string'),
      }),
    )
    .output(type({ 'results?': type(ArticleSchema).array() })),
}
