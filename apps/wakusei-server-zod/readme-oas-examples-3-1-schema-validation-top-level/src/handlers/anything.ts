import { os } from '@orpc/server'
import * as z from 'zod'

export const getAnythingNumbers = os
  .route({
    method: 'GET',
    path: '/anything/numbers',
    summary: 'Number validation',
    description:
      'This operation has a top-level `jsonSchemaDialect` set to abide by [JSON Schema Draft 04](https://json-schema.org/specification-links.html#draft-4).',
  })
  .input(
    z.object({
      'id-exclusive-required': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().gt(10).lt(20).multipleOf(2),
        )
        .default(12)
        .meta({ examples: [14] }),
      'id-exclusive-required-schema-v4': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().gt(10).lt(20).multipleOf(2),
        )
        .default(12)
        .meta({ examples: [14] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
