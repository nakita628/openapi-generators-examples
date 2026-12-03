import { os } from '@orpc/server'
import * as z from 'zod'
import { CityListSchema } from '../components'

export const getCitiesDrillers = os
  .route({
    method: 'GET',
    path: '/cities/drillers/',
    tags: ['cities'],
    description:
      'returns a list of cities with a qualified, registered operator (driller or installer)',
  })
  .output(z.array(CityListSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCitiesInstallers = os
  .route({
    method: 'GET',
    path: '/cities/installers/',
    tags: ['cities'],
    description:
      'returns a list of cities with a qualified, registered operator (driller or installer)',
  })
  .output(z.array(CityListSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
