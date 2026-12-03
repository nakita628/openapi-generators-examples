import { os } from '@orpc/server'
import { AudioEmbeddingInputSchema, OpenAIEmbeddingResultSchema } from '../components'

export const postEmbeddingsAudio = os
  .route({
    method: 'POST',
    path: '/embeddings_audio',
    summary: 'Deprecated: Use `embeddings` with `modality` set to `audio`',
    description:
      'Encode Embeddings from Audio files\n\nSupports URLs of Audios and Base64-encoded Audios\n\n```python\nimport requests\nrequests.post("http://..:7997/embeddings_audio",\n    json={\n        "model":"laion/larger_clap_general",\n        "input": [\n            "https://github.com/michaelfeil/infinity/raw/3b72eb7c14bae06e68ddd07c1f23fe0bf403f220/libs/infinity_emb/tests/data/audio/beep.wav",\n            "data:audio/wav;base64,iVBORw0KGgoDEMOoSAMPLEoENCODEDAUDIO"\n        ]\n    })\n```',
    deprecated: true,
    successDescription: 'Successful Response',
  })
  .input(AudioEmbeddingInputSchema)
  .output(OpenAIEmbeddingResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
