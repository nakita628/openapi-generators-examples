import { os } from '@orpc/server'
import { type } from 'arktype'
import { PersonSchema, StatSchema } from '../components'

export const getRestMethodFlickrPeopleGetInfo = os
  .route({
    method: 'GET',
    path: '/rest?method=flickr.people.getInfo',
    tags: ['Public'],
    description: 'Returns a person',
  })
  .input(
    type({
      api_key: type('string'),
      'user_id?': type('string').and(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/),
    }),
  )
  .output(type({ 'person?': PersonSchema, 'stat?': StatSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
