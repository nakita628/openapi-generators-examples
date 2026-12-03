import { os } from '@orpc/server'
import { BalloonStatsResponseSchema } from '../components'

export const getVmBalloonStats = os
  .route({
    method: 'GET',
    path: '/vm.balloon-stats',
    summary: 'Get cached statistics from the virtio-balloon device',
    successDescription: 'Most recently reported virtio-balloon statistics',
  })
  .output(BalloonStatsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
