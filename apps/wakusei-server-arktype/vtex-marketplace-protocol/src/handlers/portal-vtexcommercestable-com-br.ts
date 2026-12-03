import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      id: type('string'),
      categories: type(
        type({
          'children?': type(
            type({
              children: type('unknown[] | null').describe(
                'Grandchildren categories in the marketplace. Send as array of `ID`, `name` and `specifications`.',
              ),
              id: type('string').describe('ID of the child  category in the marketplace.'),
              name: type('string').describe('Name of the child  category in the marketplace.'),
              specifications: type(
                type({
                  attributeName: type('string').describe(
                    'Name of the attribute sent as a specification.',
                  ),
                  attributeValues: type(
                    type({ valueName: type('string').describe('Name of the value') }).describe(
                      'Array of the multiple `valueNames` for the attribute specificied.',
                    ),
                  )
                    .array()
                    .describe('Values of the atttribute specified.'),
                  required: type('boolean').describe(
                    'If the specification is required, mark this flag as `true`. If not, mark it as `false`.',
                  ),
                }).describe('Specifications of children categories.'),
              )
                .array()
                .describe('Specifications for the Product or SKU'),
            }),
          )
            .array()
            .describe('Array with children categories in the marketplace, and their information.'),
          'id?': type('string').describe('ID of the parent category in the marketplace.'),
          'name?': type('string').describe('Name of the parent category in the marketplace.'),
        }),
      )
        .array()
        .describe('Array with Marketplace parent categories and their information.'),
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
    type({
      an: type('string'),
      'CategoryTreeProcessingNotificationEndpoint?': type('string').describe(
        "The `CategoryTreeProcessingNotificationEndpoint` is optional, and should be an endpoint from the external marketplace, that will be notified after the marketplace's category tree is successfully processed or not.",
      ),
      categoryTreeEndPoint: type('string').describe(
        'Endpoint that returns categories and attributes according to VTEX  Mapper specifications.',
      ),
      displayName: type('string').describe(
        'Marketplace Name, that will be displayed in VTEX Mapper.',
      ),
      mappingEndPoint: type('string').describe(
        'Secure endpoint that will receive the category mapping sent by VTEX Mapper.',
      ),
      properties: type({ allowsRemap: 'unknown' }).describe(
        'Refers to the `allowsRemap` property.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
