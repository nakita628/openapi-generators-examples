import { os } from '@orpc/server'
import { type } from 'arktype'
import { DistrictAdminResponseSchema, DistrictAdminsResponseSchema } from '../components'

export const getDistrictAdmins = os
  .route({
    method: 'GET',
    path: '/district_admins',
    tags: ['District Admins'],
    description: 'Returns a list of district admins',
    successDescription: 'OK Response',
  })
  .input(
    type({
      'starting_after?': type('string'),
      'ending_before?': type('string'),
      'show_links?': type('string'),
    }),
  )
  .output(DistrictAdminsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDistrictAdminsId = os
  .route({
    method: 'GET',
    path: '/district_admins/{id}',
    tags: ['District Admins'],
    description: 'Returns a specific district admin',
    successDescription: 'OK Response',
  })
  .input(type({ id: type('string') }))
  .output(DistrictAdminResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
