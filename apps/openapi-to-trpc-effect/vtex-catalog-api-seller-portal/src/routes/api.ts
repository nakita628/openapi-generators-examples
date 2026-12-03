import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiCatalogSellerPortalBrands: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['tshirt'] })),
          from: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
          to: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['50'] })),
          orderBy: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['status,asc;name,asc'] }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Zwilling'] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _metadata: Schema.Struct({
            from: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The first page of the interval of the brand list.',
              jsonSchemaExamples: [1],
            }),
            orderBy: Schema.String.annotate({
              description:
                'The order that the list is displayed. You can select `name`, or `updated_at` to select the order criteria. Then you can add `,` , `asc` or `desc` to define the brands order.',
              jsonSchemaExamples: ['name,desc'],
            }),
            to: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The last page of the interval of the brand list.',
              jsonSchemaExamples: [10],
            }),
            total: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Total of brands on the list.',
              jsonSchemaExamples: [1399],
            }),
          }).annotate({
            description: 'Information about the organization and exhibition of the brand list.',
            jsonSchemaExamples: [{ from: 1, orderBy: 'name,desc', to: 10, total: 1399 }],
          }),
          data: Schema.Array(
            Schema.Struct({
              createdAt: Schema.String.annotate({
                description: 'Date when the brand was created.',
                jsonSchemaExamples: ['2021-01-18T14:41:45.696488+00:00'],
              }),
              id: Schema.String.annotate({
                description: 'Brand unique identifier number.',
                jsonSchemaExamples: ['863'],
              }),
              isActive: Schema.Boolean.annotate({
                description:
                  'The condition defines if the brand is active (`true`) or inactive (`false`).',
                jsonSchemaExamples: [false],
              }),
              name: Schema.String.annotate({
                description: 'Brand Name.',
                jsonSchemaExamples: ['Zwilling'],
              }),
              updatedAt: Schema.String.annotate({
                description: 'Last date when the brand was updated.',
                jsonSchemaExamples: ['2021-01-18T14:41:45.696488+00:00'],
              }),
            }).annotate({
              jsonSchemaExamples: [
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
          ).annotate({ description: "List with information about the store's brands." }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogSellerPortalBrands: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          isActive: Schema.Boolean.annotate({
            description:
              'The condition defines if the brand is active (`true`) or inactive (`false`).',
            jsonSchemaExamples: [true],
          }),
          name: Schema.String.annotate({
            description: 'Brand Name.',
            jsonSchemaExamples: ['Zwilling'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          createdAt: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Date when the brand was created.',
              jsonSchemaExamples: ['2021-01-18T14:41:45.696488+00:00'],
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Brand unique identifier number.',
              jsonSchemaExamples: ['863'],
            }),
          ),
          isActive: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'The condition defines if the brand is active (`true`) or inactive (`false`).',
              jsonSchemaExamples: [true],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Brand Name.',
              jsonSchemaExamples: ['Zwilling'],
            }),
          ),
          updatedAt: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Last date when the brand was updated.',
              jsonSchemaExamples: ['2021-01-18T14:41:45.696488+00:00'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSellerPortalBrandsBrandId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ brandId: Schema.String.annotate({ jsonSchemaExamples: ['863'] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          createdAt: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Date when the brand was created.',
              jsonSchemaExamples: ['2021-01-18T14:41:45.696488+00:00'],
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Brand unique identifier number.',
              jsonSchemaExamples: ['863'],
            }),
          ),
          isActive: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'The condition defines if the brand is active (`true`) or inactive (`false`).',
              jsonSchemaExamples: [false],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Brand Name.',
              jsonSchemaExamples: ['Zwilling'],
            }),
          ),
          updatedAt: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Last date when the brand was updated.',
              jsonSchemaExamples: ['2021-01-18T14:41:45.696488+00:00'],
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              createdAt: '2021-01-18T14:41:45.696488+00:00',
              id: '863',
              isActive: false,
              name: 'Zwilling',
              updatedAt: '2021-01-18T14:41:45.696488+00:00',
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCatalogSellerPortalBrandsBrandId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brandId: Schema.String.annotate({ jsonSchemaExamples: ['20'] }),
          id: Schema.String.annotate({
            description: 'Brand unique identifier number.',
            jsonSchemaExamples: ['20'],
          }),
          isActive: Schema.Boolean.annotate({
            description:
              'The condition defines if the brand is active (`true`) or inactive (`false`).',
            jsonSchemaExamples: [true],
          }),
          name: Schema.String.annotate({
            description: 'Brand Name.',
            jsonSchemaExamples: ['Zwilling'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSellerPortalCategoryTree: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          depth: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          createdAt: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Date when the category tree was created.',
              jsonSchemaExamples: ['2021-01-18T14:41:45.696488+00:00'],
            }),
          ),
          roots: Schema.Array(
            Schema.Struct({
              children: Schema.Array(
                Schema.Struct({
                  value: Schema.Struct({
                    id: Schema.String.annotate({
                      description: 'Children category unique identifier number.',
                    }),
                    isActive: Schema.Boolean.annotate({
                      description:
                        'The condition defines if the children category is active (`true`) or inactive (`false`).',
                      jsonSchemaExamples: [false],
                    }),
                    name: Schema.String.annotate({
                      description: 'Children category Name.',
                      jsonSchemaExamples: ['Perfumes'],
                    }),
                  }).annotate({
                    description: 'Object with values of a children category.',
                    jsonSchemaExamples: [{ id: '2', isActive: false, name: 'Perfumes' }],
                  }),
                }).annotate({
                  jsonSchemaExamples: [{ value: { id: '2', isActive: false, name: 'Perfumes' } }],
                }),
              ).annotate({
                description: 'List of all children categories of the parent category.',
                jsonSchemaExamples: [[{ value: { id: '2', isActive: false, name: 'Perfumes' } }]],
              }),
              value: Schema.Struct({
                id: Schema.String.annotate({
                  description: 'Category unique identifier number.',
                  jsonSchemaExamples: ['1'],
                }),
                isActive: Schema.Boolean.annotate({
                  description:
                    'The condition defines if the category is active (`true`) or inactive (`false`).',
                  jsonSchemaExamples: [false],
                }),
                name: Schema.String.annotate({
                  description: 'Category Name.',
                  jsonSchemaExamples: ['sandboxintegracao'],
                }),
              }).annotate({
                description: 'Object with values of a category.',
                jsonSchemaExamples: [{ id: '1', isActive: false, name: 'sandboxintegracao' }],
              }),
            }),
          ).annotate({
            description: 'List of all categories of the store.',
            jsonSchemaExamples: [
              [
                {
                  children: [{ value: { id: '2', isActive: false, name: 'Perfumes' } }],
                  value: { id: '1', isActive: false, name: 'sandboxintegracao' },
                },
              ],
            ],
          }),
          updatedAt: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Last date when the category tree was updated.',
              jsonSchemaExamples: ['2021-01-18T14:41:45.696488+00:00'],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCatalogSellerPortalCategoryTree: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roots: Schema.Array(
            Schema.Struct({
              children: Schema.Array(
                Schema.Struct({
                  value: Schema.Struct({
                    id: Schema.String.annotate({
                      description: 'Children category unique identifier number.',
                    }),
                    isActive: Schema.Boolean.annotate({
                      description:
                        'The condition defines if the children category is active (`true`) or inactive (`false`).',
                      jsonSchemaExamples: [false],
                    }),
                    name: Schema.String.annotate({
                      description: 'Children category Name.',
                      jsonSchemaExamples: ['Perfumes'],
                    }),
                  }).annotate({
                    description: 'Object with values of a children category.',
                    jsonSchemaExamples: [{ id: '2', isActive: false, name: 'Perfumes' }],
                  }),
                }).annotate({
                  jsonSchemaExamples: [{ value: { id: '2', isActive: false, name: 'Perfumes' } }],
                }),
              ).annotate({
                description: 'List of all children categories of the parent category.',
                jsonSchemaExamples: [[{ value: { id: '2', isActive: false, name: 'Perfumes' } }]],
              }),
              value: Schema.Struct({
                id: Schema.String.annotate({
                  description: 'Category unique identifier number.',
                  jsonSchemaExamples: ['1'],
                }),
                isActive: Schema.Boolean.annotate({
                  description:
                    'The condition defines if the category is active (`true`) or inactive (`false`).',
                  jsonSchemaExamples: [false],
                }),
                name: Schema.String.annotate({
                  description: 'Category Name.',
                  jsonSchemaExamples: ['sandboxintegracao'],
                }),
              }).annotate({
                description: 'Object with values of a category.',
                jsonSchemaExamples: [{ id: '1', isActive: false, name: 'sandboxintegracao' }],
              }),
            }),
          ).annotate({
            description: 'List of all categories of the store.',
            jsonSchemaExamples: [
              [
                {
                  children: [{ value: { id: '2', isActive: false, name: 'Perfumes' } }],
                  value: { id: '1', isActive: false, name: 'sandboxintegracao' },
                },
              ],
            ],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogSellerPortalCategoryTreeCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.String.annotate({
            description: 'Category name.',
            jsonSchemaExamples: ['Beauty'],
          }),
          parentId: Schema.String.annotate({
            description: 'Parent category unique identifier number.',
            jsonSchemaExamples: ['567'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          children: Schema.Array(
            Schema.Struct({
              value: Schema.Struct({
                id: Schema.String.annotate({
                  description: 'Children category unique identifier number.',
                }),
                isActive: Schema.Boolean.annotate({
                  description:
                    'The condition defines if the children category is active (`true`) or inactive (`false`).',
                  jsonSchemaExamples: [false],
                }),
                name: Schema.String.annotate({
                  description: 'Children category Name.',
                  jsonSchemaExamples: ['Perfumes'],
                }),
              }).annotate({
                description: 'Object with values of a children category.',
                jsonSchemaExamples: [{ id: '2', isActive: false, name: 'Perfumes' }],
              }),
            }).annotate({
              jsonSchemaExamples: [{ value: { id: '2', isActive: false, name: 'Perfumes' } }],
            }),
          ).annotate({
            description: 'List of all children categories of the parent category.',
            jsonSchemaExamples: [[{ value: { id: '2', isActive: false, name: 'Perfumes' } }]],
          }),
          value: Schema.Struct({
            id: Schema.String.annotate({
              description: 'Category unique identifier number.',
              jsonSchemaExamples: ['1'],
            }),
            isActive: Schema.Boolean.annotate({
              description:
                'The condition defines if the category is active (`true`) or inactive (`false`).',
              jsonSchemaExamples: [false],
            }),
            name: Schema.String.annotate({
              description: 'Category Name.',
              jsonSchemaExamples: ['sandboxintegracao'],
            }),
          }).annotate({
            description: 'Object with values of a category.',
            jsonSchemaExamples: [{ id: '1', isActive: false, name: 'sandboxintegracao' }],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSellerPortalCategoryTreeCategoriesCategoryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ categoryId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          children: Schema.Array(
            Schema.Struct({
              value: Schema.Struct({
                id: Schema.String.annotate({
                  description: 'Children category unique identifier number.',
                  jsonSchemaExamples: ['234'],
                }),
                isActive: Schema.Boolean.annotate({
                  description:
                    'The condition defines if the children category is active (`true`) or inactive (`false`).',
                  jsonSchemaExamples: [false],
                }),
                name: Schema.String.annotate({
                  description: 'Children category Name.',
                  jsonSchemaExamples: ['Perfumes'],
                }),
              }).annotate({
                description: 'Object with values of a children category.',
                jsonSchemaExamples: [{ id: '2', isActive: false, name: 'Perfumes' }],
              }),
            }).annotate({
              jsonSchemaExamples: [{ value: { id: '2', isActive: false, name: 'Perfumes' } }],
            }),
          ).annotate({
            description: 'List of all children categories of the parent category.',
            jsonSchemaExamples: [[{ value: { id: '2', isActive: false, name: 'Perfumes' } }]],
          }),
          value: Schema.Struct({
            id: Schema.String.annotate({
              description: 'Category unique identifier number.',
              jsonSchemaExamples: ['1'],
            }),
            isActive: Schema.Boolean.annotate({
              description:
                'The condition defines if the category is active (`true`) or inactive (`false`).',
              jsonSchemaExamples: [false],
            }),
            name: Schema.String.annotate({
              description: 'Category Name.',
              jsonSchemaExamples: ['sandboxintegracao'],
            }),
          }).annotate({
            description: 'Object with values of a category.',
            jsonSchemaExamples: [{ id: '1', isActive: false, name: 'sandboxintegracao' }],
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogSellerPortalProducts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributes: Schema.Array(
            Schema.Struct({
              name: Schema.String.annotate({
                description: 'Attribute name.',
                jsonSchemaExamples: ['Fabric'],
              }),
              value: Schema.String.annotate({
                description: 'Attribute value.',
                jsonSchemaExamples: ['Cotton'],
              }),
            }),
          ).annotate({
            description:
              'Attributes of the product. Attributes are additional properties used to create site browsing filters.',
            jsonSchemaExamples: [
              [
                { name: 'Fabric', value: 'Cotton' },
                { name: 'Gender', value: 'Feminine' },
              ],
            ],
          }),
          brandId: Schema.String.annotate({
            description: "Product's Brand unique identifier number.",
            jsonSchemaExamples: ['1'],
          }),
          categoryIds: Schema.Array(Schema.String).annotate({
            description:
              "Product's Categories unique identifier numbers. It can have multiples IDs for each Category and Subcategories.",
            jsonSchemaExamples: [['732']],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Description of the primary information related to the product. A simple and easy-to-understand summary for the customer.',
              jsonSchemaExamples: ['Descrição camiseta VTEX'],
            }),
          ),
          externalId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Product reference unique identifier number in the store.',
              jsonSchemaExamples: ['sandboxintegracao-310117347'],
            }),
          ),
          images: Schema.Array(
            Schema.Struct({
              alt: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Image alternative description.',
                  jsonSchemaExamples: ['imagem'],
                }),
              ),
              id: Schema.String.annotate({
                description: 'Image ID.',
                jsonSchemaExamples: ['vtex_logo.jpg'],
              }),
              url: Schema.String.annotate({
                description:
                  'Image URL, which must be in the following format: `https://{accountName}.vtexassets.com/assets/{path}`, saved using the [Catalog Images app](https://developers.vtex.com/vtex-developer-docs/docs/vtex-catalog-images).',
                jsonSchemaExamples: [
                  'https://mystore.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                ],
              }),
            }),
          ).annotate({
            description: 'Information of the images of the product.',
            jsonSchemaExamples: [
              [
                {
                  alt: 'imagem',
                  id: 'vtex_logo.jpg',
                  url: 'https://vtxleo7778.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                },
              ],
            ],
          }),
          name: Schema.String.annotate({
            description:
              'Product Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
            jsonSchemaExamples: ['VTEX Shirt'],
          }),
          origin: Schema.String.annotate({
            description:
              'Origin account of the product. It is not possible to alter products where the origin is `marketplace`.',
            jsonSchemaExamples: ['vtxleo7778'],
          }),
          skus: Schema.Array(
            Schema.Struct({
              dimensions: Schema.Struct({
                height: Schema.Number.annotate({
                  description: 'SKU height.',
                  jsonSchemaExamples: [2.1],
                }),
                length: Schema.Number.annotate({
                  description: 'SKU length.',
                  jsonSchemaExamples: [1.6],
                }),
                width: Schema.Number.annotate({
                  description: 'SKU width.',
                  jsonSchemaExamples: [1.5],
                }),
              }).annotate({
                description: 'SKU dimensions.',
                jsonSchemaExamples: [{ height: 2.1, length: 1.6, width: 1.5 }],
              }),
              ean: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Unique SKU identification code (barcode), composed of up to 13 numeric characters.',
                  jsonSchemaExamples: ['978-1909621862'],
                }),
              ),
              externalId: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Unique reference code created to improve the store's organization. This is not a required field.",
                  jsonSchemaExamples: ['1909621862'],
                }),
              ),
              images: Schema.Array(Schema.Unknown).annotate({
                description: "SKU's images IDs.",
                jsonSchemaExamples: [['vtex_logo.jpg']],
              }),
              isActive: Schema.Boolean.annotate({
                description: 'If the SKU is active (`true`) or inactive (`false`).',
                jsonSchemaExamples: [false],
              }),
              manufacturerCode: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'SKU reference code in the store.',
                  jsonSchemaExamples: ['1234567'],
                }),
              ),
              name: Schema.String.annotate({
                description:
                  'SKU Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
                jsonSchemaExamples: ['VTEX Shirt Black Size S'],
              }),
              specs: Schema.NullOr(
                Schema.Array(
                  Schema.Struct({
                    name: Schema.String.annotate({
                      description: "SKU's specification name.",
                      jsonSchemaExamples: ['Color'],
                    }),
                    value: Schema.String.annotate({
                      description: "SKU's specification values.",
                      jsonSchemaExamples: ['Black'],
                    }),
                  }),
                ),
              ).annotate({
                description:
                  'SKU specifications. This field is mandatory, but nullable if there is only one SKU.',
                jsonSchemaExamples: [
                  [
                    { name: 'Color', value: 'Black' },
                    { name: 'Size', value: 'S' },
                  ],
                ],
              }),
              weight: Schema.Number.check(Schema.isInt()).annotate({
                description: 'SKU weight.',
                jsonSchemaExamples: [300],
              }),
            }),
          ).annotate({
            description: 'SKUs of the product.',
            jsonSchemaExamples: [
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
          slug: Schema.String.annotate({
            description: 'Reference of the product in the URL of the store.',
            jsonSchemaExamples: ['/vtex-shirt'],
          }),
          specs: Schema.Array(
            Schema.Struct({
              name: Schema.String.annotate({
                description: 'Specification name.',
                jsonSchemaExamples: ['Color'],
              }),
              values: Schema.Array(Schema.String).annotate({
                description: 'Specification values.',
                jsonSchemaExamples: [['Black', 'White']],
              }),
            }),
          ).annotate({
            description: 'Specifications that will differentiate the possible product SKUs.',
            jsonSchemaExamples: [
              [
                { name: 'Color', values: ['Black', 'White'] },
                { name: 'Size', values: ['S', 'M', 'L'] },
              ],
            ],
          }),
          status: Schema.String.annotate({
            description: 'Status of the product. Its values can be `active` or `inactive`.',
            jsonSchemaExamples: ['active'],
          }),
          taxCode: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Product tax code.',
              jsonSchemaExamples: ['123'],
            }),
          ),
          transportModal: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Transport modal of the product.',
              jsonSchemaExamples: ['1'],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributes: Schema.Array(
            Schema.Struct({
              name: Schema.String.annotate({
                description: 'Attribute name.',
                jsonSchemaExamples: ['Fabric'],
              }),
              value: Schema.String.annotate({
                description: 'Attribute value.',
                jsonSchemaExamples: ['Cotton'],
              }),
            }),
          ).annotate({
            description:
              'Attributes of the product. Attributes are additional properties used to create site browsing filters.',
            jsonSchemaExamples: [
              [
                { name: 'Fabric', value: 'Cotton' },
                { name: 'Gender', value: 'Feminine' },
              ],
            ],
          }),
          brandId: Schema.String.annotate({
            description: "Product's Brand unique identifier number.",
            jsonSchemaExamples: ['1'],
          }),
          brandName: Schema.String.annotate({
            description: 'Name of the Brand associated with the product.',
            jsonSchemaExamples: ['AOC'],
          }),
          categoryIds: Schema.Array(Schema.String).annotate({
            description:
              "Product's Categories unique identifier numbers. It can have multiples IDs for each Category and Subcategories.",
            jsonSchemaExamples: [['732']],
          }),
          categoryNames: Schema.Array(Schema.String).annotate({
            description: "Names of the product's categories, displayed in a path format.",
            jsonSchemaExamples: [['/Men/Acessories/']],
          }),
          createdAt: Schema.String.annotate({
            description: 'Date when the product was created.',
            jsonSchemaExamples: ['2021-01-18T14:41:45.696488+00:00'],
          }),
          externalId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Product reference unique identifier number in the store.',
              jsonSchemaExamples: ['sandboxintegracao-310117347'],
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: "Product's unique identifier number.",
              jsonSchemaExamples: ['189371'],
            }),
          ),
          images: Schema.Array(
            Schema.Struct({
              alt: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Image alternative description.',
                  jsonSchemaExamples: ['imagem'],
                }),
              ),
              id: Schema.String.annotate({
                description: 'Image ID.',
                jsonSchemaExamples: ['vtex_logo.jpg'],
              }),
              url: Schema.String.annotate({
                description:
                  'Image URL, which must be in the following format: `https://{accountName}.vtexassets.com/assets/{path}`, saved using the [Catalog Images app](https://developers.vtex.com/vtex-developer-docs/docs/vtex-catalog-images).',
                jsonSchemaExamples: [
                  'https://mystore.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                ],
              }),
            }),
          ).annotate({
            description: 'Information of the images of the product.',
            jsonSchemaExamples: [
              [
                {
                  alt: 'imagem',
                  id: 'vtex_logo.jpg',
                  url: 'https://vtxleo7778.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                },
              ],
            ],
          }),
          name: Schema.String.annotate({
            description:
              'Product Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
            jsonSchemaExamples: ['VTEX 10 Shirt'],
          }),
          origin: Schema.String.annotate({
            description:
              'Origin account of the product. It is not possible to alter products where the origin is `marketplace`.',
            jsonSchemaExamples: ['vtxleo7778'],
          }),
          skus: Schema.Array(
            Schema.Struct({
              dimensions: Schema.Struct({
                height: Schema.Number.annotate({
                  description: 'SKU height.',
                  jsonSchemaExamples: [2.1],
                }),
                length: Schema.Number.annotate({
                  description: 'SKU length.',
                  jsonSchemaExamples: [1.6],
                }),
                width: Schema.Number.annotate({
                  description: 'SKU width.',
                  jsonSchemaExamples: [1.5],
                }),
              }).annotate({
                description: 'SKU dimensions.',
                jsonSchemaExamples: [{ height: 2.1, length: 1.6, width: 1.5 }],
              }),
              ean: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Unique SKU identification code (barcode), composed of up to 13 numeric characters.',
                  jsonSchemaExamples: ['978-1909621862'],
                }),
              ),
              externalId: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Unique reference code created to improve the store's organization. This is not a required field.",
                  jsonSchemaExamples: ['1909621862'],
                }),
              ),
              id: Schema.String.annotate({
                description: 'SKU unique identifier number.',
                jsonSchemaExamples: ['182907'],
              }),
              images: Schema.Array(Schema.Unknown).annotate({
                description: "SKU's images IDs.",
                jsonSchemaExamples: [['vtex_logo.jpg']],
              }),
              isActive: Schema.Boolean.annotate({
                description: 'If the SKU is active (`true`) or inactive (`false`).',
                jsonSchemaExamples: [false],
              }),
              manufacturerCode: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'SKU reference code in the store.',
                  jsonSchemaExamples: ['1234567'],
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'SKU Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
                  jsonSchemaExamples: ['VTEX Shirt Black Size S'],
                }),
              ),
              specs: Schema.NullOr(
                Schema.Array(
                  Schema.Struct({
                    name: Schema.String.annotate({
                      description: "SKU's specification name.",
                      jsonSchemaExamples: ['Color'],
                    }),
                    value: Schema.String.annotate({
                      description: "SKU's specification values.",
                      jsonSchemaExamples: ['Black'],
                    }),
                  }),
                ),
              ).annotate({
                description:
                  'SKU specifications. This field is mandatory, but nullable if there is only one SKU.',
                jsonSchemaExamples: [
                  [
                    { name: 'Color', value: 'Black' },
                    { name: 'Size', value: 'S' },
                  ],
                ],
              }),
              weight: Schema.Number.check(Schema.isInt()).annotate({
                description: 'SKU weight.',
                jsonSchemaExamples: [300],
              }),
            }),
          ).annotate({
            description: 'SKUs of the product.',
            jsonSchemaExamples: [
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
          slug: Schema.String.annotate({
            description: 'Reference of the product in the URL of the store.',
            jsonSchemaExamples: ['/vtex-shirt'],
          }),
          specs: Schema.Array(
            Schema.Struct({
              name: Schema.String.annotate({
                description: 'Specification name.',
                jsonSchemaExamples: ['Color'],
              }),
              values: Schema.Array(Schema.String).annotate({
                description: 'Specification values.',
                jsonSchemaExamples: [['Black', 'White']],
              }),
            }),
          ).annotate({
            description: 'Specifications that will differentiate the possible product SKUs.',
            jsonSchemaExamples: [
              [
                { name: 'Color', values: ['Black', 'White'] },
                { name: 'Size', values: ['S', 'M', 'L'] },
              ],
            ],
          }),
          status: Schema.String.annotate({
            description: 'Status of the product. Its values can be `active` or `inactive`.',
            jsonSchemaExamples: ['active'],
          }),
          taxCode: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Product tax code.',
              jsonSchemaExamples: ['123'],
            }),
          ),
          transportModal: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Transport modal of the product.',
              jsonSchemaExamples: ['1'],
            }),
          ),
          updatedAt: Schema.String.annotate({
            description: 'Last date when the product was updated.',
            jsonSchemaExamples: ['2021-01-18T14:41:45.696488+00:00'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSellerPortalProductsParam: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          param: Schema.String.annotate({ jsonSchemaExamples: ['external-id=189371'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributes: Schema.Array(
            Schema.Struct({
              name: Schema.String.annotate({
                description: 'Attribute name.',
                jsonSchemaExamples: ['Fabric'],
              }),
              value: Schema.String.annotate({
                description: 'Attribute value.',
                jsonSchemaExamples: ['Cotton'],
              }),
            }),
          ).annotate({
            description:
              'Attributes of the product. Attributes are additional properties used to create site browsing filters.',
            jsonSchemaExamples: [
              [
                { name: 'Fabric', value: 'Cotton' },
                { name: 'Gender', value: 'Feminine' },
              ],
            ],
          }),
          brandId: Schema.String.annotate({
            description: "Product's Brand unique identifier number.",
            jsonSchemaExamples: ['1'],
          }),
          brandName: Schema.String.annotate({
            description: 'Name of the Brand associated with the product.',
            jsonSchemaExamples: ['AOC'],
          }),
          categoryIds: Schema.Array(Schema.String).annotate({
            description:
              "Product's Categories unique identifier numbers. It can have multiples IDs for each Category and Subcategories.",
            jsonSchemaExamples: [['732']],
          }),
          categoryNames: Schema.Array(Schema.String).annotate({
            description: "Names of the product's categories, displayed in a path format.",
            jsonSchemaExamples: [['/Men/Acessories/']],
          }),
          createdAt: Schema.String.annotate({
            description: 'Date when the product was created.',
            jsonSchemaExamples: ['2021-01-18T14:41:45.696488+00:00'],
          }),
          externalId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Product reference unique identifier number in the store.',
              jsonSchemaExamples: ['sandboxintegracao-310117347'],
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: "Product's unique identifier number.",
              jsonSchemaExamples: ['189371'],
            }),
          ),
          images: Schema.Array(
            Schema.Struct({
              alt: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Image alternative description.',
                  jsonSchemaExamples: ['imagem'],
                }),
              ),
              id: Schema.String.annotate({
                description: 'Image ID.',
                jsonSchemaExamples: ['vtex_logo.jpg'],
              }),
              url: Schema.String.annotate({
                description:
                  'Image URL, which must be in the following format: `https://{accountName}.vtexassets.com/assets/{path}`, saved using the [Catalog Images app](https://developers.vtex.com/vtex-developer-docs/docs/vtex-catalog-images).',
                jsonSchemaExamples: [
                  'https://mystore.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                ],
              }),
            }),
          ).annotate({
            description: 'Information of the images of the product.',
            jsonSchemaExamples: [
              [
                {
                  alt: 'imagem',
                  id: 'vtex_logo.jpg',
                  url: 'https://vtxleo7778.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                },
              ],
            ],
          }),
          name: Schema.String.annotate({
            description:
              'Product Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
            jsonSchemaExamples: ['Camiseta VTEX 10'],
          }),
          origin: Schema.String.annotate({
            description:
              'Origin account of the product. It is not possible to alter products where the origin is `marketplace`.',
            jsonSchemaExamples: ['vtxleo7778'],
          }),
          skus: Schema.Array(
            Schema.Struct({
              dimensions: Schema.Struct({
                height: Schema.Number.annotate({
                  description: 'SKU height.',
                  jsonSchemaExamples: [2.1],
                }),
                length: Schema.Number.annotate({
                  description: 'SKU length.',
                  jsonSchemaExamples: [1.6],
                }),
                width: Schema.Number.annotate({
                  description: 'SKU width.',
                  jsonSchemaExamples: [1.5],
                }),
              }).annotate({
                description: 'SKU dimensions.',
                jsonSchemaExamples: [{ height: 2.1, length: 1.6, width: 1.5 }],
              }),
              ean: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Unique SKU identification code (barcode), composed of up to 13 numeric characters.',
                  jsonSchemaExamples: ['978-1909621862'],
                }),
              ),
              externalId: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Unique reference code created to improve the store's organization. This is not a required field.",
                  jsonSchemaExamples: ['1909621862'],
                }),
              ),
              id: Schema.String.annotate({
                description: 'SKU unique identifier number.',
                jsonSchemaExamples: ['182907'],
              }),
              images: Schema.Array(Schema.Unknown).annotate({
                description: "SKU's images IDs.",
                jsonSchemaExamples: [['vtex_logo.jpg']],
              }),
              isActive: Schema.Boolean.annotate({
                description: 'If the SKU is active (`true`) or inactive (`false`).',
                jsonSchemaExamples: [false],
              }),
              manufacturerCode: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'SKU reference code in the store.',
                  jsonSchemaExamples: ['1234567'],
                }),
              ),
              specs: Schema.NullOr(
                Schema.Array(
                  Schema.Struct({
                    name: Schema.String.annotate({
                      description: "SKU's specification name.",
                      jsonSchemaExamples: ['Color'],
                    }),
                    value: Schema.String.annotate({
                      description: "SKU's specification values.",
                      jsonSchemaExamples: ['Black'],
                    }),
                  }),
                ),
              ).annotate({
                description:
                  'SKU specifications. This field is mandatory, but nullable if there is only one SKU.',
                jsonSchemaExamples: [
                  [
                    { name: 'Color', value: 'Black' },
                    { name: 'Size', value: 'S' },
                  ],
                ],
              }),
              weight: Schema.Number.check(Schema.isInt()).annotate({
                description: 'SKU weight.',
                jsonSchemaExamples: [300],
              }),
            }),
          ).annotate({
            description: 'SKUs of the product.',
            jsonSchemaExamples: [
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
          slug: Schema.String.annotate({
            description: 'Reference of the product in the URL of the store.',
            jsonSchemaExamples: ['/vtex-shirt'],
          }),
          specs: Schema.Array(
            Schema.Struct({
              name: Schema.String.annotate({
                description: 'Specification name.',
                jsonSchemaExamples: ['Color'],
              }),
              values: Schema.Array(Schema.String).annotate({
                description: 'Specification values.',
                jsonSchemaExamples: [['Black', 'White']],
              }),
            }),
          ).annotate({
            description: 'Specifications that will differentiate the possible product SKUs.',
            jsonSchemaExamples: [
              [
                { name: 'Color', values: ['Black', 'White'] },
                { name: 'Size', values: ['S', 'M', 'L'] },
              ],
            ],
          }),
          status: Schema.String.annotate({
            description: 'Status of the product. Its values can be `active` or `inactive`.',
            jsonSchemaExamples: ['active'],
          }),
          taxCode: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Product tax code.',
              jsonSchemaExamples: ['123'],
            }),
          ),
          transportModal: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Transport modal of the product.',
              jsonSchemaExamples: ['1'],
            }),
          ),
          updatedAt: Schema.String.annotate({
            description: 'Last date when the product was updated.',
            jsonSchemaExamples: ['2021-01-18T14:41:45.696488+00:00'],
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSellerPortalProductsProductId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ productId: Schema.String.annotate({ jsonSchemaExamples: ['189371'] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributes: Schema.Array(
            Schema.Struct({
              name: Schema.String.annotate({
                description: 'Attribute name.',
                jsonSchemaExamples: ['Fabric'],
              }),
              value: Schema.String.annotate({
                description: 'Attribute value.',
                jsonSchemaExamples: ['Cotton'],
              }),
            }),
          ).annotate({
            description:
              'Attributes of the product. Attributes are additional properties used to create site browsing filters.',
            jsonSchemaExamples: [
              [
                { name: 'Fabric', value: 'Cotton' },
                { name: 'Gender', value: 'Feminine' },
              ],
            ],
          }),
          brandId: Schema.String.annotate({
            description: "Product's Brand unique identifier number.",
            jsonSchemaExamples: ['1'],
          }),
          brandName: Schema.String.annotate({
            description: 'Name of the Brand associated with the product.',
            jsonSchemaExamples: ['AOC'],
          }),
          categoryIds: Schema.Array(Schema.String).annotate({
            description:
              "Product's Categories unique identifier numbers. It can have multiples IDs for each Category and Subcategories.",
            jsonSchemaExamples: [['732']],
          }),
          categoryNames: Schema.Array(Schema.String).annotate({
            description: "Names of the product's categories, displayed in a path format.",
            jsonSchemaExamples: [['/Men/Acessories/']],
          }),
          createdAt: Schema.String.annotate({
            description: 'Date when the product was created.',
            jsonSchemaExamples: ['2021-01-18T14:41:45.696488+00:00'],
          }),
          externalId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Product reference unique identifier number in the store.',
              jsonSchemaExamples: ['sandboxintegracao-310117347'],
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: "Product's unique identifier number.",
              jsonSchemaExamples: ['189371'],
            }),
          ),
          images: Schema.Array(
            Schema.Struct({
              alt: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Image alternative description.',
                  jsonSchemaExamples: ['imagem'],
                }),
              ),
              id: Schema.String.annotate({
                description: 'Image ID.',
                jsonSchemaExamples: ['vtex_logo.jpg'],
              }),
              url: Schema.String.annotate({
                description:
                  'Image URL, which must be in the following format: `https://{accountName}.vtexassets.com/assets/{path}`, saved using the [Catalog Images app](https://developers.vtex.com/vtex-developer-docs/docs/vtex-catalog-images).',
                jsonSchemaExamples: [
                  'https://mystore.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                ],
              }),
            }),
          ).annotate({
            description: 'Information of the images of the product.',
            jsonSchemaExamples: [
              [
                {
                  alt: 'imagem',
                  id: 'vtex_logo.jpg',
                  url: 'https://vtxleo7778.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                },
              ],
            ],
          }),
          name: Schema.String.annotate({
            description:
              'Product Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
            jsonSchemaExamples: ['Camiseta VTEX 10'],
          }),
          origin: Schema.String.annotate({
            description:
              'Origin account of the product. It is not possible to alter products where the origin is `marketplace`.',
            jsonSchemaExamples: ['vtxleo7778'],
          }),
          skus: Schema.Array(
            Schema.Struct({
              dimensions: Schema.Struct({
                height: Schema.Number.annotate({
                  description: 'SKU height.',
                  jsonSchemaExamples: [2.1],
                }),
                length: Schema.Number.annotate({
                  description: 'SKU length.',
                  jsonSchemaExamples: [1.6],
                }),
                width: Schema.Number.annotate({
                  description: 'SKU width.',
                  jsonSchemaExamples: [1.5],
                }),
              }).annotate({
                description: 'SKU dimensions.',
                jsonSchemaExamples: [{ height: 2.1, length: 1.6, width: 1.5 }],
              }),
              ean: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Unique SKU identification code (barcode), composed of up to 13 numeric characters.',
                  jsonSchemaExamples: ['978-1909621862'],
                }),
              ),
              externalId: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Unique reference code created to improve the store's organization. This is not a required field.",
                  jsonSchemaExamples: ['1909621862'],
                }),
              ),
              id: Schema.String.annotate({
                description: 'SKU unique identifier number.',
                jsonSchemaExamples: ['182907'],
              }),
              images: Schema.Array(Schema.Unknown).annotate({
                description: "SKU's images IDs.",
                jsonSchemaExamples: [['vtex_logo.jpg']],
              }),
              isActive: Schema.Boolean.annotate({
                description: 'If the SKU is active (`true`) or inactive (`false`).',
                jsonSchemaExamples: [false],
              }),
              manufacturerCode: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'SKU reference code in the store.',
                  jsonSchemaExamples: ['1234567'],
                }),
              ),
              specs: Schema.NullOr(
                Schema.Array(
                  Schema.Struct({
                    name: Schema.String.annotate({
                      description: "SKU's specification name.",
                      jsonSchemaExamples: ['Color'],
                    }),
                    value: Schema.String.annotate({
                      description: "SKU's specification values.",
                      jsonSchemaExamples: ['Black'],
                    }),
                  }),
                ),
              ).annotate({
                description:
                  'SKU specifications. This field is mandatory, but nullable if there is only one SKU.',
                jsonSchemaExamples: [
                  [
                    { name: 'Color', value: 'Black' },
                    { name: 'Size', value: 'S' },
                  ],
                ],
              }),
              weight: Schema.Number.check(Schema.isInt()).annotate({
                description: 'SKU weight.',
                jsonSchemaExamples: [300],
              }),
            }),
          ).annotate({
            description: 'SKUs of the product.',
            jsonSchemaExamples: [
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
          slug: Schema.String.annotate({
            description: 'Reference of the product in the URL of the store.',
            jsonSchemaExamples: ['/vtex-shirt'],
          }),
          specs: Schema.Array(
            Schema.Struct({
              name: Schema.String.annotate({
                description: 'Specification name.',
                jsonSchemaExamples: ['Color'],
              }),
              values: Schema.Array(Schema.String).annotate({
                description: 'Specification values.',
                jsonSchemaExamples: [['Black', 'White']],
              }),
            }),
          ).annotate({
            description: 'Specifications that will differentiate the possible product SKUs.',
            jsonSchemaExamples: [
              [
                { name: 'Color', values: ['Black', 'White'] },
                { name: 'Size', values: ['S', 'M', 'L'] },
              ],
            ],
          }),
          status: Schema.String.annotate({
            description: 'Status of the product. Its values can be `active` or `inactive`.',
            jsonSchemaExamples: ['active'],
          }),
          taxCode: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Product tax code.',
              jsonSchemaExamples: ['123'],
            }),
          ),
          transportModal: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Transport modal of the product.',
              jsonSchemaExamples: ['1'],
            }),
          ),
          updatedAt: Schema.String.annotate({
            description: 'Last date when the product was updated.',
            jsonSchemaExamples: ['2021-01-18T14:41:45.696488+00:00'],
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCatalogSellerPortalProductsProductId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          productId: Schema.String.annotate({ jsonSchemaExamples: ['189371'] }),
          attributes: Schema.Array(
            Schema.Struct({
              name: Schema.String.annotate({
                description: 'Attribute name.',
                jsonSchemaExamples: ['Fabric'],
              }),
              value: Schema.String.annotate({
                description: 'Attribute value.',
                jsonSchemaExamples: ['Cotton'],
              }),
            }),
          ).annotate({
            description:
              'Attributes of the product. Attributes are additional properties used to create site browsing filters.',
            jsonSchemaExamples: [
              [
                { name: 'Fabric', value: 'Cotton' },
                { name: 'Gender', value: 'Feminine' },
              ],
            ],
          }),
          brandId: Schema.String.annotate({
            description: "Product's Brand unique identifier number.",
            jsonSchemaExamples: ['1'],
          }),
          categoryIds: Schema.Array(Schema.String).annotate({
            description:
              "Product's Categories unique identifier numbers. It can have multiples IDs for each Category and Subcategories.",
            jsonSchemaExamples: [['732']],
          }),
          externalId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Product reference unique identifier number in the store.',
              jsonSchemaExamples: ['sandboxintegracao-310117347'],
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: "Product's unique identifier number.",
              jsonSchemaExamples: ['189371'],
            }),
          ),
          images: Schema.Array(
            Schema.Struct({
              alt: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Image alternative description.',
                  jsonSchemaExamples: ['imagem'],
                }),
              ),
              id: Schema.String.annotate({
                description: 'Image ID.',
                jsonSchemaExamples: ['vtex_logo.jpg'],
              }),
              url: Schema.String.annotate({
                description:
                  'Image URL, which must be in the following format: `https://{accountName}.vtexassets.com/assets/{path}`, saved using the [Catalog Images app](https://developers.vtex.com/vtex-developer-docs/docs/vtex-catalog-images).',
                jsonSchemaExamples: [
                  'https://mystore.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                ],
              }),
            }),
          ).annotate({
            description: 'Information of the images of the product.',
            jsonSchemaExamples: [
              [
                {
                  alt: 'imagem',
                  id: 'vtex_logo.jpg',
                  url: 'https://vtxleo7778.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                },
              ],
            ],
          }),
          name: Schema.String.annotate({
            description:
              'Product Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
            jsonSchemaExamples: ['Camiseta VTEX 10'],
          }),
          origin: Schema.String.annotate({
            description:
              'Origin account of the product. It is not possible to alter products where the origin is `marketplace`.',
            jsonSchemaExamples: ['vtxleo7778'],
          }),
          skus: Schema.Array(
            Schema.Struct({
              dimensions: Schema.Struct({
                height: Schema.Number.annotate({
                  description: 'SKU height.',
                  jsonSchemaExamples: [2.1],
                }),
                length: Schema.Number.annotate({
                  description: 'SKU length.',
                  jsonSchemaExamples: [1.6],
                }),
                width: Schema.Number.annotate({
                  description: 'SKU width.',
                  jsonSchemaExamples: [1.5],
                }),
              }).annotate({
                description: 'SKU dimensions.',
                jsonSchemaExamples: [{ height: 2.1, length: 1.6, width: 1.5 }],
              }),
              ean: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Unique SKU identification code (barcode), composed of up to 13 numeric characters.',
                  jsonSchemaExamples: ['978-1909621862'],
                }),
              ),
              externalId: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Unique reference code created to improve the store's organization. This is not a required field.",
                  jsonSchemaExamples: ['1909621862'],
                }),
              ),
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'SKU unique identifier number. Do not include this field when adding a new SKU, only when editing existing SKUs.',
                  jsonSchemaExamples: ['182907'],
                }),
              ),
              images: Schema.Array(Schema.Unknown).annotate({
                description: "SKU's images IDs.",
                jsonSchemaExamples: [['vtex_logo.jpg']],
              }),
              isActive: Schema.Boolean.annotate({
                description: 'Defines if the SKU is active (`true`) or inactive (`false`).',
                jsonSchemaExamples: [false],
              }),
              manufacturerCode: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'SKU reference code in the store.',
                  jsonSchemaExamples: ['1234567'],
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'SKU Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
                  jsonSchemaExamples: ['VTEX Shirt Black Size S'],
                }),
              ),
              specs: Schema.NullOr(
                Schema.Array(
                  Schema.Struct({
                    name: Schema.String.annotate({
                      description: "SKU's specification name.",
                      jsonSchemaExamples: ['Color'],
                    }),
                    value: Schema.String.annotate({
                      description: "SKU's specification values.",
                      jsonSchemaExamples: ['Black'],
                    }),
                  }),
                ),
              ).annotate({
                description:
                  'SKU specifications. This field is mandatory, but nullable if there is only one SKU.',
                jsonSchemaExamples: [
                  [
                    { name: 'Color', value: 'Black' },
                    { name: 'Size', value: 'S' },
                  ],
                ],
              }),
              weight: Schema.Number.check(Schema.isInt()).annotate({
                description: 'SKU weight.',
                jsonSchemaExamples: [300],
              }),
            }),
          ).annotate({
            description: 'SKUs of the product.',
            jsonSchemaExamples: [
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
          slug: Schema.String.annotate({
            description: 'Reference of the product in the URL of the store.',
            jsonSchemaExamples: ['/vtex-shirt'],
          }),
          specs: Schema.Array(
            Schema.Struct({
              name: Schema.String.annotate({
                description: 'Specification name.',
                jsonSchemaExamples: ['Color'],
              }),
              values: Schema.Array(Schema.String).annotate({
                description: 'Specification values.',
                jsonSchemaExamples: [['Black', 'White']],
              }),
            }),
          ).annotate({
            description: 'Specifications that will differentiate the possible product SKUs.',
            jsonSchemaExamples: [
              [
                { name: 'Color', values: ['Black', 'White'] },
                { name: 'Size', values: ['S', 'M', 'L'] },
              ],
            ],
          }),
          status: Schema.String.annotate({
            description: 'Status of the product. Its values can be `active` or `inactive`.',
            jsonSchemaExamples: ['active'],
          }),
          taxCode: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Product tax code.',
              jsonSchemaExamples: ['123'],
            }),
          ),
          transportModal: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Transport modal of the product.',
              jsonSchemaExamples: ['1'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSellerPortalProductsProductIdDescription: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ productId: Schema.String.annotate({ jsonSchemaExamples: ['189371'] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          createdAt: Schema.String.annotate({
            description: 'Date when the brand was created.',
            jsonSchemaExamples: ['2021-01-18T14:41:45.696488+00:00'],
          }),
          productId: Schema.String.annotate({
            description: "Product's unique identifier number.",
            jsonSchemaExamples: ['61'],
          }),
          updatedAt: Schema.String.annotate({
            description: 'Last date when the brand was updated.',
            jsonSchemaExamples: ['2021-01-18T14:41:45.696488+00:00'],
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCatalogSellerPortalProductsProductIdDescription: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          productId: Schema.String.annotate({ jsonSchemaExamples: ['71'] }),
          description: Schema.String.annotate({
            description: 'Product description.',
            jsonSchemaExamples: ['White shirt.'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSellerPortalSkusSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
          to: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['50'] })),
          id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          externalid: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [123456789] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _metadata: Schema.optionalKey(
            Schema.Struct({
              from: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The first page of the interval of the SKU list.',
                }),
              ),
              to: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The last page of the interval of the SKU list.',
                }),
              ),
              total: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Total of SKUs on the list.',
                }),
              ),
            }).annotate({
              description: 'Information about the organization and exhibition of the SKU list.',
            }),
          ),
          data: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                externalId: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Unique identifier number of the association of the SKU with a Franchise Account.',
                  }),
                ),
                id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'SKU unique identifier number.' }),
                ),
                productId: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Product unique identifier number.' }),
                ),
              }),
            ).annotate({ description: 'List with information about the SKU.' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSellerPortalSkusIds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
          to: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['50'] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _metadata: Schema.optionalKey(
            Schema.Struct({
              from: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The first page of the interval of the SKU list.',
                }),
              ),
              to: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The last page of the interval of the SKU list.',
                }),
              ),
              total: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Total of SKUs on the list.',
                }),
              ),
            }).annotate({
              description: 'Information about the organization and exhibition of the SKU list.',
            }),
          ),
          data: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({ description: 'SKU unique identifier number.' }),
            ).annotate({ description: 'List with information about the SKU.' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
