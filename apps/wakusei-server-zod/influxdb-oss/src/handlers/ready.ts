import { os } from '@orpc/server'
import { ReadySchema } from '../components'

export const getReady = os
  .route({
    method: 'GET',
    path: '/ready',
    tags: ['Ready', 'System information endpoints'],
    summary: 'Get the readiness of an instance at startup',
    description:
      'Returns the readiness of the instance.\n\n`--health-auth-mode` and `--hardening-enabled` can withhold `checks`\nfrom callers without operator permissions.\nThey never change the status code.\n',
    successDescription: 'The instance is ready',
  })
  .output(ReadySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
