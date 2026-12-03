import { os } from '@orpc/server'
import * as z from 'zod'
import { PersonSchema, StatSchema } from '../components'

export const getRestMethodFlickrPeopleGetInfo = os
  .route({
    method: 'GET',
    path: '/rest?method=flickr.people.getInfo',
    tags: ['Public'],
    description: 'Returns a person',
  })
  .input(
    z.object({
      api_key: z.string(),
      user_id: z
        .string()
        .regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/)
        .exactOptional(),
    }),
  )
  .output(z.object({ person: PersonSchema.exactOptional(), stat: StatSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
