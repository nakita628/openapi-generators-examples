import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ 'period?': type("'monthly' | 'weekly'") }))
  .output(ResponsivityListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
