import { oc } from '@orpc/contract'
import { CreateTestCardRangesRequestSchema, CreateTestCardRangesResultSchema } from './components'

export const contract = {
  postCreateTestCardRanges: oc
    .route({
      method: 'POST',
      path: '/createTestCardRanges',
      tags: ['General'],
      summary: 'Creates one or more test card ranges.',
      description: 'Creates one or more test card ranges.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(CreateTestCardRangesRequestSchema)
    .output(CreateTestCardRangesResultSchema),
}
