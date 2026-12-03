import { os } from '@orpc/server'
import * as v from 'valibot'
import { ResponsivityListSchema } from '../components'

export const getResponsivity = os
  .route({
    method: 'GET',
    path: '/responsivity',
    tags: ['User'],
    summary: 'View your vendor responsiveness',
    description:
      'View your statistical analysis of responsiveness to our translation projects, invitations, notifications and such.',
    successDescription: 'Vendor responsivity stats',
  })
  .input(v.object({ period: v.optional(v.optional(v.picklist(['monthly', 'weekly']), 'monthly')) }))
  .output(ResponsivityListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
