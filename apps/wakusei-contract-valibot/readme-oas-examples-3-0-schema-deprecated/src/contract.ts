import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  CategorySchema,
  PetSchema,
  StatusWrapperSchema,
  TagDeprecatedSchema,
  TagSchema,
} from './components'

export const contract = {
  postAnything: oc
    .route({
      method: 'POST',
      path: '/anything',
      description:
        'https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#operationObject',
      deprecated: true,
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        filter: v.optional(v.picklist(['active', 'inactive'])),
        filterLegacy: v.optional(v.picklist(['active', 'inactive'])),
        status: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.optional(v.picklist(['available', 'pending', 'sold']), 'available'),
              v.metadata({ deprecated: true }),
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              40n,
            ),
            v.description(
              'This `requestBody` schema property is marked as deprecated.\n\nhttps://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#schema-object',
            ),
            v.metadata({ examples: [25], deprecated: true }),
          ),
        ),
        category: v.optional(CategorySchema),
        category_alt: v.optional(CategorySchema),
        name: v.pipe(v.string(), v.metadata({ examples: ['doggie'], deprecated: true })),
        photoUrls: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.metadata({ examples: ['https://example.com/photo.png'], deprecated: true }),
            ),
          ),
          v.metadata({ deprecated: true }),
        ),
        tags: v.optional(v.pipe(v.array(TagSchema), v.metadata({ deprecated: true }))),
        tags_alt: v.optional(
          v.pipe(
            v.array(TagDeprecatedSchema),
            v.description(
              'Unlike the `tags` parameter, this is **not** deprecated, but the contents within itself are.',
            ),
          ),
        ),
        polymorphism: v.optional(
          v.partial(
            v.object({
              oneOf: v.pipe(
                v.union([StatusWrapperSchema, StatusWrapperSchema]),
                v.description("This is a `oneOf` that's marked as deprecated."),
                v.metadata({ deprecated: true }),
              ),
              allOf: v.pipe(
                v.intersect([StatusWrapperSchema, StatusWrapperSchema]),
                v.description("This is a `allOf` that's marked as deprecated."),
                v.metadata({ deprecated: true }),
              ),
              anyOf: v.pipe(
                v.union([StatusWrapperSchema, StatusWrapperSchema]),
                v.description("This is a `anyOf` that's marked as deprecated."),
                v.metadata({ deprecated: true }),
              ),
            }),
          ),
        ),
      }),
    )
    .output(v.array(PetSchema)),
}
