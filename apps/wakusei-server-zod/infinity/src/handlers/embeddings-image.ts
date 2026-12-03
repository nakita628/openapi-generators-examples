import { os } from '@orpc/server'
import { ImageEmbeddingInputSchema, OpenAIEmbeddingResultSchema } from '../components'

export const postEmbeddingsImage = os
  .route({
    method: 'POST',
    path: '/embeddings_image',
    summary: 'Deprecated: Use `embeddings` with `modality` set to `image`',
    description:
      'Encode Embeddings from Image files\n\nSupports URLs of Images and Base64-encoded Images\n\n```python\nimport requests\nrequests.post("http://..:7997/embeddings_image",\n    json={\n        "model":"openai/clip-vit-base-patch32",\n        "input": [\n            "http://images.cocodataset.org/val2017/000000039769.jpg",\n            "data:image/png;base64,iVBORw0KGgoDEMOoSAMPLEoENCODEDIMAGE"\n        ]\n    })\n```',
    deprecated: true,
    successDescription: 'Successful Response',
  })
  .input(ImageEmbeddingInputSchema)
  .output(OpenAIEmbeddingResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
