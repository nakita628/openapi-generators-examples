import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      starting_after: z.string().exactOptional(),
      ending_before: z.string().exactOptional(),
      show_links: z.string().exactOptional(),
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
  .input(z.object({ id: z.string() }))
  .output(DistrictAdminResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
