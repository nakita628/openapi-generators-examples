import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiCatalogSellerPortalBrands: t.procedure
    .input(
      z.object({
        q: z
          .string()
          .meta({ examples: ['tshirt'] })
          .exactOptional(),
        from: z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
        to: z
          .string()
          .meta({ examples: ['50'] })
          .exactOptional(),
        orderBy: z
          .string()
          .meta({ examples: ['status,asc;name,asc'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Zwilling'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        _metadata: z
          .object({
            from: z
              .int()
              .meta({
                description: 'The first page of the interval of the brand list.',
                examples: [1],
              }),
            orderBy: z
              .string()
              .meta({
                description:
                  'The order that the list is displayed. You can select `name`, or `updated_at` to select the order criteria. Then you can add `,` , `asc` or `desc` to define the brands order.',
                examples: ['name,desc'],
              }),
            to: z
              .int()
              .meta({
                description: 'The last page of the interval of the brand list.',
                examples: [10],
              }),
            total: z.int().meta({ description: 'Total of brands on the list.', examples: [1399] }),
          })
          .meta({
            description: 'Information about the organization and exhibition of the brand list.',
            examples: [{ from: 1, orderBy: 'name,desc', to: 10, total: 1399 }],
          }),
        data: z
          .array(
            z
              .object({
                createdAt: z
                  .string()
                  .meta({
                    description: 'Date when the brand was created.',
                    examples: ['2021-01-18T14:41:45.696488+00:00'],
                  }),
                id: z
                  .string()
                  .meta({ description: 'Brand unique identifier number.', examples: ['863'] }),
                isActive: z
                  .boolean()
                  .meta({
                    description:
                      'The condition defines if the brand is active (`true`) or inactive (`false`).',
                    examples: [false],
                  }),
                name: z.string().meta({ description: 'Brand Name.', examples: ['Zwilling'] }),
                updatedAt: z
                  .string()
                  .meta({
                    description: 'Last date when the brand was updated.',
                    examples: ['2021-01-18T14:41:45.696488+00:00'],
                  }),
              })
              .meta({
                examples: [
                  {
                    createdAt: '2021-01-18T14:41:45.696488+00:00',
                    displayOnMenu: false,
                    id: '863',
                    isActive: false,
                    name: 'Zwilling',
                    score: 0,
                    updatedAt: '2021-01-18T14:41:45.696488+00:00',
                  },
                ],
              }),
          )
          .meta({ description: "List with information about the store's brands." }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogSellerPortalBrands: t.procedure
    .input(
      z.object({
        isActive: z
          .boolean()
          .meta({
            description:
              'The condition defines if the brand is active (`true`) or inactive (`false`).',
            examples: [true],
          }),
        name: z.string().meta({ description: 'Brand Name.', examples: ['Zwilling'] }),
      }),
    )
    .output(
      z.object({
        createdAt: z
          .string()
          .meta({
            description: 'Date when the brand was created.',
            examples: ['2021-01-18T14:41:45.696488+00:00'],
          })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'Brand unique identifier number.', examples: ['863'] })
          .exactOptional(),
        isActive: z
          .boolean()
          .meta({
            description:
              'The condition defines if the brand is active (`true`) or inactive (`false`).',
            examples: [true],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Brand Name.', examples: ['Zwilling'] })
          .exactOptional(),
        updatedAt: z
          .string()
          .meta({
            description: 'Last date when the brand was updated.',
            examples: ['2021-01-18T14:41:45.696488+00:00'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSellerPortalBrandsBrandId: t.procedure
    .input(z.object({ brandId: z.string().meta({ examples: ['863'] }) }))
    .output(
      z
        .object({
          createdAt: z
            .string()
            .meta({
              description: 'Date when the brand was created.',
              examples: ['2021-01-18T14:41:45.696488+00:00'],
            })
            .exactOptional(),
          id: z
            .string()
            .meta({ description: 'Brand unique identifier number.', examples: ['863'] })
            .exactOptional(),
          isActive: z
            .boolean()
            .meta({
              description:
                'The condition defines if the brand is active (`true`) or inactive (`false`).',
              examples: [false],
            })
            .exactOptional(),
          name: z
            .string()
            .meta({ description: 'Brand Name.', examples: ['Zwilling'] })
            .exactOptional(),
          updatedAt: z
            .string()
            .meta({
              description: 'Last date when the brand was updated.',
              examples: ['2021-01-18T14:41:45.696488+00:00'],
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              createdAt: '2021-01-18T14:41:45.696488+00:00',
              id: '863',
              isActive: false,
              name: 'Zwilling',
              updatedAt: '2021-01-18T14:41:45.696488+00:00',
            },
          ],
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCatalogSellerPortalBrandsBrandId: t.procedure
    .input(
      z.object({
        brandId: z.string().meta({ examples: ['20'] }),
        id: z.string().meta({ description: 'Brand unique identifier number.', examples: ['20'] }),
        isActive: z
          .boolean()
          .meta({
            description:
              'The condition defines if the brand is active (`true`) or inactive (`false`).',
            examples: [true],
          }),
        name: z.string().meta({ description: 'Brand Name.', examples: ['Zwilling'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSellerPortalCategoryTree: t.procedure
    .input(
      z.object({
        depth: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        createdAt: z
          .string()
          .meta({
            description: 'Date when the category tree was created.',
            examples: ['2021-01-18T14:41:45.696488+00:00'],
          })
          .exactOptional(),
        roots: z
          .array(
            z.object({
              children: z
                .array(
                  z
                    .object({
                      value: z
                        .object({
                          id: z
                            .string()
                            .meta({ description: 'Children category unique identifier number.' }),
                          isActive: z
                            .boolean()
                            .meta({
                              description:
                                'The condition defines if the children category is active (`true`) or inactive (`false`).',
                              examples: [false],
                            }),
                          name: z
                            .string()
                            .meta({
                              description: 'Children category Name.',
                              examples: ['Perfumes'],
                            }),
                        })
                        .meta({
                          description: 'Object with values of a children category.',
                          examples: [{ id: '2', isActive: false, name: 'Perfumes' }],
                        }),
                    })
                    .meta({
                      examples: [{ value: { id: '2', isActive: false, name: 'Perfumes' } }],
                    }),
                )
                .meta({
                  description: 'List of all children categories of the parent category.',
                  examples: [[{ value: { id: '2', isActive: false, name: 'Perfumes' } }]],
                }),
              value: z
                .object({
                  id: z
                    .string()
                    .meta({ description: 'Category unique identifier number.', examples: ['1'] }),
                  isActive: z
                    .boolean()
                    .meta({
                      description:
                        'The condition defines if the category is active (`true`) or inactive (`false`).',
                      examples: [false],
                    }),
                  name: z
                    .string()
                    .meta({ description: 'Category Name.', examples: ['sandboxintegracao'] }),
                })
                .meta({
                  description: 'Object with values of a category.',
                  examples: [{ id: '1', isActive: false, name: 'sandboxintegracao' }],
                }),
            }),
          )
          .meta({
            description: 'List of all categories of the store.',
            examples: [
              [
                {
                  children: [{ value: { id: '2', isActive: false, name: 'Perfumes' } }],
                  value: { id: '1', isActive: false, name: 'sandboxintegracao' },
                },
              ],
            ],
          }),
        updatedAt: z
          .string()
          .meta({
            description: 'Last date when the category tree was updated.',
            examples: ['2021-01-18T14:41:45.696488+00:00'],
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCatalogSellerPortalCategoryTree: t.procedure
    .input(
      z.object({
        roots: z
          .array(
            z.object({
              children: z
                .array(
                  z
                    .object({
                      value: z
                        .object({
                          id: z
                            .string()
                            .meta({ description: 'Children category unique identifier number.' }),
                          isActive: z
                            .boolean()
                            .meta({
                              description:
                                'The condition defines if the children category is active (`true`) or inactive (`false`).',
                              examples: [false],
                            }),
                          name: z
                            .string()
                            .meta({
                              description: 'Children category Name.',
                              examples: ['Perfumes'],
                            }),
                        })
                        .meta({
                          description: 'Object with values of a children category.',
                          examples: [{ id: '2', isActive: false, name: 'Perfumes' }],
                        }),
                    })
                    .meta({
                      examples: [{ value: { id: '2', isActive: false, name: 'Perfumes' } }],
                    }),
                )
                .meta({
                  description: 'List of all children categories of the parent category.',
                  examples: [[{ value: { id: '2', isActive: false, name: 'Perfumes' } }]],
                }),
              value: z
                .object({
                  id: z
                    .string()
                    .meta({ description: 'Category unique identifier number.', examples: ['1'] }),
                  isActive: z
                    .boolean()
                    .meta({
                      description:
                        'The condition defines if the category is active (`true`) or inactive (`false`).',
                      examples: [false],
                    }),
                  name: z
                    .string()
                    .meta({ description: 'Category Name.', examples: ['sandboxintegracao'] }),
                })
                .meta({
                  description: 'Object with values of a category.',
                  examples: [{ id: '1', isActive: false, name: 'sandboxintegracao' }],
                }),
            }),
          )
          .meta({
            description: 'List of all categories of the store.',
            examples: [
              [
                {
                  children: [{ value: { id: '2', isActive: false, name: 'Perfumes' } }],
                  value: { id: '1', isActive: false, name: 'sandboxintegracao' },
                },
              ],
            ],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogSellerPortalCategoryTreeCategories: t.procedure
    .input(
      z.object({
        Name: z.string().meta({ description: 'Category name.', examples: ['Beauty'] }),
        parentId: z
          .string()
          .meta({ description: 'Parent category unique identifier number.', examples: ['567'] }),
      }),
    )
    .output(
      z.object({
        children: z
          .array(
            z
              .object({
                value: z
                  .object({
                    id: z
                      .string()
                      .meta({ description: 'Children category unique identifier number.' }),
                    isActive: z
                      .boolean()
                      .meta({
                        description:
                          'The condition defines if the children category is active (`true`) or inactive (`false`).',
                        examples: [false],
                      }),
                    name: z
                      .string()
                      .meta({ description: 'Children category Name.', examples: ['Perfumes'] }),
                  })
                  .meta({
                    description: 'Object with values of a children category.',
                    examples: [{ id: '2', isActive: false, name: 'Perfumes' }],
                  }),
              })
              .meta({ examples: [{ value: { id: '2', isActive: false, name: 'Perfumes' } }] }),
          )
          .meta({
            description: 'List of all children categories of the parent category.',
            examples: [[{ value: { id: '2', isActive: false, name: 'Perfumes' } }]],
          }),
        value: z
          .object({
            id: z
              .string()
              .meta({ description: 'Category unique identifier number.', examples: ['1'] }),
            isActive: z
              .boolean()
              .meta({
                description:
                  'The condition defines if the category is active (`true`) or inactive (`false`).',
                examples: [false],
              }),
            name: z
              .string()
              .meta({ description: 'Category Name.', examples: ['sandboxintegracao'] }),
          })
          .meta({
            description: 'Object with values of a category.',
            examples: [{ id: '1', isActive: false, name: 'sandboxintegracao' }],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSellerPortalCategoryTreeCategoriesCategoryId: t.procedure
    .input(z.object({ categoryId: z.string().meta({ examples: ['1'] }) }))
    .output(
      z.object({
        children: z
          .array(
            z
              .object({
                value: z
                  .object({
                    id: z
                      .string()
                      .meta({
                        description: 'Children category unique identifier number.',
                        examples: ['234'],
                      }),
                    isActive: z
                      .boolean()
                      .meta({
                        description:
                          'The condition defines if the children category is active (`true`) or inactive (`false`).',
                        examples: [false],
                      }),
                    name: z
                      .string()
                      .meta({ description: 'Children category Name.', examples: ['Perfumes'] }),
                  })
                  .meta({
                    description: 'Object with values of a children category.',
                    examples: [{ id: '2', isActive: false, name: 'Perfumes' }],
                  }),
              })
              .meta({ examples: [{ value: { id: '2', isActive: false, name: 'Perfumes' } }] }),
          )
          .meta({
            description: 'List of all children categories of the parent category.',
            examples: [[{ value: { id: '2', isActive: false, name: 'Perfumes' } }]],
          }),
        value: z
          .object({
            id: z
              .string()
              .meta({ description: 'Category unique identifier number.', examples: ['1'] }),
            isActive: z
              .boolean()
              .meta({
                description:
                  'The condition defines if the category is active (`true`) or inactive (`false`).',
                examples: [false],
              }),
            name: z
              .string()
              .meta({ description: 'Category Name.', examples: ['sandboxintegracao'] }),
          })
          .meta({
            description: 'Object with values of a category.',
            examples: [{ id: '1', isActive: false, name: 'sandboxintegracao' }],
          }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogSellerPortalProducts: t.procedure
    .input(
      z.object({
        attributes: z
          .array(
            z.object({
              name: z.string().meta({ description: 'Attribute name.', examples: ['Fabric'] }),
              value: z.string().meta({ description: 'Attribute value.', examples: ['Cotton'] }),
            }),
          )
          .meta({
            description:
              'Attributes of the product. Attributes are additional properties used to create site browsing filters.',
            examples: [
              [
                { name: 'Fabric', value: 'Cotton' },
                { name: 'Gender', value: 'Feminine' },
              ],
            ],
          }),
        brandId: z
          .string()
          .meta({ description: "Product's Brand unique identifier number.", examples: ['1'] }),
        categoryIds: z
          .array(z.string())
          .meta({
            description:
              "Product's Categories unique identifier numbers. It can have multiples IDs for each Category and Subcategories.",
            examples: [['732']],
          }),
        description: z
          .string()
          .meta({
            description:
              'Description of the primary information related to the product. A simple and easy-to-understand summary for the customer.',
            examples: ['Descrição camiseta VTEX'],
          })
          .exactOptional(),
        externalId: z
          .string()
          .meta({
            description: 'Product reference unique identifier number in the store.',
            examples: ['sandboxintegracao-310117347'],
          })
          .exactOptional(),
        images: z
          .array(
            z.object({
              alt: z
                .string()
                .meta({ description: 'Image alternative description.', examples: ['imagem'] })
                .exactOptional(),
              id: z.string().meta({ description: 'Image ID.', examples: ['vtex_logo.jpg'] }),
              url: z
                .string()
                .meta({
                  description:
                    'Image URL, which must be in the following format: `https://{accountName}.vtexassets.com/assets/{path}`, saved using the [Catalog Images app](https://developers.vtex.com/vtex-developer-docs/docs/vtex-catalog-images).',
                  examples: [
                    'https://mystore.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                  ],
                }),
            }),
          )
          .meta({
            description: 'Information of the images of the product.',
            examples: [
              [
                {
                  alt: 'imagem',
                  id: 'vtex_logo.jpg',
                  url: 'https://vtxleo7778.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                },
              ],
            ],
          }),
        name: z
          .string()
          .meta({
            description:
              'Product Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
            examples: ['VTEX Shirt'],
          }),
        origin: z
          .string()
          .meta({
            description:
              'Origin account of the product. It is not possible to alter products where the origin is `marketplace`.',
            examples: ['vtxleo7778'],
          }),
        skus: z
          .array(
            z.object({
              dimensions: z
                .object({
                  height: z.number().meta({ description: 'SKU height.', examples: [2.1] }),
                  length: z.number().meta({ description: 'SKU length.', examples: [1.6] }),
                  width: z.number().meta({ description: 'SKU width.', examples: [1.5] }),
                })
                .meta({
                  description: 'SKU dimensions.',
                  examples: [{ height: 2.1, length: 1.6, width: 1.5 }],
                }),
              ean: z
                .string()
                .meta({
                  description:
                    'Unique SKU identification code (barcode), composed of up to 13 numeric characters.',
                  examples: ['978-1909621862'],
                })
                .exactOptional(),
              externalId: z
                .string()
                .meta({
                  description:
                    "Unique reference code created to improve the store's organization. This is not a required field.",
                  examples: ['1909621862'],
                })
                .exactOptional(),
              images: z
                .array(z.any())
                .meta({ description: "SKU's images IDs.", examples: [['vtex_logo.jpg']] }),
              isActive: z
                .boolean()
                .meta({
                  description: 'If the SKU is active (`true`) or inactive (`false`).',
                  examples: [false],
                }),
              manufacturerCode: z
                .string()
                .meta({ description: 'SKU reference code in the store.', examples: ['1234567'] })
                .exactOptional(),
              name: z
                .string()
                .meta({
                  description:
                    'SKU Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
                  examples: ['VTEX Shirt Black Size S'],
                }),
              specs: z
                .array(
                  z.object({
                    name: z
                      .string()
                      .meta({ description: "SKU's specification name.", examples: ['Color'] }),
                    value: z
                      .string()
                      .meta({ description: "SKU's specification values.", examples: ['Black'] }),
                  }),
                )
                .nullable()
                .meta({
                  description:
                    'SKU specifications. This field is mandatory, but nullable if there is only one SKU.',
                  examples: [
                    [
                      { name: 'Color', value: 'Black' },
                      { name: 'Size', value: 'S' },
                    ],
                  ],
                }),
              weight: z.int().meta({ description: 'SKU weight.', examples: [300] }),
            }),
          )
          .meta({
            description: 'SKUs of the product.',
            examples: [
              [
                {
                  dimensions: { height: 2.1, length: 1.6, width: 1.5 },
                  ean: '978-1909621862',
                  externalId: '1909621862',
                  images: [
                    'https://mystore.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                  ],
                  isActive: true,
                  manufacturerCode: '1234567',
                  name: 'VTEX Shirt Black Size S',
                  specs: [
                    { name: 'Color', value: 'Black' },
                    { name: 'Size', value: 'S' },
                  ],
                  weight: 300,
                },
                {
                  dimensions: { height: 2.1, length: 1.6, width: 1.5 },
                  ean: '978-1909621862',
                  externalId: '1909621862',
                  images: ['vtex_logo.jpg'],
                  isActive: true,
                  manufacturerCode: '1234568',
                  name: 'VTEX Shirt White Size L',
                  specs: [
                    { name: 'Color', value: 'White' },
                    { name: 'Size', value: 'L' },
                  ],
                  weight: 300,
                },
              ],
            ],
          }),
        slug: z
          .string()
          .meta({
            description: 'Reference of the product in the URL of the store.',
            examples: ['/vtex-shirt'],
          }),
        specs: z
          .array(
            z.object({
              name: z.string().meta({ description: 'Specification name.', examples: ['Color'] }),
              values: z
                .array(z.string())
                .meta({ description: 'Specification values.', examples: [['Black', 'White']] }),
            }),
          )
          .meta({
            description: 'Specifications that will differentiate the possible product SKUs.',
            examples: [
              [
                { name: 'Color', values: ['Black', 'White'] },
                { name: 'Size', values: ['S', 'M', 'L'] },
              ],
            ],
          }),
        status: z
          .string()
          .meta({
            description: 'Status of the product. Its values can be `active` or `inactive`.',
            examples: ['active'],
          }),
        taxCode: z
          .string()
          .nullable()
          .meta({ description: 'Product tax code.', examples: ['123'] })
          .exactOptional(),
        transportModal: z
          .string()
          .nullable()
          .meta({ description: 'Transport modal of the product.', examples: ['1'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        attributes: z
          .array(
            z.object({
              name: z.string().meta({ description: 'Attribute name.', examples: ['Fabric'] }),
              value: z.string().meta({ description: 'Attribute value.', examples: ['Cotton'] }),
            }),
          )
          .meta({
            description:
              'Attributes of the product. Attributes are additional properties used to create site browsing filters.',
            examples: [
              [
                { name: 'Fabric', value: 'Cotton' },
                { name: 'Gender', value: 'Feminine' },
              ],
            ],
          }),
        brandId: z
          .string()
          .meta({ description: "Product's Brand unique identifier number.", examples: ['1'] }),
        brandName: z
          .string()
          .meta({
            description: 'Name of the Brand associated with the product.',
            examples: ['AOC'],
          }),
        categoryIds: z
          .array(z.string())
          .meta({
            description:
              "Product's Categories unique identifier numbers. It can have multiples IDs for each Category and Subcategories.",
            examples: [['732']],
          }),
        categoryNames: z
          .array(z.string())
          .meta({
            description: "Names of the product's categories, displayed in a path format.",
            examples: [['/Men/Acessories/']],
          }),
        createdAt: z
          .string()
          .meta({
            description: 'Date when the product was created.',
            examples: ['2021-01-18T14:41:45.696488+00:00'],
          }),
        externalId: z
          .string()
          .meta({
            description: 'Product reference unique identifier number in the store.',
            examples: ['sandboxintegracao-310117347'],
          })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: "Product's unique identifier number.", examples: ['189371'] })
          .exactOptional(),
        images: z
          .array(
            z.object({
              alt: z
                .string()
                .meta({ description: 'Image alternative description.', examples: ['imagem'] })
                .exactOptional(),
              id: z.string().meta({ description: 'Image ID.', examples: ['vtex_logo.jpg'] }),
              url: z
                .string()
                .meta({
                  description:
                    'Image URL, which must be in the following format: `https://{accountName}.vtexassets.com/assets/{path}`, saved using the [Catalog Images app](https://developers.vtex.com/vtex-developer-docs/docs/vtex-catalog-images).',
                  examples: [
                    'https://mystore.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                  ],
                }),
            }),
          )
          .meta({
            description: 'Information of the images of the product.',
            examples: [
              [
                {
                  alt: 'imagem',
                  id: 'vtex_logo.jpg',
                  url: 'https://vtxleo7778.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                },
              ],
            ],
          }),
        name: z
          .string()
          .meta({
            description:
              'Product Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
            examples: ['VTEX 10 Shirt'],
          }),
        origin: z
          .string()
          .meta({
            description:
              'Origin account of the product. It is not possible to alter products where the origin is `marketplace`.',
            examples: ['vtxleo7778'],
          }),
        skus: z
          .array(
            z.object({
              dimensions: z
                .object({
                  height: z.number().meta({ description: 'SKU height.', examples: [2.1] }),
                  length: z.number().meta({ description: 'SKU length.', examples: [1.6] }),
                  width: z.number().meta({ description: 'SKU width.', examples: [1.5] }),
                })
                .meta({
                  description: 'SKU dimensions.',
                  examples: [{ height: 2.1, length: 1.6, width: 1.5 }],
                }),
              ean: z
                .string()
                .meta({
                  description:
                    'Unique SKU identification code (barcode), composed of up to 13 numeric characters.',
                  examples: ['978-1909621862'],
                })
                .exactOptional(),
              externalId: z
                .string()
                .meta({
                  description:
                    "Unique reference code created to improve the store's organization. This is not a required field.",
                  examples: ['1909621862'],
                })
                .exactOptional(),
              id: z
                .string()
                .meta({ description: 'SKU unique identifier number.', examples: ['182907'] }),
              images: z
                .array(z.any())
                .meta({ description: "SKU's images IDs.", examples: [['vtex_logo.jpg']] }),
              isActive: z
                .boolean()
                .meta({
                  description: 'If the SKU is active (`true`) or inactive (`false`).',
                  examples: [false],
                }),
              manufacturerCode: z
                .string()
                .meta({ description: 'SKU reference code in the store.', examples: ['1234567'] })
                .exactOptional(),
              name: z
                .string()
                .meta({
                  description:
                    'SKU Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
                  examples: ['VTEX Shirt Black Size S'],
                })
                .exactOptional(),
              specs: z
                .array(
                  z.object({
                    name: z
                      .string()
                      .meta({ description: "SKU's specification name.", examples: ['Color'] }),
                    value: z
                      .string()
                      .meta({ description: "SKU's specification values.", examples: ['Black'] }),
                  }),
                )
                .nullable()
                .meta({
                  description:
                    'SKU specifications. This field is mandatory, but nullable if there is only one SKU.',
                  examples: [
                    [
                      { name: 'Color', value: 'Black' },
                      { name: 'Size', value: 'S' },
                    ],
                  ],
                }),
              weight: z.int().meta({ description: 'SKU weight.', examples: [300] }),
            }),
          )
          .meta({
            description: 'SKUs of the product.',
            examples: [
              [
                {
                  dimensions: { height: 2.1, length: 1.6, width: 1.5 },
                  ean: '978-1909621862',
                  externalId: '1909621862',
                  id: '182907',
                  images: ['vtex_logo.jpg'],
                  isActive: true,
                  manufacturerCode: '1234567',
                  name: 'VTEX Shirt Black Size S',
                  specs: [
                    { name: 'Color', value: 'Black' },
                    { name: 'Size', value: 'S' },
                  ],
                  weight: 300,
                },
                {
                  dimensions: { height: 2.1, length: 1.6, width: 1.5 },
                  ean: '978-1909621862',
                  externalId: '1909621862',
                  id: '182908',
                  images: ['vtex_logo.jpg'],
                  isActive: true,
                  manufacturerCode: '1234568',
                  name: 'VTEX Shirt White Size L',
                  specs: [
                    { name: 'Color', value: 'White' },
                    { name: 'Size', value: 'L' },
                  ],
                  weight: 300,
                },
              ],
            ],
          }),
        slug: z
          .string()
          .meta({
            description: 'Reference of the product in the URL of the store.',
            examples: ['/vtex-shirt'],
          }),
        specs: z
          .array(
            z.object({
              name: z.string().meta({ description: 'Specification name.', examples: ['Color'] }),
              values: z
                .array(z.string())
                .meta({ description: 'Specification values.', examples: [['Black', 'White']] }),
            }),
          )
          .meta({
            description: 'Specifications that will differentiate the possible product SKUs.',
            examples: [
              [
                { name: 'Color', values: ['Black', 'White'] },
                { name: 'Size', values: ['S', 'M', 'L'] },
              ],
            ],
          }),
        status: z
          .string()
          .meta({
            description: 'Status of the product. Its values can be `active` or `inactive`.',
            examples: ['active'],
          }),
        taxCode: z
          .string()
          .nullable()
          .meta({ description: 'Product tax code.', examples: ['123'] })
          .exactOptional(),
        transportModal: z
          .string()
          .nullable()
          .meta({ description: 'Transport modal of the product.', examples: ['1'] })
          .exactOptional(),
        updatedAt: z
          .string()
          .meta({
            description: 'Last date when the product was updated.',
            examples: ['2021-01-18T14:41:45.696488+00:00'],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSellerPortalProductsParam: t.procedure
    .input(z.object({ param: z.string().meta({ examples: ['external-id=189371'] }) }))
    .output(
      z.object({
        attributes: z
          .array(
            z.object({
              name: z.string().meta({ description: 'Attribute name.', examples: ['Fabric'] }),
              value: z.string().meta({ description: 'Attribute value.', examples: ['Cotton'] }),
            }),
          )
          .meta({
            description:
              'Attributes of the product. Attributes are additional properties used to create site browsing filters.',
            examples: [
              [
                { name: 'Fabric', value: 'Cotton' },
                { name: 'Gender', value: 'Feminine' },
              ],
            ],
          }),
        brandId: z
          .string()
          .meta({ description: "Product's Brand unique identifier number.", examples: ['1'] }),
        brandName: z
          .string()
          .meta({
            description: 'Name of the Brand associated with the product.',
            examples: ['AOC'],
          }),
        categoryIds: z
          .array(z.string())
          .meta({
            description:
              "Product's Categories unique identifier numbers. It can have multiples IDs for each Category and Subcategories.",
            examples: [['732']],
          }),
        categoryNames: z
          .array(z.string())
          .meta({
            description: "Names of the product's categories, displayed in a path format.",
            examples: [['/Men/Acessories/']],
          }),
        createdAt: z
          .string()
          .meta({
            description: 'Date when the product was created.',
            examples: ['2021-01-18T14:41:45.696488+00:00'],
          }),
        externalId: z
          .string()
          .meta({
            description: 'Product reference unique identifier number in the store.',
            examples: ['sandboxintegracao-310117347'],
          })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: "Product's unique identifier number.", examples: ['189371'] })
          .exactOptional(),
        images: z
          .array(
            z.object({
              alt: z
                .string()
                .meta({ description: 'Image alternative description.', examples: ['imagem'] })
                .exactOptional(),
              id: z.string().meta({ description: 'Image ID.', examples: ['vtex_logo.jpg'] }),
              url: z
                .string()
                .meta({
                  description:
                    'Image URL, which must be in the following format: `https://{accountName}.vtexassets.com/assets/{path}`, saved using the [Catalog Images app](https://developers.vtex.com/vtex-developer-docs/docs/vtex-catalog-images).',
                  examples: [
                    'https://mystore.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                  ],
                }),
            }),
          )
          .meta({
            description: 'Information of the images of the product.',
            examples: [
              [
                {
                  alt: 'imagem',
                  id: 'vtex_logo.jpg',
                  url: 'https://vtxleo7778.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                },
              ],
            ],
          }),
        name: z
          .string()
          .meta({
            description:
              'Product Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
            examples: ['Camiseta VTEX 10'],
          }),
        origin: z
          .string()
          .meta({
            description:
              'Origin account of the product. It is not possible to alter products where the origin is `marketplace`.',
            examples: ['vtxleo7778'],
          }),
        skus: z
          .array(
            z.object({
              dimensions: z
                .object({
                  height: z.number().meta({ description: 'SKU height.', examples: [2.1] }),
                  length: z.number().meta({ description: 'SKU length.', examples: [1.6] }),
                  width: z.number().meta({ description: 'SKU width.', examples: [1.5] }),
                })
                .meta({
                  description: 'SKU dimensions.',
                  examples: [{ height: 2.1, length: 1.6, width: 1.5 }],
                }),
              ean: z
                .string()
                .meta({
                  description:
                    'Unique SKU identification code (barcode), composed of up to 13 numeric characters.',
                  examples: ['978-1909621862'],
                })
                .exactOptional(),
              externalId: z
                .string()
                .meta({
                  description:
                    "Unique reference code created to improve the store's organization. This is not a required field.",
                  examples: ['1909621862'],
                })
                .exactOptional(),
              id: z
                .string()
                .meta({ description: 'SKU unique identifier number.', examples: ['182907'] }),
              images: z
                .array(z.any())
                .meta({ description: "SKU's images IDs.", examples: [['vtex_logo.jpg']] }),
              isActive: z
                .boolean()
                .meta({
                  description: 'If the SKU is active (`true`) or inactive (`false`).',
                  examples: [false],
                }),
              manufacturerCode: z
                .string()
                .meta({ description: 'SKU reference code in the store.', examples: ['1234567'] })
                .exactOptional(),
              specs: z
                .array(
                  z.object({
                    name: z
                      .string()
                      .meta({ description: "SKU's specification name.", examples: ['Color'] }),
                    value: z
                      .string()
                      .meta({ description: "SKU's specification values.", examples: ['Black'] }),
                  }),
                )
                .nullable()
                .meta({
                  description:
                    'SKU specifications. This field is mandatory, but nullable if there is only one SKU.',
                  examples: [
                    [
                      { name: 'Color', value: 'Black' },
                      { name: 'Size', value: 'S' },
                    ],
                  ],
                }),
              weight: z.int().meta({ description: 'SKU weight.', examples: [300] }),
            }),
          )
          .meta({
            description: 'SKUs of the product.',
            examples: [
              [
                {
                  dimensions: { height: 2.1, length: 1.6, width: 1.5 },
                  ean: '978-1909621862',
                  externalId: '1909621862',
                  id: '182907',
                  images: ['vtex_logo.jpg'],
                  isActive: true,
                  manufacturerCode: '1234567',
                  specs: [
                    { name: 'Color', value: 'Black' },
                    { name: 'Size', value: 'S' },
                  ],
                  weight: 300,
                },
                {
                  dimensions: { height: 2.1, length: 1.6, width: 1.5 },
                  ean: '978-1909621862',
                  externalId: '1909621862',
                  id: '182908',
                  images: ['vtex_logo.jpg'],
                  isActive: true,
                  manufacturerCode: '1234568',
                  specs: [
                    { name: 'Color', value: 'White' },
                    { name: 'Size', value: 'L' },
                  ],
                  weight: 300,
                },
              ],
            ],
          }),
        slug: z
          .string()
          .meta({
            description: 'Reference of the product in the URL of the store.',
            examples: ['/vtex-shirt'],
          }),
        specs: z
          .array(
            z.object({
              name: z.string().meta({ description: 'Specification name.', examples: ['Color'] }),
              values: z
                .array(z.string())
                .meta({ description: 'Specification values.', examples: [['Black', 'White']] }),
            }),
          )
          .meta({
            description: 'Specifications that will differentiate the possible product SKUs.',
            examples: [
              [
                { name: 'Color', values: ['Black', 'White'] },
                { name: 'Size', values: ['S', 'M', 'L'] },
              ],
            ],
          }),
        status: z
          .string()
          .meta({
            description: 'Status of the product. Its values can be `active` or `inactive`.',
            examples: ['active'],
          }),
        taxCode: z
          .string()
          .meta({ description: 'Product tax code.', examples: ['123'] })
          .exactOptional(),
        transportModal: z
          .string()
          .meta({ description: 'Transport modal of the product.', examples: ['1'] })
          .exactOptional(),
        updatedAt: z
          .string()
          .meta({
            description: 'Last date when the product was updated.',
            examples: ['2021-01-18T14:41:45.696488+00:00'],
          }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSellerPortalProductsProductId: t.procedure
    .input(z.object({ productId: z.string().meta({ examples: ['189371'] }) }))
    .output(
      z.object({
        attributes: z
          .array(
            z.object({
              name: z.string().meta({ description: 'Attribute name.', examples: ['Fabric'] }),
              value: z.string().meta({ description: 'Attribute value.', examples: ['Cotton'] }),
            }),
          )
          .meta({
            description:
              'Attributes of the product. Attributes are additional properties used to create site browsing filters.',
            examples: [
              [
                { name: 'Fabric', value: 'Cotton' },
                { name: 'Gender', value: 'Feminine' },
              ],
            ],
          }),
        brandId: z
          .string()
          .meta({ description: "Product's Brand unique identifier number.", examples: ['1'] }),
        brandName: z
          .string()
          .meta({
            description: 'Name of the Brand associated with the product.',
            examples: ['AOC'],
          }),
        categoryIds: z
          .array(z.string())
          .meta({
            description:
              "Product's Categories unique identifier numbers. It can have multiples IDs for each Category and Subcategories.",
            examples: [['732']],
          }),
        categoryNames: z
          .array(z.string())
          .meta({
            description: "Names of the product's categories, displayed in a path format.",
            examples: [['/Men/Acessories/']],
          }),
        createdAt: z
          .string()
          .meta({
            description: 'Date when the product was created.',
            examples: ['2021-01-18T14:41:45.696488+00:00'],
          }),
        externalId: z
          .string()
          .meta({
            description: 'Product reference unique identifier number in the store.',
            examples: ['sandboxintegracao-310117347'],
          })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: "Product's unique identifier number.", examples: ['189371'] })
          .exactOptional(),
        images: z
          .array(
            z.object({
              alt: z
                .string()
                .meta({ description: 'Image alternative description.', examples: ['imagem'] })
                .exactOptional(),
              id: z.string().meta({ description: 'Image ID.', examples: ['vtex_logo.jpg'] }),
              url: z
                .string()
                .meta({
                  description:
                    'Image URL, which must be in the following format: `https://{accountName}.vtexassets.com/assets/{path}`, saved using the [Catalog Images app](https://developers.vtex.com/vtex-developer-docs/docs/vtex-catalog-images).',
                  examples: [
                    'https://mystore.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                  ],
                }),
            }),
          )
          .meta({
            description: 'Information of the images of the product.',
            examples: [
              [
                {
                  alt: 'imagem',
                  id: 'vtex_logo.jpg',
                  url: 'https://vtxleo7778.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                },
              ],
            ],
          }),
        name: z
          .string()
          .meta({
            description:
              'Product Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
            examples: ['Camiseta VTEX 10'],
          }),
        origin: z
          .string()
          .meta({
            description:
              'Origin account of the product. It is not possible to alter products where the origin is `marketplace`.',
            examples: ['vtxleo7778'],
          }),
        skus: z
          .array(
            z.object({
              dimensions: z
                .object({
                  height: z.number().meta({ description: 'SKU height.', examples: [2.1] }),
                  length: z.number().meta({ description: 'SKU length.', examples: [1.6] }),
                  width: z.number().meta({ description: 'SKU width.', examples: [1.5] }),
                })
                .meta({
                  description: 'SKU dimensions.',
                  examples: [{ height: 2.1, length: 1.6, width: 1.5 }],
                }),
              ean: z
                .string()
                .meta({
                  description:
                    'Unique SKU identification code (barcode), composed of up to 13 numeric characters.',
                  examples: ['978-1909621862'],
                })
                .exactOptional(),
              externalId: z
                .string()
                .meta({
                  description:
                    "Unique reference code created to improve the store's organization. This is not a required field.",
                  examples: ['1909621862'],
                })
                .exactOptional(),
              id: z
                .string()
                .meta({ description: 'SKU unique identifier number.', examples: ['182907'] }),
              images: z
                .array(z.any())
                .meta({ description: "SKU's images IDs.", examples: [['vtex_logo.jpg']] }),
              isActive: z
                .boolean()
                .meta({
                  description: 'If the SKU is active (`true`) or inactive (`false`).',
                  examples: [false],
                }),
              manufacturerCode: z
                .string()
                .meta({ description: 'SKU reference code in the store.', examples: ['1234567'] })
                .exactOptional(),
              specs: z
                .array(
                  z.object({
                    name: z
                      .string()
                      .meta({ description: "SKU's specification name.", examples: ['Color'] }),
                    value: z
                      .string()
                      .meta({ description: "SKU's specification values.", examples: ['Black'] }),
                  }),
                )
                .nullable()
                .meta({
                  description:
                    'SKU specifications. This field is mandatory, but nullable if there is only one SKU.',
                  examples: [
                    [
                      { name: 'Color', value: 'Black' },
                      { name: 'Size', value: 'S' },
                    ],
                  ],
                }),
              weight: z.int().meta({ description: 'SKU weight.', examples: [300] }),
            }),
          )
          .meta({
            description: 'SKUs of the product.',
            examples: [
              [
                {
                  dimensions: { height: 2.1, length: 1.6, width: 1.5 },
                  ean: '978-1909621862',
                  externalId: '1909621862',
                  id: '182907',
                  images: ['vtex_logo.jpg'],
                  isActive: true,
                  manufacturerCode: '1234567',
                  specs: [
                    { name: 'Color', value: 'Black' },
                    { name: 'Size', value: 'S' },
                  ],
                  weight: 300,
                },
                {
                  dimensions: { height: 2.1, length: 1.6, width: 1.5 },
                  ean: '978-1909621862',
                  externalId: '1909621862',
                  id: '182908',
                  images: ['vtex_logo.jpg'],
                  isActive: true,
                  manufacturerCode: '1234568',
                  specs: [
                    { name: 'Color', value: 'White' },
                    { name: 'Size', value: 'L' },
                  ],
                  weight: 300,
                },
              ],
            ],
          }),
        slug: z
          .string()
          .meta({
            description: 'Reference of the product in the URL of the store.',
            examples: ['/vtex-shirt'],
          }),
        specs: z
          .array(
            z.object({
              name: z.string().meta({ description: 'Specification name.', examples: ['Color'] }),
              values: z
                .array(z.string())
                .meta({ description: 'Specification values.', examples: [['Black', 'White']] }),
            }),
          )
          .meta({
            description: 'Specifications that will differentiate the possible product SKUs.',
            examples: [
              [
                { name: 'Color', values: ['Black', 'White'] },
                { name: 'Size', values: ['S', 'M', 'L'] },
              ],
            ],
          }),
        status: z
          .string()
          .meta({
            description: 'Status of the product. Its values can be `active` or `inactive`.',
            examples: ['active'],
          }),
        taxCode: z
          .string()
          .nullable()
          .meta({ description: 'Product tax code.', examples: ['123'] })
          .exactOptional(),
        transportModal: z
          .string()
          .nullable()
          .meta({ description: 'Transport modal of the product.', examples: ['1'] })
          .exactOptional(),
        updatedAt: z
          .string()
          .meta({
            description: 'Last date when the product was updated.',
            examples: ['2021-01-18T14:41:45.696488+00:00'],
          }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCatalogSellerPortalProductsProductId: t.procedure
    .input(
      z.object({
        productId: z.string().meta({ examples: ['189371'] }),
        attributes: z
          .array(
            z.object({
              name: z.string().meta({ description: 'Attribute name.', examples: ['Fabric'] }),
              value: z.string().meta({ description: 'Attribute value.', examples: ['Cotton'] }),
            }),
          )
          .meta({
            description:
              'Attributes of the product. Attributes are additional properties used to create site browsing filters.',
            examples: [
              [
                { name: 'Fabric', value: 'Cotton' },
                { name: 'Gender', value: 'Feminine' },
              ],
            ],
          }),
        brandId: z
          .string()
          .meta({ description: "Product's Brand unique identifier number.", examples: ['1'] }),
        categoryIds: z
          .array(z.string())
          .meta({
            description:
              "Product's Categories unique identifier numbers. It can have multiples IDs for each Category and Subcategories.",
            examples: [['732']],
          }),
        externalId: z
          .string()
          .meta({
            description: 'Product reference unique identifier number in the store.',
            examples: ['sandboxintegracao-310117347'],
          })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: "Product's unique identifier number.", examples: ['189371'] })
          .exactOptional(),
        images: z
          .array(
            z.object({
              alt: z
                .string()
                .meta({ description: 'Image alternative description.', examples: ['imagem'] })
                .exactOptional(),
              id: z.string().meta({ description: 'Image ID.', examples: ['vtex_logo.jpg'] }),
              url: z
                .string()
                .meta({
                  description:
                    'Image URL, which must be in the following format: `https://{accountName}.vtexassets.com/assets/{path}`, saved using the [Catalog Images app](https://developers.vtex.com/vtex-developer-docs/docs/vtex-catalog-images).',
                  examples: [
                    'https://mystore.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                  ],
                }),
            }),
          )
          .meta({
            description: 'Information of the images of the product.',
            examples: [
              [
                {
                  alt: 'imagem',
                  id: 'vtex_logo.jpg',
                  url: 'https://vtxleo7778.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                },
              ],
            ],
          }),
        name: z
          .string()
          .meta({
            description:
              'Product Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
            examples: ['Camiseta VTEX 10'],
          }),
        origin: z
          .string()
          .meta({
            description:
              'Origin account of the product. It is not possible to alter products where the origin is `marketplace`.',
            examples: ['vtxleo7778'],
          }),
        skus: z
          .array(
            z.object({
              dimensions: z
                .object({
                  height: z.number().meta({ description: 'SKU height.', examples: [2.1] }),
                  length: z.number().meta({ description: 'SKU length.', examples: [1.6] }),
                  width: z.number().meta({ description: 'SKU width.', examples: [1.5] }),
                })
                .meta({
                  description: 'SKU dimensions.',
                  examples: [{ height: 2.1, length: 1.6, width: 1.5 }],
                }),
              ean: z
                .string()
                .meta({
                  description:
                    'Unique SKU identification code (barcode), composed of up to 13 numeric characters.',
                  examples: ['978-1909621862'],
                })
                .exactOptional(),
              externalId: z
                .string()
                .meta({
                  description:
                    "Unique reference code created to improve the store's organization. This is not a required field.",
                  examples: ['1909621862'],
                })
                .exactOptional(),
              id: z
                .string()
                .meta({
                  description:
                    'SKU unique identifier number. Do not include this field when adding a new SKU, only when editing existing SKUs.',
                  examples: ['182907'],
                })
                .exactOptional(),
              images: z
                .array(z.any())
                .meta({ description: "SKU's images IDs.", examples: [['vtex_logo.jpg']] }),
              isActive: z
                .boolean()
                .meta({
                  description: 'Defines if the SKU is active (`true`) or inactive (`false`).',
                  examples: [false],
                }),
              manufacturerCode: z
                .string()
                .meta({ description: 'SKU reference code in the store.', examples: ['1234567'] })
                .exactOptional(),
              name: z
                .string()
                .meta({
                  description:
                    'SKU Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
                  examples: ['VTEX Shirt Black Size S'],
                })
                .exactOptional(),
              specs: z
                .array(
                  z.object({
                    name: z
                      .string()
                      .meta({ description: "SKU's specification name.", examples: ['Color'] }),
                    value: z
                      .string()
                      .meta({ description: "SKU's specification values.", examples: ['Black'] }),
                  }),
                )
                .nullable()
                .meta({
                  description:
                    'SKU specifications. This field is mandatory, but nullable if there is only one SKU.',
                  examples: [
                    [
                      { name: 'Color', value: 'Black' },
                      { name: 'Size', value: 'S' },
                    ],
                  ],
                }),
              weight: z.int().meta({ description: 'SKU weight.', examples: [300] }),
            }),
          )
          .meta({
            description: 'SKUs of the product.',
            examples: [
              [
                {
                  dimensions: { height: 2.1, length: 1.6, width: 1.5 },
                  ean: '978-1909621862',
                  externalId: '1909621862',
                  id: '182907',
                  images: ['vtex_logo.jpg'],
                  isActive: true,
                  manufacturerCode: '1234567',
                  name: 'VTEX Shirt Black Size S',
                  specs: [
                    { name: 'Color', value: 'Black' },
                    { name: 'Size', value: 'S' },
                  ],
                  weight: 300,
                },
                {
                  dimensions: { height: 2.1, length: 1.6, width: 1.5 },
                  ean: '978-1909621862',
                  externalId: '1909621862',
                  id: '182908',
                  images: ['vtex_logo.jpg'],
                  isActive: true,
                  manufacturerCode: '1234568',
                  name: 'VTEX Shirt White Size L',
                  specs: [
                    { name: 'Color', value: 'White' },
                    { name: 'Size', value: 'L' },
                  ],
                  weight: 300,
                },
              ],
            ],
          }),
        slug: z
          .string()
          .meta({
            description: 'Reference of the product in the URL of the store.',
            examples: ['/vtex-shirt'],
          }),
        specs: z
          .array(
            z.object({
              name: z.string().meta({ description: 'Specification name.', examples: ['Color'] }),
              values: z
                .array(z.string())
                .meta({ description: 'Specification values.', examples: [['Black', 'White']] }),
            }),
          )
          .meta({
            description: 'Specifications that will differentiate the possible product SKUs.',
            examples: [
              [
                { name: 'Color', values: ['Black', 'White'] },
                { name: 'Size', values: ['S', 'M', 'L'] },
              ],
            ],
          }),
        status: z
          .string()
          .meta({
            description: 'Status of the product. Its values can be `active` or `inactive`.',
            examples: ['active'],
          }),
        taxCode: z
          .string()
          .nullable()
          .meta({ description: 'Product tax code.', examples: ['123'] })
          .exactOptional(),
        transportModal: z
          .string()
          .nullable()
          .meta({ description: 'Transport modal of the product.', examples: ['1'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSellerPortalProductsProductIdDescription: t.procedure
    .input(z.object({ productId: z.string().meta({ examples: ['189371'] }) }))
    .output(
      z.object({
        createdAt: z
          .string()
          .meta({
            description: 'Date when the brand was created.',
            examples: ['2021-01-18T14:41:45.696488+00:00'],
          }),
        productId: z
          .string()
          .meta({ description: "Product's unique identifier number.", examples: ['61'] }),
        updatedAt: z
          .string()
          .meta({
            description: 'Last date when the brand was updated.',
            examples: ['2021-01-18T14:41:45.696488+00:00'],
          }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCatalogSellerPortalProductsProductIdDescription: t.procedure
    .input(
      z.object({
        productId: z.string().meta({ examples: ['71'] }),
        description: z
          .string()
          .meta({ description: 'Product description.', examples: ['White shirt.'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSellerPortalSkusSearch: t.procedure
    .input(
      z.object({
        from: z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
        to: z
          .string()
          .meta({ examples: ['50'] })
          .exactOptional(),
        id: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        externalid: z
          .int()
          .meta({ examples: [123456789] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        _metadata: z
          .object({
            from: z
              .int()
              .meta({ description: 'The first page of the interval of the SKU list.' })
              .exactOptional(),
            to: z
              .int()
              .meta({ description: 'The last page of the interval of the SKU list.' })
              .exactOptional(),
            total: z.int().meta({ description: 'Total of SKUs on the list.' }).exactOptional(),
          })
          .meta({
            description: 'Information about the organization and exhibition of the SKU list.',
          })
          .exactOptional(),
        data: z
          .array(
            z.object({
              externalId: z
                .string()
                .meta({
                  description:
                    'Unique identifier number of the association of the SKU with a Franchise Account.',
                })
                .exactOptional(),
              id: z.string().meta({ description: 'SKU unique identifier number.' }).exactOptional(),
              productId: z
                .string()
                .meta({ description: 'Product unique identifier number.' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'List with information about the SKU.' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSellerPortalSkusIds: t.procedure
    .input(
      z.object({
        from: z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
        to: z
          .string()
          .meta({ examples: ['50'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        _metadata: z
          .object({
            from: z
              .int()
              .meta({ description: 'The first page of the interval of the SKU list.' })
              .exactOptional(),
            to: z
              .int()
              .meta({ description: 'The last page of the interval of the SKU list.' })
              .exactOptional(),
            total: z.int().meta({ description: 'Total of SKUs on the list.' }).exactOptional(),
          })
          .meta({
            description: 'Information about the organization and exhibition of the SKU list.',
          })
          .exactOptional(),
        data: z
          .array(z.string().meta({ description: 'SKU unique identifier number.' }))
          .meta({ description: 'List with information about the SKU.' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
