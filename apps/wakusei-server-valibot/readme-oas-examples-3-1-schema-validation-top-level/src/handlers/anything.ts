import { os } from '@orpc/server'
import * as v from 'valibot'

export const getAnythingNumbers = os
  .route({
    method: 'GET',
    path: '/anything/numbers',
    summary: 'Number validation',
    description:
      'This operation has a top-level `jsonSchemaDialect` set to abide by [JSON Schema Draft 04](https://json-schema.org/specification-links.html#draft-4).',
  })
  .input(
    v.object({
      'id-exclusive-required': v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              exclusiveMinimum: 10,
              exclusiveMaximum: 20,
              multipleOf: 2,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.gtValue(10),
            v.ltValue(20),
            v.multipleOf(2),
          ),
          '12',
        ),
        v.metadata({ examples: [14], default: 12 }),
      ),
      'id-exclusive-required-schema-v4': v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              exclusiveMinimum: 10,
              exclusiveMaximum: 20,
              multipleOf: 2,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.gtValue(10),
            v.ltValue(20),
            v.multipleOf(2),
          ),
          '12',
        ),
        v.metadata({ examples: [14], default: 12 }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
