import { os } from '@orpc/server'
import { type } from 'arktype'
import { ResourceWrappedSchema } from '../components'

export const getResourcesJson = os
  .route({
    method: 'GET',
    path: '/resources.json',
    tags: ['resources'],
    summary: 'Get Resources by search query',
    description: 'Global search',
    successDescription:
      '"Returns the list of Resources matching the search query \'q\'.<p>The search query \'q\' is a Lucene query.<br>The syntax for a Lucene query can be found <a href="http://lucene.apache.org/core/2_9_4/queryparsersyntax.html">here</a>."',
  })
  .input(type({ q: type('string') }))
  .output(type(ResourceWrappedSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
