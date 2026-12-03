import { os } from '@orpc/server'

export const postApplyYaraRules = os
  .route({
    method: 'POST',
    path: '/apply-yara-rules',
    description: 'apply given YARA rules to the given executable. (upto 10 rules)',
    successDescription: 'Yara rules',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
