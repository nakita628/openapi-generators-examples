import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      id: z.string().default('123456789'),
      categories: z
        .array(
          z.object({
            children: z
              .array(
                z.object({
                  children: z
                    .array(z.any())
                    .nullable()
                    .default([])
                    .meta({
                      description:
                        'Grandchildren categories in the marketplace. Send as array of `ID`, `name` and `specifications`.',
                    }),
                  id: z
                    .string()
                    .default('1a')
                    .meta({ description: 'ID of the child  category in the marketplace.' }),
                  name: z
                    .string()
                    .default('Kitchen')
                    .meta({ description: 'Name of the child  category in the marketplace.' }),
                  specifications: z
                    .array(
                      z
                        .object({
                          attributeName: z
                            .string()
                            .default('Color')
                            .meta({
                              description: 'Name of the attribute sent as a specification.',
                            }),
                          attributeValues: z
                            .array(
                              z
                                .object({
                                  valueName: z
                                    .string()
                                    .default('Red')
                                    .meta({ description: 'Name of the value' }),
                                })
                                .default({ valueName: 'Red' })
                                .meta({
                                  description:
                                    'Array of the multiple `valueNames` for the attribute specificied.',
                                }),
                            )
                            .default([{ valueName: 'Red' }])
                            .meta({ description: 'Values of the atttribute specified.' }),
                          required: z
                            .boolean()
                            .default(false)
                            .meta({
                              description:
                                'If the specification is required, mark this flag as `true`. If not, mark it as `false`.',
                            }),
                        })
                        .meta({
                          description: 'Specifications of children categories.',
                          examples: [
                            {
                              attributeName: 'Color',
                              attributeValues: [{ valueName: 'Red' }],
                              required: true,
                            },
                          ],
                        }),
                    )
                    .default([
                      {
                        attributeName: 'Color',
                        attributeValues: [{ valueName: 'Red' }],
                        required: true,
                      },
                    ])
                    .meta({ description: 'Specifications for the Product or SKU' }),
                }),
              )
              .default([])
              .meta({
                description:
                  'Array with children categories in the marketplace, and their information.',
              })
              .exactOptional(),
            id: z
              .string()
              .default('1')
              .meta({ description: 'ID of the parent category in the marketplace.' })
              .exactOptional(),
            name: z
              .string()
              .default('Appliances')
              .meta({ description: 'Name of the parent category in the marketplace.' })
              .exactOptional(),
          }),
        )
        .default([])
        .meta({ description: 'Array with Marketplace parent categories and their information.' }),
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
    z.object({
      an: z.string().meta({ examples: ['accountName'] }),
      CategoryTreeProcessingNotificationEndpoint: z
        .string()
        .meta({
          description:
            "The `CategoryTreeProcessingNotificationEndpoint` is optional, and should be an endpoint from the external marketplace, that will be notified after the marketplace's category tree is successfully processed or not.",
          examples: ['https://CategoryTreeProcessingNotificationEndpoint.com/api'],
        })
        .exactOptional(),
      categoryTreeEndPoint: z
        .string()
        .meta({
          description:
            'Endpoint that returns categories and attributes according to VTEX  Mapper specifications.',
          examples: ['http://api.vtexinternal.com.br/api/{{marketplaceName}}/mapper/categories'],
        }),
      displayName: z
        .string()
        .meta({
          description: 'Marketplace Name, that will be displayed in VTEX Mapper.',
          examples: ['Marketplace A'],
        }),
      mappingEndPoint: z
        .string()
        .meta({
          description:
            'Secure endpoint that will receive the category mapping sent by VTEX Mapper.',
          examples: ['http://api.vtexinternal.com.br/api/{{marketplaceName}}/mapper/mapping'],
        }),
      properties: z
        .looseObject({})
        .refine((val) => ['allowsRemap'].every((key) => key in val))
        .meta({ description: 'Refers to the `allowsRemap` property.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
