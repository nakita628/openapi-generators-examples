import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConferenceSchema } from '../components'

export const getConferences = os
  .route({
    method: 'GET',
    path: '/conferences',
    tags: ['conferences'],
    summary: 'Conferences',
    description: 'Get conference list',
    successDescription: 'successful operation',
  })
  .output(type(ConferenceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
