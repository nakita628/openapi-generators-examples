import { os } from '@orpc/server'
import { type } from 'arktype'
import { CardResumeSchema, CardSchema } from '../components'

export const getCards = os
  .route({
    method: 'GET',
    path: '/cards',
    tags: ['cards'],
    summary: 'fetch the list of cards',
    description: 'desc',
  })
  .output(type(CardResumeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCardsCardId = os
  .route({
    method: 'GET',
    path: '/cards/{cardId}',
    tags: ['cards'],
    summary: 'Finds Card by Global ID',
    description: 'Find a defined card thatusing its global id',
    successDescription: 'successful operation',
  })
  .input(type({ cardId: type('string') }))
  .output(CardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
