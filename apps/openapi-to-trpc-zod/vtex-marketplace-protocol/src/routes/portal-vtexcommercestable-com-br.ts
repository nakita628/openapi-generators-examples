import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const portalVtexcommercestableComBrRouter = t.router({
  postPortalVtexcommercestableComBrApiMkpCategoryMapperCategoriesMarketplaceId: t.procedure
    .input(
      z
        .looseObject({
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
            .meta({
              description: 'Array with Marketplace parent categories and their information.',
            }),
        })
        .refine((val) => ['name'].every((key) => key in val)),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortalVtexcommercestableComBrApiMkpCategoryMapperConnectorRegister: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
