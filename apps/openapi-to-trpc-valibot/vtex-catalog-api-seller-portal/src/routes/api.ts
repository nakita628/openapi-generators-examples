import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiCatalogSellerPortalBrands: t.procedure
    .input(
      v.partial(
        v.object({
          q: v.pipe(v.string(), v.metadata({ examples: ['tshirt'] })),
          from: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
          to: v.pipe(v.string(), v.metadata({ examples: ['50'] })),
          orderBy: v.pipe(v.string(), v.metadata({ examples: ['status,asc;name,asc'] })),
          name: v.pipe(v.string(), v.metadata({ examples: ['Zwilling'] })),
        }),
      ),
    )
    .output(
      v.object({
        _metadata: v.pipe(
          v.object({
            from: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The first page of the interval of the brand list.'),
              v.metadata({ examples: [1] }),
            ),
            orderBy: v.pipe(
              v.string(),
              v.description(
                'The order that the list is displayed. You can select `name`, or `updated_at` to select the order criteria. Then you can add `,` , `asc` or `desc` to define the brands order.',
              ),
              v.metadata({ examples: ['name,desc'] }),
            ),
            to: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The last page of the interval of the brand list.'),
              v.metadata({ examples: [10] }),
            ),
            total: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Total of brands on the list.'),
              v.metadata({ examples: [1399] }),
            ),
          }),
          v.description('Information about the organization and exhibition of the brand list.'),
          v.metadata({ examples: [{ from: 1, orderBy: 'name,desc', to: 10, total: 1399 }] }),
        ),
        data: v.pipe(
          v.array(
            v.pipe(
              v.object({
                createdAt: v.pipe(
                  v.string(),
                  v.description('Date when the brand was created.'),
                  v.metadata({ examples: ['2021-01-18T14:41:45.696488+00:00'] }),
                ),
                id: v.pipe(
                  v.string(),
                  v.description('Brand unique identifier number.'),
                  v.metadata({ examples: ['863'] }),
                ),
                isActive: v.pipe(
                  v.boolean(),
                  v.description(
                    'The condition defines if the brand is active (`true`) or inactive (`false`).',
                  ),
                  v.metadata({ examples: [false] }),
                ),
                name: v.pipe(
                  v.string(),
                  v.description('Brand Name.'),
                  v.metadata({ examples: ['Zwilling'] }),
                ),
                updatedAt: v.pipe(
                  v.string(),
                  v.description('Last date when the brand was updated.'),
                  v.metadata({ examples: ['2021-01-18T14:41:45.696488+00:00'] }),
                ),
              }),
              v.metadata({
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
            ),
          ),
          v.description("List with information about the store's brands."),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogSellerPortalBrands: t.procedure
    .input(
      v.object({
        isActive: v.pipe(
          v.boolean(),
          v.description(
            'The condition defines if the brand is active (`true`) or inactive (`false`).',
          ),
          v.metadata({ examples: [true] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Brand Name.'),
          v.metadata({ examples: ['Zwilling'] }),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          createdAt: v.pipe(
            v.string(),
            v.description('Date when the brand was created.'),
            v.metadata({ examples: ['2021-01-18T14:41:45.696488+00:00'] }),
          ),
          id: v.pipe(
            v.string(),
            v.description('Brand unique identifier number.'),
            v.metadata({ examples: ['863'] }),
          ),
          isActive: v.pipe(
            v.boolean(),
            v.description(
              'The condition defines if the brand is active (`true`) or inactive (`false`).',
            ),
            v.metadata({ examples: [true] }),
          ),
          name: v.pipe(
            v.string(),
            v.description('Brand Name.'),
            v.metadata({ examples: ['Zwilling'] }),
          ),
          updatedAt: v.pipe(
            v.string(),
            v.description('Last date when the brand was updated.'),
            v.metadata({ examples: ['2021-01-18T14:41:45.696488+00:00'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSellerPortalBrandsBrandId: t.procedure
    .input(v.object({ brandId: v.pipe(v.string(), v.metadata({ examples: ['863'] })) }))
    .output(
      v.pipe(
        v.partial(
          v.object({
            createdAt: v.pipe(
              v.string(),
              v.description('Date when the brand was created.'),
              v.metadata({ examples: ['2021-01-18T14:41:45.696488+00:00'] }),
            ),
            id: v.pipe(
              v.string(),
              v.description('Brand unique identifier number.'),
              v.metadata({ examples: ['863'] }),
            ),
            isActive: v.pipe(
              v.boolean(),
              v.description(
                'The condition defines if the brand is active (`true`) or inactive (`false`).',
              ),
              v.metadata({ examples: [false] }),
            ),
            name: v.pipe(
              v.string(),
              v.description('Brand Name.'),
              v.metadata({ examples: ['Zwilling'] }),
            ),
            updatedAt: v.pipe(
              v.string(),
              v.description('Last date when the brand was updated.'),
              v.metadata({ examples: ['2021-01-18T14:41:45.696488+00:00'] }),
            ),
          }),
        ),
        v.metadata({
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCatalogSellerPortalBrandsBrandId: t.procedure
    .input(
      v.object({
        brandId: v.pipe(v.string(), v.metadata({ examples: ['20'] })),
        id: v.pipe(
          v.string(),
          v.description('Brand unique identifier number.'),
          v.metadata({ examples: ['20'] }),
        ),
        isActive: v.pipe(
          v.boolean(),
          v.description(
            'The condition defines if the brand is active (`true`) or inactive (`false`).',
          ),
          v.metadata({ examples: [true] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Brand Name.'),
          v.metadata({ examples: ['Zwilling'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSellerPortalCategoryTree: t.procedure
    .input(
      v.partial(
        v.object({ depth: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })) }),
      ),
    )
    .output(
      v.object({
        createdAt: v.optional(
          v.pipe(
            v.string(),
            v.description('Date when the category tree was created.'),
            v.metadata({ examples: ['2021-01-18T14:41:45.696488+00:00'] }),
          ),
        ),
        roots: v.pipe(
          v.array(
            v.object({
              children: v.pipe(
                v.array(
                  v.pipe(
                    v.object({
                      value: v.pipe(
                        v.object({
                          id: v.pipe(
                            v.string(),
                            v.description('Children category unique identifier number.'),
                          ),
                          isActive: v.pipe(
                            v.boolean(),
                            v.description(
                              'The condition defines if the children category is active (`true`) or inactive (`false`).',
                            ),
                            v.metadata({ examples: [false] }),
                          ),
                          name: v.pipe(
                            v.string(),
                            v.description('Children category Name.'),
                            v.metadata({ examples: ['Perfumes'] }),
                          ),
                        }),
                        v.description('Object with values of a children category.'),
                        v.metadata({ examples: [{ id: '2', isActive: false, name: 'Perfumes' }] }),
                      ),
                    }),
                    v.metadata({
                      examples: [{ value: { id: '2', isActive: false, name: 'Perfumes' } }],
                    }),
                  ),
                ),
                v.description('List of all children categories of the parent category.'),
                v.metadata({
                  examples: [[{ value: { id: '2', isActive: false, name: 'Perfumes' } }]],
                }),
              ),
              value: v.pipe(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description('Category unique identifier number.'),
                    v.metadata({ examples: ['1'] }),
                  ),
                  isActive: v.pipe(
                    v.boolean(),
                    v.description(
                      'The condition defines if the category is active (`true`) or inactive (`false`).',
                    ),
                    v.metadata({ examples: [false] }),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.description('Category Name.'),
                    v.metadata({ examples: ['sandboxintegracao'] }),
                  ),
                }),
                v.description('Object with values of a category.'),
                v.metadata({ examples: [{ id: '1', isActive: false, name: 'sandboxintegracao' }] }),
              ),
            }),
          ),
          v.description('List of all categories of the store.'),
          v.metadata({
            examples: [
              [
                {
                  children: [{ value: { id: '2', isActive: false, name: 'Perfumes' } }],
                  value: { id: '1', isActive: false, name: 'sandboxintegracao' },
                },
              ],
            ],
          }),
        ),
        updatedAt: v.optional(
          v.pipe(
            v.string(),
            v.description('Last date when the category tree was updated.'),
            v.metadata({ examples: ['2021-01-18T14:41:45.696488+00:00'] }),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCatalogSellerPortalCategoryTree: t.procedure
    .input(
      v.object({
        roots: v.pipe(
          v.array(
            v.object({
              children: v.pipe(
                v.array(
                  v.pipe(
                    v.object({
                      value: v.pipe(
                        v.object({
                          id: v.pipe(
                            v.string(),
                            v.description('Children category unique identifier number.'),
                          ),
                          isActive: v.pipe(
                            v.boolean(),
                            v.description(
                              'The condition defines if the children category is active (`true`) or inactive (`false`).',
                            ),
                            v.metadata({ examples: [false] }),
                          ),
                          name: v.pipe(
                            v.string(),
                            v.description('Children category Name.'),
                            v.metadata({ examples: ['Perfumes'] }),
                          ),
                        }),
                        v.description('Object with values of a children category.'),
                        v.metadata({ examples: [{ id: '2', isActive: false, name: 'Perfumes' }] }),
                      ),
                    }),
                    v.metadata({
                      examples: [{ value: { id: '2', isActive: false, name: 'Perfumes' } }],
                    }),
                  ),
                ),
                v.description('List of all children categories of the parent category.'),
                v.metadata({
                  examples: [[{ value: { id: '2', isActive: false, name: 'Perfumes' } }]],
                }),
              ),
              value: v.pipe(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description('Category unique identifier number.'),
                    v.metadata({ examples: ['1'] }),
                  ),
                  isActive: v.pipe(
                    v.boolean(),
                    v.description(
                      'The condition defines if the category is active (`true`) or inactive (`false`).',
                    ),
                    v.metadata({ examples: [false] }),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.description('Category Name.'),
                    v.metadata({ examples: ['sandboxintegracao'] }),
                  ),
                }),
                v.description('Object with values of a category.'),
                v.metadata({ examples: [{ id: '1', isActive: false, name: 'sandboxintegracao' }] }),
              ),
            }),
          ),
          v.description('List of all categories of the store.'),
          v.metadata({
            examples: [
              [
                {
                  children: [{ value: { id: '2', isActive: false, name: 'Perfumes' } }],
                  value: { id: '1', isActive: false, name: 'sandboxintegracao' },
                },
              ],
            ],
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogSellerPortalCategoryTreeCategories: t.procedure
    .input(
      v.object({
        Name: v.pipe(
          v.string(),
          v.description('Category name.'),
          v.metadata({ examples: ['Beauty'] }),
        ),
        parentId: v.pipe(
          v.string(),
          v.description('Parent category unique identifier number.'),
          v.metadata({ examples: ['567'] }),
        ),
      }),
    )
    .output(
      v.object({
        children: v.pipe(
          v.array(
            v.pipe(
              v.object({
                value: v.pipe(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description('Children category unique identifier number.'),
                    ),
                    isActive: v.pipe(
                      v.boolean(),
                      v.description(
                        'The condition defines if the children category is active (`true`) or inactive (`false`).',
                      ),
                      v.metadata({ examples: [false] }),
                    ),
                    name: v.pipe(
                      v.string(),
                      v.description('Children category Name.'),
                      v.metadata({ examples: ['Perfumes'] }),
                    ),
                  }),
                  v.description('Object with values of a children category.'),
                  v.metadata({ examples: [{ id: '2', isActive: false, name: 'Perfumes' }] }),
                ),
              }),
              v.metadata({ examples: [{ value: { id: '2', isActive: false, name: 'Perfumes' } }] }),
            ),
          ),
          v.description('List of all children categories of the parent category.'),
          v.metadata({ examples: [[{ value: { id: '2', isActive: false, name: 'Perfumes' } }]] }),
        ),
        value: v.pipe(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('Category unique identifier number.'),
              v.metadata({ examples: ['1'] }),
            ),
            isActive: v.pipe(
              v.boolean(),
              v.description(
                'The condition defines if the category is active (`true`) or inactive (`false`).',
              ),
              v.metadata({ examples: [false] }),
            ),
            name: v.pipe(
              v.string(),
              v.description('Category Name.'),
              v.metadata({ examples: ['sandboxintegracao'] }),
            ),
          }),
          v.description('Object with values of a category.'),
          v.metadata({ examples: [{ id: '1', isActive: false, name: 'sandboxintegracao' }] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSellerPortalCategoryTreeCategoriesCategoryId: t.procedure
    .input(v.object({ categoryId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }))
    .output(
      v.object({
        children: v.pipe(
          v.array(
            v.pipe(
              v.object({
                value: v.pipe(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description('Children category unique identifier number.'),
                      v.metadata({ examples: ['234'] }),
                    ),
                    isActive: v.pipe(
                      v.boolean(),
                      v.description(
                        'The condition defines if the children category is active (`true`) or inactive (`false`).',
                      ),
                      v.metadata({ examples: [false] }),
                    ),
                    name: v.pipe(
                      v.string(),
                      v.description('Children category Name.'),
                      v.metadata({ examples: ['Perfumes'] }),
                    ),
                  }),
                  v.description('Object with values of a children category.'),
                  v.metadata({ examples: [{ id: '2', isActive: false, name: 'Perfumes' }] }),
                ),
              }),
              v.metadata({ examples: [{ value: { id: '2', isActive: false, name: 'Perfumes' } }] }),
            ),
          ),
          v.description('List of all children categories of the parent category.'),
          v.metadata({ examples: [[{ value: { id: '2', isActive: false, name: 'Perfumes' } }]] }),
        ),
        value: v.pipe(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('Category unique identifier number.'),
              v.metadata({ examples: ['1'] }),
            ),
            isActive: v.pipe(
              v.boolean(),
              v.description(
                'The condition defines if the category is active (`true`) or inactive (`false`).',
              ),
              v.metadata({ examples: [false] }),
            ),
            name: v.pipe(
              v.string(),
              v.description('Category Name.'),
              v.metadata({ examples: ['sandboxintegracao'] }),
            ),
          }),
          v.description('Object with values of a category.'),
          v.metadata({ examples: [{ id: '1', isActive: false, name: 'sandboxintegracao' }] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogSellerPortalProducts: t.procedure
    .input(
      v.object({
        attributes: v.pipe(
          v.array(
            v.object({
              name: v.pipe(
                v.string(),
                v.description('Attribute name.'),
                v.metadata({ examples: ['Fabric'] }),
              ),
              value: v.pipe(
                v.string(),
                v.description('Attribute value.'),
                v.metadata({ examples: ['Cotton'] }),
              ),
            }),
          ),
          v.description(
            'Attributes of the product. Attributes are additional properties used to create site browsing filters.',
          ),
          v.metadata({
            examples: [
              [
                { name: 'Fabric', value: 'Cotton' },
                { name: 'Gender', value: 'Feminine' },
              ],
            ],
          }),
        ),
        brandId: v.pipe(
          v.string(),
          v.description("Product's Brand unique identifier number."),
          v.metadata({ examples: ['1'] }),
        ),
        categoryIds: v.pipe(
          v.array(v.string()),
          v.description(
            "Product's Categories unique identifier numbers. It can have multiples IDs for each Category and Subcategories.",
          ),
          v.metadata({ examples: [['732']] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Description of the primary information related to the product. A simple and easy-to-understand summary for the customer.',
            ),
            v.metadata({ examples: ['Descrição camiseta VTEX'] }),
          ),
        ),
        externalId: v.optional(
          v.pipe(
            v.string(),
            v.description('Product reference unique identifier number in the store.'),
            v.metadata({ examples: ['sandboxintegracao-310117347'] }),
          ),
        ),
        images: v.pipe(
          v.array(
            v.object({
              alt: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Image alternative description.'),
                  v.metadata({ examples: ['imagem'] }),
                ),
              ),
              id: v.pipe(
                v.string(),
                v.description('Image ID.'),
                v.metadata({ examples: ['vtex_logo.jpg'] }),
              ),
              url: v.pipe(
                v.string(),
                v.description(
                  'Image URL, which must be in the following format: `https://{accountName}.vtexassets.com/assets/{path}`, saved using the [Catalog Images app](https://developers.vtex.com/vtex-developer-docs/docs/vtex-catalog-images).',
                ),
                v.metadata({
                  examples: [
                    'https://mystore.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                  ],
                }),
              ),
            }),
          ),
          v.description('Information of the images of the product.'),
          v.metadata({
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
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Product Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
          ),
          v.metadata({ examples: ['VTEX Shirt'] }),
        ),
        origin: v.pipe(
          v.string(),
          v.description(
            'Origin account of the product. It is not possible to alter products where the origin is `marketplace`.',
          ),
          v.metadata({ examples: ['vtxleo7778'] }),
        ),
        skus: v.pipe(
          v.array(
            v.object({
              dimensions: v.pipe(
                v.object({
                  height: v.pipe(
                    v.number(),
                    v.description('SKU height.'),
                    v.metadata({ examples: [2.1] }),
                  ),
                  length: v.pipe(
                    v.number(),
                    v.description('SKU length.'),
                    v.metadata({ examples: [1.6] }),
                  ),
                  width: v.pipe(
                    v.number(),
                    v.description('SKU width.'),
                    v.metadata({ examples: [1.5] }),
                  ),
                }),
                v.description('SKU dimensions.'),
                v.metadata({ examples: [{ height: 2.1, length: 1.6, width: 1.5 }] }),
              ),
              ean: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Unique SKU identification code (barcode), composed of up to 13 numeric characters.',
                  ),
                  v.metadata({ examples: ['978-1909621862'] }),
                ),
              ),
              externalId: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "Unique reference code created to improve the store's organization. This is not a required field.",
                  ),
                  v.metadata({ examples: ['1909621862'] }),
                ),
              ),
              images: v.pipe(
                v.array(v.any()),
                v.description("SKU's images IDs."),
                v.metadata({ examples: [['vtex_logo.jpg']] }),
              ),
              isActive: v.pipe(
                v.boolean(),
                v.description('If the SKU is active (`true`) or inactive (`false`).'),
                v.metadata({ examples: [false] }),
              ),
              manufacturerCode: v.optional(
                v.pipe(
                  v.string(),
                  v.description('SKU reference code in the store.'),
                  v.metadata({ examples: ['1234567'] }),
                ),
              ),
              name: v.pipe(
                v.string(),
                v.description(
                  'SKU Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
                ),
                v.metadata({ examples: ['VTEX Shirt Black Size S'] }),
              ),
              specs: v.pipe(
                v.nullable(
                  v.array(
                    v.object({
                      name: v.pipe(
                        v.string(),
                        v.description("SKU's specification name."),
                        v.metadata({ examples: ['Color'] }),
                      ),
                      value: v.pipe(
                        v.string(),
                        v.description("SKU's specification values."),
                        v.metadata({ examples: ['Black'] }),
                      ),
                    }),
                  ),
                ),
                v.description(
                  'SKU specifications. This field is mandatory, but nullable if there is only one SKU.',
                ),
                v.metadata({
                  examples: [
                    [
                      { name: 'Color', value: 'Black' },
                      { name: 'Size', value: 'S' },
                    ],
                  ],
                }),
              ),
              weight: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('SKU weight.'),
                v.metadata({ examples: [300] }),
              ),
            }),
          ),
          v.description('SKUs of the product.'),
          v.metadata({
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
        ),
        slug: v.pipe(
          v.string(),
          v.description('Reference of the product in the URL of the store.'),
          v.metadata({ examples: ['/vtex-shirt'] }),
        ),
        specs: v.pipe(
          v.array(
            v.object({
              name: v.pipe(
                v.string(),
                v.description('Specification name.'),
                v.metadata({ examples: ['Color'] }),
              ),
              values: v.pipe(
                v.array(v.string()),
                v.description('Specification values.'),
                v.metadata({ examples: [['Black', 'White']] }),
              ),
            }),
          ),
          v.description('Specifications that will differentiate the possible product SKUs.'),
          v.metadata({
            examples: [
              [
                { name: 'Color', values: ['Black', 'White'] },
                { name: 'Size', values: ['S', 'M', 'L'] },
              ],
            ],
          }),
        ),
        status: v.pipe(
          v.string(),
          v.description('Status of the product. Its values can be `active` or `inactive`.'),
          v.metadata({ examples: ['active'] }),
        ),
        taxCode: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Product tax code.'),
            v.metadata({ examples: ['123'] }),
          ),
        ),
        transportModal: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Transport modal of the product.'),
            v.metadata({ examples: ['1'] }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        attributes: v.pipe(
          v.array(
            v.object({
              name: v.pipe(
                v.string(),
                v.description('Attribute name.'),
                v.metadata({ examples: ['Fabric'] }),
              ),
              value: v.pipe(
                v.string(),
                v.description('Attribute value.'),
                v.metadata({ examples: ['Cotton'] }),
              ),
            }),
          ),
          v.description(
            'Attributes of the product. Attributes are additional properties used to create site browsing filters.',
          ),
          v.metadata({
            examples: [
              [
                { name: 'Fabric', value: 'Cotton' },
                { name: 'Gender', value: 'Feminine' },
              ],
            ],
          }),
        ),
        brandId: v.pipe(
          v.string(),
          v.description("Product's Brand unique identifier number."),
          v.metadata({ examples: ['1'] }),
        ),
        brandName: v.pipe(
          v.string(),
          v.description('Name of the Brand associated with the product.'),
          v.metadata({ examples: ['AOC'] }),
        ),
        categoryIds: v.pipe(
          v.array(v.string()),
          v.description(
            "Product's Categories unique identifier numbers. It can have multiples IDs for each Category and Subcategories.",
          ),
          v.metadata({ examples: [['732']] }),
        ),
        categoryNames: v.pipe(
          v.array(v.string()),
          v.description("Names of the product's categories, displayed in a path format."),
          v.metadata({ examples: [['/Men/Acessories/']] }),
        ),
        createdAt: v.pipe(
          v.string(),
          v.description('Date when the product was created.'),
          v.metadata({ examples: ['2021-01-18T14:41:45.696488+00:00'] }),
        ),
        externalId: v.optional(
          v.pipe(
            v.string(),
            v.description('Product reference unique identifier number in the store.'),
            v.metadata({ examples: ['sandboxintegracao-310117347'] }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description("Product's unique identifier number."),
            v.metadata({ examples: ['189371'] }),
          ),
        ),
        images: v.pipe(
          v.array(
            v.object({
              alt: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Image alternative description.'),
                  v.metadata({ examples: ['imagem'] }),
                ),
              ),
              id: v.pipe(
                v.string(),
                v.description('Image ID.'),
                v.metadata({ examples: ['vtex_logo.jpg'] }),
              ),
              url: v.pipe(
                v.string(),
                v.description(
                  'Image URL, which must be in the following format: `https://{accountName}.vtexassets.com/assets/{path}`, saved using the [Catalog Images app](https://developers.vtex.com/vtex-developer-docs/docs/vtex-catalog-images).',
                ),
                v.metadata({
                  examples: [
                    'https://mystore.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                  ],
                }),
              ),
            }),
          ),
          v.description('Information of the images of the product.'),
          v.metadata({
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
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Product Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
          ),
          v.metadata({ examples: ['VTEX 10 Shirt'] }),
        ),
        origin: v.pipe(
          v.string(),
          v.description(
            'Origin account of the product. It is not possible to alter products where the origin is `marketplace`.',
          ),
          v.metadata({ examples: ['vtxleo7778'] }),
        ),
        skus: v.pipe(
          v.array(
            v.object({
              dimensions: v.pipe(
                v.object({
                  height: v.pipe(
                    v.number(),
                    v.description('SKU height.'),
                    v.metadata({ examples: [2.1] }),
                  ),
                  length: v.pipe(
                    v.number(),
                    v.description('SKU length.'),
                    v.metadata({ examples: [1.6] }),
                  ),
                  width: v.pipe(
                    v.number(),
                    v.description('SKU width.'),
                    v.metadata({ examples: [1.5] }),
                  ),
                }),
                v.description('SKU dimensions.'),
                v.metadata({ examples: [{ height: 2.1, length: 1.6, width: 1.5 }] }),
              ),
              ean: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Unique SKU identification code (barcode), composed of up to 13 numeric characters.',
                  ),
                  v.metadata({ examples: ['978-1909621862'] }),
                ),
              ),
              externalId: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "Unique reference code created to improve the store's organization. This is not a required field.",
                  ),
                  v.metadata({ examples: ['1909621862'] }),
                ),
              ),
              id: v.pipe(
                v.string(),
                v.description('SKU unique identifier number.'),
                v.metadata({ examples: ['182907'] }),
              ),
              images: v.pipe(
                v.array(v.any()),
                v.description("SKU's images IDs."),
                v.metadata({ examples: [['vtex_logo.jpg']] }),
              ),
              isActive: v.pipe(
                v.boolean(),
                v.description('If the SKU is active (`true`) or inactive (`false`).'),
                v.metadata({ examples: [false] }),
              ),
              manufacturerCode: v.optional(
                v.pipe(
                  v.string(),
                  v.description('SKU reference code in the store.'),
                  v.metadata({ examples: ['1234567'] }),
                ),
              ),
              name: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'SKU Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
                  ),
                  v.metadata({ examples: ['VTEX Shirt Black Size S'] }),
                ),
              ),
              specs: v.pipe(
                v.nullable(
                  v.array(
                    v.object({
                      name: v.pipe(
                        v.string(),
                        v.description("SKU's specification name."),
                        v.metadata({ examples: ['Color'] }),
                      ),
                      value: v.pipe(
                        v.string(),
                        v.description("SKU's specification values."),
                        v.metadata({ examples: ['Black'] }),
                      ),
                    }),
                  ),
                ),
                v.description(
                  'SKU specifications. This field is mandatory, but nullable if there is only one SKU.',
                ),
                v.metadata({
                  examples: [
                    [
                      { name: 'Color', value: 'Black' },
                      { name: 'Size', value: 'S' },
                    ],
                  ],
                }),
              ),
              weight: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('SKU weight.'),
                v.metadata({ examples: [300] }),
              ),
            }),
          ),
          v.description('SKUs of the product.'),
          v.metadata({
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
        ),
        slug: v.pipe(
          v.string(),
          v.description('Reference of the product in the URL of the store.'),
          v.metadata({ examples: ['/vtex-shirt'] }),
        ),
        specs: v.pipe(
          v.array(
            v.object({
              name: v.pipe(
                v.string(),
                v.description('Specification name.'),
                v.metadata({ examples: ['Color'] }),
              ),
              values: v.pipe(
                v.array(v.string()),
                v.description('Specification values.'),
                v.metadata({ examples: [['Black', 'White']] }),
              ),
            }),
          ),
          v.description('Specifications that will differentiate the possible product SKUs.'),
          v.metadata({
            examples: [
              [
                { name: 'Color', values: ['Black', 'White'] },
                { name: 'Size', values: ['S', 'M', 'L'] },
              ],
            ],
          }),
        ),
        status: v.pipe(
          v.string(),
          v.description('Status of the product. Its values can be `active` or `inactive`.'),
          v.metadata({ examples: ['active'] }),
        ),
        taxCode: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Product tax code.'),
            v.metadata({ examples: ['123'] }),
          ),
        ),
        transportModal: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Transport modal of the product.'),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        updatedAt: v.pipe(
          v.string(),
          v.description('Last date when the product was updated.'),
          v.metadata({ examples: ['2021-01-18T14:41:45.696488+00:00'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSellerPortalProductsParam: t.procedure
    .input(
      v.object({ param: v.pipe(v.string(), v.metadata({ examples: ['external-id=189371'] })) }),
    )
    .output(
      v.object({
        attributes: v.pipe(
          v.array(
            v.object({
              name: v.pipe(
                v.string(),
                v.description('Attribute name.'),
                v.metadata({ examples: ['Fabric'] }),
              ),
              value: v.pipe(
                v.string(),
                v.description('Attribute value.'),
                v.metadata({ examples: ['Cotton'] }),
              ),
            }),
          ),
          v.description(
            'Attributes of the product. Attributes are additional properties used to create site browsing filters.',
          ),
          v.metadata({
            examples: [
              [
                { name: 'Fabric', value: 'Cotton' },
                { name: 'Gender', value: 'Feminine' },
              ],
            ],
          }),
        ),
        brandId: v.pipe(
          v.string(),
          v.description("Product's Brand unique identifier number."),
          v.metadata({ examples: ['1'] }),
        ),
        brandName: v.pipe(
          v.string(),
          v.description('Name of the Brand associated with the product.'),
          v.metadata({ examples: ['AOC'] }),
        ),
        categoryIds: v.pipe(
          v.array(v.string()),
          v.description(
            "Product's Categories unique identifier numbers. It can have multiples IDs for each Category and Subcategories.",
          ),
          v.metadata({ examples: [['732']] }),
        ),
        categoryNames: v.pipe(
          v.array(v.string()),
          v.description("Names of the product's categories, displayed in a path format."),
          v.metadata({ examples: [['/Men/Acessories/']] }),
        ),
        createdAt: v.pipe(
          v.string(),
          v.description('Date when the product was created.'),
          v.metadata({ examples: ['2021-01-18T14:41:45.696488+00:00'] }),
        ),
        externalId: v.optional(
          v.pipe(
            v.string(),
            v.description('Product reference unique identifier number in the store.'),
            v.metadata({ examples: ['sandboxintegracao-310117347'] }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description("Product's unique identifier number."),
            v.metadata({ examples: ['189371'] }),
          ),
        ),
        images: v.pipe(
          v.array(
            v.object({
              alt: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Image alternative description.'),
                  v.metadata({ examples: ['imagem'] }),
                ),
              ),
              id: v.pipe(
                v.string(),
                v.description('Image ID.'),
                v.metadata({ examples: ['vtex_logo.jpg'] }),
              ),
              url: v.pipe(
                v.string(),
                v.description(
                  'Image URL, which must be in the following format: `https://{accountName}.vtexassets.com/assets/{path}`, saved using the [Catalog Images app](https://developers.vtex.com/vtex-developer-docs/docs/vtex-catalog-images).',
                ),
                v.metadata({
                  examples: [
                    'https://mystore.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                  ],
                }),
              ),
            }),
          ),
          v.description('Information of the images of the product.'),
          v.metadata({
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
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Product Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
          ),
          v.metadata({ examples: ['Camiseta VTEX 10'] }),
        ),
        origin: v.pipe(
          v.string(),
          v.description(
            'Origin account of the product. It is not possible to alter products where the origin is `marketplace`.',
          ),
          v.metadata({ examples: ['vtxleo7778'] }),
        ),
        skus: v.pipe(
          v.array(
            v.object({
              dimensions: v.pipe(
                v.object({
                  height: v.pipe(
                    v.number(),
                    v.description('SKU height.'),
                    v.metadata({ examples: [2.1] }),
                  ),
                  length: v.pipe(
                    v.number(),
                    v.description('SKU length.'),
                    v.metadata({ examples: [1.6] }),
                  ),
                  width: v.pipe(
                    v.number(),
                    v.description('SKU width.'),
                    v.metadata({ examples: [1.5] }),
                  ),
                }),
                v.description('SKU dimensions.'),
                v.metadata({ examples: [{ height: 2.1, length: 1.6, width: 1.5 }] }),
              ),
              ean: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Unique SKU identification code (barcode), composed of up to 13 numeric characters.',
                  ),
                  v.metadata({ examples: ['978-1909621862'] }),
                ),
              ),
              externalId: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "Unique reference code created to improve the store's organization. This is not a required field.",
                  ),
                  v.metadata({ examples: ['1909621862'] }),
                ),
              ),
              id: v.pipe(
                v.string(),
                v.description('SKU unique identifier number.'),
                v.metadata({ examples: ['182907'] }),
              ),
              images: v.pipe(
                v.array(v.any()),
                v.description("SKU's images IDs."),
                v.metadata({ examples: [['vtex_logo.jpg']] }),
              ),
              isActive: v.pipe(
                v.boolean(),
                v.description('If the SKU is active (`true`) or inactive (`false`).'),
                v.metadata({ examples: [false] }),
              ),
              manufacturerCode: v.optional(
                v.pipe(
                  v.string(),
                  v.description('SKU reference code in the store.'),
                  v.metadata({ examples: ['1234567'] }),
                ),
              ),
              specs: v.pipe(
                v.nullable(
                  v.array(
                    v.object({
                      name: v.pipe(
                        v.string(),
                        v.description("SKU's specification name."),
                        v.metadata({ examples: ['Color'] }),
                      ),
                      value: v.pipe(
                        v.string(),
                        v.description("SKU's specification values."),
                        v.metadata({ examples: ['Black'] }),
                      ),
                    }),
                  ),
                ),
                v.description(
                  'SKU specifications. This field is mandatory, but nullable if there is only one SKU.',
                ),
                v.metadata({
                  examples: [
                    [
                      { name: 'Color', value: 'Black' },
                      { name: 'Size', value: 'S' },
                    ],
                  ],
                }),
              ),
              weight: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('SKU weight.'),
                v.metadata({ examples: [300] }),
              ),
            }),
          ),
          v.description('SKUs of the product.'),
          v.metadata({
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
        ),
        slug: v.pipe(
          v.string(),
          v.description('Reference of the product in the URL of the store.'),
          v.metadata({ examples: ['/vtex-shirt'] }),
        ),
        specs: v.pipe(
          v.array(
            v.object({
              name: v.pipe(
                v.string(),
                v.description('Specification name.'),
                v.metadata({ examples: ['Color'] }),
              ),
              values: v.pipe(
                v.array(v.string()),
                v.description('Specification values.'),
                v.metadata({ examples: [['Black', 'White']] }),
              ),
            }),
          ),
          v.description('Specifications that will differentiate the possible product SKUs.'),
          v.metadata({
            examples: [
              [
                { name: 'Color', values: ['Black', 'White'] },
                { name: 'Size', values: ['S', 'M', 'L'] },
              ],
            ],
          }),
        ),
        status: v.pipe(
          v.string(),
          v.description('Status of the product. Its values can be `active` or `inactive`.'),
          v.metadata({ examples: ['active'] }),
        ),
        taxCode: v.optional(
          v.pipe(v.string(), v.description('Product tax code.'), v.metadata({ examples: ['123'] })),
        ),
        transportModal: v.optional(
          v.pipe(
            v.string(),
            v.description('Transport modal of the product.'),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        updatedAt: v.pipe(
          v.string(),
          v.description('Last date when the product was updated.'),
          v.metadata({ examples: ['2021-01-18T14:41:45.696488+00:00'] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSellerPortalProductsProductId: t.procedure
    .input(v.object({ productId: v.pipe(v.string(), v.metadata({ examples: ['189371'] })) }))
    .output(
      v.object({
        attributes: v.pipe(
          v.array(
            v.object({
              name: v.pipe(
                v.string(),
                v.description('Attribute name.'),
                v.metadata({ examples: ['Fabric'] }),
              ),
              value: v.pipe(
                v.string(),
                v.description('Attribute value.'),
                v.metadata({ examples: ['Cotton'] }),
              ),
            }),
          ),
          v.description(
            'Attributes of the product. Attributes are additional properties used to create site browsing filters.',
          ),
          v.metadata({
            examples: [
              [
                { name: 'Fabric', value: 'Cotton' },
                { name: 'Gender', value: 'Feminine' },
              ],
            ],
          }),
        ),
        brandId: v.pipe(
          v.string(),
          v.description("Product's Brand unique identifier number."),
          v.metadata({ examples: ['1'] }),
        ),
        brandName: v.pipe(
          v.string(),
          v.description('Name of the Brand associated with the product.'),
          v.metadata({ examples: ['AOC'] }),
        ),
        categoryIds: v.pipe(
          v.array(v.string()),
          v.description(
            "Product's Categories unique identifier numbers. It can have multiples IDs for each Category and Subcategories.",
          ),
          v.metadata({ examples: [['732']] }),
        ),
        categoryNames: v.pipe(
          v.array(v.string()),
          v.description("Names of the product's categories, displayed in a path format."),
          v.metadata({ examples: [['/Men/Acessories/']] }),
        ),
        createdAt: v.pipe(
          v.string(),
          v.description('Date when the product was created.'),
          v.metadata({ examples: ['2021-01-18T14:41:45.696488+00:00'] }),
        ),
        externalId: v.optional(
          v.pipe(
            v.string(),
            v.description('Product reference unique identifier number in the store.'),
            v.metadata({ examples: ['sandboxintegracao-310117347'] }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description("Product's unique identifier number."),
            v.metadata({ examples: ['189371'] }),
          ),
        ),
        images: v.pipe(
          v.array(
            v.object({
              alt: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Image alternative description.'),
                  v.metadata({ examples: ['imagem'] }),
                ),
              ),
              id: v.pipe(
                v.string(),
                v.description('Image ID.'),
                v.metadata({ examples: ['vtex_logo.jpg'] }),
              ),
              url: v.pipe(
                v.string(),
                v.description(
                  'Image URL, which must be in the following format: `https://{accountName}.vtexassets.com/assets/{path}`, saved using the [Catalog Images app](https://developers.vtex.com/vtex-developer-docs/docs/vtex-catalog-images).',
                ),
                v.metadata({
                  examples: [
                    'https://mystore.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                  ],
                }),
              ),
            }),
          ),
          v.description('Information of the images of the product.'),
          v.metadata({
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
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Product Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
          ),
          v.metadata({ examples: ['Camiseta VTEX 10'] }),
        ),
        origin: v.pipe(
          v.string(),
          v.description(
            'Origin account of the product. It is not possible to alter products where the origin is `marketplace`.',
          ),
          v.metadata({ examples: ['vtxleo7778'] }),
        ),
        skus: v.pipe(
          v.array(
            v.object({
              dimensions: v.pipe(
                v.object({
                  height: v.pipe(
                    v.number(),
                    v.description('SKU height.'),
                    v.metadata({ examples: [2.1] }),
                  ),
                  length: v.pipe(
                    v.number(),
                    v.description('SKU length.'),
                    v.metadata({ examples: [1.6] }),
                  ),
                  width: v.pipe(
                    v.number(),
                    v.description('SKU width.'),
                    v.metadata({ examples: [1.5] }),
                  ),
                }),
                v.description('SKU dimensions.'),
                v.metadata({ examples: [{ height: 2.1, length: 1.6, width: 1.5 }] }),
              ),
              ean: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Unique SKU identification code (barcode), composed of up to 13 numeric characters.',
                  ),
                  v.metadata({ examples: ['978-1909621862'] }),
                ),
              ),
              externalId: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "Unique reference code created to improve the store's organization. This is not a required field.",
                  ),
                  v.metadata({ examples: ['1909621862'] }),
                ),
              ),
              id: v.pipe(
                v.string(),
                v.description('SKU unique identifier number.'),
                v.metadata({ examples: ['182907'] }),
              ),
              images: v.pipe(
                v.array(v.any()),
                v.description("SKU's images IDs."),
                v.metadata({ examples: [['vtex_logo.jpg']] }),
              ),
              isActive: v.pipe(
                v.boolean(),
                v.description('If the SKU is active (`true`) or inactive (`false`).'),
                v.metadata({ examples: [false] }),
              ),
              manufacturerCode: v.optional(
                v.pipe(
                  v.string(),
                  v.description('SKU reference code in the store.'),
                  v.metadata({ examples: ['1234567'] }),
                ),
              ),
              specs: v.pipe(
                v.nullable(
                  v.array(
                    v.object({
                      name: v.pipe(
                        v.string(),
                        v.description("SKU's specification name."),
                        v.metadata({ examples: ['Color'] }),
                      ),
                      value: v.pipe(
                        v.string(),
                        v.description("SKU's specification values."),
                        v.metadata({ examples: ['Black'] }),
                      ),
                    }),
                  ),
                ),
                v.description(
                  'SKU specifications. This field is mandatory, but nullable if there is only one SKU.',
                ),
                v.metadata({
                  examples: [
                    [
                      { name: 'Color', value: 'Black' },
                      { name: 'Size', value: 'S' },
                    ],
                  ],
                }),
              ),
              weight: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('SKU weight.'),
                v.metadata({ examples: [300] }),
              ),
            }),
          ),
          v.description('SKUs of the product.'),
          v.metadata({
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
        ),
        slug: v.pipe(
          v.string(),
          v.description('Reference of the product in the URL of the store.'),
          v.metadata({ examples: ['/vtex-shirt'] }),
        ),
        specs: v.pipe(
          v.array(
            v.object({
              name: v.pipe(
                v.string(),
                v.description('Specification name.'),
                v.metadata({ examples: ['Color'] }),
              ),
              values: v.pipe(
                v.array(v.string()),
                v.description('Specification values.'),
                v.metadata({ examples: [['Black', 'White']] }),
              ),
            }),
          ),
          v.description('Specifications that will differentiate the possible product SKUs.'),
          v.metadata({
            examples: [
              [
                { name: 'Color', values: ['Black', 'White'] },
                { name: 'Size', values: ['S', 'M', 'L'] },
              ],
            ],
          }),
        ),
        status: v.pipe(
          v.string(),
          v.description('Status of the product. Its values can be `active` or `inactive`.'),
          v.metadata({ examples: ['active'] }),
        ),
        taxCode: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Product tax code.'),
            v.metadata({ examples: ['123'] }),
          ),
        ),
        transportModal: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Transport modal of the product.'),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        updatedAt: v.pipe(
          v.string(),
          v.description('Last date when the product was updated.'),
          v.metadata({ examples: ['2021-01-18T14:41:45.696488+00:00'] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCatalogSellerPortalProductsProductId: t.procedure
    .input(
      v.object({
        productId: v.pipe(v.string(), v.metadata({ examples: ['189371'] })),
        attributes: v.pipe(
          v.array(
            v.object({
              name: v.pipe(
                v.string(),
                v.description('Attribute name.'),
                v.metadata({ examples: ['Fabric'] }),
              ),
              value: v.pipe(
                v.string(),
                v.description('Attribute value.'),
                v.metadata({ examples: ['Cotton'] }),
              ),
            }),
          ),
          v.description(
            'Attributes of the product. Attributes are additional properties used to create site browsing filters.',
          ),
          v.metadata({
            examples: [
              [
                { name: 'Fabric', value: 'Cotton' },
                { name: 'Gender', value: 'Feminine' },
              ],
            ],
          }),
        ),
        brandId: v.pipe(
          v.string(),
          v.description("Product's Brand unique identifier number."),
          v.metadata({ examples: ['1'] }),
        ),
        categoryIds: v.pipe(
          v.array(v.string()),
          v.description(
            "Product's Categories unique identifier numbers. It can have multiples IDs for each Category and Subcategories.",
          ),
          v.metadata({ examples: [['732']] }),
        ),
        externalId: v.optional(
          v.pipe(
            v.string(),
            v.description('Product reference unique identifier number in the store.'),
            v.metadata({ examples: ['sandboxintegracao-310117347'] }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description("Product's unique identifier number."),
            v.metadata({ examples: ['189371'] }),
          ),
        ),
        images: v.pipe(
          v.array(
            v.object({
              alt: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Image alternative description.'),
                  v.metadata({ examples: ['imagem'] }),
                ),
              ),
              id: v.pipe(
                v.string(),
                v.description('Image ID.'),
                v.metadata({ examples: ['vtex_logo.jpg'] }),
              ),
              url: v.pipe(
                v.string(),
                v.description(
                  'Image URL, which must be in the following format: `https://{accountName}.vtexassets.com/assets/{path}`, saved using the [Catalog Images app](https://developers.vtex.com/vtex-developer-docs/docs/vtex-catalog-images).',
                ),
                v.metadata({
                  examples: [
                    'https://mystore.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                  ],
                }),
              ),
            }),
          ),
          v.description('Information of the images of the product.'),
          v.metadata({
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
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Product Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
          ),
          v.metadata({ examples: ['Camiseta VTEX 10'] }),
        ),
        origin: v.pipe(
          v.string(),
          v.description(
            'Origin account of the product. It is not possible to alter products where the origin is `marketplace`.',
          ),
          v.metadata({ examples: ['vtxleo7778'] }),
        ),
        skus: v.pipe(
          v.array(
            v.object({
              dimensions: v.pipe(
                v.object({
                  height: v.pipe(
                    v.number(),
                    v.description('SKU height.'),
                    v.metadata({ examples: [2.1] }),
                  ),
                  length: v.pipe(
                    v.number(),
                    v.description('SKU length.'),
                    v.metadata({ examples: [1.6] }),
                  ),
                  width: v.pipe(
                    v.number(),
                    v.description('SKU width.'),
                    v.metadata({ examples: [1.5] }),
                  ),
                }),
                v.description('SKU dimensions.'),
                v.metadata({ examples: [{ height: 2.1, length: 1.6, width: 1.5 }] }),
              ),
              ean: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Unique SKU identification code (barcode), composed of up to 13 numeric characters.',
                  ),
                  v.metadata({ examples: ['978-1909621862'] }),
                ),
              ),
              externalId: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "Unique reference code created to improve the store's organization. This is not a required field.",
                  ),
                  v.metadata({ examples: ['1909621862'] }),
                ),
              ),
              id: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'SKU unique identifier number. Do not include this field when adding a new SKU, only when editing existing SKUs.',
                  ),
                  v.metadata({ examples: ['182907'] }),
                ),
              ),
              images: v.pipe(
                v.array(v.any()),
                v.description("SKU's images IDs."),
                v.metadata({ examples: [['vtex_logo.jpg']] }),
              ),
              isActive: v.pipe(
                v.boolean(),
                v.description('Defines if the SKU is active (`true`) or inactive (`false`).'),
                v.metadata({ examples: [false] }),
              ),
              manufacturerCode: v.optional(
                v.pipe(
                  v.string(),
                  v.description('SKU reference code in the store.'),
                  v.metadata({ examples: ['1234567'] }),
                ),
              ),
              name: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'SKU Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
                  ),
                  v.metadata({ examples: ['VTEX Shirt Black Size S'] }),
                ),
              ),
              specs: v.pipe(
                v.nullable(
                  v.array(
                    v.object({
                      name: v.pipe(
                        v.string(),
                        v.description("SKU's specification name."),
                        v.metadata({ examples: ['Color'] }),
                      ),
                      value: v.pipe(
                        v.string(),
                        v.description("SKU's specification values."),
                        v.metadata({ examples: ['Black'] }),
                      ),
                    }),
                  ),
                ),
                v.description(
                  'SKU specifications. This field is mandatory, but nullable if there is only one SKU.',
                ),
                v.metadata({
                  examples: [
                    [
                      { name: 'Color', value: 'Black' },
                      { name: 'Size', value: 'S' },
                    ],
                  ],
                }),
              ),
              weight: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('SKU weight.'),
                v.metadata({ examples: [300] }),
              ),
            }),
          ),
          v.description('SKUs of the product.'),
          v.metadata({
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
        ),
        slug: v.pipe(
          v.string(),
          v.description('Reference of the product in the URL of the store.'),
          v.metadata({ examples: ['/vtex-shirt'] }),
        ),
        specs: v.pipe(
          v.array(
            v.object({
              name: v.pipe(
                v.string(),
                v.description('Specification name.'),
                v.metadata({ examples: ['Color'] }),
              ),
              values: v.pipe(
                v.array(v.string()),
                v.description('Specification values.'),
                v.metadata({ examples: [['Black', 'White']] }),
              ),
            }),
          ),
          v.description('Specifications that will differentiate the possible product SKUs.'),
          v.metadata({
            examples: [
              [
                { name: 'Color', values: ['Black', 'White'] },
                { name: 'Size', values: ['S', 'M', 'L'] },
              ],
            ],
          }),
        ),
        status: v.pipe(
          v.string(),
          v.description('Status of the product. Its values can be `active` or `inactive`.'),
          v.metadata({ examples: ['active'] }),
        ),
        taxCode: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Product tax code.'),
            v.metadata({ examples: ['123'] }),
          ),
        ),
        transportModal: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Transport modal of the product.'),
            v.metadata({ examples: ['1'] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSellerPortalProductsProductIdDescription: t.procedure
    .input(v.object({ productId: v.pipe(v.string(), v.metadata({ examples: ['189371'] })) }))
    .output(
      v.object({
        createdAt: v.pipe(
          v.string(),
          v.description('Date when the brand was created.'),
          v.metadata({ examples: ['2021-01-18T14:41:45.696488+00:00'] }),
        ),
        productId: v.pipe(
          v.string(),
          v.description("Product's unique identifier number."),
          v.metadata({ examples: ['61'] }),
        ),
        updatedAt: v.pipe(
          v.string(),
          v.description('Last date when the brand was updated.'),
          v.metadata({ examples: ['2021-01-18T14:41:45.696488+00:00'] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCatalogSellerPortalProductsProductIdDescription: t.procedure
    .input(
      v.object({
        productId: v.pipe(v.string(), v.metadata({ examples: ['71'] })),
        description: v.pipe(
          v.string(),
          v.description('Product description.'),
          v.metadata({ examples: ['White shirt.'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSellerPortalSkusSearch: t.procedure
    .input(
      v.partial(
        v.object({
          from: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
          to: v.pipe(v.string(), v.metadata({ examples: ['50'] })),
          id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          externalid: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.metadata({ examples: [123456789] }),
          ),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          _metadata: v.pipe(
            v.partial(
              v.object({
                from: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The first page of the interval of the SKU list.'),
                ),
                to: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The last page of the interval of the SKU list.'),
                ),
                total: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Total of SKUs on the list.'),
                ),
              }),
            ),
            v.description('Information about the organization and exhibition of the SKU list.'),
          ),
          data: v.pipe(
            v.array(
              v.partial(
                v.object({
                  externalId: v.pipe(
                    v.string(),
                    v.description(
                      'Unique identifier number of the association of the SKU with a Franchise Account.',
                    ),
                  ),
                  id: v.pipe(v.string(), v.description('SKU unique identifier number.')),
                  productId: v.pipe(v.string(), v.description('Product unique identifier number.')),
                }),
              ),
            ),
            v.description('List with information about the SKU.'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSellerPortalSkusIds: t.procedure
    .input(
      v.partial(
        v.object({
          from: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
          to: v.pipe(v.string(), v.metadata({ examples: ['50'] })),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          _metadata: v.pipe(
            v.partial(
              v.object({
                from: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The first page of the interval of the SKU list.'),
                ),
                to: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The last page of the interval of the SKU list.'),
                ),
                total: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Total of SKUs on the list.'),
                ),
              }),
            ),
            v.description('Information about the organization and exhibition of the SKU list.'),
          ),
          data: v.pipe(
            v.array(v.pipe(v.string(), v.description('SKU unique identifier number.'))),
            v.description('List with information about the SKU.'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
