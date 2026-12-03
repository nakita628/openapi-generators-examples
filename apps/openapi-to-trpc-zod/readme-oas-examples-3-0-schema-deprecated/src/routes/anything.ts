import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CategorySchema,
  PetSchema,
  StatusWrapperSchema,
  TagDeprecatedSchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const anythingRouter = t.router({
  postAnything: t.procedure
    .input(
      z.object({
        filter: z.enum(['active', 'inactive']).exactOptional(),
        filterLegacy: z.enum(['active', 'inactive']).exactOptional(),
        status: z.array(
          z.enum(['available', 'pending', 'sold']).default('available').meta({ deprecated: true }),
        ),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(40n)
          .meta({
            description:
              'This `requestBody` schema property is marked as deprecated.\n\nhttps://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#schema-object',
            examples: [25],
            deprecated: true,
          })
          .exactOptional(),
        category: CategorySchema.exactOptional(),
        category_alt: CategorySchema.meta({
          description:
            'Though this loads a `$ref` to the `Category` schema, and that contains deprecated properties within itself, this `category_alt` parameter is also deprecated.',
          deprecated: true,
        }).exactOptional(),
        name: z.string().meta({ examples: ['doggie'], deprecated: true }),
        photoUrls: z
          .array(z.string().meta({ examples: ['https://example.com/photo.png'], deprecated: true }))
          .meta({ deprecated: true }),
        tags: z.array(TagSchema).meta({ deprecated: true }).exactOptional(),
        tags_alt: z
          .array(TagDeprecatedSchema)
          .meta({
            description:
              'Unlike the `tags` parameter, this is **not** deprecated, but the contents within itself are.',
          })
          .exactOptional(),
        polymorphism: z
          .object({
            oneOf: z
              .xor([StatusWrapperSchema, StatusWrapperSchema])
              .meta({
                description: "This is a `oneOf` that's marked as deprecated.",
                deprecated: true,
              })
              .exactOptional(),
            allOf: z
              .intersection(StatusWrapperSchema, StatusWrapperSchema)
              .meta({
                description: "This is a `allOf` that's marked as deprecated.",
                deprecated: true,
              })
              .exactOptional(),
            anyOf: z
              .union([StatusWrapperSchema, StatusWrapperSchema])
              .meta({
                description: "This is a `anyOf` that's marked as deprecated.",
                deprecated: true,
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(z.array(PetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
