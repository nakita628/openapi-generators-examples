import { os } from '@orpc/server'
import { RebootandFactoryResetRequestSchema } from '../components'

export const postReboot = os
  .route({
    method: 'POST',
    path: '/reboot',
    tags: ['Device Settings'],
    summary: 'Reboot and Factory Reset',
    description:
      'This can simply reboot the device (`params: "now"`) or factory reset the device (`params: "fdr"`).',
  })
  .input(RebootandFactoryResetRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
