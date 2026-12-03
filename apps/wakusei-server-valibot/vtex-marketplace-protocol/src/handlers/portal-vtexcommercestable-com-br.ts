import { os } from '@orpc/server'
import * as v from 'valibot'

export const postPortalVtexcommercestableComBrApiMkpCategoryMapperCategoriesMarketplaceId = os
  .route({
    method: 'POST',
    path: '/portal.vtexcommercestable.com.br/api/mkp-category-mapper/categories/marketplace/{id}',
    tags: ['External Marketplace'],
    summary: 'Send Category Mapping to VTEX Mapper',
    description:
      "Mapping categories guarantees that the VTEX category tree has a correct association with the marketplace’s category tree. \n\nTo perform this association, VTEX made VTEX Mapper available. It is a tool integrated to the VTEX platform that allows the user to relate categories created in VTEX to categories from the marketplace. \n\nThis endpoint allows connectors to send the marketplace's category tree mapped in the integration. \n\nConnectors should send the payload compacted in .gzip format. \n\nFor a detailed explanation of the steps required to develop a custom connector to become an external marketplace for VTEX sellers, check out our complete [External Marketplace Integration Guide](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-guide).",
  })
  .input(
    v.object({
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
                                  v.description('Name of the attribute sent as a specification.'),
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortalVtexcommercestableComBrApiMkpCategoryMapperConnectorRegister = os
  .route({
    method: 'POST',
    path: '/portal.vtexcommercestable.com.br/api/mkp-category-mapper/connector/register',
    tags: ['External Marketplace'],
    summary: 'VTEX Mapper Registration',
    description:
      'Mapping categories guarantees that the VTEX category tree has a correct association with the marketplace’s category tree. \n\nTo perform this association, VTEX made VTEX Mapper available. It is a tool integrated to the VTEX platform that allows the user to relate categories created in VTEX to categories from the marketplace. \n\nThis endpoint allows connectors to register the external marketplace integration in VTEX Mapper. \n\nIn case VTEX Mapper detects an error and the call fails, the connector should check if mandatory information was sent correctly. Ex. are URLs correctly registered in the properties categoryTreeEndPoint and mappingEndPoint? \n\nFor a detailed explanation of the steps required to develop a custom connector to become an external marketplace for VTEX sellers, check out our complete [External Marketplace Integration Guide](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-guide).',
  })
  .input(
    v.object({
      an: v.pipe(v.string(), v.metadata({ examples: ['accountName'] })),
      CategoryTreeProcessingNotificationEndpoint: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The `CategoryTreeProcessingNotificationEndpoint` is optional, and should be an endpoint from the external marketplace, that will be notified after the marketplace's category tree is successfully processed or not.",
          ),
          v.metadata({ examples: ['https://CategoryTreeProcessingNotificationEndpoint.com/api'] }),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
