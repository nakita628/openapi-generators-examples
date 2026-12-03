import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const portalVtexcommercestableComBrRouter = t.router({
  postPortalVtexcommercestableComBrApiMkpCategoryMapperCategoriesMarketplaceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('123456789'))),
            categories: Schema.Array(
              Schema.Struct({
                children: Schema.Array(
                  Schema.Struct({
                    children: Schema.NullOr(Schema.Array(Schema.Unknown))
                      .pipe(Schema.withDecodingDefault(Effect.succeed([])))
                      .annotate({
                        description:
                          'Grandchildren categories in the marketplace. Send as array of `ID`, `name` and `specifications`.',
                      }),
                    id: Schema.String.pipe(
                      Schema.withDecodingDefault(Effect.succeed('1a')),
                    ).annotate({ description: 'ID of the child  category in the marketplace.' }),
                    name: Schema.String.pipe(
                      Schema.withDecodingDefault(Effect.succeed('Kitchen')),
                    ).annotate({ description: 'Name of the child  category in the marketplace.' }),
                    specifications: Schema.Array(
                      Schema.Struct({
                        attributeName: Schema.String.pipe(
                          Schema.withDecodingDefault(Effect.succeed('Color')),
                        ).annotate({
                          description: 'Name of the attribute sent as a specification.',
                        }),
                        attributeValues: Schema.Array(
                          Schema.Struct({
                            valueName: Schema.String.pipe(
                              Schema.withDecodingDefault(Effect.succeed('Red')),
                            ).annotate({ description: 'Name of the value' }),
                          })
                            .pipe(Schema.withDecodingDefault(Effect.succeed({ valueName: 'Red' })))
                            .annotate({
                              description:
                                'Array of the multiple `valueNames` for the attribute specificied.',
                            }),
                        )
                          .pipe(Schema.withDecodingDefault(Effect.succeed([{ valueName: 'Red' }])))
                          .annotate({ description: 'Values of the atttribute specified.' }),
                        required: Schema.Boolean.pipe(
                          Schema.withDecodingDefault(Effect.succeed(false)),
                        ).annotate({
                          description:
                            'If the specification is required, mark this flag as `true`. If not, mark it as `false`.',
                        }),
                      }).annotate({
                        description: 'Specifications of children categories.',
                        jsonSchemaExamples: [
                          {
                            attributeName: 'Color',
                            attributeValues: [{ valueName: 'Red' }],
                            required: true,
                          },
                        ],
                      }),
                    )
                      .pipe(
                        Schema.withDecodingDefault(
                          Effect.succeed([
                            {
                              attributeName: 'Color',
                              attributeValues: [{ valueName: 'Red' }],
                              required: true,
                            },
                          ]),
                        ),
                      )
                      .annotate({ description: 'Specifications for the Product or SKU' }),
                  }),
                )
                  .pipe(Schema.withDecodingDefault(Effect.succeed([])))
                  .annotate({
                    description:
                      'Array with children categories in the marketplace, and their information.',
                  }),
                id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1'))).annotate({
                  description: 'ID of the parent category in the marketplace.',
                }),
                name: Schema.String.pipe(
                  Schema.withDecodingDefault(Effect.succeed('Appliances')),
                ).annotate({ description: 'Name of the parent category in the marketplace.' }),
              }),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed([])))
              .annotate({
                description: 'Array with Marketplace parent categories and their information.',
              }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(Schema.makeFilter((input) => ['name'].every((key) => key in input))),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortalVtexcommercestableComBrApiMkpCategoryMapperConnectorRegister: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          an: Schema.String.annotate({ jsonSchemaExamples: ['accountName'] }),
          CategoryTreeProcessingNotificationEndpoint: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The `CategoryTreeProcessingNotificationEndpoint` is optional, and should be an endpoint from the external marketplace, that will be notified after the marketplace's category tree is successfully processed or not.",
              jsonSchemaExamples: ['https://CategoryTreeProcessingNotificationEndpoint.com/api'],
            }),
          ),
          categoryTreeEndPoint: Schema.String.annotate({
            description:
              'Endpoint that returns categories and attributes according to VTEX  Mapper specifications.',
            jsonSchemaExamples: [
              'http://api.vtexinternal.com.br/api/{{marketplaceName}}/mapper/categories',
            ],
          }),
          displayName: Schema.String.annotate({
            description: 'Marketplace Name, that will be displayed in VTEX Mapper.',
            jsonSchemaExamples: ['Marketplace A'],
          }),
          mappingEndPoint: Schema.String.annotate({
            description:
              'Secure endpoint that will receive the category mapping sent by VTEX Mapper.',
            jsonSchemaExamples: [
              'http://api.vtexinternal.com.br/api/{{marketplaceName}}/mapper/mapping',
            ],
          }),
          properties: Schema.StructWithRest(Schema.Struct({}), [
            Schema.Record(Schema.String, Schema.Unknown),
          ])
            .check(Schema.makeFilter((input) => ['allowsRemap'].every((key) => key in input)))
            .annotate({ description: 'Refers to the `allowsRemap` property.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
