import { os } from '@orpc/server'
import { DocGenBatchBaseSchema, DocGenBatchCreateRequestSchema } from '../components'

export const postDocgenBatches = os
  .route({
    method: 'POST',
    path: '/docgen_batches',
    tags: ['Box Doc Gen'],
    summary: 'Generate document using Box Doc Gen template',
    description: 'Generates a document using a Box Doc Gen template.',
    successStatus: 202,
    successDescription: 'The created Batch ID.',
  })
  .input(DocGenBatchCreateRequestSchema)
  .output(DocGenBatchBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
