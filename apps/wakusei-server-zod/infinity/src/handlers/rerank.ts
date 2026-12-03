import { os } from '@orpc/server'
import { ReRankResultSchema, RerankInputSchema } from '../components'

export const postRerank = os
  .route({
    method: 'POST',
    path: '/rerank',
    summary: ' Rerank',
    description:
      'Rerank documents. Aligned with Cohere API (https://docs.cohere.com/reference/rerank)\n\n```python\nimport requests\nrequests.post("http://..:7997/rerank",\n    json={\n        "model":"mixedbread-ai/mxbai-rerank-xsmall-v1",\n        "query":"Where is Munich?",\n        "documents":["Munich is in Germany.", "The sky is blue."]\n    })\n```',
    successDescription: 'Successful Response',
  })
  .input(RerankInputSchema)
  .output(ReRankResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
