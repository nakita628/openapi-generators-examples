import { oc } from '@orpc/contract'
import * as z from 'zod'
import { RefSchema, RefWithRefSchema } from './components'

export const contract = {
  postPost: oc
    .route({
      method: 'POST',
      path: '/post',
      summary: 'Should allow additionalProperties in JSON schema',
    })
    .input(
      z.object({
        'object with `additionalProperties: true`': z.any().exactOptional(),
        'object with `additionalProperties: false` and no other properties': z
          .strictObject({})
          .exactOptional(),
        'object with `additionalProperties: { type: integer }`': z
          .record(z.string(), z.int())
          .exactOptional(),
        'object with `additionalProperties: { type: object, properties: ... }`': z
          .record(
            z.string(),
            z.object({ code: z.int().exactOptional(), text: z.string().exactOptional() }),
          )
          .exactOptional(),
        'object with `additionalProperties: { type: object, properties: ... }` and custom title': z
          .record(
            z.string(),
            z.object({ code: z.int().exactOptional(), text: z.string().exactOptional() }),
          )
          .exactOptional(),
        'object with `additionalProperties: { type: array, items: { type: integer } }`': z
          .record(z.string(), z.array(z.int()))
          .exactOptional(),
        'object with `additionalProperties: $ref, simple`': z
          .record(z.string(), RefSchema)
          .exactOptional(),
        'object with `additionalProperties: $ref, with $ref`': z
          .record(z.string(), RefWithRefSchema)
          .exactOptional(),
        'object with `additionalPropeties` within an allOf': z
          .intersection(
            z.strictObject({ primitiveProperty: z.string().exactOptional() }),
            z.strictObject({ alt_primitiveProperty: z.string().exactOptional() }),
          )
          .meta({
            description:
              "Technically this is not valid to the spec. The `additionalProperties` rejections should cancel out each others new field but we indicate we want this to work by enabling [json-schema-merge-allof](https://npm.im/json-schema-merge-allof)'s `ignoreAdditionalProperties` option",
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        'object with `additionalProperties: true`': z.any().exactOptional(),
        'object with `additionalProperties: { type: integer }`': z
          .record(z.string(), z.int())
          .exactOptional(),
        'object with `additionalProperties: { type: object, properties: ... }`': z
          .record(
            z.string(),
            z.object({ code: z.int().exactOptional(), text: z.string().exactOptional() }),
          )
          .exactOptional(),
        'object with `additionalProperties: { type: object, properties: ... }` and custom title': z
          .record(
            z.string(),
            z.object({ code: z.int().exactOptional(), text: z.string().exactOptional() }),
          )
          .exactOptional(),
        'object with `additionalProperties: { type: array, items: { type: integer } }`': z
          .record(z.string(), z.array(z.int()))
          .exactOptional(),
        'object with `additionalProperties: $ref, simple`': z
          .record(z.string(), RefSchema)
          .exactOptional(),
        'object with `additionalProperties: $ref, with $ref`': z
          .record(z.string(), RefWithRefSchema)
          .exactOptional(),
      }),
    ),
}
