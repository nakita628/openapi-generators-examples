import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const portalVtexcommercestableComBrRouter = t.router({
  postPortalVtexcommercestableComBrApiMkpCategoryMapperCategoriesMarketplaceId: t.procedure
    .input(
      v.pipe(
        v.looseObject({
          id: v.optional(v.string(), '123456789'),
          categories: v.pipe(
            v.optional(
              v.array(
                v.object({
                  children: v.pipe(
                    v.optional(
                      v.array(
                        v.object({
                          children: v.pipe(
                            v.optional(v.nullable(v.array(v.any())), []),
                            v.description(
                              'Grandchildren categories in the marketplace. Send as array of `ID`, `name` and `specifications`.',
                            ),
                          ),
                          id: v.pipe(
                            v.optional(v.string(), '1a'),
                            v.description('ID of the child  category in the marketplace.'),
                          ),
                          name: v.pipe(
                            v.optional(v.string(), 'Kitchen'),
                            v.description('Name of the child  category in the marketplace.'),
                          ),
                          specifications: v.pipe(
                            v.optional(
                              v.array(
                                v.pipe(
                                  v.object({
                                    attributeName: v.pipe(
                                      v.optional(v.string(), 'Color'),
                                      v.description(
                                        'Name of the attribute sent as a specification.',
                                      ),
                                    ),
                                    attributeValues: v.pipe(
                                      v.optional(
                                        v.array(
                                          v.pipe(
                                            v.optional(
                                              v.object({
                                                valueName: v.pipe(
                                                  v.optional(v.string(), 'Red'),
                                                  v.description('Name of the value'),
                                                ),
                                              }),
                                              { valueName: 'Red' },
                                            ),
                                            v.description(
                                              'Array of the multiple `valueNames` for the attribute specificied.',
                                            ),
                                          ),
                                        ),
                                        [{ valueName: 'Red' }],
                                      ),
                                      v.description('Values of the atttribute specified.'),
                                    ),
                                    required: v.pipe(
                                      v.optional(v.boolean(), false),
                                      v.description(
                                        'If the specification is required, mark this flag as `true`. If not, mark it as `false`.',
                                      ),
                                    ),
                                  }),
                                  v.description('Specifications of children categories.'),
                                  v.metadata({
                                    examples: [
                                      {
                                        attributeName: 'Color',
                                        attributeValues: [{ valueName: 'Red' }],
                                        required: true,
                                      },
                                    ],
                                  }),
                                ),
                              ),
                              [
                                {
                                  attributeName: 'Color',
                                  attributeValues: [{ valueName: 'Red' }],
                                  required: true,
                                },
                              ],
                            ),
                            v.description('Specifications for the Product or SKU'),
                          ),
                        }),
                      ),
                      [],
                    ),
                    v.description(
                      'Array with children categories in the marketplace, and their information.',
                    ),
                  ),
                  id: v.pipe(
                    v.optional(v.string(), '1'),
                    v.description('ID of the parent category in the marketplace.'),
                  ),
                  name: v.pipe(
                    v.optional(v.string(), 'Appliances'),
                    v.description('Name of the parent category in the marketplace.'),
                  ),
                }),
              ),
              [],
            ),
            v.description('Array with Marketplace parent categories and their information.'),
          ),
        }),
        v.check((input) => ['name'].every((key) => key in input)),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortalVtexcommercestableComBrApiMkpCategoryMapperConnectorRegister: t.procedure
    .input(
      v.object({
        an: v.pipe(v.string(), v.metadata({ examples: ['accountName'] })),
        CategoryTreeProcessingNotificationEndpoint: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The `CategoryTreeProcessingNotificationEndpoint` is optional, and should be an endpoint from the external marketplace, that will be notified after the marketplace's category tree is successfully processed or not.",
            ),
            v.metadata({
              examples: ['https://CategoryTreeProcessingNotificationEndpoint.com/api'],
            }),
          ),
        ),
        categoryTreeEndPoint: v.pipe(
          v.string(),
          v.description(
            'Endpoint that returns categories and attributes according to VTEX  Mapper specifications.',
          ),
          v.metadata({
            examples: ['http://api.vtexinternal.com.br/api/{{marketplaceName}}/mapper/categories'],
          }),
        ),
        displayName: v.pipe(
          v.string(),
          v.description('Marketplace Name, that will be displayed in VTEX Mapper.'),
          v.metadata({ examples: ['Marketplace A'] }),
        ),
        mappingEndPoint: v.pipe(
          v.string(),
          v.description(
            'Secure endpoint that will receive the category mapping sent by VTEX Mapper.',
          ),
          v.metadata({
            examples: ['http://api.vtexinternal.com.br/api/{{marketplaceName}}/mapper/mapping'],
          }),
        ),
        properties: v.pipe(
          v.pipe(
            v.looseObject({}),
            v.check((input) => ['allowsRemap'].every((key) => key in input)),
          ),
          v.description('Refers to the `allowsRemap` property.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
