import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AudioEmbeddingInputSchema,
  ClassifyInputSchema,
  ClassifyResultSchema,
  ImageEmbeddingInputSchema,
  MultiModalOpenAIEmbeddingSchema,
  OpenAIEmbeddingResultSchema,
  OpenAIModelInfoSchema,
  ReRankResultSchema,
  RerankInputSchema,
} from './components'

export const contract = {
  getHealth: oc
    .route({
      method: 'GET',
      path: '/health',
      summary: ' Health',
      description:
        'health check endpoint\n\nReturns:\n    dict(unix=float): dict with unix time stamp',
      successDescription: 'Successful Response',
    })
    .output(type({ '[string]': 'number' })),
  get: oc
    .route({
      method: 'GET',
      path: '/',
      summary: 'Redirect',
      successDescription: 'Successful Response',
    })
    .output(type('unknown')),
  getModels: oc
    .route({
      method: 'GET',
      path: '/models',
      summary: ' Models',
      description: 'get models endpoint',
      successDescription: 'Successful Response',
    })
    .output(OpenAIModelInfoSchema),
  postEmbeddings: oc
    .route({
      method: 'POST',
      path: '/embeddings',
      summary: ' Embeddings',
      description:
        'Encode Embeddings. Supports with multimodal inputs. Aligned with OpenAI Embeddings API.\n\n## Running Text Embeddings\n```python\nimport requests, base64\nrequests.post("http://..:7997/embeddings",\n    json={"model":"openai/clip-vit-base-patch32","input":["Two cute cats."]})\n```\n\n## Running Image Embeddings\n```python\nrequests.post("http://..:7997/embeddings",\n    json={\n        "model": "openai/clip-vit-base-patch32",\n        "encoding_format": "base64",\n        "input": [\n            "http://images.cocodataset.org/val2017/000000039769.jpg",\n            # can also be base64 encoded\n        ],\n        # set extra modality to image to process as image\n        "modality": "image"\n)\n```\n\n## Running Audio Embeddings\n```python\nimport requests, base64\nurl = "https://github.com/michaelfeil/infinity/raw/3b72eb7c14bae06e68ddd07c1f23fe0bf403f220/libs/infinity_emb/tests/data/audio/beep.wav"\n\ndef url_to_base64(url, modality = "image"):\n    \'\'\'small helper to convert url to base64 without server requiring access to the url\'\'\'\n    response = requests.get(url)\n    response.raise_for_status()\n    base64_encoded = base64.b64encode(response.content).decode(\'utf-8\')\n    mimetype = f"{modality}/{url.split(\'.\')[-1]}"\n    return f"data:{mimetype};base64,{base64_encoded}"\n\nrequests.post("http://localhost:7997/embeddings",\n    json={\n        "model": "laion/larger_clap_general",\n        "encoding_format": "float",\n        "input": [\n            url, url_to_base64(url, "audio")\n        ],\n        # set extra modality to audio to process as audio\n        "modality": "audio"\n    }\n)\n```\n\n## Running via OpenAI Client\n```python\nfrom openai import OpenAI # pip install openai==1.51.0\nclient = OpenAI(base_url="http://localhost:7997/")\nclient.embeddings.create(\n    model="laion/larger_clap_general",\n    input=[url_to_base64(url, "audio")],\n    encoding_format="float",\n    extra_body={\n        "modality": "audio"\n    }\n)\n\nclient.embeddings.create(\n    model="laion/larger_clap_general",\n    input=["the sound of a beep", "the sound of a cat"],\n    encoding_format="base64", # base64: optional high performance setting\n    extra_body={\n        "modality": "text"\n    }\n)\n```\n\n### Hint: Run all the above models on one server:\n```bash\ninfinity_emb v2 --model-id BAAI/bge-small-en-v1.5 --model-id openai/clip-vit-base-patch32 --model-id laion/larger_clap_general\n```',
      successDescription: 'Successful Response',
    })
    .input(MultiModalOpenAIEmbeddingSchema)
    .output(OpenAIEmbeddingResultSchema),
  postRerank: oc
    .route({
      method: 'POST',
      path: '/rerank',
      summary: ' Rerank',
      description:
        'Rerank documents. Aligned with Cohere API (https://docs.cohere.com/reference/rerank)\n\n```python\nimport requests\nrequests.post("http://..:7997/rerank",\n    json={\n        "model":"mixedbread-ai/mxbai-rerank-xsmall-v1",\n        "query":"Where is Munich?",\n        "documents":["Munich is in Germany.", "The sky is blue."]\n    })\n```',
      successDescription: 'Successful Response',
    })
    .input(RerankInputSchema)
    .output(ReRankResultSchema),
  postClassify: oc
    .route({
      method: 'POST',
      path: '/classify',
      summary: ' Classify',
      description:
        'Score or Classify Sentiments\n\n```python\nimport requests\nrequests.post("http://..:7997/classify",\n    json={"model":"SamLowe/roberta-base-go_emotions","input":["I am not having a great day."]})\n```',
      successDescription: 'Successful Response',
    })
    .input(ClassifyInputSchema)
    .output(ClassifyResultSchema),
  postEmbeddingsImage: oc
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
    .output(OpenAIEmbeddingResultSchema),
  postEmbeddingsAudio: oc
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
    .output(OpenAIEmbeddingResultSchema),
  getMetrics: oc
    .route({
      method: 'GET',
      path: '/metrics',
      summary: 'Metrics',
      description: 'Endpoint that serves Prometheus metrics.',
      successDescription: 'Successful Response',
    })
    .output(type('unknown')),
}
