import { os } from '@orpc/server'

export const postGeneratePartialYaraRules = os
  .route({
    method: 'POST',
    path: '/generate-partial-yara-rules',
    description:
      'generate partial YARA rules for give executable. (Rule without the condition section)',
    successDescription: 'Yara rules',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
