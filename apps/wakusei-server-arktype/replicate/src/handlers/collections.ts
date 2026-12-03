import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  SchemasCollectionResponseSchema,
  SchemasPaginatedCollectionResponseSchema,
} from '../components'

export const getCollections = os
  .route({
    method: 'GET',
    path: '/collections',
    summary: 'List collections of models',
    description:
      'Example cURL request:\n\n```console\ncurl -s \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/collections\n```\n\nThe response will be a paginated JSON list of collection objects:\n\n```json\n{\n  "next": "null",\n  "previous": null,\n  "results": [\n    {\n      "name": "Super resolution",\n      "slug": "super-resolution",\n      "description": "Upscaling models that create high-quality images from low-quality images."\n    }\n  ]\n}\n```\n',
    successDescription: 'Success',
  })
  .output(SchemasPaginatedCollectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCollectionsCollectionSlug = os
  .route({
    method: 'GET',
    path: '/collections/{collection_slug}',
    summary: 'Get a collection of models',
    description:
      'Example cURL request:\n\n```console\ncurl -s \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/collections/super-resolution\n```\n\nThe response will be a collection object with a nested list of the models in that collection:\n\n```json\n{\n  "name": "Super resolution",\n  "slug": "super-resolution",\n  "description": "Upscaling models that create high-quality images from low-quality images.",\n  "full_description": "## Overview\\n\\nThese models generate high-quality images from low-quality images. Many of these models are based on **advanced upscaling techniques**.\\n\\n### Key Features\\n\\n- Enhance image resolution\\n- Restore fine details\\n- Improve overall image quality",\n  "models": [...]\n}\n```\n',
    successDescription: 'Success',
  })
  .input(type({ collection_slug: type('string') }))
  .output(SchemasCollectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
