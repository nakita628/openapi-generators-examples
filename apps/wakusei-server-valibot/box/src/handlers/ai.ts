import { os } from '@orpc/server'
import {
  AiAskSchema,
  AiExtractSchema,
  AiExtractStructuredResponseSchema,
  AiExtractStructuredSchema,
  AiResponseFullSchema,
  AiResponseSchema,
  AiTextGenSchema,
} from '../components'

export const postAiAsk = os
  .route({
    method: 'POST',
    path: '/ai/ask',
    tags: ['AI'],
    summary: 'Ask question',
    description:
      "Sends an AI request to supported LLMs and returns an answer specifically focused on the user's question given the provided context.\n\nYou can ask a question about a single file, several files, or the entire contents of a Box Hub. To search across and ask questions about everything in a Box Hub, send a single item with `type` set to `hubs` and the Hub's ID as the `id`. Box AI answers the question using the indexed content of all files in that Hub.\n\nAsking questions about a Box Hub requires Box AI for Hubs to be enabled in the Admin Console before the Hub is created, so that its content is indexed.",
    successDescription: 'A successful response including the answer from the LLM.',
  })
  .input(AiAskSchema)
  .output(AiResponseFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAiTextGen = os
  .route({
    method: 'POST',
    path: '/ai/text_gen',
    tags: ['AI'],
    summary: 'Generate text',
    description:
      'Sends an AI request to supported Large Language Models (LLMs) and returns generated text based on the provided prompt.',
    successDescription: 'A successful response including the answer from the LLM.',
  })
  .input(AiTextGenSchema)
  .output(AiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAiExtract = os
  .route({
    method: 'POST',
    path: '/ai/extract',
    tags: ['AI'],
    summary: 'Extract metadata (freeform)',
    description:
      'Sends an AI request to supported Large Language Models (LLMs) and extracts metadata in form of key-value pairs.\nIn this request, both the prompt and the output can be freeform.\nMetadata template setup before sending the request is not required.',
    successDescription: 'A response including the answer from the LLM.',
  })
  .input(AiExtractSchema)
  .output(AiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAiExtractStructured = os
  .route({
    method: 'POST',
    path: '/ai/extract_structured',
    tags: ['AI'],
    summary: 'Extract metadata (structured)',
    description:
      'Sends an AI request to supported Large Language Models (LLMs) and returns extracted metadata as a set of key-value pairs.\n\nTo define the extraction structure, provide either a metadata template or a list of fields. To learn more about creating templates, see [Creating metadata templates in the Admin Console](https://support.box.com/hc/en-us/articles/360044194033-Customizing-Metadata-Templates)\nor use the [metadata template API](https://developer.box.com/guides/metadata/templates/create).\n\nThis endpoint also supports [Enhanced Extract Agent](https://developer.box.com/guides/box-ai/ai-tutorials/extract-metadata-structured#enhanced-extract-agent).\n\nFor information about supported file formats and languages, see the [Extract metadata from file (structured)](https://developer.box.com/guides/box-ai/ai-tutorials/extract-metadata-structured) API guide.',
    successDescription: 'A successful response including the answer from the LLM.',
  })
  .input(AiExtractStructuredSchema)
  .output(AiExtractStructuredResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
