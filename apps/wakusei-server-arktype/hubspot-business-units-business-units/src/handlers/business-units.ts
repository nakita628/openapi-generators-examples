import { os } from '@orpc/server'
import { type } from 'arktype'
import { CollectionResponsePublicBusinessUnitNoPagingSchema } from '../components'

export const getBusinessUnitsPublic202609BusinessUnitsUserUserId = os
  .route({
    method: 'GET',
    path: '/business-units/public/2026-09/business-units/user/{userId}',
    tags: ['Basic'],
    summary: 'Retrieve brands by associated user',
    description: 'Retrieve the brands that a specific user can access.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      userId: type('string'),
      'name?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'properties?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(CollectionResponsePublicBusinessUnitNoPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
