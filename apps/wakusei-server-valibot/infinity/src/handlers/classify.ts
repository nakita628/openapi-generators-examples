import { os } from '@orpc/server'
import { ClassifyInputSchema, ClassifyResultSchema } from '../components'

export const postClassify = os
  .route({
    method: 'POST',
    path: '/classify',
    summary: ' Classify',
    description:
      'Score or Classify Sentiments\n\n```python\nimport requests\nrequests.post("http://..:7997/classify",\n    json={"model":"SamLowe/roberta-base-go_emotions","input":["I am not having a great day."]})\n```',
    successDescription: 'Successful Response',
  })
  .input(ClassifyInputSchema)
  .output(ClassifyResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
