import { os } from '@orpc/server'
import * as z from 'zod'
import {
  GlobalMtermvectorsOperationSchema,
  GlobalMtermvectorsTermVectorsResultSchema,
  TypesFieldsSchema,
  TypesIdSchema,
  TypesRoutingSchema,
  TypesVersionNumberSchema,
  TypesVersionTypeSchema,
} from '../components'

export const getMtermvectors = os
  .route({
    method: 'GET',
    path: '/_mtermvectors',
    tags: ['document'],
    summary: 'Get multiple term vectors',
    description:
      'Get multiple term vectors with a single request.\nYou can specify existing documents by index and ID or provide artificial documents in the body of the request.\nYou can specify the index in the request body or request URI.\nThe response contains a `docs` array with all the fetched termvectors.\nEach element has the structure provided by the termvectors API.\n\n**Artificial documents**\n\nYou can also use `mtermvectors` to generate term vectors for artificial documents provided in the body of the request.\nThe mapping used is determined by the specified `_index`.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    z.object({
      ids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TypesIdSchema),
        )
        .exactOptional(),
      fields: TypesFieldsSchema.exactOptional(),
      field_statistics: z.stringbool().default(true).exactOptional(),
      offsets: z.stringbool().default(true).exactOptional(),
      payloads: z.stringbool().default(true).exactOptional(),
      positions: z.stringbool().default(true).exactOptional(),
      preference: z.string().exactOptional(),
      realtime: z.stringbool().default(true).exactOptional(),
      routing: TypesRoutingSchema.exactOptional(),
      term_statistics: z.stringbool().default(false).exactOptional(),
      version: TypesVersionNumberSchema.exactOptional(),
      version_type: TypesVersionTypeSchema.exactOptional(),
      docs: z
        .array(GlobalMtermvectorsOperationSchema)
        .meta({ description: 'An array of existing or artificial documents.' })
        .exactOptional(),
    }),
  )
  .output(z.object({ docs: z.array(GlobalMtermvectorsTermVectorsResultSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMtermvectors = os
  .route({
    method: 'POST',
    path: '/_mtermvectors',
    tags: ['document'],
    summary: 'Get multiple term vectors',
    description:
      'Get multiple term vectors with a single request.\nYou can specify existing documents by index and ID or provide artificial documents in the body of the request.\nYou can specify the index in the request body or request URI.\nThe response contains a `docs` array with all the fetched termvectors.\nEach element has the structure provided by the termvectors API.\n\n**Artificial documents**\n\nYou can also use `mtermvectors` to generate term vectors for artificial documents provided in the body of the request.\nThe mapping used is determined by the specified `_index`.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    z.object({
      ids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TypesIdSchema),
        )
        .exactOptional(),
      fields: TypesFieldsSchema.exactOptional(),
      field_statistics: z.stringbool().default(true).exactOptional(),
      offsets: z.stringbool().default(true).exactOptional(),
      payloads: z.stringbool().default(true).exactOptional(),
      positions: z.stringbool().default(true).exactOptional(),
      preference: z.string().exactOptional(),
      realtime: z.stringbool().default(true).exactOptional(),
      routing: TypesRoutingSchema.exactOptional(),
      term_statistics: z.stringbool().default(false).exactOptional(),
      version: TypesVersionNumberSchema.exactOptional(),
      version_type: TypesVersionTypeSchema.exactOptional(),
      docs: z
        .array(GlobalMtermvectorsOperationSchema)
        .meta({ description: 'An array of existing or artificial documents.' })
        .exactOptional(),
    }),
  )
  .output(z.object({ docs: z.array(GlobalMtermvectorsTermVectorsResultSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
