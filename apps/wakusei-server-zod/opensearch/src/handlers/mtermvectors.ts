import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CommonFieldsSchema,
  CommonIdSchema,
  CommonStringOrStringArraySchema,
  CommonVersionNumberSchema,
  CommonVersionTypeSchema,
  CoreMtermvectorsOperationSchema,
  CoreMtermvectorsTermVectorsResultSchema,
} from '../components'

export const getMtermvectors = os
  .route({
    method: 'GET',
    path: '/_mtermvectors',
    description: 'Returns multiple termvectors in one request.',
  })
  .input(
    z.object({
      field_statistics: z.stringbool().default(true).exactOptional(),
      fields: CommonFieldsSchema.exactOptional(),
      ids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(CommonIdSchema),
        )
        .exactOptional(),
      offsets: z.stringbool().default(true).exactOptional(),
      payloads: z.stringbool().default(true).exactOptional(),
      positions: z.stringbool().default(true).exactOptional(),
      preference: z.string().exactOptional(),
      realtime: z.stringbool().default(true).exactOptional(),
      routing: CommonStringOrStringArraySchema.exactOptional(),
      term_statistics: z.stringbool().default(false).exactOptional(),
      version: CommonVersionNumberSchema.exactOptional(),
      version_type: CommonVersionTypeSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      docs: z
        .array(CoreMtermvectorsOperationSchema)
        .meta({ description: 'Array of existing or artificial documents.' })
        .exactOptional(),
    }),
  )
  .output(z.object({ docs: z.array(CoreMtermvectorsTermVectorsResultSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMtermvectors = os
  .route({
    method: 'POST',
    path: '/_mtermvectors',
    description: 'Returns multiple termvectors in one request.',
  })
  .input(
    z.object({
      field_statistics: z.stringbool().default(true).exactOptional(),
      fields: CommonFieldsSchema.exactOptional(),
      ids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(CommonIdSchema),
        )
        .exactOptional(),
      offsets: z.stringbool().default(true).exactOptional(),
      payloads: z.stringbool().default(true).exactOptional(),
      positions: z.stringbool().default(true).exactOptional(),
      preference: z.string().exactOptional(),
      realtime: z.stringbool().default(true).exactOptional(),
      routing: CommonStringOrStringArraySchema.exactOptional(),
      term_statistics: z.stringbool().default(false).exactOptional(),
      version: CommonVersionNumberSchema.exactOptional(),
      version_type: CommonVersionTypeSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      docs: z
        .array(CoreMtermvectorsOperationSchema)
        .meta({ description: 'Array of existing or artificial documents.' })
        .exactOptional(),
    }),
  )
  .output(z.object({ docs: z.array(CoreMtermvectorsTermVectorsResultSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
