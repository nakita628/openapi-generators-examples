import { os } from '@orpc/server'
import * as v from 'valibot'
import { PersonSchema, StatSchema } from '../components'

export const getRestMethodFlickrPeopleGetInfo = os
  .route({
    method: 'GET',
    path: '/rest?method=flickr.people.getInfo',
    tags: ['Public'],
    description: 'Returns a person',
  })
  .input(
    v.object({
      api_key: v.string(),
      user_id: v.optional(v.pipe(v.string(), v.regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/))),
    }),
  )
  .output(v.partial(v.object({ person: PersonSchema, stat: StatSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
