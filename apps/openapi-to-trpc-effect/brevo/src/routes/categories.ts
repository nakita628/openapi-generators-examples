import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { GetCategoryDetailsSchema } from '../components'

const t = initTRPC.create()

export const categoriesRouter = t.router({
  getCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isLessThanOrEqualToBigInt(100n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(50n))),
          offset: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          sort: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
          ids: Schema.optionalKey(Schema.Array(Schema.String)),
          name: Schema.optionalKey(Schema.String),
          modifiedSince: Schema.optionalKey(Schema.String),
          createdSince: Schema.optionalKey(Schema.String),
          isDeleted: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          categories: Schema.Array(GetCategoryDetailsSchema),
          count: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'Number of categories', jsonSchemaExamples: [17655] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deletedAt: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the category deleted from the shop's database",
              jsonSchemaExamples: ['2017-05-12T12:30:00Z'],
            }),
          ),
          id: Schema.String.annotate({
            description: 'Unique Category ID as saved in the shop\n',
            jsonSchemaExamples: ['CAT123'],
          }),
          isDeleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: "category deleted from the shop's database",
              jsonSchemaExamples: [true],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '**Mandatory in case of creation**. Name of the Category, as displayed in the shop\n',
              jsonSchemaExamples: ['Electronics'],
            }),
          ),
          updateEnabled: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Facilitate to update the existing category in the same request (updateEnabled = true)',
            jsonSchemaExamples: [false],
          }),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'URL to the category',
              jsonSchemaExamples: ['http://mydomain.com/category/electronics'],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of the category when a new category is created',
              jsonSchemaExamples: ['CAT123'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCategoriesBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          categories: Schema.Array(
            Schema.Struct({
              deletedAt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the category deleted from the shop's database",
                  jsonSchemaExamples: ['2017-05-12T12:30:00Z'],
                }),
              ),
              id: Schema.String.annotate({
                description: 'Unique Category ID as saved in the shop\n',
                jsonSchemaExamples: ['CAT123'],
              }),
              isDeleted: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: "category deleted from the shop's database",
                  jsonSchemaExamples: [true],
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    '**Mandatory in case of creation**. Name of the Category, as displayed in the shop\n',
                  jsonSchemaExamples: ['Electronics'],
                }),
              ),
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'URL to the category',
                  jsonSchemaExamples: ['http://mydomain.com/category/electronics'],
                }),
              ),
            }),
          ).annotate({ description: 'array of categories objects' }),
          updateEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Facilitate to update the existing categories in the same request (updateEnabled = true)',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          createdCount: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'Number of the new created categories',
                jsonSchemaExamples: [7],
              }),
          ),
          updatedCount: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'Number of the existing categories updated',
                jsonSchemaExamples: [5],
              }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCategoriesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetCategoryDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
