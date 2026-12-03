import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      starting_after: v.optional(v.string()),
      ending_before: v.optional(v.string()),
      show_links: v.optional(v.string()),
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
  .input(v.object({ id: v.string() }))
  .output(DistrictAdminResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
