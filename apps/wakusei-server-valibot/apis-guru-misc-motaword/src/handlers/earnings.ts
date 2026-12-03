import { os } from '@orpc/server'
import { EarningsSchema } from '../components'

export const getEarnings = os
  .route({
    method: 'GET',
    path: '/earnings',
    tags: ['User'],
    summary: 'View your vendor earnings',
    description:
      'View your vendor earnings from your translation activites. Includes real-time earnings from ongoing projects, and fixed earnings from completed projects, as well as total earnings and string edits.',
    successDescription: 'Earnings for vendors',
  })
  .output(EarningsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
