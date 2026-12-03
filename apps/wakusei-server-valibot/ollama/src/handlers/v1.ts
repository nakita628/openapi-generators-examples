import { os } from '@orpc/server'
import { SystemOneRequestSchema, SystemOneResponseSchema } from '../components'

export const postV1Systemone = os
  .route({
    method: 'POST',
    path: '/v1/systemone',
    summary: 'Answer typed questions',
    description:
      "Answer choice, yes/no, and scoring questions with a System One model, locally or in Ollama's cloud. Requires Ollama v0.35.0 or later, or v0.40.5 or later for cloud models. See the [decision guide](/capabilities/decision) for examples.\n",
    successDescription:
      'Answers and token usage for all questions. Example probabilities and confidence are rounded to four decimal places; results and usage can vary with the model and server configuration.',
  })
  .input(SystemOneRequestSchema)
  .output(SystemOneResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
