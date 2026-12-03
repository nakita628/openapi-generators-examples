import { os } from '@orpc/server'
import { CreateLanguageModelRequestSchema, CreateLanguageModelResponseSchema } from '../components'

export const postXAmzTargetTranscribeCreateLanguageModel = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Transcribe.CreateLanguageModel',
    description:
      '<p>Creates a new custom language model.</p> <p>When creating a new custom language model, you must specify:</p> <ul> <li> <p>If you want a Wideband (audio sample rates over 16,000 Hz) or Narrowband (audio sample rates under 16,000 Hz) base model</p> </li> <li> <p>The location of your training and tuning files (this must be an Amazon S3 URI)</p> </li> <li> <p>The language of your model</p> </li> <li> <p>A unique name for your model</p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(CreateLanguageModelRequestSchema)
  .output(CreateLanguageModelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
