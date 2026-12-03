import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiCatalogSystemPubFacetsCategoryCategoryId: t.procedure
    .input(
      v.object({
        categoryId: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        _from: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1'] }))),
        _to: v.optional(v.pipe(v.string(), v.metadata({ examples: ['50'] }))),
      }),
    )
    .output(
      v.array(
        v.pipe(
          v.object({
            Id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description("Category's facet ID."),
              v.metadata({ examples: [45] }),
            ),
            Name: v.pipe(
              v.string(),
              v.description("Category's facet name."),
              v.metadata({ examples: ['Tamanho Global'] }),
            ),
          }),
          v.description("Object with name and ID of the category's facet."),
          v.metadata({ examples: [{ Id: 45, Name: 'Tamanho Global' }] }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPubFacetsSearchTerm: t.procedure
    .input(
      v.object({
        map: v.pipe(v.string(), v.metadata({ examples: ['c'] })),
        term: v.pipe(v.string(), v.metadata({ examples: ['2'] })),
        _from: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1'] }))),
        _to: v.optional(v.pipe(v.string(), v.metadata({ examples: ['50'] }))),
      }),
    )
    .output(
      v.object({
        Brands: v.pipe(
          v.array(
            v.pipe(
              v.object({
                Link: v.pipe(
                  v.string(),
                  v.description('Link of the facet.'),
                  v.metadata({ examples: ['/1/1234600/1/Merch-XP?map=c,c,b,b'] }),
                ),
                LinkEncoded: v.pipe(
                  v.string(),
                  v.description('Enconded link of the facet.'),
                  v.metadata({ examples: ['/1/1234600/1/Merch-XP?map=c,c,b,b'] }),
                ),
                Map: v.pipe(
                  v.string(),
                  v.description('Mapping of the facet.'),
                  v.metadata({ examples: ['b'] }),
                ),
                Name: v.pipe(
                  v.string(),
                  v.description('Brand name.'),
                  v.metadata({ examples: ['Merch XP'] }),
                ),
                Position: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.description('Position of the facet.'),
                  v.metadata({ examples: [1] }),
                ),
                Quantity: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Quantity of facets.'),
                  v.metadata({ examples: [2] }),
                ),
                Value: v.pipe(
                  v.string(),
                  v.description('Value of the facet.'),
                  v.metadata({ examples: ['Merch-XP'] }),
                ),
              }),
              v.metadata({
                examples: [
                  {
                    Link: '/1/1234600/1/Merch-XP?map=c,c,b,b',
                    LinkEncoded: '/1/1234600/1/Merch-XP?map=c,c,b,b',
                    Map: 'b',
                    Name: 'Merch XP',
                    Position: null,
                    Quantity: 2,
                    Value: 'Merch-XP',
                  },
                ],
              }),
            ),
          ),
          v.description('Array of general information about the brands.'),
          v.metadata({
            examples: [
              [
                {
                  Link: '/1/1234600/1/Merch-XP?map=c,c,b,b',
                  LinkEncoded: '/1/1234600/1/Merch-XP?map=c,c,b,b',
                  Map: 'b',
                  Name: 'Merch XP',
                  Position: null,
                  Quantity: 2,
                  Value: 'Merch-XP',
                },
                {
                  Link: '/1/1234600/1/Ze?map=c,c,b,b',
                  LinkEncoded: '/1/1234600/1/Ze?map=c,c,b,b',
                  Map: 'b',
                  Name: 'Zé',
                  Position: null,
                  Quantity: 2,
                  Value: 'Ze',
                },
              ],
            ],
          }),
        ),
        CategoriesTrees: v.pipe(
          v.array(
            v.pipe(
              v.object({
                Children: v.pipe(
                  v.array(
                    v.pipe(
                      v.object({
                        Children: v.pipe(
                          v.array(v.any()),
                          v.description('Category children.'),
                          v.metadata({ examples: [[]] }),
                        ),
                        Id: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Category ID.'),
                          v.metadata({ examples: [1] }),
                        ),
                        Link: v.pipe(
                          v.string(),
                          v.description('Link of the facet.'),
                          v.metadata({ examples: ['/Beers-Beers-Mesmo/1?map=c,b'] }),
                        ),
                        LinkEncoded: v.pipe(
                          v.string(),
                          v.description('Encoded link of the facet.'),
                          v.metadata({ examples: ['/Beers-Beers-Mesmo/1?map=c,b'] }),
                        ),
                        Map: v.pipe(
                          v.string(),
                          v.description('Mapping of the facet.'),
                          v.metadata({ examples: ['c'] }),
                        ),
                        Name: v.pipe(
                          v.string(),
                          v.description('Category name.'),
                          v.metadata({ examples: ['Beers Beers Mesmo'] }),
                        ),
                        Position: v.pipe(
                          v.nullable(v.pipe(v.number(), v.integer())),
                          v.description('Position of the facet.'),
                          v.metadata({ examples: [1] }),
                        ),
                        Quantity: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Quantity of the facets.'),
                          v.metadata({ examples: [4] }),
                        ),
                        Value: v.pipe(
                          v.string(),
                          v.description('Value of the facet.'),
                          v.metadata({ examples: ['Beers-Beers-Mesmo'] }),
                        ),
                      }),
                      v.metadata({
                        examples: [
                          {
                            Children: [],
                            Id: 2,
                            Link: '/Beers-Beers-Mesmo/Lager-Beers/1?map=c,c,b',
                            LinkEncoded: '/Beers-Beers-Mesmo/Lager-Beers/1?map=c,c,b',
                            Map: 'c',
                            Name: 'Lager Beers',
                            Position: null,
                            Quantity: 1,
                            Value: 'Lager-Beers',
                          },
                        ],
                      }),
                    ),
                  ),
                  v.description('Category children.'),
                  v.metadata({
                    examples: [
                      [
                        {
                          Children: [],
                          Id: 2,
                          Link: '/Beers-Beers-Mesmo/Lager-Beers/1?map=c,c,b',
                          LinkEncoded: '/Beers-Beers-Mesmo/Lager-Beers/1?map=c,c,b',
                          Map: 'c',
                          Name: 'Lager Beers',
                          Position: null,
                          Quantity: 1,
                          Value: 'Lager-Beers',
                        },
                      ],
                    ],
                  }),
                ),
                Id: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Category ID.'),
                  v.metadata({ examples: [1] }),
                ),
                Link: v.pipe(
                  v.string(),
                  v.description('Link of the facet.'),
                  v.metadata({ examples: ['/Beers-Beers-Mesmo/1?map=c,b'] }),
                ),
                LinkEncoded: v.pipe(
                  v.string(),
                  v.description('Encoded link of the facet.'),
                  v.metadata({ examples: ['/Beers-Beers-Mesmo/1?map=c,b'] }),
                ),
                Map: v.pipe(
                  v.string(),
                  v.description('Mapping of the facet.'),
                  v.metadata({ examples: ['c'] }),
                ),
                Name: v.pipe(
                  v.string(),
                  v.description('Category name.'),
                  v.metadata({ examples: ['Beers Beers Mesmo'] }),
                ),
                Position: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.description('Position of the facet.'),
                  v.metadata({ examples: [1] }),
                ),
                Quantity: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Quantity of the facets.'),
                  v.metadata({ examples: [4] }),
                ),
                Value: v.pipe(
                  v.string(),
                  v.description('Value of the facet.'),
                  v.metadata({ examples: ['Beers-Beers-Mesmo'] }),
                ),
              }),
              v.metadata({
                examples: [
                  {
                    Children: [
                      {
                        Children: [],
                        Id: 2,
                        Link: '/Beers-Beers-Mesmo/Lager-Beers/1?map=c,c,b',
                        LinkEncoded: '/Beers-Beers-Mesmo/Lager-Beers/1?map=c,c,b',
                        Map: 'c',
                        Name: 'Lager Beers',
                        Position: null,
                        Quantity: 1,
                        Value: 'Lager-Beers',
                      },
                    ],
                    Id: 1,
                    Link: '/Beers-Beers-Mesmo/1?map=c,b',
                    LinkEncoded: '/Beers-Beers-Mesmo/1?map=c,b',
                    Map: 'c',
                    Name: 'Beers Beers Mesmo',
                    Position: null,
                    Quantity: 4,
                    Value: 'Beers-Beers-Mesmo',
                  },
                ],
              }),
            ),
          ),
          v.description('Array of the category tree.'),
          v.metadata({
            examples: [
              [
                {
                  Children: [
                    {
                      Children: [],
                      Id: 2,
                      Link: '/Beers-Beers-Mesmo/Lager-Beers/1?map=c,c,b',
                      LinkEncoded: '/Beers-Beers-Mesmo/Lager-Beers/1?map=c,c,b',
                      Map: 'c',
                      Name: 'Lager Beers',
                      Position: null,
                      Quantity: 1,
                      Value: 'Lager-Beers',
                    },
                  ],
                  Id: 1,
                  Link: '/Beers-Beers-Mesmo/1?map=c,b',
                  LinkEncoded: '/Beers-Beers-Mesmo/1?map=c,b',
                  Map: 'c',
                  Name: 'Beers Beers Mesmo',
                  Position: null,
                  Quantity: 4,
                  Value: 'Beers-Beers-Mesmo',
                },
                {
                  Children: [],
                  Id: 1234571,
                  Link: '/Jogos/1?map=c,b',
                  LinkEncoded: '/Jogos/1?map=c,b',
                  Map: 'c',
                  Name: 'Jogos',
                  Position: null,
                  Quantity: 2,
                  Value: 'Jogos',
                },
              ],
            ],
          }),
        ),
        Departments: v.pipe(
          v.array(
            v.pipe(
              v.object({
                Link: v.pipe(
                  v.string(),
                  v.description('Link of the facet.'),
                  v.metadata({ examples: ['/Beers-Beers-Mesmo/1?map=c,b'] }),
                ),
                LinkEncoded: v.pipe(
                  v.string(),
                  v.description('Encoded link of the facet.'),
                  v.metadata({ examples: ['/Beers-Beers-Mesmo/1?map=c,b'] }),
                ),
                Map: v.pipe(
                  v.string(),
                  v.description('Mapping of the facet.'),
                  v.metadata({ examples: ['c'] }),
                ),
                Name: v.pipe(
                  v.string(),
                  v.description('Category name.'),
                  v.metadata({ examples: ['Beers Beers Mesmo'] }),
                ),
                Position: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.description('Position of the facets.'),
                  v.metadata({ examples: [1] }),
                ),
                Quantity: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Quantity of facets.'),
                  v.metadata({ examples: [2] }),
                ),
                Value: v.pipe(
                  v.string(),
                  v.description('Value of the facet.'),
                  v.metadata({ examples: ['Beers-Beers-Mesmo'] }),
                ),
              }),
              v.metadata({
                examples: [
                  {
                    Link: '/Beers-Beers-Mesmo/1?map=c,b',
                    LinkEncoded: '/Beers-Beers-Mesmo/1?map=c,b',
                    Map: 'c',
                    Name: 'Beers Beers Mesmo',
                    Position: null,
                    Quantity: 2,
                    Value: 'Beers-Beers-Mesmo',
                  },
                ],
              }),
            ),
          ),
          v.description('Array of general information about the categories.'),
          v.metadata({
            examples: [
              [
                {
                  Link: '/Beers-Beers-Mesmo/1?map=c,b',
                  LinkEncoded: '/Beers-Beers-Mesmo/1?map=c,b',
                  Map: 'c',
                  Name: 'Beers Beers Mesmo',
                  Position: null,
                  Quantity: 2,
                  Value: 'Beers-Beers-Mesmo',
                },
                {
                  Link: '/Merch-Integration-Category-||/1?map=c,b',
                  LinkEncoded: '/Merch-Integration-Category-%7C%7C/1?map=c,b',
                  Map: 'c',
                  Name: 'Merch Integration Category ||',
                  Position: null,
                  Quantity: 2,
                  Value: 'Merch-Integration-Category-||',
                },
              ],
            ],
          }),
        ),
        PriceRanges: v.pipe(
          v.array(v.any()),
          v.description('Array with general information of the price ranges.'),
          v.metadata({ examples: [[]] }),
        ),
        SpecificationFilters: v.pipe(
          v.object({}),
          v.description('Object with general information of specifications.'),
          v.metadata({ examples: [{}] }),
        ),
        Summary: v.pipe(
          v.object({
            Brands: v.pipe(
              v.object({
                DisplayedItems: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Quantity of displayed items.'),
                  v.metadata({ examples: [10] }),
                ),
                TotalItems: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Quantity of total items.'),
                  v.metadata({ examples: [10] }),
                ),
              }),
              v.description("Brands' quantity of displayed and total items."),
              v.metadata({ examples: [{ DisplayedItems: 10, TotalItems: 10 }] }),
            ),
            CategoriesTrees: v.pipe(
              v.object({
                DisplayedItems: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Quantity of displayed items.'),
                  v.metadata({ examples: [13] }),
                ),
                TotalItems: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Quantity of total items.'),
                  v.metadata({ examples: [13] }),
                ),
              }),
              v.description("Category tree's quantity of displayed and total items."),
              v.metadata({ examples: [{ DisplayedItems: 13, TotalItems: 13 }] }),
            ),
            Departments: v.pipe(
              v.object({
                DisplayedItems: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Quantity of displayed items.'),
                  v.metadata({ examples: [8] }),
                ),
                TotalItems: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Quantity of total items.'),
                  v.metadata({ examples: [8] }),
                ),
              }),
              v.description("Departments' quantity of displayed and total items."),
              v.metadata({ examples: [{ DisplayedItems: 8, TotalItems: 8 }] }),
            ),
            PriceRanges: v.pipe(
              v.object({
                DisplayedItems: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Quantity of displayed items.'),
                  v.metadata({ examples: [0] }),
                ),
                TotalItems: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Quantity of total items.'),
                  v.metadata({ examples: [0] }),
                ),
              }),
              v.description("Price ranges' quantity of displayed and total items."),
              v.metadata({ examples: [{ DisplayedItems: 0, TotalItems: 0 }] }),
            ),
            SpecificationFilters: v.pipe(
              v.object({}),
              v.description("Specification filters' quantity of displayed and total items."),
              v.metadata({ examples: [{}] }),
            ),
          }),
          v.description('Summary of the facets.'),
          v.metadata({
            examples: [
              {
                Brands: { DisplayedItems: 10, TotalItems: 10 },
                CategoriesTrees: { DisplayedItems: 13, TotalItems: 13 },
                Departments: { DisplayedItems: 8, TotalItems: 8 },
                PriceRanges: { DisplayedItems: 0, TotalItems: 0 },
                SpecificationFilters: {},
              },
            ],
          }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPubProductsCrosssellingAccessoriesProductId: t.procedure
    .input(
      v.object({
        productId: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPubProductsCrosssellingShowtogetherProductId: t.procedure
    .input(
      v.object({
        productId: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPubProductsCrosssellingSimilarsProductId: t.procedure
    .input(
      v.object({
        productId: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPubProductsCrosssellingSuggestionsProductId: t.procedure
    .input(
      v.object({
        productId: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPubProductsCrosssellingWhoboughtalsoboughtProductId: t.procedure
    .input(v.object({ productId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }))
    .output(
      v.array(
        v.pipe(
          v.looseObject({
            allSpecifications: v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.description('Product specification.'),
                  v.metadata({ examples: ['Percentual'] }),
                ),
              ),
              v.description("Array of the product's specifications."),
              v.metadata({ examples: [['Percentuals', 'Percentual']] }),
            ),
            allSpecificationsGroups: v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.description('Product specification group'),
                  v.metadata({ examples: ['Teste da Api2'] }),
                ),
              ),
              v.description("Array of the product's specifications groups."),
              v.metadata({ examples: [['Total', 'Teste da Api2']] }),
            ),
            brand: v.pipe(
              v.string(),
              v.description('Brand name.'),
              v.metadata({ examples: ['Hoegaarden'] }),
            ),
            brandId: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Product brand ID.'),
              v.metadata({ examples: [2000004] }),
            ),
            brandImageUrl: v.pipe(
              v.string(),
              v.description("Product's brand image URL."),
              v.metadata({
                examples: ['https://merch.vteximg.com.br/arquivos/ids/155532/hoegardden-logo.jpg'],
              }),
            ),
            categories: v.pipe(
              v.array(v.any()),
              v.description("Array of the product's categories URLs."),
              v.metadata({ examples: [['/Beers Beers Mesmo/']] }),
            ),
            categoriesIds: v.pipe(
              v.array(v.any()),
              v.description("Array of the product's categories IDs."),
              v.metadata({ examples: [['/1/']] }),
            ),
            categoryId: v.pipe(
              v.string(),
              v.description('Product category ID.'),
              v.metadata({ examples: ['1'] }),
            ),
            clusterHighlights: v.pipe(
              v.object({}),
              v.description('Cluster highlight ID and name.'),
              v.metadata({ examples: [{ '138': 'teste2' }] }),
            ),
            description: v.pipe(
              v.nullable(v.string()),
              v.description(
                'Description of the main information related to the product. A simple and easy to understand summary for the customer.',
              ),
              v.metadata({ examples: ['Description example'] }),
            ),
            items: v.pipe(
              v.array(
                v.pipe(
                  v.object({
                    Videos: v.pipe(
                      v.array(v.any()),
                      v.description('Videos.'),
                      v.metadata({ examples: [[]] }),
                    ),
                    complementName: v.pipe(
                      v.string(),
                      v.description('SKU complement name.'),
                      v.metadata({ examples: ['Complement name'] }),
                    ),
                    ean: v.pipe(
                      v.string(),
                      v.description(
                        'SKU unique identification code (barcode), accepts up to 13 numerical characters.',
                      ),
                      v.metadata({ examples: ['12345567'] }),
                    ),
                    estimatedDateArrival: v.pipe(
                      v.nullable(v.string()),
                      v.description('Estimated date arrival.'),
                      v.metadata({ examples: [''] }),
                    ),
                    images: v.pipe(
                      v.array(
                        v.pipe(
                          v.object({
                            imageId: v.pipe(
                              v.string(),
                              v.description('Image ID.'),
                              v.metadata({ examples: ['155489'] }),
                            ),
                            imageLabel: v.pipe(
                              v.string(),
                              v.description('Image label.'),
                              v.metadata({ examples: ['Label test'] }),
                            ),
                            imageLastModified: v.pipe(
                              v.string(),
                              v.description('Date and time of the last update of the image.'),
                              v.metadata({ examples: ['2020-10-07T12:49:27.5800000Z'] }),
                            ),
                            imageTag: v.pipe(
                              v.string(),
                              v.description('Image tag.'),
                              v.metadata({
                                examples: [
                                  '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                                ],
                              }),
                            ),
                            imageText: v.pipe(
                              v.nullable(v.string()),
                              v.description('Image text.'),
                              v.metadata({ examples: ['hoegaarden-kit'] }),
                            ),
                            imageUrl: v.pipe(
                              v.string(),
                              v.description('Image URL.'),
                              v.metadata({
                                examples: [
                                  'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                                ],
                              }),
                            ),
                          }),
                          v.metadata({
                            examples: [
                              {
                                imageId: '155489',
                                imageLabel: '',
                                imageLastModified: '2020-10-07T12:49:27.5800000Z',
                                imageTag:
                                  '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                                imageText: 'hoegaarden-kit',
                                imageUrl:
                                  'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                              },
                            ],
                          }),
                        ),
                      ),
                      v.description('Array of information about the SKU image.'),
                      v.metadata({
                        examples: [
                          [
                            {
                              imageId: '155489',
                              imageLabel: '',
                              imageLastModified: '2020-10-07T12:49:27.5800000Z',
                              imageTag:
                                '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                              imageText: 'hoegaarden-kit',
                              imageUrl:
                                'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                            },
                          ],
                        ],
                      }),
                    ),
                    isKit: v.pipe(
                      v.boolean(),
                      v.description('If the SKU is part of a kit.'),
                      v.metadata({ examples: [true] }),
                    ),
                    itemId: v.pipe(
                      v.string(),
                      v.description('SKU ID.'),
                      v.metadata({ examples: ['310118469'] }),
                    ),
                    kitItems: v.pipe(
                      v.array(
                        v.pipe(
                          v.object({
                            amount: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Amount of the SKU component in the kit.'),
                              v.metadata({ examples: [6] }),
                            ),
                            itemId: v.pipe(
                              v.string(),
                              v.description('SKU kit component ID.'),
                              v.metadata({ examples: ['310118466'] }),
                            ),
                          }),
                          v.metadata({ examples: [{ amount: 6, itemId: '310118466' }] }),
                        ),
                      ),
                      v.description('Array with information of SKUs components from a Kit.'),
                      v.metadata({ examples: [[{ amount: 6, itemId: '310118466' }]] }),
                    ),
                    measurementUnit: v.pipe(
                      v.string(),
                      v.description(
                        "Used only in cases when you need to convert the unit of measure for sale. In common cases, use 'un'.",
                      ),
                      v.metadata({ examples: ['un'] }),
                    ),
                    modalType: v.pipe(
                      v.nullable(v.string()),
                      v.description('Modal Type.'),
                      v.metadata({ examples: ['Modal Type test'] }),
                    ),
                    name: v.pipe(
                      v.string(),
                      v.description('SKU name.'),
                      v.metadata({ examples: ['Kit com 6'] }),
                    ),
                    nameComplete: v.pipe(
                      v.string(),
                      v.description('SKU complete name.'),
                      v.metadata({ examples: ['Kit de Hoegaarden Kit com 6'] }),
                    ),
                    referenceId: v.pipe(
                      v.array(
                        v.pipe(
                          v.object({
                            Key: v.pipe(
                              v.string(),
                              v.description('Reference Code.'),
                              v.metadata({ examples: ['RefId'] }),
                            ),
                            Value: v.pipe(
                              v.string(),
                              v.description(
                                'Unique reference code used internally for organizational purposes.',
                              ),
                              v.metadata({ examples: ['000806'] }),
                            ),
                          }),
                          v.metadata({ examples: [{ Key: 'RefId', Value: '000806' }] }),
                        ),
                      ),
                      v.description('Reference code ID.'),
                      v.metadata({ examples: [[{ Key: 'RefId', Value: '000806' }]] }),
                    ),
                    sellers: v.pipe(
                      v.array(
                        v.pipe(
                          v.object({
                            addToCartLink: v.pipe(
                              v.string(),
                              v.description('URL to add the product to the cart.'),
                              v.metadata({
                                examples: [
                                  'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                                ],
                              }),
                            ),
                            commertialOffer: v.pipe(
                              v.object({
                                AvailableQuantity: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Use the `IsAvailable` field instead.'),
                                  v.metadata({ examples: [16] }),
                                ),
                                BuyTogether: v.pipe(
                                  v.array(v.any()),
                                  v.description(
                                    'Array of other products that can be bought together with the product in question.',
                                  ),
                                  v.metadata({ examples: [[]] }),
                                ),
                                CacheVersionUsedToCallCheckout: v.pipe(
                                  v.string(),
                                  v.description('Cache version used to call checkout.'),
                                  v.metadata({ examples: ['95EF7E5476DF276E679167A399FE3103_'] }),
                                ),
                                DeliverySlaSamples: v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.object({
                                        DeliverySlaPerTypes: v.pipe(
                                          v.array(v.any()),
                                          v.description('Delivery SLA per types.'),
                                          v.metadata({ examples: [[]] }),
                                        ),
                                        Region: v.pipe(
                                          v.nullable(v.string()),
                                          v.description('Region.'),
                                          v.metadata({ examples: [null] }),
                                        ),
                                      }),
                                      v.metadata({
                                        examples: [{ DeliverySlaPerTypes: [], Region: null }],
                                      }),
                                    ),
                                  ),
                                  v.description('Delivery SLA samples.'),
                                  v.metadata({
                                    examples: [[{ DeliverySlaPerTypes: [], Region: null }]],
                                  }),
                                ),
                                DeliverySlaSamplesPerRegion: v.pipe(
                                  v.partial(
                                    v.object({
                                      '0': v.pipe(
                                        v.object({
                                          DeliverySlaPerTypes: v.pipe(
                                            v.array(v.any()),
                                            v.description('Delivery SLA per types.'),
                                            v.metadata({ examples: [[]] }),
                                          ),
                                          Region: v.pipe(
                                            v.nullable(v.string()),
                                            v.description('Region.'),
                                            v.metadata({ examples: [''] }),
                                          ),
                                        }),
                                        v.description('Delivery SLA ID.'),
                                        v.metadata({
                                          examples: [{ DeliverySlaPerTypes: [], Region: null }],
                                        }),
                                      ),
                                    }),
                                  ),
                                  v.description('Delivery SLA samples per region.'),
                                  v.metadata({
                                    examples: [
                                      { '0': { DeliverySlaPerTypes: [], Region: 'null' } },
                                    ],
                                  }),
                                ),
                                DiscountHighLight: v.pipe(
                                  v.array(v.any()),
                                  v.description('Discount hightlight.'),
                                  v.metadata({ examples: [[]] }),
                                ),
                                GetInfoErrorMessage: v.pipe(
                                  v.nullable(v.string()),
                                  v.description('Get info error message.'),
                                  v.metadata({ examples: [null] }),
                                ),
                                GiftSkuIds: v.pipe(
                                  v.array(v.any()),
                                  v.description('Array of SKU gifts IDs.'),
                                  v.metadata({ examples: [[]] }),
                                ),
                                Installments: v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.object({
                                        InterestRate: v.pipe(
                                          v.number(),
                                          v.description('Interest rate of the installment.'),
                                          v.metadata({ examples: [0] }),
                                        ),
                                        Name: v.pipe(
                                          v.string(),
                                          v.description('Name of the installment.'),
                                          v.metadata({ examples: ['Visa à vista'] }),
                                        ),
                                        NumberOfInstallments: v.pipe(
                                          v.pipe(v.number(), v.integer()),
                                          v.description('Number of the installment.'),
                                          v.metadata({ examples: [1] }),
                                        ),
                                        PaymentSystemGroupName: v.pipe(
                                          v.string(),
                                          v.description(
                                            'Payment system group name of the installment.',
                                          ),
                                          v.metadata({ examples: ['creditCardPaymentGroup'] }),
                                        ),
                                        PaymentSystemName: v.pipe(
                                          v.string(),
                                          v.description('Payment system name of the installment.'),
                                          v.metadata({ examples: ['Visa'] }),
                                        ),
                                        TotalValuePlusInterestRate: v.pipe(
                                          v.number(),
                                          v.description(
                                            'Total value plus interest rate of the installment.',
                                          ),
                                          v.metadata({ examples: [42] }),
                                        ),
                                        Value: v.pipe(
                                          v.number(),
                                          v.description('Value of the installment.'),
                                          v.metadata({ examples: [42] }),
                                        ),
                                      }),
                                      v.metadata({
                                        examples: [
                                          {
                                            InterestRate: 0,
                                            Name: 'Visa à vista',
                                            NumberOfInstallments: 1,
                                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                                            PaymentSystemName: 'Visa',
                                            TotalValuePlusInterestRate: 42,
                                            Value: 42,
                                          },
                                        ],
                                      }),
                                    ),
                                  ),
                                  v.description('Installments options.'),
                                  v.metadata({
                                    examples: [
                                      [
                                        {
                                          InterestRate: 0,
                                          Name: 'Visa à vista',
                                          NumberOfInstallments: 1,
                                          PaymentSystemGroupName: 'creditCardPaymentGroup',
                                          PaymentSystemName: 'Visa',
                                          TotalValuePlusInterestRate: 42,
                                          Value: 42,
                                        },
                                        {
                                          InterestRate: 0,
                                          Name: 'Visa 2 vezes sem juros',
                                          NumberOfInstallments: 2,
                                          PaymentSystemGroupName: 'creditCardPaymentGroup',
                                          PaymentSystemName: 'Visa',
                                          TotalValuePlusInterestRate: 42,
                                          Value: 21,
                                        },
                                      ],
                                    ],
                                  }),
                                ),
                                IsAvailable: v.pipe(
                                  v.boolean(),
                                  v.description('If the product is available or not.'),
                                  v.metadata({ examples: [true] }),
                                ),
                                ItemMetadataAttachment: v.pipe(
                                  v.array(v.any()),
                                  v.description('Item metadata attachment.'),
                                  v.metadata({ examples: [[]] }),
                                ),
                                ListPrice: v.pipe(
                                  v.number(),
                                  v.description('List price of the product.'),
                                  v.metadata({ examples: [42] }),
                                ),
                                PaymentOptions: v.pipe(
                                  v.object({
                                    availableAccounts: v.pipe(
                                      v.array(v.any()),
                                      v.description('Available accounts.'),
                                      v.metadata({ examples: [[]] }),
                                    ),
                                    availableTokens: v.pipe(
                                      v.array(v.any()),
                                      v.description('Available tokens.'),
                                      v.metadata({ examples: [[]] }),
                                    ),
                                    giftCardMessages: v.pipe(
                                      v.array(v.any()),
                                      v.description('GiftCardMessages.'),
                                      v.metadata({ examples: [[]] }),
                                    ),
                                    giftCards: v.pipe(
                                      v.array(v.any()),
                                      v.description('GiftCards.'),
                                      v.metadata({ examples: [[]] }),
                                    ),
                                    installmentOptions: v.pipe(
                                      v.array(
                                        v.pipe(
                                          v.object({
                                            bin: v.pipe(
                                              v.nullable(v.string()),
                                              v.description('Bin.'),
                                              v.metadata({ examples: [null] }),
                                            ),
                                            installments: v.pipe(
                                              v.array(
                                                v.pipe(
                                                  v.object({
                                                    count: v.pipe(
                                                      v.pipe(v.number(), v.integer()),
                                                      v.description('Count.'),
                                                      v.metadata({ examples: [1] }),
                                                    ),
                                                    hasInterestRate: v.pipe(
                                                      v.boolean(),
                                                      v.description('Has interest rate.'),
                                                      v.metadata({ examples: [false] }),
                                                    ),
                                                    interestRate: v.pipe(
                                                      v.pipe(v.number(), v.integer()),
                                                      v.description('Interest rate.'),
                                                      v.metadata({ examples: [0] }),
                                                    ),
                                                    sellerMerchantInstallments: v.pipe(
                                                      v.array(
                                                        v.pipe(
                                                          v.object({
                                                            count: v.pipe(
                                                              v.pipe(v.number(), v.integer()),
                                                              v.description('Count.'),
                                                              v.metadata({ examples: [1] }),
                                                            ),
                                                            hasInterestRate: v.pipe(
                                                              v.boolean(),
                                                              v.description('Has interest rate.'),
                                                              v.metadata({ examples: [false] }),
                                                            ),
                                                            id: v.pipe(
                                                              v.string(),
                                                              v.description('ID.'),
                                                              v.metadata({ examples: ['MERCH'] }),
                                                            ),
                                                            interestRate: v.pipe(
                                                              v.pipe(v.number(), v.integer()),
                                                              v.description('Interest rate.'),
                                                              v.metadata({ examples: [0] }),
                                                            ),
                                                            total: v.pipe(
                                                              v.pipe(v.number(), v.integer()),
                                                              v.description('Total.'),
                                                              v.metadata({ examples: [4200] }),
                                                            ),
                                                            value: v.pipe(
                                                              v.pipe(v.number(), v.integer()),
                                                              v.description('Value.'),
                                                              v.metadata({ examples: [4200] }),
                                                            ),
                                                          }),
                                                          v.metadata({
                                                            examples: [
                                                              {
                                                                count: 1,
                                                                hasInterestRate: false,
                                                                id: 'MERCH',
                                                                interestRate: 0,
                                                                total: 4200,
                                                                value: 4200,
                                                              },
                                                            ],
                                                          }),
                                                        ),
                                                      ),
                                                      v.description(
                                                        'Seller merchant installments.',
                                                      ),
                                                      v.metadata({
                                                        examples: [
                                                          [
                                                            {
                                                              count: 1,
                                                              hasInterestRate: false,
                                                              id: 'MERCH',
                                                              interestRate: 0,
                                                              total: 4200,
                                                              value: 4200,
                                                            },
                                                          ],
                                                        ],
                                                      }),
                                                    ),
                                                    total: v.pipe(
                                                      v.pipe(v.number(), v.integer()),
                                                      v.description('Total.'),
                                                      v.metadata({ examples: [4200] }),
                                                    ),
                                                    value: v.pipe(
                                                      v.pipe(v.number(), v.integer()),
                                                      v.description('Value.'),
                                                      v.metadata({ examples: [4200] }),
                                                    ),
                                                  }),
                                                  v.metadata({
                                                    examples: [
                                                      {
                                                        count: 1,
                                                        hasInterestRate: false,
                                                        interestRate: 0,
                                                        sellerMerchantInstallments: [
                                                          {
                                                            count: 1,
                                                            hasInterestRate: false,
                                                            id: 'MERCH',
                                                            interestRate: 0,
                                                            total: 4200,
                                                            value: 4200,
                                                          },
                                                        ],
                                                        total: 4200,
                                                        value: 4200,
                                                      },
                                                    ],
                                                  }),
                                                ),
                                              ),
                                              v.description('Installments.'),
                                              v.metadata({
                                                examples: [
                                                  [
                                                    {
                                                      count: 1,
                                                      hasInterestRate: false,
                                                      interestRate: 0,
                                                      sellerMerchantInstallments: [
                                                        {
                                                          count: 1,
                                                          hasInterestRate: false,
                                                          id: 'MERCH',
                                                          interestRate: 0,
                                                          total: 4200,
                                                          value: 4200,
                                                        },
                                                      ],
                                                      total: 4200,
                                                      value: 4200,
                                                    },
                                                    {
                                                      count: 2,
                                                      hasInterestRate: false,
                                                      interestRate: 0,
                                                      sellerMerchantInstallments: [
                                                        {
                                                          count: 2,
                                                          hasInterestRate: false,
                                                          id: 'MERCH',
                                                          interestRate: 0,
                                                          total: 4200,
                                                          value: 2100,
                                                        },
                                                      ],
                                                      total: 4200,
                                                      value: 2100,
                                                    },
                                                  ],
                                                ],
                                              }),
                                            ),
                                            paymentGroupName: v.pipe(
                                              v.string(),
                                              v.description('Payment group name.'),
                                              v.metadata({ examples: ['creditCardPaymentGroup'] }),
                                            ),
                                            paymentName: v.pipe(
                                              v.string(),
                                              v.description('Payment name.'),
                                              v.metadata({ examples: ['Visa'] }),
                                            ),
                                            paymentSystem: v.pipe(
                                              v.string(),
                                              v.description('Payment system.'),
                                              v.metadata({ examples: ['2'] }),
                                            ),
                                            value: v.pipe(
                                              v.pipe(v.number(), v.integer()),
                                              v.description('Value.'),
                                              v.metadata({ examples: [4200] }),
                                            ),
                                          }),
                                          v.metadata({
                                            examples: [
                                              {
                                                bin: null,
                                                installments: [
                                                  {
                                                    count: 1,
                                                    hasInterestRate: false,
                                                    interestRate: 0,
                                                    sellerMerchantInstallments: [
                                                      {
                                                        count: 1,
                                                        hasInterestRate: false,
                                                        id: 'MERCH',
                                                        interestRate: 0,
                                                        total: 4200,
                                                        value: 4200,
                                                      },
                                                    ],
                                                    total: 4200,
                                                    value: 4200,
                                                  },
                                                  {
                                                    count: 2,
                                                    hasInterestRate: false,
                                                    interestRate: 0,
                                                    sellerMerchantInstallments: [
                                                      {
                                                        count: 2,
                                                        hasInterestRate: false,
                                                        id: 'MERCH',
                                                        interestRate: 0,
                                                        total: 4200,
                                                        value: 2100,
                                                      },
                                                    ],
                                                    total: 4200,
                                                    value: 2100,
                                                  },
                                                  {
                                                    count: 3,
                                                    hasInterestRate: false,
                                                    interestRate: 0,
                                                    sellerMerchantInstallments: [
                                                      {
                                                        count: 3,
                                                        hasInterestRate: false,
                                                        id: 'MERCH',
                                                        interestRate: 0,
                                                        total: 4200,
                                                        value: 1400,
                                                      },
                                                    ],
                                                    total: 4200,
                                                    value: 1400,
                                                  },
                                                  {
                                                    count: 4,
                                                    hasInterestRate: false,
                                                    interestRate: 0,
                                                    sellerMerchantInstallments: [
                                                      {
                                                        count: 4,
                                                        hasInterestRate: false,
                                                        id: 'MERCH',
                                                        interestRate: 0,
                                                        total: 4200,
                                                        value: 1050,
                                                      },
                                                    ],
                                                    total: 4200,
                                                    value: 1050,
                                                  },
                                                ],
                                                paymentGroupName: 'creditCardPaymentGroup',
                                                paymentName: 'Visa',
                                                paymentSystem: '2',
                                                value: 4200,
                                              },
                                            ],
                                          }),
                                        ),
                                      ),
                                      v.description('installment options.'),
                                      v.metadata({
                                        examples: [
                                          [
                                            {
                                              bin: null,
                                              installments: [
                                                {
                                                  count: 1,
                                                  hasInterestRate: false,
                                                  interestRate: 0,
                                                  sellerMerchantInstallments: [
                                                    {
                                                      count: 1,
                                                      hasInterestRate: false,
                                                      id: 'MERCH',
                                                      interestRate: 0,
                                                      total: 4200,
                                                      value: 4200,
                                                    },
                                                  ],
                                                  total: 4200,
                                                  value: 4200,
                                                },
                                                {
                                                  count: 2,
                                                  hasInterestRate: false,
                                                  interestRate: 0,
                                                  sellerMerchantInstallments: [
                                                    {
                                                      count: 2,
                                                      hasInterestRate: false,
                                                      id: 'MERCH',
                                                      interestRate: 0,
                                                      total: 4200,
                                                      value: 2100,
                                                    },
                                                  ],
                                                  total: 4200,
                                                  value: 2100,
                                                },
                                                {
                                                  count: 3,
                                                  hasInterestRate: false,
                                                  interestRate: 0,
                                                  sellerMerchantInstallments: [
                                                    {
                                                      count: 3,
                                                      hasInterestRate: false,
                                                      id: 'MERCH',
                                                      interestRate: 0,
                                                      total: 4200,
                                                      value: 1400,
                                                    },
                                                  ],
                                                  total: 4200,
                                                  value: 1400,
                                                },
                                                {
                                                  count: 4,
                                                  hasInterestRate: false,
                                                  interestRate: 0,
                                                  sellerMerchantInstallments: [
                                                    {
                                                      count: 4,
                                                      hasInterestRate: false,
                                                      id: 'MERCH',
                                                      interestRate: 0,
                                                      total: 4200,
                                                      value: 1050,
                                                    },
                                                  ],
                                                  total: 4200,
                                                  value: 1050,
                                                },
                                              ],
                                              paymentGroupName: 'creditCardPaymentGroup',
                                              paymentName: 'Visa',
                                              paymentSystem: '2',
                                              value: 4200,
                                            },
                                            {
                                              bin: null,
                                              installments: [
                                                {
                                                  count: 1,
                                                  hasInterestRate: false,
                                                  interestRate: 0,
                                                  sellerMerchantInstallments: [
                                                    {
                                                      count: 1,
                                                      hasInterestRate: false,
                                                      id: 'MERCH',
                                                      interestRate: 0,
                                                      total: 4200,
                                                      value: 4200,
                                                    },
                                                  ],
                                                  total: 4200,
                                                  value: 4200,
                                                },
                                              ],
                                              paymentGroupName: 'promissoryPaymentGroup',
                                              paymentName: 'Promissory',
                                              paymentSystem: '17',
                                              value: 4200,
                                            },
                                          ],
                                        ],
                                      }),
                                    ),
                                    paymentSystems: v.pipe(
                                      v.array(
                                        v.pipe(
                                          v.object({
                                            availablePayments: v.pipe(
                                              v.nullable(v.string()),
                                              v.description('Available payments.'),
                                              v.metadata({ examples: [''] }),
                                            ),
                                            description: v.pipe(
                                              v.nullable(v.string()),
                                              v.description('Description.'),
                                              v.metadata({ examples: [''] }),
                                            ),
                                            dueDate: v.pipe(
                                              v.string(),
                                              v.description('Due date.'),
                                              v.metadata({
                                                examples: ['2021-07-01T18:43:00.0264384Z'],
                                              }),
                                            ),
                                            groupName: v.pipe(
                                              v.string(),
                                              v.description('Group name.'),
                                              v.metadata({ examples: ['promissoryPaymentGroup'] }),
                                            ),
                                            id: v.pipe(
                                              v.pipe(v.number(), v.integer()),
                                              v.description('ID.'),
                                              v.metadata({ examples: [17] }),
                                            ),
                                            isCustom: v.pipe(
                                              v.boolean(),
                                              v.description('If is custom or not.'),
                                              v.metadata({ examples: [false] }),
                                            ),
                                            name: v.pipe(
                                              v.string(),
                                              v.description('Name.'),
                                              v.metadata({ examples: ['Promissory'] }),
                                            ),
                                            requiresAuthentication: v.pipe(
                                              v.boolean(),
                                              v.description('If requires authentication.'),
                                              v.metadata({ examples: [false] }),
                                            ),
                                            requiresDocument: v.pipe(
                                              v.boolean(),
                                              v.description('If requires document or not.'),
                                              v.metadata({ examples: [false] }),
                                            ),
                                            stringId: v.pipe(
                                              v.string(),
                                              v.description('String ID.'),
                                              v.metadata({ examples: ['17'] }),
                                            ),
                                            template: v.pipe(
                                              v.string(),
                                              v.description('Template.'),
                                              v.metadata({
                                                examples: ['promissoryPaymentGroup-template'],
                                              }),
                                            ),
                                            validator: v.pipe(
                                              v.nullable(v.string()),
                                              v.description('Validator.'),
                                              v.metadata({ examples: [''] }),
                                            ),
                                          }),
                                          v.metadata({
                                            examples: [
                                              {
                                                availablePayments: null,
                                                description: null,
                                                dueDate: '2021-07-01T18:43:00.0264384Z',
                                                groupName: 'promissoryPaymentGroup',
                                                id: 17,
                                                isCustom: false,
                                                name: 'Promissory',
                                                requiresAuthentication: false,
                                                requiresDocument: false,
                                                stringId: '17',
                                                template: 'promissoryPaymentGroup-template',
                                                validator: null,
                                              },
                                            ],
                                          }),
                                        ),
                                      ),
                                      v.description('Payment systems.'),
                                      v.metadata({
                                        examples: [
                                          [
                                            {
                                              availablePayments: null,
                                              description: null,
                                              dueDate: '2021-07-01T18:43:00.0264384Z',
                                              groupName: 'promissoryPaymentGroup',
                                              id: 17,
                                              isCustom: false,
                                              name: 'Promissory',
                                              requiresAuthentication: false,
                                              requiresDocument: false,
                                              stringId: '17',
                                              template: 'promissoryPaymentGroup-template',
                                              validator: null,
                                            },
                                            {
                                              availablePayments: null,
                                              description: null,
                                              dueDate: '2021-07-01T18:43:00.0264384Z',
                                              groupName: 'creditCardPaymentGroup',
                                              id: 2,
                                              isCustom: false,
                                              name: 'Visa',
                                              requiresAuthentication: false,
                                              requiresDocument: false,
                                              stringId: '2',
                                              template: 'creditCardPaymentGroup-template',
                                              validator: null,
                                            },
                                          ],
                                        ],
                                      }),
                                    ),
                                    payments: v.pipe(
                                      v.array(v.any()),
                                      v.description('Payments.'),
                                      v.metadata({ examples: [[]] }),
                                    ),
                                  }),
                                  v.description('Payment options.'),
                                  v.metadata({
                                    examples: [
                                      {
                                        availableAccounts: [],
                                        availableTokens: [],
                                        giftCardMessages: [],
                                        giftCards: [],
                                        installmentOptions: [
                                          {
                                            bin: null,
                                            installments: [
                                              {
                                                count: 1,
                                                hasInterestRate: false,
                                                interestRate: 0,
                                                sellerMerchantInstallments: [
                                                  {
                                                    count: 1,
                                                    hasInterestRate: false,
                                                    id: 'MERCH',
                                                    interestRate: 0,
                                                    total: 4200,
                                                    value: 4200,
                                                  },
                                                ],
                                                total: 4200,
                                                value: 4200,
                                              },
                                              {
                                                count: 2,
                                                hasInterestRate: false,
                                                interestRate: 0,
                                                sellerMerchantInstallments: [
                                                  {
                                                    count: 2,
                                                    hasInterestRate: false,
                                                    id: 'MERCH',
                                                    interestRate: 0,
                                                    total: 4200,
                                                    value: 2100,
                                                  },
                                                ],
                                                total: 4200,
                                                value: 2100,
                                              },
                                              {
                                                count: 3,
                                                hasInterestRate: false,
                                                interestRate: 0,
                                                sellerMerchantInstallments: [
                                                  {
                                                    count: 3,
                                                    hasInterestRate: false,
                                                    id: 'MERCH',
                                                    interestRate: 0,
                                                    total: 4200,
                                                    value: 1400,
                                                  },
                                                ],
                                                total: 4200,
                                                value: 1400,
                                              },
                                              {
                                                count: 4,
                                                hasInterestRate: false,
                                                interestRate: 0,
                                                sellerMerchantInstallments: [
                                                  {
                                                    count: 4,
                                                    hasInterestRate: false,
                                                    id: 'MERCH',
                                                    interestRate: 0,
                                                    total: 4200,
                                                    value: 1050,
                                                  },
                                                ],
                                                total: 4200,
                                                value: 1050,
                                              },
                                            ],
                                            paymentGroupName: 'creditCardPaymentGroup',
                                            paymentName: 'Visa',
                                            paymentSystem: '2',
                                            value: 4200,
                                          },
                                          {
                                            bin: null,
                                            installments: [
                                              {
                                                count: 1,
                                                hasInterestRate: false,
                                                interestRate: 0,
                                                sellerMerchantInstallments: [
                                                  {
                                                    count: 1,
                                                    hasInterestRate: false,
                                                    id: 'MERCH',
                                                    interestRate: 0,
                                                    total: 4200,
                                                    value: 4200,
                                                  },
                                                ],
                                                total: 4200,
                                                value: 4200,
                                              },
                                            ],
                                            paymentGroupName: 'promissoryPaymentGroup',
                                            paymentName: 'Promissory',
                                            paymentSystem: '17',
                                            value: 4200,
                                          },
                                        ],
                                        paymentSystems: [
                                          {
                                            availablePayments: null,
                                            description: null,
                                            dueDate: '2021-07-01T18:43:00.0264384Z',
                                            groupName: 'promissoryPaymentGroup',
                                            id: 17,
                                            isCustom: false,
                                            name: 'Promissory',
                                            requiresAuthentication: false,
                                            requiresDocument: false,
                                            stringId: '17',
                                            template: 'promissoryPaymentGroup-template',
                                            validator: null,
                                          },
                                          {
                                            availablePayments: null,
                                            description: null,
                                            dueDate: '2021-07-01T18:43:00.0264384Z',
                                            groupName: 'creditCardPaymentGroup',
                                            id: 2,
                                            isCustom: false,
                                            name: 'Visa',
                                            requiresAuthentication: false,
                                            requiresDocument: false,
                                            stringId: '2',
                                            template: 'creditCardPaymentGroup-template',
                                            validator: null,
                                          },
                                        ],
                                        payments: [],
                                      },
                                    ],
                                  }),
                                ),
                                Price: v.pipe(
                                  v.number(),
                                  v.description('Price of the product.'),
                                  v.metadata({ examples: [42] }),
                                ),
                                PriceValidUntil: v.pipe(
                                  v.string(),
                                  v.description('Price of the product valid until a certain date.'),
                                  v.metadata({ examples: ['4000-01-01T03:00:00Z'] }),
                                ),
                                PriceWithoutDiscount: v.pipe(
                                  v.number(),
                                  v.description('Price of the product without discount.'),
                                  v.metadata({ examples: [42] }),
                                ),
                                RewardValue: v.pipe(
                                  v.number(),
                                  v.description('Reward value of the product.'),
                                  v.metadata({ examples: [0] }),
                                ),
                                SaleChannel: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Trade policy which the product is contained.'),
                                  v.metadata({ examples: [0] }),
                                ),
                                Tax: v.pipe(
                                  v.number(),
                                  v.description('Tax of the product.'),
                                  v.metadata({ examples: [0] }),
                                ),
                                Teasers: v.pipe(
                                  v.array(v.any()),
                                  v.description('Teasers.'),
                                  v.metadata({ examples: [[]] }),
                                ),
                              }),
                              v.description('AKA Commertial Condition.'),
                              v.metadata({
                                examples: [
                                  {
                                    AvailableQuantity: 16,
                                    BuyTogether: [],
                                    CacheVersionUsedToCallCheckout:
                                      '95EF7E5476DF276E679167A399FE3103_',
                                    DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                                    DeliverySlaSamplesPerRegion: {
                                      '0': { DeliverySlaPerTypes: [], Region: null },
                                    },
                                    DiscountHighLight: [],
                                    GetInfoErrorMessage: null,
                                    GiftSkuIds: [],
                                    Installments: [
                                      {
                                        InterestRate: 0,
                                        Name: 'Visa à vista',
                                        NumberOfInstallments: 1,
                                        PaymentSystemGroupName: 'creditCardPaymentGroup',
                                        PaymentSystemName: 'Visa',
                                        TotalValuePlusInterestRate: 42,
                                        Value: 42,
                                      },
                                      {
                                        InterestRate: 0,
                                        Name: 'Visa 2 vezes sem juros',
                                        NumberOfInstallments: 2,
                                        PaymentSystemGroupName: 'creditCardPaymentGroup',
                                        PaymentSystemName: 'Visa',
                                        TotalValuePlusInterestRate: 42,
                                        Value: 21,
                                      },
                                      {
                                        InterestRate: 0,
                                        Name: 'Visa 3 vezes sem juros',
                                        NumberOfInstallments: 3,
                                        PaymentSystemGroupName: 'creditCardPaymentGroup',
                                        PaymentSystemName: 'Visa',
                                        TotalValuePlusInterestRate: 42,
                                        Value: 14,
                                      },
                                      {
                                        InterestRate: 0,
                                        Name: 'Visa 4 vezes sem juros',
                                        NumberOfInstallments: 4,
                                        PaymentSystemGroupName: 'creditCardPaymentGroup',
                                        PaymentSystemName: 'Visa',
                                        TotalValuePlusInterestRate: 42,
                                        Value: 10.5,
                                      },
                                      {
                                        InterestRate: 0,
                                        Name: 'Promissory à vista',
                                        NumberOfInstallments: 1,
                                        PaymentSystemGroupName: 'promissoryPaymentGroup',
                                        PaymentSystemName: 'Promissory',
                                        TotalValuePlusInterestRate: 42,
                                        Value: 42,
                                      },
                                    ],
                                    IsAvailable: true,
                                    ItemMetadataAttachment: [],
                                    ListPrice: 42,
                                    PaymentOptions: {
                                      availableAccounts: [],
                                      availableTokens: [],
                                      giftCardMessages: [],
                                      giftCards: [],
                                      installmentOptions: [
                                        {
                                          bin: null,
                                          installments: [
                                            {
                                              count: 1,
                                              hasInterestRate: false,
                                              interestRate: 0,
                                              sellerMerchantInstallments: [
                                                {
                                                  count: 1,
                                                  hasInterestRate: false,
                                                  id: 'MERCH',
                                                  interestRate: 0,
                                                  total: 4200,
                                                  value: 4200,
                                                },
                                              ],
                                              total: 4200,
                                              value: 4200,
                                            },
                                            {
                                              count: 2,
                                              hasInterestRate: false,
                                              interestRate: 0,
                                              sellerMerchantInstallments: [
                                                {
                                                  count: 2,
                                                  hasInterestRate: false,
                                                  id: 'MERCH',
                                                  interestRate: 0,
                                                  total: 4200,
                                                  value: 2100,
                                                },
                                              ],
                                              total: 4200,
                                              value: 2100,
                                            },
                                            {
                                              count: 3,
                                              hasInterestRate: false,
                                              interestRate: 0,
                                              sellerMerchantInstallments: [
                                                {
                                                  count: 3,
                                                  hasInterestRate: false,
                                                  id: 'MERCH',
                                                  interestRate: 0,
                                                  total: 4200,
                                                  value: 1400,
                                                },
                                              ],
                                              total: 4200,
                                              value: 1400,
                                            },
                                            {
                                              count: 4,
                                              hasInterestRate: false,
                                              interestRate: 0,
                                              sellerMerchantInstallments: [
                                                {
                                                  count: 4,
                                                  hasInterestRate: false,
                                                  id: 'MERCH',
                                                  interestRate: 0,
                                                  total: 4200,
                                                  value: 1050,
                                                },
                                              ],
                                              total: 4200,
                                              value: 1050,
                                            },
                                          ],
                                          paymentGroupName: 'creditCardPaymentGroup',
                                          paymentName: 'Visa',
                                          paymentSystem: '2',
                                          value: 4200,
                                        },
                                        {
                                          bin: null,
                                          installments: [
                                            {
                                              count: 1,
                                              hasInterestRate: false,
                                              interestRate: 0,
                                              sellerMerchantInstallments: [
                                                {
                                                  count: 1,
                                                  hasInterestRate: false,
                                                  id: 'MERCH',
                                                  interestRate: 0,
                                                  total: 4200,
                                                  value: 4200,
                                                },
                                              ],
                                              total: 4200,
                                              value: 4200,
                                            },
                                          ],
                                          paymentGroupName: 'promissoryPaymentGroup',
                                          paymentName: 'Promissory',
                                          paymentSystem: '17',
                                          value: 4200,
                                        },
                                      ],
                                      paymentSystems: [
                                        {
                                          availablePayments: null,
                                          description: null,
                                          dueDate: '2021-07-01T18:43:00.0264384Z',
                                          groupName: 'promissoryPaymentGroup',
                                          id: 17,
                                          isCustom: false,
                                          name: 'Promissory',
                                          requiresAuthentication: false,
                                          requiresDocument: false,
                                          stringId: '17',
                                          template: 'promissoryPaymentGroup-template',
                                          validator: null,
                                        },
                                        {
                                          availablePayments: null,
                                          description: null,
                                          dueDate: '2021-07-01T18:43:00.0264384Z',
                                          groupName: 'creditCardPaymentGroup',
                                          id: 2,
                                          isCustom: false,
                                          name: 'Visa',
                                          requiresAuthentication: false,
                                          requiresDocument: false,
                                          stringId: '2',
                                          template: 'creditCardPaymentGroup-template',
                                          validator: null,
                                        },
                                      ],
                                      payments: [],
                                    },
                                    Price: 42,
                                    PriceValidUntil: '4000-01-01T03:00:00Z',
                                    PriceWithoutDiscount: 42,
                                    RewardValue: 0,
                                    SaleChannel: 0,
                                    Tax: 0,
                                    Teasers: [],
                                  },
                                ],
                              }),
                            ),
                            sellerDefault: v.pipe(
                              v.boolean(),
                              v.description('If the seller is default or not.'),
                              v.metadata({ examples: [true] }),
                            ),
                            sellerId: v.pipe(
                              v.string(),
                              v.description('SKU seller ID.'),
                              v.metadata({ examples: ['1'] }),
                            ),
                            sellerName: v.pipe(
                              v.string(),
                              v.description('SKU seller name.'),
                              v.metadata({
                                examples: ['COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE'],
                              }),
                            ),
                          }),
                          v.metadata({
                            examples: [
                              {
                                addToCartLink:
                                  'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                                commertialOffer: {
                                  AvailableQuantity: 16,
                                  BuyTogether: [],
                                  CacheVersionUsedToCallCheckout:
                                    '95EF7E5476DF276E679167A399FE3103_',
                                  DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                                  DeliverySlaSamplesPerRegion: {
                                    '0': { DeliverySlaPerTypes: [], Region: null },
                                  },
                                  DiscountHighLight: [],
                                  GetInfoErrorMessage: null,
                                  GiftSkuIds: [],
                                  Installments: [
                                    {
                                      InterestRate: 0,
                                      Name: 'Visa à vista',
                                      NumberOfInstallments: 1,
                                      PaymentSystemGroupName: 'creditCardPaymentGroup',
                                      PaymentSystemName: 'Visa',
                                      TotalValuePlusInterestRate: 42,
                                      Value: 42,
                                    },
                                    {
                                      InterestRate: 0,
                                      Name: 'Visa 2 vezes sem juros',
                                      NumberOfInstallments: 2,
                                      PaymentSystemGroupName: 'creditCardPaymentGroup',
                                      PaymentSystemName: 'Visa',
                                      TotalValuePlusInterestRate: 42,
                                      Value: 21,
                                    },
                                    {
                                      InterestRate: 0,
                                      Name: 'Visa 3 vezes sem juros',
                                      NumberOfInstallments: 3,
                                      PaymentSystemGroupName: 'creditCardPaymentGroup',
                                      PaymentSystemName: 'Visa',
                                      TotalValuePlusInterestRate: 42,
                                      Value: 14,
                                    },
                                    {
                                      InterestRate: 0,
                                      Name: 'Visa 4 vezes sem juros',
                                      NumberOfInstallments: 4,
                                      PaymentSystemGroupName: 'creditCardPaymentGroup',
                                      PaymentSystemName: 'Visa',
                                      TotalValuePlusInterestRate: 42,
                                      Value: 10.5,
                                    },
                                    {
                                      InterestRate: 0,
                                      Name: 'Promissory à vista',
                                      NumberOfInstallments: 1,
                                      PaymentSystemGroupName: 'promissoryPaymentGroup',
                                      PaymentSystemName: 'Promissory',
                                      TotalValuePlusInterestRate: 42,
                                      Value: 42,
                                    },
                                  ],
                                  IsAvailable: true,
                                  ItemMetadataAttachment: [],
                                  ListPrice: 42,
                                  PaymentOptions: {
                                    availableAccounts: [],
                                    availableTokens: [],
                                    giftCardMessages: [],
                                    giftCards: [],
                                    installmentOptions: [
                                      {
                                        bin: null,
                                        installments: [
                                          {
                                            count: 1,
                                            hasInterestRate: false,
                                            interestRate: 0,
                                            sellerMerchantInstallments: [
                                              {
                                                count: 1,
                                                hasInterestRate: false,
                                                id: 'MERCH',
                                                interestRate: 0,
                                                total: 4200,
                                                value: 4200,
                                              },
                                            ],
                                            total: 4200,
                                            value: 4200,
                                          },
                                          {
                                            count: 2,
                                            hasInterestRate: false,
                                            interestRate: 0,
                                            sellerMerchantInstallments: [
                                              {
                                                count: 2,
                                                hasInterestRate: false,
                                                id: 'MERCH',
                                                interestRate: 0,
                                                total: 4200,
                                                value: 2100,
                                              },
                                            ],
                                            total: 4200,
                                            value: 2100,
                                          },
                                          {
                                            count: 3,
                                            hasInterestRate: false,
                                            interestRate: 0,
                                            sellerMerchantInstallments: [
                                              {
                                                count: 3,
                                                hasInterestRate: false,
                                                id: 'MERCH',
                                                interestRate: 0,
                                                total: 4200,
                                                value: 1400,
                                              },
                                            ],
                                            total: 4200,
                                            value: 1400,
                                          },
                                          {
                                            count: 4,
                                            hasInterestRate: false,
                                            interestRate: 0,
                                            sellerMerchantInstallments: [
                                              {
                                                count: 4,
                                                hasInterestRate: false,
                                                id: 'MERCH',
                                                interestRate: 0,
                                                total: 4200,
                                                value: 1050,
                                              },
                                            ],
                                            total: 4200,
                                            value: 1050,
                                          },
                                        ],
                                        paymentGroupName: 'creditCardPaymentGroup',
                                        paymentName: 'Visa',
                                        paymentSystem: '2',
                                        value: 4200,
                                      },
                                      {
                                        bin: null,
                                        installments: [
                                          {
                                            count: 1,
                                            hasInterestRate: false,
                                            interestRate: 0,
                                            sellerMerchantInstallments: [
                                              {
                                                count: 1,
                                                hasInterestRate: false,
                                                id: 'MERCH',
                                                interestRate: 0,
                                                total: 4200,
                                                value: 4200,
                                              },
                                            ],
                                            total: 4200,
                                            value: 4200,
                                          },
                                        ],
                                        paymentGroupName: 'promissoryPaymentGroup',
                                        paymentName: 'Promissory',
                                        paymentSystem: '17',
                                        value: 4200,
                                      },
                                    ],
                                    paymentSystems: [
                                      {
                                        availablePayments: null,
                                        description: null,
                                        dueDate: '2021-07-01T18:43:00.0264384Z',
                                        groupName: 'promissoryPaymentGroup',
                                        id: 17,
                                        isCustom: false,
                                        name: 'Promissory',
                                        requiresAuthentication: false,
                                        requiresDocument: false,
                                        stringId: '17',
                                        template: 'promissoryPaymentGroup-template',
                                        validator: null,
                                      },
                                      {
                                        availablePayments: null,
                                        description: null,
                                        dueDate: '2021-07-01T18:43:00.0264384Z',
                                        groupName: 'creditCardPaymentGroup',
                                        id: 2,
                                        isCustom: false,
                                        name: 'Visa',
                                        requiresAuthentication: false,
                                        requiresDocument: false,
                                        stringId: '2',
                                        template: 'creditCardPaymentGroup-template',
                                        validator: null,
                                      },
                                    ],
                                    payments: [],
                                  },
                                  Price: 42,
                                  PriceValidUntil: '4000-01-01T03:00:00Z',
                                  PriceWithoutDiscount: 42,
                                  RewardValue: 0,
                                  SaleChannel: 0,
                                  Tax: 0,
                                  Teasers: [],
                                },
                                sellerDefault: true,
                                sellerId: '1',
                                sellerName: 'COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE',
                              },
                            ],
                          }),
                        ),
                      ),
                      v.description('Array of SKU sellers.'),
                      v.metadata({
                        examples: [
                          [
                            {
                              addToCartLink:
                                'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                              commertialOffer: {
                                AvailableQuantity: 16,
                                BuyTogether: [],
                                CacheVersionUsedToCallCheckout: '95EF7E5476DF276E679167A399FE3103_',
                                DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                                DeliverySlaSamplesPerRegion: {
                                  '0': { DeliverySlaPerTypes: [], Region: null },
                                },
                                DiscountHighLight: [],
                                GetInfoErrorMessage: null,
                                GiftSkuIds: [],
                                Installments: [
                                  {
                                    InterestRate: 0,
                                    Name: 'Visa à vista',
                                    NumberOfInstallments: 1,
                                    PaymentSystemGroupName: 'creditCardPaymentGroup',
                                    PaymentSystemName: 'Visa',
                                    TotalValuePlusInterestRate: 42,
                                    Value: 42,
                                  },
                                  {
                                    InterestRate: 0,
                                    Name: 'Visa 2 vezes sem juros',
                                    NumberOfInstallments: 2,
                                    PaymentSystemGroupName: 'creditCardPaymentGroup',
                                    PaymentSystemName: 'Visa',
                                    TotalValuePlusInterestRate: 42,
                                    Value: 21,
                                  },
                                  {
                                    InterestRate: 0,
                                    Name: 'Visa 3 vezes sem juros',
                                    NumberOfInstallments: 3,
                                    PaymentSystemGroupName: 'creditCardPaymentGroup',
                                    PaymentSystemName: 'Visa',
                                    TotalValuePlusInterestRate: 42,
                                    Value: 14,
                                  },
                                  {
                                    InterestRate: 0,
                                    Name: 'Visa 4 vezes sem juros',
                                    NumberOfInstallments: 4,
                                    PaymentSystemGroupName: 'creditCardPaymentGroup',
                                    PaymentSystemName: 'Visa',
                                    TotalValuePlusInterestRate: 42,
                                    Value: 10.5,
                                  },
                                  {
                                    InterestRate: 0,
                                    Name: 'Promissory à vista',
                                    NumberOfInstallments: 1,
                                    PaymentSystemGroupName: 'promissoryPaymentGroup',
                                    PaymentSystemName: 'Promissory',
                                    TotalValuePlusInterestRate: 42,
                                    Value: 42,
                                  },
                                ],
                                IsAvailable: true,
                                ItemMetadataAttachment: [],
                                ListPrice: 42,
                                PaymentOptions: {
                                  availableAccounts: [],
                                  availableTokens: [],
                                  giftCardMessages: [],
                                  giftCards: [],
                                  installmentOptions: [
                                    {
                                      bin: null,
                                      installments: [
                                        {
                                          count: 1,
                                          hasInterestRate: false,
                                          interestRate: 0,
                                          sellerMerchantInstallments: [
                                            {
                                              count: 1,
                                              hasInterestRate: false,
                                              id: 'MERCH',
                                              interestRate: 0,
                                              total: 4200,
                                              value: 4200,
                                            },
                                          ],
                                          total: 4200,
                                          value: 4200,
                                        },
                                        {
                                          count: 2,
                                          hasInterestRate: false,
                                          interestRate: 0,
                                          sellerMerchantInstallments: [
                                            {
                                              count: 2,
                                              hasInterestRate: false,
                                              id: 'MERCH',
                                              interestRate: 0,
                                              total: 4200,
                                              value: 2100,
                                            },
                                          ],
                                          total: 4200,
                                          value: 2100,
                                        },
                                        {
                                          count: 3,
                                          hasInterestRate: false,
                                          interestRate: 0,
                                          sellerMerchantInstallments: [
                                            {
                                              count: 3,
                                              hasInterestRate: false,
                                              id: 'MERCH',
                                              interestRate: 0,
                                              total: 4200,
                                              value: 1400,
                                            },
                                          ],
                                          total: 4200,
                                          value: 1400,
                                        },
                                        {
                                          count: 4,
                                          hasInterestRate: false,
                                          interestRate: 0,
                                          sellerMerchantInstallments: [
                                            {
                                              count: 4,
                                              hasInterestRate: false,
                                              id: 'MERCH',
                                              interestRate: 0,
                                              total: 4200,
                                              value: 1050,
                                            },
                                          ],
                                          total: 4200,
                                          value: 1050,
                                        },
                                      ],
                                      paymentGroupName: 'creditCardPaymentGroup',
                                      paymentName: 'Visa',
                                      paymentSystem: '2',
                                      value: 4200,
                                    },
                                    {
                                      bin: null,
                                      installments: [
                                        {
                                          count: 1,
                                          hasInterestRate: false,
                                          interestRate: 0,
                                          sellerMerchantInstallments: [
                                            {
                                              count: 1,
                                              hasInterestRate: false,
                                              id: 'MERCH',
                                              interestRate: 0,
                                              total: 4200,
                                              value: 4200,
                                            },
                                          ],
                                          total: 4200,
                                          value: 4200,
                                        },
                                      ],
                                      paymentGroupName: 'promissoryPaymentGroup',
                                      paymentName: 'Promissory',
                                      paymentSystem: '17',
                                      value: 4200,
                                    },
                                  ],
                                  paymentSystems: [
                                    {
                                      availablePayments: null,
                                      description: null,
                                      dueDate: '2021-07-01T18:43:00.0264384Z',
                                      groupName: 'promissoryPaymentGroup',
                                      id: 17,
                                      isCustom: false,
                                      name: 'Promissory',
                                      requiresAuthentication: false,
                                      requiresDocument: false,
                                      stringId: '17',
                                      template: 'promissoryPaymentGroup-template',
                                      validator: null,
                                    },
                                    {
                                      availablePayments: null,
                                      description: null,
                                      dueDate: '2021-07-01T18:43:00.0264384Z',
                                      groupName: 'creditCardPaymentGroup',
                                      id: 2,
                                      isCustom: false,
                                      name: 'Visa',
                                      requiresAuthentication: false,
                                      requiresDocument: false,
                                      stringId: '2',
                                      template: 'creditCardPaymentGroup-template',
                                      validator: null,
                                    },
                                  ],
                                  payments: [],
                                },
                                Price: 42,
                                PriceValidUntil: '4000-01-01T03:00:00Z',
                                PriceWithoutDiscount: 42,
                                RewardValue: 0,
                                SaleChannel: 0,
                                Tax: 0,
                                Teasers: [],
                              },
                              sellerDefault: true,
                              sellerId: '1',
                              sellerName: 'COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE',
                            },
                          ],
                        ],
                      }),
                    ),
                    unitMultiplier: v.pipe(
                      v.number(),
                      v.description(
                        'numerical unit that multiplies the selected quantity of the product when it is inserted in the cart.',
                      ),
                      v.metadata({ examples: [1] }),
                    ),
                  }),
                  v.metadata({
                    examples: [
                      {
                        Videos: [],
                        complementName: '',
                        ean: '',
                        estimatedDateArrival: null,
                        images: [
                          {
                            imageId: '155489',
                            imageLabel: '',
                            imageLastModified: '2020-10-07T12:49:27.5800000Z',
                            imageTag:
                              '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                            imageText: 'hoegaarden-kit',
                            imageUrl:
                              'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                          },
                        ],
                        isKit: true,
                        itemId: '310118469',
                        kitItems: [{ amount: 6, itemId: '310118466' }],
                        measurementUnit: 'un',
                        modalType: null,
                        name: 'Kit com 6',
                        nameComplete: 'Kit de Hoegaarden Kit com 6',
                        referenceId: [{ Key: 'RefId', Value: '000806' }],
                        sellers: [
                          {
                            addToCartLink:
                              'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                            commertialOffer: {
                              AvailableQuantity: 16,
                              BuyTogether: [],
                              CacheVersionUsedToCallCheckout: '95EF7E5476DF276E679167A399FE3103_',
                              DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                              DeliverySlaSamplesPerRegion: {
                                '0': { DeliverySlaPerTypes: [], Region: null },
                              },
                              DiscountHighLight: [],
                              GetInfoErrorMessage: null,
                              GiftSkuIds: [],
                              Installments: [
                                {
                                  InterestRate: 0,
                                  Name: 'Visa à vista',
                                  NumberOfInstallments: 1,
                                  PaymentSystemGroupName: 'creditCardPaymentGroup',
                                  PaymentSystemName: 'Visa',
                                  TotalValuePlusInterestRate: 42,
                                  Value: 42,
                                },
                                {
                                  InterestRate: 0,
                                  Name: 'Visa 2 vezes sem juros',
                                  NumberOfInstallments: 2,
                                  PaymentSystemGroupName: 'creditCardPaymentGroup',
                                  PaymentSystemName: 'Visa',
                                  TotalValuePlusInterestRate: 42,
                                  Value: 21,
                                },
                                {
                                  InterestRate: 0,
                                  Name: 'Visa 3 vezes sem juros',
                                  NumberOfInstallments: 3,
                                  PaymentSystemGroupName: 'creditCardPaymentGroup',
                                  PaymentSystemName: 'Visa',
                                  TotalValuePlusInterestRate: 42,
                                  Value: 14,
                                },
                                {
                                  InterestRate: 0,
                                  Name: 'Visa 4 vezes sem juros',
                                  NumberOfInstallments: 4,
                                  PaymentSystemGroupName: 'creditCardPaymentGroup',
                                  PaymentSystemName: 'Visa',
                                  TotalValuePlusInterestRate: 42,
                                  Value: 10.5,
                                },
                                {
                                  InterestRate: 0,
                                  Name: 'Promissory à vista',
                                  NumberOfInstallments: 1,
                                  PaymentSystemGroupName: 'promissoryPaymentGroup',
                                  PaymentSystemName: 'Promissory',
                                  TotalValuePlusInterestRate: 42,
                                  Value: 42,
                                },
                              ],
                              IsAvailable: true,
                              ItemMetadataAttachment: [],
                              ListPrice: 42,
                              PaymentOptions: {
                                availableAccounts: [],
                                availableTokens: [],
                                giftCardMessages: [],
                                giftCards: [],
                                installmentOptions: [
                                  {
                                    bin: null,
                                    installments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        interestRate: 0,
                                        sellerMerchantInstallments: [
                                          {
                                            count: 1,
                                            hasInterestRate: false,
                                            id: 'MERCH',
                                            interestRate: 0,
                                            total: 4200,
                                            value: 4200,
                                          },
                                        ],
                                        total: 4200,
                                        value: 4200,
                                      },
                                      {
                                        count: 2,
                                        hasInterestRate: false,
                                        interestRate: 0,
                                        sellerMerchantInstallments: [
                                          {
                                            count: 2,
                                            hasInterestRate: false,
                                            id: 'MERCH',
                                            interestRate: 0,
                                            total: 4200,
                                            value: 2100,
                                          },
                                        ],
                                        total: 4200,
                                        value: 2100,
                                      },
                                      {
                                        count: 3,
                                        hasInterestRate: false,
                                        interestRate: 0,
                                        sellerMerchantInstallments: [
                                          {
                                            count: 3,
                                            hasInterestRate: false,
                                            id: 'MERCH',
                                            interestRate: 0,
                                            total: 4200,
                                            value: 1400,
                                          },
                                        ],
                                        total: 4200,
                                        value: 1400,
                                      },
                                      {
                                        count: 4,
                                        hasInterestRate: false,
                                        interestRate: 0,
                                        sellerMerchantInstallments: [
                                          {
                                            count: 4,
                                            hasInterestRate: false,
                                            id: 'MERCH',
                                            interestRate: 0,
                                            total: 4200,
                                            value: 1050,
                                          },
                                        ],
                                        total: 4200,
                                        value: 1050,
                                      },
                                    ],
                                    paymentGroupName: 'creditCardPaymentGroup',
                                    paymentName: 'Visa',
                                    paymentSystem: '2',
                                    value: 4200,
                                  },
                                  {
                                    bin: null,
                                    installments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        interestRate: 0,
                                        sellerMerchantInstallments: [
                                          {
                                            count: 1,
                                            hasInterestRate: false,
                                            id: 'MERCH',
                                            interestRate: 0,
                                            total: 4200,
                                            value: 4200,
                                          },
                                        ],
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                    paymentGroupName: 'promissoryPaymentGroup',
                                    paymentName: 'Promissory',
                                    paymentSystem: '17',
                                    value: 4200,
                                  },
                                ],
                                paymentSystems: [
                                  {
                                    availablePayments: null,
                                    description: null,
                                    dueDate: '2021-07-01T18:43:00.0264384Z',
                                    groupName: 'promissoryPaymentGroup',
                                    id: 17,
                                    isCustom: false,
                                    name: 'Promissory',
                                    requiresAuthentication: false,
                                    requiresDocument: false,
                                    stringId: '17',
                                    template: 'promissoryPaymentGroup-template',
                                    validator: null,
                                  },
                                  {
                                    availablePayments: null,
                                    description: null,
                                    dueDate: '2021-07-01T18:43:00.0264384Z',
                                    groupName: 'creditCardPaymentGroup',
                                    id: 2,
                                    isCustom: false,
                                    name: 'Visa',
                                    requiresAuthentication: false,
                                    requiresDocument: false,
                                    stringId: '2',
                                    template: 'creditCardPaymentGroup-template',
                                    validator: null,
                                  },
                                ],
                                payments: [],
                              },
                              Price: 42,
                              PriceValidUntil: '4000-01-01T03:00:00Z',
                              PriceWithoutDiscount: 42,
                              RewardValue: 0,
                              SaleChannel: 0,
                              Tax: 0,
                              Teasers: [],
                            },
                            sellerDefault: true,
                            sellerId: '1',
                            sellerName: 'COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE',
                          },
                        ],
                        unitMultiplier: 1,
                      },
                    ],
                  }),
                ),
              ),
              v.description('Array containing the product SKU general information.'),
              v.metadata({
                examples: [
                  [
                    {
                      Videos: [],
                      complementName: '',
                      ean: '',
                      estimatedDateArrival: null,
                      images: [
                        {
                          imageId: '155489',
                          imageLabel: '',
                          imageLastModified: '2020-10-07T12:49:27.5800000Z',
                          imageTag:
                            '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                          imageText: 'hoegaarden-kit',
                          imageUrl:
                            'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                        },
                      ],
                      isKit: true,
                      itemId: '310118469',
                      kitItems: [{ amount: 6, itemId: '310118466' }],
                      measurementUnit: 'un',
                      modalType: null,
                      name: 'Kit com 6',
                      nameComplete: 'Kit de Hoegaarden Kit com 6',
                      referenceId: [{ Key: 'RefId', Value: '000806' }],
                      sellers: [
                        {
                          addToCartLink:
                            'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                          commertialOffer: {
                            AvailableQuantity: 16,
                            BuyTogether: [],
                            CacheVersionUsedToCallCheckout: '95EF7E5476DF276E679167A399FE3103_',
                            DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                            DeliverySlaSamplesPerRegion: {
                              '0': { DeliverySlaPerTypes: [], Region: null },
                            },
                            DiscountHighLight: [],
                            GetInfoErrorMessage: null,
                            GiftSkuIds: [],
                            Installments: [
                              {
                                InterestRate: 0,
                                Name: 'Visa à vista',
                                NumberOfInstallments: 1,
                                PaymentSystemGroupName: 'creditCardPaymentGroup',
                                PaymentSystemName: 'Visa',
                                TotalValuePlusInterestRate: 42,
                                Value: 42,
                              },
                              {
                                InterestRate: 0,
                                Name: 'Visa 2 vezes sem juros',
                                NumberOfInstallments: 2,
                                PaymentSystemGroupName: 'creditCardPaymentGroup',
                                PaymentSystemName: 'Visa',
                                TotalValuePlusInterestRate: 42,
                                Value: 21,
                              },
                              {
                                InterestRate: 0,
                                Name: 'Visa 3 vezes sem juros',
                                NumberOfInstallments: 3,
                                PaymentSystemGroupName: 'creditCardPaymentGroup',
                                PaymentSystemName: 'Visa',
                                TotalValuePlusInterestRate: 42,
                                Value: 14,
                              },
                              {
                                InterestRate: 0,
                                Name: 'Visa 4 vezes sem juros',
                                NumberOfInstallments: 4,
                                PaymentSystemGroupName: 'creditCardPaymentGroup',
                                PaymentSystemName: 'Visa',
                                TotalValuePlusInterestRate: 42,
                                Value: 10.5,
                              },
                              {
                                InterestRate: 0,
                                Name: 'Promissory à vista',
                                NumberOfInstallments: 1,
                                PaymentSystemGroupName: 'promissoryPaymentGroup',
                                PaymentSystemName: 'Promissory',
                                TotalValuePlusInterestRate: 42,
                                Value: 42,
                              },
                            ],
                            IsAvailable: true,
                            ItemMetadataAttachment: [],
                            ListPrice: 42,
                            PaymentOptions: {
                              availableAccounts: [],
                              availableTokens: [],
                              giftCardMessages: [],
                              giftCards: [],
                              installmentOptions: [
                                {
                                  bin: null,
                                  installments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 1,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 4200,
                                        },
                                      ],
                                      total: 4200,
                                      value: 4200,
                                    },
                                    {
                                      count: 2,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 2,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 2100,
                                        },
                                      ],
                                      total: 4200,
                                      value: 2100,
                                    },
                                    {
                                      count: 3,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 3,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 1400,
                                        },
                                      ],
                                      total: 4200,
                                      value: 1400,
                                    },
                                    {
                                      count: 4,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 4,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 1050,
                                        },
                                      ],
                                      total: 4200,
                                      value: 1050,
                                    },
                                  ],
                                  paymentGroupName: 'creditCardPaymentGroup',
                                  paymentName: 'Visa',
                                  paymentSystem: '2',
                                  value: 4200,
                                },
                                {
                                  bin: null,
                                  installments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 1,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 4200,
                                        },
                                      ],
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  paymentGroupName: 'promissoryPaymentGroup',
                                  paymentName: 'Promissory',
                                  paymentSystem: '17',
                                  value: 4200,
                                },
                              ],
                              paymentSystems: [
                                {
                                  availablePayments: null,
                                  description: null,
                                  dueDate: '2021-07-01T18:43:00.0264384Z',
                                  groupName: 'promissoryPaymentGroup',
                                  id: 17,
                                  isCustom: false,
                                  name: 'Promissory',
                                  requiresAuthentication: false,
                                  requiresDocument: false,
                                  stringId: '17',
                                  template: 'promissoryPaymentGroup-template',
                                  validator: null,
                                },
                                {
                                  availablePayments: null,
                                  description: null,
                                  dueDate: '2021-07-01T18:43:00.0264384Z',
                                  groupName: 'creditCardPaymentGroup',
                                  id: 2,
                                  isCustom: false,
                                  name: 'Visa',
                                  requiresAuthentication: false,
                                  requiresDocument: false,
                                  stringId: '2',
                                  template: 'creditCardPaymentGroup-template',
                                  validator: null,
                                },
                              ],
                              payments: [],
                            },
                            Price: 42,
                            PriceValidUntil: '4000-01-01T03:00:00Z',
                            PriceWithoutDiscount: 42,
                            RewardValue: 0,
                            SaleChannel: 0,
                            Tax: 0,
                            Teasers: [],
                          },
                          sellerDefault: true,
                          sellerId: '1',
                          sellerName: 'COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE',
                        },
                      ],
                      unitMultiplier: 1,
                    },
                  ],
                ],
              }),
            ),
            link: v.pipe(
              v.string(),
              v.description('Product URL.'),
              v.metadata({
                examples: ['https://merch.vtexcommercestable.com.br/kit-6-cerveja-hoegaarden/p'],
              }),
            ),
            linkText: v.pipe(
              v.string(),
              v.description('Product URL.'),
              v.metadata({ examples: ['kit-6-cerveja-hoegaarden'] }),
            ),
            metaTagDescription: v.pipe(
              v.string(),
              v.description(
                "Brief description of the category. It's recommended that you don't exceed 150 characters so that the search engines can display it correctly in the results page.",
              ),
              v.metadata({ examples: ['Category for Beers'] }),
            ),
            productClusters: v.pipe(
              v.object({}),
              v.description("Product clusters' IDs and names."),
              v.metadata({
                examples: [
                  {
                    '138': 'teste2',
                    '143': 'NaoPesquisavel',
                    '146': 'colecaotestesubcategoria',
                    '161': 'merch_import_test1',
                  },
                ],
              }),
            ),
            productId: v.pipe(
              v.string(),
              v.description('Product unique identifier.'),
              v.metadata({ examples: ['35'] }),
            ),
            productName: v.pipe(
              v.string(),
              v.description('Product name.'),
              v.metadata({ examples: ['Kit de Hoegaarden'] }),
            ),
            productReference: v.pipe(
              v.string(),
              v.description('Product reference.'),
              v.metadata({ examples: ['000806'] }),
            ),
            productReferenceCode: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description('Product reference ID.'),
              v.metadata({ examples: [1234] }),
            ),
            productTitle: v.pipe(
              v.string(),
              v.description(
                'Text that is in the browser tab and corresponds to the title of the product page. This field is important for SEO.',
              ),
              v.metadata({ examples: ['Kit 6 cerveja Hoegaarden'] }),
            ),
            releaseDate: v.pipe(
              v.string(),
              v.description('Product release date.'),
              v.metadata({ examples: ['2020-10-07T00:00:00'] }),
            ),
            searchableClusters: v.pipe(
              v.object({}),
              v.description('Searchable clusters IDs and names'),
              v.metadata({ examples: [{ '138': 'teste2' }] }),
            ),
          }),
          v.check((input) =>
            [
              'Percentuals',
              'Percentual',
              'Total',
              'Teste de Api',
              'Ale',
              'Teste da Api2',
              'Alcool',
            ].every((key) => key in input),
          ),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPubProductsCrosssellingWhosawalsoboughtProductId: t.procedure
    .input(v.object({ productId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }))
    .output(
      v.array(
        v.pipe(
          v.looseObject({
            allSpecifications: v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.description('Product specification.'),
                  v.metadata({ examples: ['Percentual'] }),
                ),
              ),
              v.description("Array of the product's specifications."),
              v.metadata({ examples: [['Percentuals', 'Percentual']] }),
            ),
            allSpecificationsGroups: v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.description('Product specification group'),
                  v.metadata({ examples: ['Teste da Api2'] }),
                ),
              ),
              v.description("Array of the product's specifications groups."),
              v.metadata({ examples: [['Total', 'Teste da Api2']] }),
            ),
            brand: v.pipe(
              v.string(),
              v.description('Brand name.'),
              v.metadata({ examples: ['Hoegaarden'] }),
            ),
            brandId: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Product brand ID.'),
              v.metadata({ examples: [2000004] }),
            ),
            brandImageUrl: v.pipe(
              v.string(),
              v.description("Product's brand image URL."),
              v.metadata({
                examples: ['https://merch.vteximg.com.br/arquivos/ids/155532/hoegardden-logo.jpg'],
              }),
            ),
            categories: v.pipe(
              v.array(v.any()),
              v.description("Array of the product's categories URLs."),
              v.metadata({ examples: [['/Beers Beers Mesmo/']] }),
            ),
            categoriesIds: v.pipe(
              v.array(v.any()),
              v.description("Array of the product's categories IDs."),
              v.metadata({ examples: [['/1/']] }),
            ),
            categoryId: v.pipe(
              v.string(),
              v.description('Product category ID.'),
              v.metadata({ examples: ['1'] }),
            ),
            clusterHighlights: v.pipe(
              v.object({}),
              v.description('Cluster highlight ID and name.'),
              v.metadata({ examples: [{ '138': 'teste2' }] }),
            ),
            description: v.pipe(
              v.nullable(v.string()),
              v.description(
                'Description of the main information related to the product. A simple and easy to understand summary for the customer.',
              ),
              v.metadata({ examples: ['Description example'] }),
            ),
            items: v.pipe(
              v.array(
                v.pipe(
                  v.object({
                    Videos: v.pipe(
                      v.array(v.any()),
                      v.description('Videos.'),
                      v.metadata({ examples: [[]] }),
                    ),
                    complementName: v.pipe(
                      v.string(),
                      v.description('SKU complement name.'),
                      v.metadata({ examples: ['Complement name'] }),
                    ),
                    ean: v.pipe(
                      v.string(),
                      v.description(
                        'SKU unique identification code (barcode), accepts up to 13 numerical characters.',
                      ),
                      v.metadata({ examples: ['12345567'] }),
                    ),
                    estimatedDateArrival: v.pipe(
                      v.nullable(v.string()),
                      v.description('Estimated date arrival.'),
                      v.metadata({ examples: [''] }),
                    ),
                    images: v.pipe(
                      v.array(
                        v.pipe(
                          v.object({
                            imageId: v.pipe(
                              v.string(),
                              v.description('Image ID.'),
                              v.metadata({ examples: ['155489'] }),
                            ),
                            imageLabel: v.pipe(
                              v.string(),
                              v.description('Image label.'),
                              v.metadata({ examples: ['Label test'] }),
                            ),
                            imageLastModified: v.pipe(
                              v.string(),
                              v.description('Date and time of the last update of the image.'),
                              v.metadata({ examples: ['2020-10-07T12:49:27.5800000Z'] }),
                            ),
                            imageTag: v.pipe(
                              v.string(),
                              v.description('Image tag.'),
                              v.metadata({
                                examples: [
                                  '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                                ],
                              }),
                            ),
                            imageText: v.pipe(
                              v.nullable(v.string()),
                              v.description('Image text.'),
                              v.metadata({ examples: ['hoegaarden-kit'] }),
                            ),
                            imageUrl: v.pipe(
                              v.string(),
                              v.description('Image URL.'),
                              v.metadata({
                                examples: [
                                  'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                                ],
                              }),
                            ),
                          }),
                          v.metadata({
                            examples: [
                              {
                                imageId: '155489',
                                imageLabel: '',
                                imageLastModified: '2020-10-07T12:49:27.5800000Z',
                                imageTag:
                                  '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                                imageText: 'hoegaarden-kit',
                                imageUrl:
                                  'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                              },
                            ],
                          }),
                        ),
                      ),
                      v.description('Array of information about the SKU image.'),
                      v.metadata({
                        examples: [
                          [
                            {
                              imageId: '155489',
                              imageLabel: '',
                              imageLastModified: '2020-10-07T12:49:27.5800000Z',
                              imageTag:
                                '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                              imageText: 'hoegaarden-kit',
                              imageUrl:
                                'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                            },
                          ],
                        ],
                      }),
                    ),
                    isKit: v.pipe(
                      v.boolean(),
                      v.description('If the SKU is part of a kit.'),
                      v.metadata({ examples: [true] }),
                    ),
                    itemId: v.pipe(
                      v.string(),
                      v.description('SKU ID.'),
                      v.metadata({ examples: ['310118469'] }),
                    ),
                    kitItems: v.pipe(
                      v.array(
                        v.pipe(
                          v.object({
                            amount: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Amount of the SKU component in the kit.'),
                              v.metadata({ examples: [6] }),
                            ),
                            itemId: v.pipe(
                              v.string(),
                              v.description('SKU kit component ID.'),
                              v.metadata({ examples: ['310118466'] }),
                            ),
                          }),
                          v.metadata({ examples: [{ amount: 6, itemId: '310118466' }] }),
                        ),
                      ),
                      v.description('Array with information of SKUs components from a Kit.'),
                      v.metadata({ examples: [[{ amount: 6, itemId: '310118466' }]] }),
                    ),
                    measurementUnit: v.pipe(
                      v.string(),
                      v.description(
                        "Used only in cases when you need to convert the unit of measure for sale. In common cases, use 'un'.",
                      ),
                      v.metadata({ examples: ['un'] }),
                    ),
                    modalType: v.pipe(
                      v.nullable(v.string()),
                      v.description('Modal Type.'),
                      v.metadata({ examples: ['Modal Type test'] }),
                    ),
                    name: v.pipe(
                      v.string(),
                      v.description('SKU name.'),
                      v.metadata({ examples: ['Kit com 6'] }),
                    ),
                    nameComplete: v.pipe(
                      v.string(),
                      v.description('SKU complete name.'),
                      v.metadata({ examples: ['Kit de Hoegaarden Kit com 6'] }),
                    ),
                    referenceId: v.pipe(
                      v.array(
                        v.pipe(
                          v.object({
                            Key: v.pipe(
                              v.string(),
                              v.description('Reference Code.'),
                              v.metadata({ examples: ['RefId'] }),
                            ),
                            Value: v.pipe(
                              v.string(),
                              v.description(
                                'Unique reference code used internally for organizational purposes.',
                              ),
                              v.metadata({ examples: ['000806'] }),
                            ),
                          }),
                          v.metadata({ examples: [{ Key: 'RefId', Value: '000806' }] }),
                        ),
                      ),
                      v.description('Reference code ID.'),
                      v.metadata({ examples: [[{ Key: 'RefId', Value: '000806' }]] }),
                    ),
                    sellers: v.pipe(
                      v.array(
                        v.pipe(
                          v.object({
                            addToCartLink: v.pipe(
                              v.string(),
                              v.description('URL to add the product to the cart.'),
                              v.metadata({
                                examples: [
                                  'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                                ],
                              }),
                            ),
                            commertialOffer: v.pipe(
                              v.object({
                                AvailableQuantity: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Use the `IsAvailable` field instead.'),
                                  v.metadata({ examples: [16] }),
                                ),
                                BuyTogether: v.pipe(
                                  v.array(v.any()),
                                  v.description(
                                    'Array of other products that can be bought together with the product in question.',
                                  ),
                                  v.metadata({ examples: [[]] }),
                                ),
                                CacheVersionUsedToCallCheckout: v.pipe(
                                  v.string(),
                                  v.description('Cache version used to call checkout.'),
                                  v.metadata({ examples: ['95EF7E5476DF276E679167A399FE3103_'] }),
                                ),
                                DeliverySlaSamples: v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.object({
                                        DeliverySlaPerTypes: v.pipe(
                                          v.array(v.any()),
                                          v.description('Delivery SLA per types.'),
                                          v.metadata({ examples: [[]] }),
                                        ),
                                        Region: v.pipe(
                                          v.nullable(v.string()),
                                          v.description('Region.'),
                                          v.metadata({ examples: [null] }),
                                        ),
                                      }),
                                      v.metadata({
                                        examples: [{ DeliverySlaPerTypes: [], Region: null }],
                                      }),
                                    ),
                                  ),
                                  v.description('Delivery SLA samples.'),
                                  v.metadata({
                                    examples: [[{ DeliverySlaPerTypes: [], Region: null }]],
                                  }),
                                ),
                                DeliverySlaSamplesPerRegion: v.pipe(
                                  v.partial(
                                    v.object({
                                      '0': v.pipe(
                                        v.object({
                                          DeliverySlaPerTypes: v.pipe(
                                            v.array(v.any()),
                                            v.description('Delivery SLA per types.'),
                                            v.metadata({ examples: [[]] }),
                                          ),
                                          Region: v.pipe(
                                            v.nullable(v.string()),
                                            v.description('Region.'),
                                            v.metadata({ examples: [''] }),
                                          ),
                                        }),
                                        v.description('Delivery SLA ID.'),
                                        v.metadata({
                                          examples: [{ DeliverySlaPerTypes: [], Region: null }],
                                        }),
                                      ),
                                    }),
                                  ),
                                  v.description('Delivery SLA samples per region.'),
                                  v.metadata({
                                    examples: [
                                      { '0': { DeliverySlaPerTypes: [], Region: 'null' } },
                                    ],
                                  }),
                                ),
                                DiscountHighLight: v.pipe(
                                  v.array(v.any()),
                                  v.description('Discount hightlight.'),
                                  v.metadata({ examples: [[]] }),
                                ),
                                GetInfoErrorMessage: v.pipe(
                                  v.nullable(v.string()),
                                  v.description('Get info error message.'),
                                  v.metadata({ examples: [null] }),
                                ),
                                GiftSkuIds: v.pipe(
                                  v.array(v.any()),
                                  v.description('Array of SKU gifts IDs.'),
                                  v.metadata({ examples: [[]] }),
                                ),
                                Installments: v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.object({
                                        InterestRate: v.pipe(
                                          v.number(),
                                          v.description('Interest rate of the installment.'),
                                          v.metadata({ examples: [0] }),
                                        ),
                                        Name: v.pipe(
                                          v.string(),
                                          v.description('Name of the installment.'),
                                          v.metadata({ examples: ['Visa à vista'] }),
                                        ),
                                        NumberOfInstallments: v.pipe(
                                          v.pipe(v.number(), v.integer()),
                                          v.description('Number of the installment.'),
                                          v.metadata({ examples: [1] }),
                                        ),
                                        PaymentSystemGroupName: v.pipe(
                                          v.string(),
                                          v.description(
                                            'Payment system group name of the installment.',
                                          ),
                                          v.metadata({ examples: ['creditCardPaymentGroup'] }),
                                        ),
                                        PaymentSystemName: v.pipe(
                                          v.string(),
                                          v.description('Payment system name of the installment.'),
                                          v.metadata({ examples: ['Visa'] }),
                                        ),
                                        TotalValuePlusInterestRate: v.pipe(
                                          v.number(),
                                          v.description(
                                            'Total value plus interest rate of the installment.',
                                          ),
                                          v.metadata({ examples: [42] }),
                                        ),
                                        Value: v.pipe(
                                          v.number(),
                                          v.description('Value of the installment.'),
                                          v.metadata({ examples: [42] }),
                                        ),
                                      }),
                                      v.metadata({
                                        examples: [
                                          {
                                            InterestRate: 0,
                                            Name: 'Visa à vista',
                                            NumberOfInstallments: 1,
                                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                                            PaymentSystemName: 'Visa',
                                            TotalValuePlusInterestRate: 42,
                                            Value: 42,
                                          },
                                        ],
                                      }),
                                    ),
                                  ),
                                  v.description('Installments options.'),
                                  v.metadata({
                                    examples: [
                                      [
                                        {
                                          InterestRate: 0,
                                          Name: 'Visa à vista',
                                          NumberOfInstallments: 1,
                                          PaymentSystemGroupName: 'creditCardPaymentGroup',
                                          PaymentSystemName: 'Visa',
                                          TotalValuePlusInterestRate: 42,
                                          Value: 42,
                                        },
                                        {
                                          InterestRate: 0,
                                          Name: 'Visa 2 vezes sem juros',
                                          NumberOfInstallments: 2,
                                          PaymentSystemGroupName: 'creditCardPaymentGroup',
                                          PaymentSystemName: 'Visa',
                                          TotalValuePlusInterestRate: 42,
                                          Value: 21,
                                        },
                                      ],
                                    ],
                                  }),
                                ),
                                IsAvailable: v.pipe(
                                  v.boolean(),
                                  v.description('If the product is available or not.'),
                                  v.metadata({ examples: [true] }),
                                ),
                                ItemMetadataAttachment: v.pipe(
                                  v.array(v.any()),
                                  v.description('Item metadata attachment.'),
                                  v.metadata({ examples: [[]] }),
                                ),
                                ListPrice: v.pipe(
                                  v.number(),
                                  v.description('List price of the product.'),
                                  v.metadata({ examples: [42] }),
                                ),
                                PaymentOptions: v.pipe(
                                  v.object({
                                    availableAccounts: v.pipe(
                                      v.array(v.any()),
                                      v.description('Available accounts.'),
                                      v.metadata({ examples: [[]] }),
                                    ),
                                    availableTokens: v.pipe(
                                      v.array(v.any()),
                                      v.description('Available tokens.'),
                                      v.metadata({ examples: [[]] }),
                                    ),
                                    giftCardMessages: v.pipe(
                                      v.array(v.any()),
                                      v.description('GiftCardMessages.'),
                                      v.metadata({ examples: [[]] }),
                                    ),
                                    giftCards: v.pipe(
                                      v.array(v.any()),
                                      v.description('GiftCards.'),
                                      v.metadata({ examples: [[]] }),
                                    ),
                                    installmentOptions: v.pipe(
                                      v.array(
                                        v.pipe(
                                          v.object({
                                            bin: v.pipe(
                                              v.nullable(v.string()),
                                              v.description('Bin.'),
                                              v.metadata({ examples: [null] }),
                                            ),
                                            installments: v.pipe(
                                              v.array(
                                                v.pipe(
                                                  v.object({
                                                    count: v.pipe(
                                                      v.pipe(v.number(), v.integer()),
                                                      v.description('Count.'),
                                                      v.metadata({ examples: [1] }),
                                                    ),
                                                    hasInterestRate: v.pipe(
                                                      v.boolean(),
                                                      v.description('Has interest rate.'),
                                                      v.metadata({ examples: [false] }),
                                                    ),
                                                    interestRate: v.pipe(
                                                      v.pipe(v.number(), v.integer()),
                                                      v.description('Interest rate.'),
                                                      v.metadata({ examples: [0] }),
                                                    ),
                                                    sellerMerchantInstallments: v.pipe(
                                                      v.array(
                                                        v.pipe(
                                                          v.object({
                                                            count: v.pipe(
                                                              v.pipe(v.number(), v.integer()),
                                                              v.description('Count.'),
                                                              v.metadata({ examples: [1] }),
                                                            ),
                                                            hasInterestRate: v.pipe(
                                                              v.boolean(),
                                                              v.description('Has interest rate.'),
                                                              v.metadata({ examples: [false] }),
                                                            ),
                                                            id: v.pipe(
                                                              v.string(),
                                                              v.description('ID.'),
                                                              v.metadata({ examples: ['MERCH'] }),
                                                            ),
                                                            interestRate: v.pipe(
                                                              v.pipe(v.number(), v.integer()),
                                                              v.description('Interest rate.'),
                                                              v.metadata({ examples: [0] }),
                                                            ),
                                                            total: v.pipe(
                                                              v.pipe(v.number(), v.integer()),
                                                              v.description('Total.'),
                                                              v.metadata({ examples: [4200] }),
                                                            ),
                                                            value: v.pipe(
                                                              v.pipe(v.number(), v.integer()),
                                                              v.description('Value.'),
                                                              v.metadata({ examples: [4200] }),
                                                            ),
                                                          }),
                                                          v.metadata({
                                                            examples: [
                                                              {
                                                                count: 1,
                                                                hasInterestRate: false,
                                                                id: 'MERCH',
                                                                interestRate: 0,
                                                                total: 4200,
                                                                value: 4200,
                                                              },
                                                            ],
                                                          }),
                                                        ),
                                                      ),
                                                      v.description(
                                                        'Seller merchant installments.',
                                                      ),
                                                      v.metadata({
                                                        examples: [
                                                          [
                                                            {
                                                              count: 1,
                                                              hasInterestRate: false,
                                                              id: 'MERCH',
                                                              interestRate: 0,
                                                              total: 4200,
                                                              value: 4200,
                                                            },
                                                          ],
                                                        ],
                                                      }),
                                                    ),
                                                    total: v.pipe(
                                                      v.pipe(v.number(), v.integer()),
                                                      v.description('Total.'),
                                                      v.metadata({ examples: [4200] }),
                                                    ),
                                                    value: v.pipe(
                                                      v.pipe(v.number(), v.integer()),
                                                      v.description('Value.'),
                                                      v.metadata({ examples: [4200] }),
                                                    ),
                                                  }),
                                                  v.metadata({
                                                    examples: [
                                                      {
                                                        count: 1,
                                                        hasInterestRate: false,
                                                        interestRate: 0,
                                                        sellerMerchantInstallments: [
                                                          {
                                                            count: 1,
                                                            hasInterestRate: false,
                                                            id: 'MERCH',
                                                            interestRate: 0,
                                                            total: 4200,
                                                            value: 4200,
                                                          },
                                                        ],
                                                        total: 4200,
                                                        value: 4200,
                                                      },
                                                    ],
                                                  }),
                                                ),
                                              ),
                                              v.description('Installments.'),
                                              v.metadata({
                                                examples: [
                                                  [
                                                    {
                                                      count: 1,
                                                      hasInterestRate: false,
                                                      interestRate: 0,
                                                      sellerMerchantInstallments: [
                                                        {
                                                          count: 1,
                                                          hasInterestRate: false,
                                                          id: 'MERCH',
                                                          interestRate: 0,
                                                          total: 4200,
                                                          value: 4200,
                                                        },
                                                      ],
                                                      total: 4200,
                                                      value: 4200,
                                                    },
                                                    {
                                                      count: 2,
                                                      hasInterestRate: false,
                                                      interestRate: 0,
                                                      sellerMerchantInstallments: [
                                                        {
                                                          count: 2,
                                                          hasInterestRate: false,
                                                          id: 'MERCH',
                                                          interestRate: 0,
                                                          total: 4200,
                                                          value: 2100,
                                                        },
                                                      ],
                                                      total: 4200,
                                                      value: 2100,
                                                    },
                                                  ],
                                                ],
                                              }),
                                            ),
                                            paymentGroupName: v.pipe(
                                              v.string(),
                                              v.description('Payment group name.'),
                                              v.metadata({ examples: ['creditCardPaymentGroup'] }),
                                            ),
                                            paymentName: v.pipe(
                                              v.string(),
                                              v.description('Payment name.'),
                                              v.metadata({ examples: ['Visa'] }),
                                            ),
                                            paymentSystem: v.pipe(
                                              v.string(),
                                              v.description('Payment system.'),
                                              v.metadata({ examples: ['2'] }),
                                            ),
                                            value: v.pipe(
                                              v.pipe(v.number(), v.integer()),
                                              v.description('Value.'),
                                              v.metadata({ examples: [4200] }),
                                            ),
                                          }),
                                          v.metadata({
                                            examples: [
                                              {
                                                bin: null,
                                                installments: [
                                                  {
                                                    count: 1,
                                                    hasInterestRate: false,
                                                    interestRate: 0,
                                                    sellerMerchantInstallments: [
                                                      {
                                                        count: 1,
                                                        hasInterestRate: false,
                                                        id: 'MERCH',
                                                        interestRate: 0,
                                                        total: 4200,
                                                        value: 4200,
                                                      },
                                                    ],
                                                    total: 4200,
                                                    value: 4200,
                                                  },
                                                  {
                                                    count: 2,
                                                    hasInterestRate: false,
                                                    interestRate: 0,
                                                    sellerMerchantInstallments: [
                                                      {
                                                        count: 2,
                                                        hasInterestRate: false,
                                                        id: 'MERCH',
                                                        interestRate: 0,
                                                        total: 4200,
                                                        value: 2100,
                                                      },
                                                    ],
                                                    total: 4200,
                                                    value: 2100,
                                                  },
                                                  {
                                                    count: 3,
                                                    hasInterestRate: false,
                                                    interestRate: 0,
                                                    sellerMerchantInstallments: [
                                                      {
                                                        count: 3,
                                                        hasInterestRate: false,
                                                        id: 'MERCH',
                                                        interestRate: 0,
                                                        total: 4200,
                                                        value: 1400,
                                                      },
                                                    ],
                                                    total: 4200,
                                                    value: 1400,
                                                  },
                                                  {
                                                    count: 4,
                                                    hasInterestRate: false,
                                                    interestRate: 0,
                                                    sellerMerchantInstallments: [
                                                      {
                                                        count: 4,
                                                        hasInterestRate: false,
                                                        id: 'MERCH',
                                                        interestRate: 0,
                                                        total: 4200,
                                                        value: 1050,
                                                      },
                                                    ],
                                                    total: 4200,
                                                    value: 1050,
                                                  },
                                                ],
                                                paymentGroupName: 'creditCardPaymentGroup',
                                                paymentName: 'Visa',
                                                paymentSystem: '2',
                                                value: 4200,
                                              },
                                            ],
                                          }),
                                        ),
                                      ),
                                      v.description('installment options.'),
                                      v.metadata({
                                        examples: [
                                          [
                                            {
                                              bin: null,
                                              installments: [
                                                {
                                                  count: 1,
                                                  hasInterestRate: false,
                                                  interestRate: 0,
                                                  sellerMerchantInstallments: [
                                                    {
                                                      count: 1,
                                                      hasInterestRate: false,
                                                      id: 'MERCH',
                                                      interestRate: 0,
                                                      total: 4200,
                                                      value: 4200,
                                                    },
                                                  ],
                                                  total: 4200,
                                                  value: 4200,
                                                },
                                                {
                                                  count: 2,
                                                  hasInterestRate: false,
                                                  interestRate: 0,
                                                  sellerMerchantInstallments: [
                                                    {
                                                      count: 2,
                                                      hasInterestRate: false,
                                                      id: 'MERCH',
                                                      interestRate: 0,
                                                      total: 4200,
                                                      value: 2100,
                                                    },
                                                  ],
                                                  total: 4200,
                                                  value: 2100,
                                                },
                                                {
                                                  count: 3,
                                                  hasInterestRate: false,
                                                  interestRate: 0,
                                                  sellerMerchantInstallments: [
                                                    {
                                                      count: 3,
                                                      hasInterestRate: false,
                                                      id: 'MERCH',
                                                      interestRate: 0,
                                                      total: 4200,
                                                      value: 1400,
                                                    },
                                                  ],
                                                  total: 4200,
                                                  value: 1400,
                                                },
                                                {
                                                  count: 4,
                                                  hasInterestRate: false,
                                                  interestRate: 0,
                                                  sellerMerchantInstallments: [
                                                    {
                                                      count: 4,
                                                      hasInterestRate: false,
                                                      id: 'MERCH',
                                                      interestRate: 0,
                                                      total: 4200,
                                                      value: 1050,
                                                    },
                                                  ],
                                                  total: 4200,
                                                  value: 1050,
                                                },
                                              ],
                                              paymentGroupName: 'creditCardPaymentGroup',
                                              paymentName: 'Visa',
                                              paymentSystem: '2',
                                              value: 4200,
                                            },
                                            {
                                              bin: null,
                                              installments: [
                                                {
                                                  count: 1,
                                                  hasInterestRate: false,
                                                  interestRate: 0,
                                                  sellerMerchantInstallments: [
                                                    {
                                                      count: 1,
                                                      hasInterestRate: false,
                                                      id: 'MERCH',
                                                      interestRate: 0,
                                                      total: 4200,
                                                      value: 4200,
                                                    },
                                                  ],
                                                  total: 4200,
                                                  value: 4200,
                                                },
                                              ],
                                              paymentGroupName: 'promissoryPaymentGroup',
                                              paymentName: 'Promissory',
                                              paymentSystem: '17',
                                              value: 4200,
                                            },
                                          ],
                                        ],
                                      }),
                                    ),
                                    paymentSystems: v.pipe(
                                      v.array(
                                        v.pipe(
                                          v.object({
                                            availablePayments: v.pipe(
                                              v.nullable(v.string()),
                                              v.description('Available payments.'),
                                              v.metadata({ examples: [''] }),
                                            ),
                                            description: v.pipe(
                                              v.nullable(v.string()),
                                              v.description('Description.'),
                                              v.metadata({ examples: [''] }),
                                            ),
                                            dueDate: v.pipe(
                                              v.string(),
                                              v.description('Due date.'),
                                              v.metadata({
                                                examples: ['2021-07-01T18:43:00.0264384Z'],
                                              }),
                                            ),
                                            groupName: v.pipe(
                                              v.string(),
                                              v.description('Group name.'),
                                              v.metadata({ examples: ['promissoryPaymentGroup'] }),
                                            ),
                                            id: v.pipe(
                                              v.pipe(v.number(), v.integer()),
                                              v.description('ID.'),
                                              v.metadata({ examples: [17] }),
                                            ),
                                            isCustom: v.pipe(
                                              v.boolean(),
                                              v.description('If is custom or not.'),
                                              v.metadata({ examples: [false] }),
                                            ),
                                            name: v.pipe(
                                              v.string(),
                                              v.description('Name.'),
                                              v.metadata({ examples: ['Promissory'] }),
                                            ),
                                            requiresAuthentication: v.pipe(
                                              v.boolean(),
                                              v.description('If requires authentication.'),
                                              v.metadata({ examples: [false] }),
                                            ),
                                            requiresDocument: v.pipe(
                                              v.boolean(),
                                              v.description('If requires document or not.'),
                                              v.metadata({ examples: [false] }),
                                            ),
                                            stringId: v.pipe(
                                              v.string(),
                                              v.description('String ID.'),
                                              v.metadata({ examples: ['17'] }),
                                            ),
                                            template: v.pipe(
                                              v.string(),
                                              v.description('Template.'),
                                              v.metadata({
                                                examples: ['promissoryPaymentGroup-template'],
                                              }),
                                            ),
                                            validator: v.pipe(
                                              v.nullable(v.string()),
                                              v.description('Validator.'),
                                              v.metadata({ examples: [''] }),
                                            ),
                                          }),
                                          v.metadata({
                                            examples: [
                                              {
                                                availablePayments: null,
                                                description: null,
                                                dueDate: '2021-07-01T18:43:00.0264384Z',
                                                groupName: 'promissoryPaymentGroup',
                                                id: 17,
                                                isCustom: false,
                                                name: 'Promissory',
                                                requiresAuthentication: false,
                                                requiresDocument: false,
                                                stringId: '17',
                                                template: 'promissoryPaymentGroup-template',
                                                validator: null,
                                              },
                                            ],
                                          }),
                                        ),
                                      ),
                                      v.description('Payment systems.'),
                                      v.metadata({
                                        examples: [
                                          [
                                            {
                                              availablePayments: null,
                                              description: null,
                                              dueDate: '2021-07-01T18:43:00.0264384Z',
                                              groupName: 'promissoryPaymentGroup',
                                              id: 17,
                                              isCustom: false,
                                              name: 'Promissory',
                                              requiresAuthentication: false,
                                              requiresDocument: false,
                                              stringId: '17',
                                              template: 'promissoryPaymentGroup-template',
                                              validator: null,
                                            },
                                            {
                                              availablePayments: null,
                                              description: null,
                                              dueDate: '2021-07-01T18:43:00.0264384Z',
                                              groupName: 'creditCardPaymentGroup',
                                              id: 2,
                                              isCustom: false,
                                              name: 'Visa',
                                              requiresAuthentication: false,
                                              requiresDocument: false,
                                              stringId: '2',
                                              template: 'creditCardPaymentGroup-template',
                                              validator: null,
                                            },
                                          ],
                                        ],
                                      }),
                                    ),
                                    payments: v.pipe(
                                      v.array(v.any()),
                                      v.description('Payments.'),
                                      v.metadata({ examples: [[]] }),
                                    ),
                                  }),
                                  v.description('Payment options.'),
                                  v.metadata({
                                    examples: [
                                      {
                                        availableAccounts: [],
                                        availableTokens: [],
                                        giftCardMessages: [],
                                        giftCards: [],
                                        installmentOptions: [
                                          {
                                            bin: null,
                                            installments: [
                                              {
                                                count: 1,
                                                hasInterestRate: false,
                                                interestRate: 0,
                                                sellerMerchantInstallments: [
                                                  {
                                                    count: 1,
                                                    hasInterestRate: false,
                                                    id: 'MERCH',
                                                    interestRate: 0,
                                                    total: 4200,
                                                    value: 4200,
                                                  },
                                                ],
                                                total: 4200,
                                                value: 4200,
                                              },
                                              {
                                                count: 2,
                                                hasInterestRate: false,
                                                interestRate: 0,
                                                sellerMerchantInstallments: [
                                                  {
                                                    count: 2,
                                                    hasInterestRate: false,
                                                    id: 'MERCH',
                                                    interestRate: 0,
                                                    total: 4200,
                                                    value: 2100,
                                                  },
                                                ],
                                                total: 4200,
                                                value: 2100,
                                              },
                                              {
                                                count: 3,
                                                hasInterestRate: false,
                                                interestRate: 0,
                                                sellerMerchantInstallments: [
                                                  {
                                                    count: 3,
                                                    hasInterestRate: false,
                                                    id: 'MERCH',
                                                    interestRate: 0,
                                                    total: 4200,
                                                    value: 1400,
                                                  },
                                                ],
                                                total: 4200,
                                                value: 1400,
                                              },
                                              {
                                                count: 4,
                                                hasInterestRate: false,
                                                interestRate: 0,
                                                sellerMerchantInstallments: [
                                                  {
                                                    count: 4,
                                                    hasInterestRate: false,
                                                    id: 'MERCH',
                                                    interestRate: 0,
                                                    total: 4200,
                                                    value: 1050,
                                                  },
                                                ],
                                                total: 4200,
                                                value: 1050,
                                              },
                                            ],
                                            paymentGroupName: 'creditCardPaymentGroup',
                                            paymentName: 'Visa',
                                            paymentSystem: '2',
                                            value: 4200,
                                          },
                                          {
                                            bin: null,
                                            installments: [
                                              {
                                                count: 1,
                                                hasInterestRate: false,
                                                interestRate: 0,
                                                sellerMerchantInstallments: [
                                                  {
                                                    count: 1,
                                                    hasInterestRate: false,
                                                    id: 'MERCH',
                                                    interestRate: 0,
                                                    total: 4200,
                                                    value: 4200,
                                                  },
                                                ],
                                                total: 4200,
                                                value: 4200,
                                              },
                                            ],
                                            paymentGroupName: 'promissoryPaymentGroup',
                                            paymentName: 'Promissory',
                                            paymentSystem: '17',
                                            value: 4200,
                                          },
                                        ],
                                        paymentSystems: [
                                          {
                                            availablePayments: null,
                                            description: null,
                                            dueDate: '2021-07-01T18:43:00.0264384Z',
                                            groupName: 'promissoryPaymentGroup',
                                            id: 17,
                                            isCustom: false,
                                            name: 'Promissory',
                                            requiresAuthentication: false,
                                            requiresDocument: false,
                                            stringId: '17',
                                            template: 'promissoryPaymentGroup-template',
                                            validator: null,
                                          },
                                          {
                                            availablePayments: null,
                                            description: null,
                                            dueDate: '2021-07-01T18:43:00.0264384Z',
                                            groupName: 'creditCardPaymentGroup',
                                            id: 2,
                                            isCustom: false,
                                            name: 'Visa',
                                            requiresAuthentication: false,
                                            requiresDocument: false,
                                            stringId: '2',
                                            template: 'creditCardPaymentGroup-template',
                                            validator: null,
                                          },
                                        ],
                                        payments: [],
                                      },
                                    ],
                                  }),
                                ),
                                Price: v.pipe(
                                  v.number(),
                                  v.description('Price of the product.'),
                                  v.metadata({ examples: [42] }),
                                ),
                                PriceValidUntil: v.pipe(
                                  v.string(),
                                  v.description('Price of the product valid until a certain date.'),
                                  v.metadata({ examples: ['4000-01-01T03:00:00Z'] }),
                                ),
                                PriceWithoutDiscount: v.pipe(
                                  v.number(),
                                  v.description('Price of the product without discount.'),
                                  v.metadata({ examples: [42] }),
                                ),
                                RewardValue: v.pipe(
                                  v.number(),
                                  v.description('Reward value of the product.'),
                                  v.metadata({ examples: [0] }),
                                ),
                                SaleChannel: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Trade policy which the product is contained.'),
                                  v.metadata({ examples: [0] }),
                                ),
                                Tax: v.pipe(
                                  v.number(),
                                  v.description('Tax of the product.'),
                                  v.metadata({ examples: [0] }),
                                ),
                                Teasers: v.pipe(
                                  v.array(v.any()),
                                  v.description('Teasers.'),
                                  v.metadata({ examples: [[]] }),
                                ),
                              }),
                              v.description('AKA Commertial Condition.'),
                              v.metadata({
                                examples: [
                                  {
                                    AvailableQuantity: 16,
                                    BuyTogether: [],
                                    CacheVersionUsedToCallCheckout:
                                      '95EF7E5476DF276E679167A399FE3103_',
                                    DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                                    DeliverySlaSamplesPerRegion: {
                                      '0': { DeliverySlaPerTypes: [], Region: null },
                                    },
                                    DiscountHighLight: [],
                                    GetInfoErrorMessage: null,
                                    GiftSkuIds: [],
                                    Installments: [
                                      {
                                        InterestRate: 0,
                                        Name: 'Visa à vista',
                                        NumberOfInstallments: 1,
                                        PaymentSystemGroupName: 'creditCardPaymentGroup',
                                        PaymentSystemName: 'Visa',
                                        TotalValuePlusInterestRate: 42,
                                        Value: 42,
                                      },
                                      {
                                        InterestRate: 0,
                                        Name: 'Visa 2 vezes sem juros',
                                        NumberOfInstallments: 2,
                                        PaymentSystemGroupName: 'creditCardPaymentGroup',
                                        PaymentSystemName: 'Visa',
                                        TotalValuePlusInterestRate: 42,
                                        Value: 21,
                                      },
                                      {
                                        InterestRate: 0,
                                        Name: 'Visa 3 vezes sem juros',
                                        NumberOfInstallments: 3,
                                        PaymentSystemGroupName: 'creditCardPaymentGroup',
                                        PaymentSystemName: 'Visa',
                                        TotalValuePlusInterestRate: 42,
                                        Value: 14,
                                      },
                                      {
                                        InterestRate: 0,
                                        Name: 'Visa 4 vezes sem juros',
                                        NumberOfInstallments: 4,
                                        PaymentSystemGroupName: 'creditCardPaymentGroup',
                                        PaymentSystemName: 'Visa',
                                        TotalValuePlusInterestRate: 42,
                                        Value: 10.5,
                                      },
                                      {
                                        InterestRate: 0,
                                        Name: 'Promissory à vista',
                                        NumberOfInstallments: 1,
                                        PaymentSystemGroupName: 'promissoryPaymentGroup',
                                        PaymentSystemName: 'Promissory',
                                        TotalValuePlusInterestRate: 42,
                                        Value: 42,
                                      },
                                    ],
                                    IsAvailable: true,
                                    ItemMetadataAttachment: [],
                                    ListPrice: 42,
                                    PaymentOptions: {
                                      availableAccounts: [],
                                      availableTokens: [],
                                      giftCardMessages: [],
                                      giftCards: [],
                                      installmentOptions: [
                                        {
                                          bin: null,
                                          installments: [
                                            {
                                              count: 1,
                                              hasInterestRate: false,
                                              interestRate: 0,
                                              sellerMerchantInstallments: [
                                                {
                                                  count: 1,
                                                  hasInterestRate: false,
                                                  id: 'MERCH',
                                                  interestRate: 0,
                                                  total: 4200,
                                                  value: 4200,
                                                },
                                              ],
                                              total: 4200,
                                              value: 4200,
                                            },
                                            {
                                              count: 2,
                                              hasInterestRate: false,
                                              interestRate: 0,
                                              sellerMerchantInstallments: [
                                                {
                                                  count: 2,
                                                  hasInterestRate: false,
                                                  id: 'MERCH',
                                                  interestRate: 0,
                                                  total: 4200,
                                                  value: 2100,
                                                },
                                              ],
                                              total: 4200,
                                              value: 2100,
                                            },
                                            {
                                              count: 3,
                                              hasInterestRate: false,
                                              interestRate: 0,
                                              sellerMerchantInstallments: [
                                                {
                                                  count: 3,
                                                  hasInterestRate: false,
                                                  id: 'MERCH',
                                                  interestRate: 0,
                                                  total: 4200,
                                                  value: 1400,
                                                },
                                              ],
                                              total: 4200,
                                              value: 1400,
                                            },
                                            {
                                              count: 4,
                                              hasInterestRate: false,
                                              interestRate: 0,
                                              sellerMerchantInstallments: [
                                                {
                                                  count: 4,
                                                  hasInterestRate: false,
                                                  id: 'MERCH',
                                                  interestRate: 0,
                                                  total: 4200,
                                                  value: 1050,
                                                },
                                              ],
                                              total: 4200,
                                              value: 1050,
                                            },
                                          ],
                                          paymentGroupName: 'creditCardPaymentGroup',
                                          paymentName: 'Visa',
                                          paymentSystem: '2',
                                          value: 4200,
                                        },
                                        {
                                          bin: null,
                                          installments: [
                                            {
                                              count: 1,
                                              hasInterestRate: false,
                                              interestRate: 0,
                                              sellerMerchantInstallments: [
                                                {
                                                  count: 1,
                                                  hasInterestRate: false,
                                                  id: 'MERCH',
                                                  interestRate: 0,
                                                  total: 4200,
                                                  value: 4200,
                                                },
                                              ],
                                              total: 4200,
                                              value: 4200,
                                            },
                                          ],
                                          paymentGroupName: 'promissoryPaymentGroup',
                                          paymentName: 'Promissory',
                                          paymentSystem: '17',
                                          value: 4200,
                                        },
                                      ],
                                      paymentSystems: [
                                        {
                                          availablePayments: null,
                                          description: null,
                                          dueDate: '2021-07-01T18:43:00.0264384Z',
                                          groupName: 'promissoryPaymentGroup',
                                          id: 17,
                                          isCustom: false,
                                          name: 'Promissory',
                                          requiresAuthentication: false,
                                          requiresDocument: false,
                                          stringId: '17',
                                          template: 'promissoryPaymentGroup-template',
                                          validator: null,
                                        },
                                        {
                                          availablePayments: null,
                                          description: null,
                                          dueDate: '2021-07-01T18:43:00.0264384Z',
                                          groupName: 'creditCardPaymentGroup',
                                          id: 2,
                                          isCustom: false,
                                          name: 'Visa',
                                          requiresAuthentication: false,
                                          requiresDocument: false,
                                          stringId: '2',
                                          template: 'creditCardPaymentGroup-template',
                                          validator: null,
                                        },
                                      ],
                                      payments: [],
                                    },
                                    Price: 42,
                                    PriceValidUntil: '4000-01-01T03:00:00Z',
                                    PriceWithoutDiscount: 42,
                                    RewardValue: 0,
                                    SaleChannel: 0,
                                    Tax: 0,
                                    Teasers: [],
                                  },
                                ],
                              }),
                            ),
                            sellerDefault: v.pipe(
                              v.boolean(),
                              v.description('If the seller is default or not.'),
                              v.metadata({ examples: [true] }),
                            ),
                            sellerId: v.pipe(
                              v.string(),
                              v.description('SKU seller ID.'),
                              v.metadata({ examples: ['1'] }),
                            ),
                            sellerName: v.pipe(
                              v.string(),
                              v.description('SKU seller name.'),
                              v.metadata({
                                examples: ['COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE'],
                              }),
                            ),
                          }),
                          v.metadata({
                            examples: [
                              {
                                addToCartLink:
                                  'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                                commertialOffer: {
                                  AvailableQuantity: 16,
                                  BuyTogether: [],
                                  CacheVersionUsedToCallCheckout:
                                    '95EF7E5476DF276E679167A399FE3103_',
                                  DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                                  DeliverySlaSamplesPerRegion: {
                                    '0': { DeliverySlaPerTypes: [], Region: null },
                                  },
                                  DiscountHighLight: [],
                                  GetInfoErrorMessage: null,
                                  GiftSkuIds: [],
                                  Installments: [
                                    {
                                      InterestRate: 0,
                                      Name: 'Visa à vista',
                                      NumberOfInstallments: 1,
                                      PaymentSystemGroupName: 'creditCardPaymentGroup',
                                      PaymentSystemName: 'Visa',
                                      TotalValuePlusInterestRate: 42,
                                      Value: 42,
                                    },
                                    {
                                      InterestRate: 0,
                                      Name: 'Visa 2 vezes sem juros',
                                      NumberOfInstallments: 2,
                                      PaymentSystemGroupName: 'creditCardPaymentGroup',
                                      PaymentSystemName: 'Visa',
                                      TotalValuePlusInterestRate: 42,
                                      Value: 21,
                                    },
                                    {
                                      InterestRate: 0,
                                      Name: 'Visa 3 vezes sem juros',
                                      NumberOfInstallments: 3,
                                      PaymentSystemGroupName: 'creditCardPaymentGroup',
                                      PaymentSystemName: 'Visa',
                                      TotalValuePlusInterestRate: 42,
                                      Value: 14,
                                    },
                                    {
                                      InterestRate: 0,
                                      Name: 'Visa 4 vezes sem juros',
                                      NumberOfInstallments: 4,
                                      PaymentSystemGroupName: 'creditCardPaymentGroup',
                                      PaymentSystemName: 'Visa',
                                      TotalValuePlusInterestRate: 42,
                                      Value: 10.5,
                                    },
                                    {
                                      InterestRate: 0,
                                      Name: 'Promissory à vista',
                                      NumberOfInstallments: 1,
                                      PaymentSystemGroupName: 'promissoryPaymentGroup',
                                      PaymentSystemName: 'Promissory',
                                      TotalValuePlusInterestRate: 42,
                                      Value: 42,
                                    },
                                  ],
                                  IsAvailable: true,
                                  ItemMetadataAttachment: [],
                                  ListPrice: 42,
                                  PaymentOptions: {
                                    availableAccounts: [],
                                    availableTokens: [],
                                    giftCardMessages: [],
                                    giftCards: [],
                                    installmentOptions: [
                                      {
                                        bin: null,
                                        installments: [
                                          {
                                            count: 1,
                                            hasInterestRate: false,
                                            interestRate: 0,
                                            sellerMerchantInstallments: [
                                              {
                                                count: 1,
                                                hasInterestRate: false,
                                                id: 'MERCH',
                                                interestRate: 0,
                                                total: 4200,
                                                value: 4200,
                                              },
                                            ],
                                            total: 4200,
                                            value: 4200,
                                          },
                                          {
                                            count: 2,
                                            hasInterestRate: false,
                                            interestRate: 0,
                                            sellerMerchantInstallments: [
                                              {
                                                count: 2,
                                                hasInterestRate: false,
                                                id: 'MERCH',
                                                interestRate: 0,
                                                total: 4200,
                                                value: 2100,
                                              },
                                            ],
                                            total: 4200,
                                            value: 2100,
                                          },
                                          {
                                            count: 3,
                                            hasInterestRate: false,
                                            interestRate: 0,
                                            sellerMerchantInstallments: [
                                              {
                                                count: 3,
                                                hasInterestRate: false,
                                                id: 'MERCH',
                                                interestRate: 0,
                                                total: 4200,
                                                value: 1400,
                                              },
                                            ],
                                            total: 4200,
                                            value: 1400,
                                          },
                                          {
                                            count: 4,
                                            hasInterestRate: false,
                                            interestRate: 0,
                                            sellerMerchantInstallments: [
                                              {
                                                count: 4,
                                                hasInterestRate: false,
                                                id: 'MERCH',
                                                interestRate: 0,
                                                total: 4200,
                                                value: 1050,
                                              },
                                            ],
                                            total: 4200,
                                            value: 1050,
                                          },
                                        ],
                                        paymentGroupName: 'creditCardPaymentGroup',
                                        paymentName: 'Visa',
                                        paymentSystem: '2',
                                        value: 4200,
                                      },
                                      {
                                        bin: null,
                                        installments: [
                                          {
                                            count: 1,
                                            hasInterestRate: false,
                                            interestRate: 0,
                                            sellerMerchantInstallments: [
                                              {
                                                count: 1,
                                                hasInterestRate: false,
                                                id: 'MERCH',
                                                interestRate: 0,
                                                total: 4200,
                                                value: 4200,
                                              },
                                            ],
                                            total: 4200,
                                            value: 4200,
                                          },
                                        ],
                                        paymentGroupName: 'promissoryPaymentGroup',
                                        paymentName: 'Promissory',
                                        paymentSystem: '17',
                                        value: 4200,
                                      },
                                    ],
                                    paymentSystems: [
                                      {
                                        availablePayments: null,
                                        description: null,
                                        dueDate: '2021-07-01T18:43:00.0264384Z',
                                        groupName: 'promissoryPaymentGroup',
                                        id: 17,
                                        isCustom: false,
                                        name: 'Promissory',
                                        requiresAuthentication: false,
                                        requiresDocument: false,
                                        stringId: '17',
                                        template: 'promissoryPaymentGroup-template',
                                        validator: null,
                                      },
                                      {
                                        availablePayments: null,
                                        description: null,
                                        dueDate: '2021-07-01T18:43:00.0264384Z',
                                        groupName: 'creditCardPaymentGroup',
                                        id: 2,
                                        isCustom: false,
                                        name: 'Visa',
                                        requiresAuthentication: false,
                                        requiresDocument: false,
                                        stringId: '2',
                                        template: 'creditCardPaymentGroup-template',
                                        validator: null,
                                      },
                                    ],
                                    payments: [],
                                  },
                                  Price: 42,
                                  PriceValidUntil: '4000-01-01T03:00:00Z',
                                  PriceWithoutDiscount: 42,
                                  RewardValue: 0,
                                  SaleChannel: 0,
                                  Tax: 0,
                                  Teasers: [],
                                },
                                sellerDefault: true,
                                sellerId: '1',
                                sellerName: 'COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE',
                              },
                            ],
                          }),
                        ),
                      ),
                      v.description('Array of SKU sellers.'),
                      v.metadata({
                        examples: [
                          [
                            {
                              addToCartLink:
                                'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                              commertialOffer: {
                                AvailableQuantity: 16,
                                BuyTogether: [],
                                CacheVersionUsedToCallCheckout: '95EF7E5476DF276E679167A399FE3103_',
                                DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                                DeliverySlaSamplesPerRegion: {
                                  '0': { DeliverySlaPerTypes: [], Region: null },
                                },
                                DiscountHighLight: [],
                                GetInfoErrorMessage: null,
                                GiftSkuIds: [],
                                Installments: [
                                  {
                                    InterestRate: 0,
                                    Name: 'Visa à vista',
                                    NumberOfInstallments: 1,
                                    PaymentSystemGroupName: 'creditCardPaymentGroup',
                                    PaymentSystemName: 'Visa',
                                    TotalValuePlusInterestRate: 42,
                                    Value: 42,
                                  },
                                  {
                                    InterestRate: 0,
                                    Name: 'Visa 2 vezes sem juros',
                                    NumberOfInstallments: 2,
                                    PaymentSystemGroupName: 'creditCardPaymentGroup',
                                    PaymentSystemName: 'Visa',
                                    TotalValuePlusInterestRate: 42,
                                    Value: 21,
                                  },
                                  {
                                    InterestRate: 0,
                                    Name: 'Visa 3 vezes sem juros',
                                    NumberOfInstallments: 3,
                                    PaymentSystemGroupName: 'creditCardPaymentGroup',
                                    PaymentSystemName: 'Visa',
                                    TotalValuePlusInterestRate: 42,
                                    Value: 14,
                                  },
                                  {
                                    InterestRate: 0,
                                    Name: 'Visa 4 vezes sem juros',
                                    NumberOfInstallments: 4,
                                    PaymentSystemGroupName: 'creditCardPaymentGroup',
                                    PaymentSystemName: 'Visa',
                                    TotalValuePlusInterestRate: 42,
                                    Value: 10.5,
                                  },
                                  {
                                    InterestRate: 0,
                                    Name: 'Promissory à vista',
                                    NumberOfInstallments: 1,
                                    PaymentSystemGroupName: 'promissoryPaymentGroup',
                                    PaymentSystemName: 'Promissory',
                                    TotalValuePlusInterestRate: 42,
                                    Value: 42,
                                  },
                                ],
                                IsAvailable: true,
                                ItemMetadataAttachment: [],
                                ListPrice: 42,
                                PaymentOptions: {
                                  availableAccounts: [],
                                  availableTokens: [],
                                  giftCardMessages: [],
                                  giftCards: [],
                                  installmentOptions: [
                                    {
                                      bin: null,
                                      installments: [
                                        {
                                          count: 1,
                                          hasInterestRate: false,
                                          interestRate: 0,
                                          sellerMerchantInstallments: [
                                            {
                                              count: 1,
                                              hasInterestRate: false,
                                              id: 'MERCH',
                                              interestRate: 0,
                                              total: 4200,
                                              value: 4200,
                                            },
                                          ],
                                          total: 4200,
                                          value: 4200,
                                        },
                                        {
                                          count: 2,
                                          hasInterestRate: false,
                                          interestRate: 0,
                                          sellerMerchantInstallments: [
                                            {
                                              count: 2,
                                              hasInterestRate: false,
                                              id: 'MERCH',
                                              interestRate: 0,
                                              total: 4200,
                                              value: 2100,
                                            },
                                          ],
                                          total: 4200,
                                          value: 2100,
                                        },
                                        {
                                          count: 3,
                                          hasInterestRate: false,
                                          interestRate: 0,
                                          sellerMerchantInstallments: [
                                            {
                                              count: 3,
                                              hasInterestRate: false,
                                              id: 'MERCH',
                                              interestRate: 0,
                                              total: 4200,
                                              value: 1400,
                                            },
                                          ],
                                          total: 4200,
                                          value: 1400,
                                        },
                                        {
                                          count: 4,
                                          hasInterestRate: false,
                                          interestRate: 0,
                                          sellerMerchantInstallments: [
                                            {
                                              count: 4,
                                              hasInterestRate: false,
                                              id: 'MERCH',
                                              interestRate: 0,
                                              total: 4200,
                                              value: 1050,
                                            },
                                          ],
                                          total: 4200,
                                          value: 1050,
                                        },
                                      ],
                                      paymentGroupName: 'creditCardPaymentGroup',
                                      paymentName: 'Visa',
                                      paymentSystem: '2',
                                      value: 4200,
                                    },
                                    {
                                      bin: null,
                                      installments: [
                                        {
                                          count: 1,
                                          hasInterestRate: false,
                                          interestRate: 0,
                                          sellerMerchantInstallments: [
                                            {
                                              count: 1,
                                              hasInterestRate: false,
                                              id: 'MERCH',
                                              interestRate: 0,
                                              total: 4200,
                                              value: 4200,
                                            },
                                          ],
                                          total: 4200,
                                          value: 4200,
                                        },
                                      ],
                                      paymentGroupName: 'promissoryPaymentGroup',
                                      paymentName: 'Promissory',
                                      paymentSystem: '17',
                                      value: 4200,
                                    },
                                  ],
                                  paymentSystems: [
                                    {
                                      availablePayments: null,
                                      description: null,
                                      dueDate: '2021-07-01T18:43:00.0264384Z',
                                      groupName: 'promissoryPaymentGroup',
                                      id: 17,
                                      isCustom: false,
                                      name: 'Promissory',
                                      requiresAuthentication: false,
                                      requiresDocument: false,
                                      stringId: '17',
                                      template: 'promissoryPaymentGroup-template',
                                      validator: null,
                                    },
                                    {
                                      availablePayments: null,
                                      description: null,
                                      dueDate: '2021-07-01T18:43:00.0264384Z',
                                      groupName: 'creditCardPaymentGroup',
                                      id: 2,
                                      isCustom: false,
                                      name: 'Visa',
                                      requiresAuthentication: false,
                                      requiresDocument: false,
                                      stringId: '2',
                                      template: 'creditCardPaymentGroup-template',
                                      validator: null,
                                    },
                                  ],
                                  payments: [],
                                },
                                Price: 42,
                                PriceValidUntil: '4000-01-01T03:00:00Z',
                                PriceWithoutDiscount: 42,
                                RewardValue: 0,
                                SaleChannel: 0,
                                Tax: 0,
                                Teasers: [],
                              },
                              sellerDefault: true,
                              sellerId: '1',
                              sellerName: 'COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE',
                            },
                          ],
                        ],
                      }),
                    ),
                    unitMultiplier: v.pipe(
                      v.number(),
                      v.description(
                        'numerical unit that multiplies the selected quantity of the product when it is inserted in the cart.',
                      ),
                      v.metadata({ examples: [1] }),
                    ),
                  }),
                  v.metadata({
                    examples: [
                      {
                        Videos: [],
                        complementName: '',
                        ean: '',
                        estimatedDateArrival: null,
                        images: [
                          {
                            imageId: '155489',
                            imageLabel: '',
                            imageLastModified: '2020-10-07T12:49:27.5800000Z',
                            imageTag:
                              '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                            imageText: 'hoegaarden-kit',
                            imageUrl:
                              'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                          },
                        ],
                        isKit: true,
                        itemId: '310118469',
                        kitItems: [{ amount: 6, itemId: '310118466' }],
                        measurementUnit: 'un',
                        modalType: null,
                        name: 'Kit com 6',
                        nameComplete: 'Kit de Hoegaarden Kit com 6',
                        referenceId: [{ Key: 'RefId', Value: '000806' }],
                        sellers: [
                          {
                            addToCartLink:
                              'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                            commertialOffer: {
                              AvailableQuantity: 16,
                              BuyTogether: [],
                              CacheVersionUsedToCallCheckout: '95EF7E5476DF276E679167A399FE3103_',
                              DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                              DeliverySlaSamplesPerRegion: {
                                '0': { DeliverySlaPerTypes: [], Region: null },
                              },
                              DiscountHighLight: [],
                              GetInfoErrorMessage: null,
                              GiftSkuIds: [],
                              Installments: [
                                {
                                  InterestRate: 0,
                                  Name: 'Visa à vista',
                                  NumberOfInstallments: 1,
                                  PaymentSystemGroupName: 'creditCardPaymentGroup',
                                  PaymentSystemName: 'Visa',
                                  TotalValuePlusInterestRate: 42,
                                  Value: 42,
                                },
                                {
                                  InterestRate: 0,
                                  Name: 'Visa 2 vezes sem juros',
                                  NumberOfInstallments: 2,
                                  PaymentSystemGroupName: 'creditCardPaymentGroup',
                                  PaymentSystemName: 'Visa',
                                  TotalValuePlusInterestRate: 42,
                                  Value: 21,
                                },
                                {
                                  InterestRate: 0,
                                  Name: 'Visa 3 vezes sem juros',
                                  NumberOfInstallments: 3,
                                  PaymentSystemGroupName: 'creditCardPaymentGroup',
                                  PaymentSystemName: 'Visa',
                                  TotalValuePlusInterestRate: 42,
                                  Value: 14,
                                },
                                {
                                  InterestRate: 0,
                                  Name: 'Visa 4 vezes sem juros',
                                  NumberOfInstallments: 4,
                                  PaymentSystemGroupName: 'creditCardPaymentGroup',
                                  PaymentSystemName: 'Visa',
                                  TotalValuePlusInterestRate: 42,
                                  Value: 10.5,
                                },
                                {
                                  InterestRate: 0,
                                  Name: 'Promissory à vista',
                                  NumberOfInstallments: 1,
                                  PaymentSystemGroupName: 'promissoryPaymentGroup',
                                  PaymentSystemName: 'Promissory',
                                  TotalValuePlusInterestRate: 42,
                                  Value: 42,
                                },
                              ],
                              IsAvailable: true,
                              ItemMetadataAttachment: [],
                              ListPrice: 42,
                              PaymentOptions: {
                                availableAccounts: [],
                                availableTokens: [],
                                giftCardMessages: [],
                                giftCards: [],
                                installmentOptions: [
                                  {
                                    bin: null,
                                    installments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        interestRate: 0,
                                        sellerMerchantInstallments: [
                                          {
                                            count: 1,
                                            hasInterestRate: false,
                                            id: 'MERCH',
                                            interestRate: 0,
                                            total: 4200,
                                            value: 4200,
                                          },
                                        ],
                                        total: 4200,
                                        value: 4200,
                                      },
                                      {
                                        count: 2,
                                        hasInterestRate: false,
                                        interestRate: 0,
                                        sellerMerchantInstallments: [
                                          {
                                            count: 2,
                                            hasInterestRate: false,
                                            id: 'MERCH',
                                            interestRate: 0,
                                            total: 4200,
                                            value: 2100,
                                          },
                                        ],
                                        total: 4200,
                                        value: 2100,
                                      },
                                      {
                                        count: 3,
                                        hasInterestRate: false,
                                        interestRate: 0,
                                        sellerMerchantInstallments: [
                                          {
                                            count: 3,
                                            hasInterestRate: false,
                                            id: 'MERCH',
                                            interestRate: 0,
                                            total: 4200,
                                            value: 1400,
                                          },
                                        ],
                                        total: 4200,
                                        value: 1400,
                                      },
                                      {
                                        count: 4,
                                        hasInterestRate: false,
                                        interestRate: 0,
                                        sellerMerchantInstallments: [
                                          {
                                            count: 4,
                                            hasInterestRate: false,
                                            id: 'MERCH',
                                            interestRate: 0,
                                            total: 4200,
                                            value: 1050,
                                          },
                                        ],
                                        total: 4200,
                                        value: 1050,
                                      },
                                    ],
                                    paymentGroupName: 'creditCardPaymentGroup',
                                    paymentName: 'Visa',
                                    paymentSystem: '2',
                                    value: 4200,
                                  },
                                  {
                                    bin: null,
                                    installments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        interestRate: 0,
                                        sellerMerchantInstallments: [
                                          {
                                            count: 1,
                                            hasInterestRate: false,
                                            id: 'MERCH',
                                            interestRate: 0,
                                            total: 4200,
                                            value: 4200,
                                          },
                                        ],
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                    paymentGroupName: 'promissoryPaymentGroup',
                                    paymentName: 'Promissory',
                                    paymentSystem: '17',
                                    value: 4200,
                                  },
                                ],
                                paymentSystems: [
                                  {
                                    availablePayments: null,
                                    description: null,
                                    dueDate: '2021-07-01T18:43:00.0264384Z',
                                    groupName: 'promissoryPaymentGroup',
                                    id: 17,
                                    isCustom: false,
                                    name: 'Promissory',
                                    requiresAuthentication: false,
                                    requiresDocument: false,
                                    stringId: '17',
                                    template: 'promissoryPaymentGroup-template',
                                    validator: null,
                                  },
                                  {
                                    availablePayments: null,
                                    description: null,
                                    dueDate: '2021-07-01T18:43:00.0264384Z',
                                    groupName: 'creditCardPaymentGroup',
                                    id: 2,
                                    isCustom: false,
                                    name: 'Visa',
                                    requiresAuthentication: false,
                                    requiresDocument: false,
                                    stringId: '2',
                                    template: 'creditCardPaymentGroup-template',
                                    validator: null,
                                  },
                                ],
                                payments: [],
                              },
                              Price: 42,
                              PriceValidUntil: '4000-01-01T03:00:00Z',
                              PriceWithoutDiscount: 42,
                              RewardValue: 0,
                              SaleChannel: 0,
                              Tax: 0,
                              Teasers: [],
                            },
                            sellerDefault: true,
                            sellerId: '1',
                            sellerName: 'COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE',
                          },
                        ],
                        unitMultiplier: 1,
                      },
                    ],
                  }),
                ),
              ),
              v.description('Array containing the product SKU general information.'),
              v.metadata({
                examples: [
                  [
                    {
                      Videos: [],
                      complementName: '',
                      ean: '',
                      estimatedDateArrival: null,
                      images: [
                        {
                          imageId: '155489',
                          imageLabel: '',
                          imageLastModified: '2020-10-07T12:49:27.5800000Z',
                          imageTag:
                            '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                          imageText: 'hoegaarden-kit',
                          imageUrl:
                            'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                        },
                      ],
                      isKit: true,
                      itemId: '310118469',
                      kitItems: [{ amount: 6, itemId: '310118466' }],
                      measurementUnit: 'un',
                      modalType: null,
                      name: 'Kit com 6',
                      nameComplete: 'Kit de Hoegaarden Kit com 6',
                      referenceId: [{ Key: 'RefId', Value: '000806' }],
                      sellers: [
                        {
                          addToCartLink:
                            'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                          commertialOffer: {
                            AvailableQuantity: 16,
                            BuyTogether: [],
                            CacheVersionUsedToCallCheckout: '95EF7E5476DF276E679167A399FE3103_',
                            DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                            DeliverySlaSamplesPerRegion: {
                              '0': { DeliverySlaPerTypes: [], Region: null },
                            },
                            DiscountHighLight: [],
                            GetInfoErrorMessage: null,
                            GiftSkuIds: [],
                            Installments: [
                              {
                                InterestRate: 0,
                                Name: 'Visa à vista',
                                NumberOfInstallments: 1,
                                PaymentSystemGroupName: 'creditCardPaymentGroup',
                                PaymentSystemName: 'Visa',
                                TotalValuePlusInterestRate: 42,
                                Value: 42,
                              },
                              {
                                InterestRate: 0,
                                Name: 'Visa 2 vezes sem juros',
                                NumberOfInstallments: 2,
                                PaymentSystemGroupName: 'creditCardPaymentGroup',
                                PaymentSystemName: 'Visa',
                                TotalValuePlusInterestRate: 42,
                                Value: 21,
                              },
                              {
                                InterestRate: 0,
                                Name: 'Visa 3 vezes sem juros',
                                NumberOfInstallments: 3,
                                PaymentSystemGroupName: 'creditCardPaymentGroup',
                                PaymentSystemName: 'Visa',
                                TotalValuePlusInterestRate: 42,
                                Value: 14,
                              },
                              {
                                InterestRate: 0,
                                Name: 'Visa 4 vezes sem juros',
                                NumberOfInstallments: 4,
                                PaymentSystemGroupName: 'creditCardPaymentGroup',
                                PaymentSystemName: 'Visa',
                                TotalValuePlusInterestRate: 42,
                                Value: 10.5,
                              },
                              {
                                InterestRate: 0,
                                Name: 'Promissory à vista',
                                NumberOfInstallments: 1,
                                PaymentSystemGroupName: 'promissoryPaymentGroup',
                                PaymentSystemName: 'Promissory',
                                TotalValuePlusInterestRate: 42,
                                Value: 42,
                              },
                            ],
                            IsAvailable: true,
                            ItemMetadataAttachment: [],
                            ListPrice: 42,
                            PaymentOptions: {
                              availableAccounts: [],
                              availableTokens: [],
                              giftCardMessages: [],
                              giftCards: [],
                              installmentOptions: [
                                {
                                  bin: null,
                                  installments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 1,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 4200,
                                        },
                                      ],
                                      total: 4200,
                                      value: 4200,
                                    },
                                    {
                                      count: 2,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 2,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 2100,
                                        },
                                      ],
                                      total: 4200,
                                      value: 2100,
                                    },
                                    {
                                      count: 3,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 3,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 1400,
                                        },
                                      ],
                                      total: 4200,
                                      value: 1400,
                                    },
                                    {
                                      count: 4,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 4,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 1050,
                                        },
                                      ],
                                      total: 4200,
                                      value: 1050,
                                    },
                                  ],
                                  paymentGroupName: 'creditCardPaymentGroup',
                                  paymentName: 'Visa',
                                  paymentSystem: '2',
                                  value: 4200,
                                },
                                {
                                  bin: null,
                                  installments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 1,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 4200,
                                        },
                                      ],
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  paymentGroupName: 'promissoryPaymentGroup',
                                  paymentName: 'Promissory',
                                  paymentSystem: '17',
                                  value: 4200,
                                },
                              ],
                              paymentSystems: [
                                {
                                  availablePayments: null,
                                  description: null,
                                  dueDate: '2021-07-01T18:43:00.0264384Z',
                                  groupName: 'promissoryPaymentGroup',
                                  id: 17,
                                  isCustom: false,
                                  name: 'Promissory',
                                  requiresAuthentication: false,
                                  requiresDocument: false,
                                  stringId: '17',
                                  template: 'promissoryPaymentGroup-template',
                                  validator: null,
                                },
                                {
                                  availablePayments: null,
                                  description: null,
                                  dueDate: '2021-07-01T18:43:00.0264384Z',
                                  groupName: 'creditCardPaymentGroup',
                                  id: 2,
                                  isCustom: false,
                                  name: 'Visa',
                                  requiresAuthentication: false,
                                  requiresDocument: false,
                                  stringId: '2',
                                  template: 'creditCardPaymentGroup-template',
                                  validator: null,
                                },
                              ],
                              payments: [],
                            },
                            Price: 42,
                            PriceValidUntil: '4000-01-01T03:00:00Z',
                            PriceWithoutDiscount: 42,
                            RewardValue: 0,
                            SaleChannel: 0,
                            Tax: 0,
                            Teasers: [],
                          },
                          sellerDefault: true,
                          sellerId: '1',
                          sellerName: 'COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE',
                        },
                      ],
                      unitMultiplier: 1,
                    },
                  ],
                ],
              }),
            ),
            link: v.pipe(
              v.string(),
              v.description('Product URL.'),
              v.metadata({
                examples: ['https://merch.vtexcommercestable.com.br/kit-6-cerveja-hoegaarden/p'],
              }),
            ),
            linkText: v.pipe(
              v.string(),
              v.description('Product URL.'),
              v.metadata({ examples: ['kit-6-cerveja-hoegaarden'] }),
            ),
            metaTagDescription: v.pipe(
              v.string(),
              v.description(
                "Brief description of the category. It's recommended that you don't exceed 150 characters so that the search engines can display it correctly in the results page.",
              ),
              v.metadata({ examples: ['Category for Beers'] }),
            ),
            productClusters: v.pipe(
              v.object({}),
              v.description("Product clusters' IDs and names."),
              v.metadata({
                examples: [
                  {
                    '138': 'teste2',
                    '143': 'NaoPesquisavel',
                    '146': 'colecaotestesubcategoria',
                    '161': 'merch_import_test1',
                  },
                ],
              }),
            ),
            productId: v.pipe(
              v.string(),
              v.description('Product unique identifier.'),
              v.metadata({ examples: ['35'] }),
            ),
            productName: v.pipe(
              v.string(),
              v.description('Product name.'),
              v.metadata({ examples: ['Kit de Hoegaarden'] }),
            ),
            productReference: v.pipe(
              v.string(),
              v.description('Product reference.'),
              v.metadata({ examples: ['000806'] }),
            ),
            productReferenceCode: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description('Product reference ID.'),
              v.metadata({ examples: [1234] }),
            ),
            productTitle: v.pipe(
              v.string(),
              v.description(
                'Text that is in the browser tab and corresponds to the title of the product page. This field is important for SEO.',
              ),
              v.metadata({ examples: ['Kit 6 cerveja Hoegaarden'] }),
            ),
            releaseDate: v.pipe(
              v.string(),
              v.description('Product release date.'),
              v.metadata({ examples: ['2020-10-07T00:00:00'] }),
            ),
            searchableClusters: v.pipe(
              v.object({}),
              v.description('Searchable clusters IDs and names'),
              v.metadata({ examples: [{ '138': 'teste2' }] }),
            ),
          }),
          v.check((input) =>
            [
              'Percentuals',
              'Percentual',
              'Total',
              'Teste de Api',
              'Ale',
              'Teste da Api2',
              'Alcool',
            ].every((key) => key in input),
          ),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPubProductsCrosssellingWhosawalsosawProductId: t.procedure
    .input(
      v.object({
        productId: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      }),
    )
    .output(
      v.array(
        v.pipe(
          v.looseObject({
            allSpecifications: v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.description('Product specification.'),
                  v.metadata({ examples: ['Percentual'] }),
                ),
              ),
              v.description("Array of the product's specifications."),
              v.metadata({ examples: [['Percentuals', 'Percentual']] }),
            ),
            allSpecificationsGroups: v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.description('Product specification group'),
                  v.metadata({ examples: ['Teste da Api2'] }),
                ),
              ),
              v.description("Array of the product's specifications groups."),
              v.metadata({ examples: [['Total', 'Teste da Api2']] }),
            ),
            brand: v.pipe(
              v.string(),
              v.description('Brand name.'),
              v.metadata({ examples: ['Hoegaarden'] }),
            ),
            brandId: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Product brand ID.'),
              v.metadata({ examples: [2000004] }),
            ),
            brandImageUrl: v.pipe(
              v.string(),
              v.description("Product's brand image URL."),
              v.metadata({
                examples: ['https://merch.vteximg.com.br/arquivos/ids/155532/hoegardden-logo.jpg'],
              }),
            ),
            categories: v.pipe(
              v.array(v.any()),
              v.description("Array of the product's categories URLs."),
              v.metadata({ examples: [['/Beers Beers Mesmo/']] }),
            ),
            categoriesIds: v.pipe(
              v.array(v.any()),
              v.description("Array of the product's categories IDs."),
              v.metadata({ examples: [['/1/']] }),
            ),
            categoryId: v.pipe(
              v.string(),
              v.description('Product category ID.'),
              v.metadata({ examples: ['1'] }),
            ),
            clusterHighlights: v.pipe(
              v.object({}),
              v.description('Cluster highlight ID and name.'),
              v.metadata({ examples: [{ '138': 'teste2' }] }),
            ),
            description: v.pipe(
              v.nullable(v.string()),
              v.description(
                'Description of the main information related to the product. A simple and easy to understand summary for the customer.',
              ),
              v.metadata({ examples: ['Description example'] }),
            ),
            items: v.pipe(
              v.array(
                v.pipe(
                  v.object({
                    Videos: v.pipe(
                      v.array(v.any()),
                      v.description('Videos.'),
                      v.metadata({ examples: [[]] }),
                    ),
                    complementName: v.pipe(
                      v.string(),
                      v.description('SKU complement name.'),
                      v.metadata({ examples: ['Complement name'] }),
                    ),
                    ean: v.pipe(
                      v.string(),
                      v.description(
                        'SKU unique identification code (barcode), accepts up to 13 numerical characters.',
                      ),
                      v.metadata({ examples: ['12345567'] }),
                    ),
                    estimatedDateArrival: v.pipe(
                      v.nullable(v.string()),
                      v.description('Estimated date arrival.'),
                      v.metadata({ examples: [''] }),
                    ),
                    images: v.pipe(
                      v.array(
                        v.pipe(
                          v.object({
                            imageId: v.pipe(
                              v.string(),
                              v.description('Image ID.'),
                              v.metadata({ examples: ['155489'] }),
                            ),
                            imageLabel: v.pipe(
                              v.string(),
                              v.description('Image label.'),
                              v.metadata({ examples: ['Label test'] }),
                            ),
                            imageLastModified: v.pipe(
                              v.string(),
                              v.description('Date and time of the last update of the image.'),
                              v.metadata({ examples: ['2020-10-07T12:49:27.5800000Z'] }),
                            ),
                            imageTag: v.pipe(
                              v.string(),
                              v.description('Image tag.'),
                              v.metadata({
                                examples: [
                                  '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                                ],
                              }),
                            ),
                            imageText: v.pipe(
                              v.nullable(v.string()),
                              v.description('Image text.'),
                              v.metadata({ examples: ['hoegaarden-kit'] }),
                            ),
                            imageUrl: v.pipe(
                              v.string(),
                              v.description('Image URL.'),
                              v.metadata({
                                examples: [
                                  'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                                ],
                              }),
                            ),
                          }),
                          v.metadata({
                            examples: [
                              {
                                imageId: '155489',
                                imageLabel: '',
                                imageLastModified: '2020-10-07T12:49:27.5800000Z',
                                imageTag:
                                  '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                                imageText: 'hoegaarden-kit',
                                imageUrl:
                                  'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                              },
                            ],
                          }),
                        ),
                      ),
                      v.description('Array of information about the SKU image.'),
                      v.metadata({
                        examples: [
                          [
                            {
                              imageId: '155489',
                              imageLabel: '',
                              imageLastModified: '2020-10-07T12:49:27.5800000Z',
                              imageTag:
                                '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                              imageText: 'hoegaarden-kit',
                              imageUrl:
                                'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                            },
                          ],
                        ],
                      }),
                    ),
                    isKit: v.pipe(
                      v.boolean(),
                      v.description('If the SKU is part of a kit.'),
                      v.metadata({ examples: [true] }),
                    ),
                    itemId: v.pipe(
                      v.string(),
                      v.description('SKU ID.'),
                      v.metadata({ examples: ['310118469'] }),
                    ),
                    kitItems: v.pipe(
                      v.array(
                        v.pipe(
                          v.object({
                            amount: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Amount of the SKU component in the kit.'),
                              v.metadata({ examples: [6] }),
                            ),
                            itemId: v.pipe(
                              v.string(),
                              v.description('SKU kit component ID.'),
                              v.metadata({ examples: ['310118466'] }),
                            ),
                          }),
                          v.metadata({ examples: [{ amount: 6, itemId: '310118466' }] }),
                        ),
                      ),
                      v.description('Array with information of SKUs components from a Kit.'),
                      v.metadata({ examples: [[{ amount: 6, itemId: '310118466' }]] }),
                    ),
                    measurementUnit: v.pipe(
                      v.string(),
                      v.description(
                        "Used only in cases when you need to convert the unit of measure for sale. In common cases, use 'un'.",
                      ),
                      v.metadata({ examples: ['un'] }),
                    ),
                    modalType: v.pipe(
                      v.nullable(v.string()),
                      v.description('Modal Type.'),
                      v.metadata({ examples: ['Modal Type test'] }),
                    ),
                    name: v.pipe(
                      v.string(),
                      v.description('SKU name.'),
                      v.metadata({ examples: ['Kit com 6'] }),
                    ),
                    nameComplete: v.pipe(
                      v.string(),
                      v.description('SKU complete name.'),
                      v.metadata({ examples: ['Kit de Hoegaarden Kit com 6'] }),
                    ),
                    referenceId: v.pipe(
                      v.array(
                        v.pipe(
                          v.object({
                            Key: v.pipe(
                              v.string(),
                              v.description('Reference Code.'),
                              v.metadata({ examples: ['RefId'] }),
                            ),
                            Value: v.pipe(
                              v.string(),
                              v.description(
                                'Unique reference code used internally for organizational purposes.',
                              ),
                              v.metadata({ examples: ['000806'] }),
                            ),
                          }),
                          v.metadata({ examples: [{ Key: 'RefId', Value: '000806' }] }),
                        ),
                      ),
                      v.description('Reference code ID.'),
                      v.metadata({ examples: [[{ Key: 'RefId', Value: '000806' }]] }),
                    ),
                    sellers: v.pipe(
                      v.array(
                        v.pipe(
                          v.object({
                            addToCartLink: v.pipe(
                              v.string(),
                              v.description('URL to add the product to the cart.'),
                              v.metadata({
                                examples: [
                                  'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                                ],
                              }),
                            ),
                            commertialOffer: v.pipe(
                              v.object({
                                AvailableQuantity: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Use the `IsAvailable` field instead.'),
                                  v.metadata({ examples: [16] }),
                                ),
                                BuyTogether: v.pipe(
                                  v.array(v.any()),
                                  v.description(
                                    'Array of other products that can be bought together with the product in question.',
                                  ),
                                  v.metadata({ examples: [[]] }),
                                ),
                                CacheVersionUsedToCallCheckout: v.pipe(
                                  v.string(),
                                  v.description('Cache version used to call checkout.'),
                                  v.metadata({ examples: ['95EF7E5476DF276E679167A399FE3103_'] }),
                                ),
                                DeliverySlaSamples: v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.object({
                                        DeliverySlaPerTypes: v.pipe(
                                          v.array(v.any()),
                                          v.description('Delivery SLA per types.'),
                                          v.metadata({ examples: [[]] }),
                                        ),
                                        Region: v.pipe(
                                          v.nullable(v.string()),
                                          v.description('Region.'),
                                          v.metadata({ examples: [null] }),
                                        ),
                                      }),
                                      v.metadata({
                                        examples: [{ DeliverySlaPerTypes: [], Region: null }],
                                      }),
                                    ),
                                  ),
                                  v.description('Delivery SLA samples.'),
                                  v.metadata({
                                    examples: [[{ DeliverySlaPerTypes: [], Region: null }]],
                                  }),
                                ),
                                DeliverySlaSamplesPerRegion: v.pipe(
                                  v.partial(
                                    v.object({
                                      '0': v.pipe(
                                        v.object({
                                          DeliverySlaPerTypes: v.pipe(
                                            v.array(v.any()),
                                            v.description('Delivery SLA per types.'),
                                            v.metadata({ examples: [[]] }),
                                          ),
                                          Region: v.pipe(
                                            v.nullable(v.string()),
                                            v.description('Region.'),
                                            v.metadata({ examples: [''] }),
                                          ),
                                        }),
                                        v.description('Delivery SLA ID.'),
                                        v.metadata({
                                          examples: [{ DeliverySlaPerTypes: [], Region: null }],
                                        }),
                                      ),
                                    }),
                                  ),
                                  v.description('Delivery SLA samples per region.'),
                                  v.metadata({
                                    examples: [
                                      { '0': { DeliverySlaPerTypes: [], Region: 'null' } },
                                    ],
                                  }),
                                ),
                                DiscountHighLight: v.pipe(
                                  v.array(v.any()),
                                  v.description('Discount hightlight.'),
                                  v.metadata({ examples: [[]] }),
                                ),
                                GetInfoErrorMessage: v.pipe(
                                  v.nullable(v.string()),
                                  v.description('Get info error message.'),
                                  v.metadata({ examples: [null] }),
                                ),
                                GiftSkuIds: v.pipe(
                                  v.array(v.any()),
                                  v.description('Array of SKU gifts IDs.'),
                                  v.metadata({ examples: [[]] }),
                                ),
                                Installments: v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.object({
                                        InterestRate: v.pipe(
                                          v.number(),
                                          v.description('Interest rate of the installment.'),
                                          v.metadata({ examples: [0] }),
                                        ),
                                        Name: v.pipe(
                                          v.string(),
                                          v.description('Name of the installment.'),
                                          v.metadata({ examples: ['Visa à vista'] }),
                                        ),
                                        NumberOfInstallments: v.pipe(
                                          v.pipe(v.number(), v.integer()),
                                          v.description('Number of the installment.'),
                                          v.metadata({ examples: [1] }),
                                        ),
                                        PaymentSystemGroupName: v.pipe(
                                          v.string(),
                                          v.description(
                                            'Payment system group name of the installment.',
                                          ),
                                          v.metadata({ examples: ['creditCardPaymentGroup'] }),
                                        ),
                                        PaymentSystemName: v.pipe(
                                          v.string(),
                                          v.description('Payment system name of the installment.'),
                                          v.metadata({ examples: ['Visa'] }),
                                        ),
                                        TotalValuePlusInterestRate: v.pipe(
                                          v.number(),
                                          v.description(
                                            'Total value plus interest rate of the installment.',
                                          ),
                                          v.metadata({ examples: [42] }),
                                        ),
                                        Value: v.pipe(
                                          v.number(),
                                          v.description('Value of the installment.'),
                                          v.metadata({ examples: [42] }),
                                        ),
                                      }),
                                      v.metadata({
                                        examples: [
                                          {
                                            InterestRate: 0,
                                            Name: 'Visa à vista',
                                            NumberOfInstallments: 1,
                                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                                            PaymentSystemName: 'Visa',
                                            TotalValuePlusInterestRate: 42,
                                            Value: 42,
                                          },
                                        ],
                                      }),
                                    ),
                                  ),
                                  v.description('Installments options.'),
                                  v.metadata({
                                    examples: [
                                      [
                                        {
                                          InterestRate: 0,
                                          Name: 'Visa à vista',
                                          NumberOfInstallments: 1,
                                          PaymentSystemGroupName: 'creditCardPaymentGroup',
                                          PaymentSystemName: 'Visa',
                                          TotalValuePlusInterestRate: 42,
                                          Value: 42,
                                        },
                                        {
                                          InterestRate: 0,
                                          Name: 'Visa 2 vezes sem juros',
                                          NumberOfInstallments: 2,
                                          PaymentSystemGroupName: 'creditCardPaymentGroup',
                                          PaymentSystemName: 'Visa',
                                          TotalValuePlusInterestRate: 42,
                                          Value: 21,
                                        },
                                      ],
                                    ],
                                  }),
                                ),
                                IsAvailable: v.pipe(
                                  v.boolean(),
                                  v.description('If the product is available or not.'),
                                  v.metadata({ examples: [true] }),
                                ),
                                ItemMetadataAttachment: v.pipe(
                                  v.array(v.any()),
                                  v.description('Item metadata attachment.'),
                                  v.metadata({ examples: [[]] }),
                                ),
                                ListPrice: v.pipe(
                                  v.number(),
                                  v.description('List price of the product.'),
                                  v.metadata({ examples: [42] }),
                                ),
                                PaymentOptions: v.pipe(
                                  v.object({
                                    availableAccounts: v.pipe(
                                      v.array(v.any()),
                                      v.description('Available accounts.'),
                                      v.metadata({ examples: [[]] }),
                                    ),
                                    availableTokens: v.pipe(
                                      v.array(v.any()),
                                      v.description('Available tokens.'),
                                      v.metadata({ examples: [[]] }),
                                    ),
                                    giftCardMessages: v.pipe(
                                      v.array(v.any()),
                                      v.description('GiftCardMessages.'),
                                      v.metadata({ examples: [[]] }),
                                    ),
                                    giftCards: v.pipe(
                                      v.array(v.any()),
                                      v.description('GiftCards.'),
                                      v.metadata({ examples: [[]] }),
                                    ),
                                    installmentOptions: v.pipe(
                                      v.array(
                                        v.pipe(
                                          v.object({
                                            bin: v.pipe(
                                              v.nullable(v.string()),
                                              v.description('Bin.'),
                                              v.metadata({ examples: [null] }),
                                            ),
                                            installments: v.pipe(
                                              v.array(
                                                v.pipe(
                                                  v.object({
                                                    count: v.pipe(
                                                      v.pipe(v.number(), v.integer()),
                                                      v.description('Count.'),
                                                      v.metadata({ examples: [1] }),
                                                    ),
                                                    hasInterestRate: v.pipe(
                                                      v.boolean(),
                                                      v.description('Has interest rate.'),
                                                      v.metadata({ examples: [false] }),
                                                    ),
                                                    interestRate: v.pipe(
                                                      v.pipe(v.number(), v.integer()),
                                                      v.description('Interest rate.'),
                                                      v.metadata({ examples: [0] }),
                                                    ),
                                                    sellerMerchantInstallments: v.pipe(
                                                      v.array(
                                                        v.pipe(
                                                          v.object({
                                                            count: v.pipe(
                                                              v.pipe(v.number(), v.integer()),
                                                              v.description('Count.'),
                                                              v.metadata({ examples: [1] }),
                                                            ),
                                                            hasInterestRate: v.pipe(
                                                              v.boolean(),
                                                              v.description('Has interest rate.'),
                                                              v.metadata({ examples: [false] }),
                                                            ),
                                                            id: v.pipe(
                                                              v.string(),
                                                              v.description('ID.'),
                                                              v.metadata({ examples: ['MERCH'] }),
                                                            ),
                                                            interestRate: v.pipe(
                                                              v.pipe(v.number(), v.integer()),
                                                              v.description('Interest rate.'),
                                                              v.metadata({ examples: [0] }),
                                                            ),
                                                            total: v.pipe(
                                                              v.pipe(v.number(), v.integer()),
                                                              v.description('Total.'),
                                                              v.metadata({ examples: [4200] }),
                                                            ),
                                                            value: v.pipe(
                                                              v.pipe(v.number(), v.integer()),
                                                              v.description('Value.'),
                                                              v.metadata({ examples: [4200] }),
                                                            ),
                                                          }),
                                                          v.metadata({
                                                            examples: [
                                                              {
                                                                count: 1,
                                                                hasInterestRate: false,
                                                                id: 'MERCH',
                                                                interestRate: 0,
                                                                total: 4200,
                                                                value: 4200,
                                                              },
                                                            ],
                                                          }),
                                                        ),
                                                      ),
                                                      v.description(
                                                        'Seller merchant installments.',
                                                      ),
                                                      v.metadata({
                                                        examples: [
                                                          [
                                                            {
                                                              count: 1,
                                                              hasInterestRate: false,
                                                              id: 'MERCH',
                                                              interestRate: 0,
                                                              total: 4200,
                                                              value: 4200,
                                                            },
                                                          ],
                                                        ],
                                                      }),
                                                    ),
                                                    total: v.pipe(
                                                      v.pipe(v.number(), v.integer()),
                                                      v.description('Total.'),
                                                      v.metadata({ examples: [4200] }),
                                                    ),
                                                    value: v.pipe(
                                                      v.pipe(v.number(), v.integer()),
                                                      v.description('Value.'),
                                                      v.metadata({ examples: [4200] }),
                                                    ),
                                                  }),
                                                  v.metadata({
                                                    examples: [
                                                      {
                                                        count: 1,
                                                        hasInterestRate: false,
                                                        interestRate: 0,
                                                        sellerMerchantInstallments: [
                                                          {
                                                            count: 1,
                                                            hasInterestRate: false,
                                                            id: 'MERCH',
                                                            interestRate: 0,
                                                            total: 4200,
                                                            value: 4200,
                                                          },
                                                        ],
                                                        total: 4200,
                                                        value: 4200,
                                                      },
                                                    ],
                                                  }),
                                                ),
                                              ),
                                              v.description('Installments.'),
                                              v.metadata({
                                                examples: [
                                                  [
                                                    {
                                                      count: 1,
                                                      hasInterestRate: false,
                                                      interestRate: 0,
                                                      sellerMerchantInstallments: [
                                                        {
                                                          count: 1,
                                                          hasInterestRate: false,
                                                          id: 'MERCH',
                                                          interestRate: 0,
                                                          total: 4200,
                                                          value: 4200,
                                                        },
                                                      ],
                                                      total: 4200,
                                                      value: 4200,
                                                    },
                                                    {
                                                      count: 2,
                                                      hasInterestRate: false,
                                                      interestRate: 0,
                                                      sellerMerchantInstallments: [
                                                        {
                                                          count: 2,
                                                          hasInterestRate: false,
                                                          id: 'MERCH',
                                                          interestRate: 0,
                                                          total: 4200,
                                                          value: 2100,
                                                        },
                                                      ],
                                                      total: 4200,
                                                      value: 2100,
                                                    },
                                                  ],
                                                ],
                                              }),
                                            ),
                                            paymentGroupName: v.pipe(
                                              v.string(),
                                              v.description('Payment group name.'),
                                              v.metadata({ examples: ['creditCardPaymentGroup'] }),
                                            ),
                                            paymentName: v.pipe(
                                              v.string(),
                                              v.description('Payment name.'),
                                              v.metadata({ examples: ['Visa'] }),
                                            ),
                                            paymentSystem: v.pipe(
                                              v.string(),
                                              v.description('Payment system.'),
                                              v.metadata({ examples: ['2'] }),
                                            ),
                                            value: v.pipe(
                                              v.pipe(v.number(), v.integer()),
                                              v.description('Value.'),
                                              v.metadata({ examples: [4200] }),
                                            ),
                                          }),
                                          v.metadata({
                                            examples: [
                                              {
                                                bin: null,
                                                installments: [
                                                  {
                                                    count: 1,
                                                    hasInterestRate: false,
                                                    interestRate: 0,
                                                    sellerMerchantInstallments: [
                                                      {
                                                        count: 1,
                                                        hasInterestRate: false,
                                                        id: 'MERCH',
                                                        interestRate: 0,
                                                        total: 4200,
                                                        value: 4200,
                                                      },
                                                    ],
                                                    total: 4200,
                                                    value: 4200,
                                                  },
                                                  {
                                                    count: 2,
                                                    hasInterestRate: false,
                                                    interestRate: 0,
                                                    sellerMerchantInstallments: [
                                                      {
                                                        count: 2,
                                                        hasInterestRate: false,
                                                        id: 'MERCH',
                                                        interestRate: 0,
                                                        total: 4200,
                                                        value: 2100,
                                                      },
                                                    ],
                                                    total: 4200,
                                                    value: 2100,
                                                  },
                                                  {
                                                    count: 3,
                                                    hasInterestRate: false,
                                                    interestRate: 0,
                                                    sellerMerchantInstallments: [
                                                      {
                                                        count: 3,
                                                        hasInterestRate: false,
                                                        id: 'MERCH',
                                                        interestRate: 0,
                                                        total: 4200,
                                                        value: 1400,
                                                      },
                                                    ],
                                                    total: 4200,
                                                    value: 1400,
                                                  },
                                                  {
                                                    count: 4,
                                                    hasInterestRate: false,
                                                    interestRate: 0,
                                                    sellerMerchantInstallments: [
                                                      {
                                                        count: 4,
                                                        hasInterestRate: false,
                                                        id: 'MERCH',
                                                        interestRate: 0,
                                                        total: 4200,
                                                        value: 1050,
                                                      },
                                                    ],
                                                    total: 4200,
                                                    value: 1050,
                                                  },
                                                ],
                                                paymentGroupName: 'creditCardPaymentGroup',
                                                paymentName: 'Visa',
                                                paymentSystem: '2',
                                                value: 4200,
                                              },
                                            ],
                                          }),
                                        ),
                                      ),
                                      v.description('installment options.'),
                                      v.metadata({
                                        examples: [
                                          [
                                            {
                                              bin: null,
                                              installments: [
                                                {
                                                  count: 1,
                                                  hasInterestRate: false,
                                                  interestRate: 0,
                                                  sellerMerchantInstallments: [
                                                    {
                                                      count: 1,
                                                      hasInterestRate: false,
                                                      id: 'MERCH',
                                                      interestRate: 0,
                                                      total: 4200,
                                                      value: 4200,
                                                    },
                                                  ],
                                                  total: 4200,
                                                  value: 4200,
                                                },
                                                {
                                                  count: 2,
                                                  hasInterestRate: false,
                                                  interestRate: 0,
                                                  sellerMerchantInstallments: [
                                                    {
                                                      count: 2,
                                                      hasInterestRate: false,
                                                      id: 'MERCH',
                                                      interestRate: 0,
                                                      total: 4200,
                                                      value: 2100,
                                                    },
                                                  ],
                                                  total: 4200,
                                                  value: 2100,
                                                },
                                                {
                                                  count: 3,
                                                  hasInterestRate: false,
                                                  interestRate: 0,
                                                  sellerMerchantInstallments: [
                                                    {
                                                      count: 3,
                                                      hasInterestRate: false,
                                                      id: 'MERCH',
                                                      interestRate: 0,
                                                      total: 4200,
                                                      value: 1400,
                                                    },
                                                  ],
                                                  total: 4200,
                                                  value: 1400,
                                                },
                                                {
                                                  count: 4,
                                                  hasInterestRate: false,
                                                  interestRate: 0,
                                                  sellerMerchantInstallments: [
                                                    {
                                                      count: 4,
                                                      hasInterestRate: false,
                                                      id: 'MERCH',
                                                      interestRate: 0,
                                                      total: 4200,
                                                      value: 1050,
                                                    },
                                                  ],
                                                  total: 4200,
                                                  value: 1050,
                                                },
                                              ],
                                              paymentGroupName: 'creditCardPaymentGroup',
                                              paymentName: 'Visa',
                                              paymentSystem: '2',
                                              value: 4200,
                                            },
                                            {
                                              bin: null,
                                              installments: [
                                                {
                                                  count: 1,
                                                  hasInterestRate: false,
                                                  interestRate: 0,
                                                  sellerMerchantInstallments: [
                                                    {
                                                      count: 1,
                                                      hasInterestRate: false,
                                                      id: 'MERCH',
                                                      interestRate: 0,
                                                      total: 4200,
                                                      value: 4200,
                                                    },
                                                  ],
                                                  total: 4200,
                                                  value: 4200,
                                                },
                                              ],
                                              paymentGroupName: 'promissoryPaymentGroup',
                                              paymentName: 'Promissory',
                                              paymentSystem: '17',
                                              value: 4200,
                                            },
                                          ],
                                        ],
                                      }),
                                    ),
                                    paymentSystems: v.pipe(
                                      v.array(
                                        v.pipe(
                                          v.object({
                                            availablePayments: v.pipe(
                                              v.nullable(v.string()),
                                              v.description('Available payments.'),
                                              v.metadata({ examples: [''] }),
                                            ),
                                            description: v.pipe(
                                              v.nullable(v.string()),
                                              v.description('Description.'),
                                              v.metadata({ examples: [''] }),
                                            ),
                                            dueDate: v.pipe(
                                              v.string(),
                                              v.description('Due date.'),
                                              v.metadata({
                                                examples: ['2021-07-01T18:43:00.0264384Z'],
                                              }),
                                            ),
                                            groupName: v.pipe(
                                              v.string(),
                                              v.description('Group name.'),
                                              v.metadata({ examples: ['promissoryPaymentGroup'] }),
                                            ),
                                            id: v.pipe(
                                              v.pipe(v.number(), v.integer()),
                                              v.description('ID.'),
                                              v.metadata({ examples: [17] }),
                                            ),
                                            isCustom: v.pipe(
                                              v.boolean(),
                                              v.description('If is custom or not.'),
                                              v.metadata({ examples: [false] }),
                                            ),
                                            name: v.pipe(
                                              v.string(),
                                              v.description('Name.'),
                                              v.metadata({ examples: ['Promissory'] }),
                                            ),
                                            requiresAuthentication: v.pipe(
                                              v.boolean(),
                                              v.description('If requires authentication.'),
                                              v.metadata({ examples: [false] }),
                                            ),
                                            requiresDocument: v.pipe(
                                              v.boolean(),
                                              v.description('If requires document or not.'),
                                              v.metadata({ examples: [false] }),
                                            ),
                                            stringId: v.pipe(
                                              v.string(),
                                              v.description('String ID.'),
                                              v.metadata({ examples: ['17'] }),
                                            ),
                                            template: v.pipe(
                                              v.string(),
                                              v.description('Template.'),
                                              v.metadata({
                                                examples: ['promissoryPaymentGroup-template'],
                                              }),
                                            ),
                                            validator: v.pipe(
                                              v.nullable(v.string()),
                                              v.description('Validator.'),
                                              v.metadata({ examples: [''] }),
                                            ),
                                          }),
                                          v.metadata({
                                            examples: [
                                              {
                                                availablePayments: null,
                                                description: null,
                                                dueDate: '2021-07-01T18:43:00.0264384Z',
                                                groupName: 'promissoryPaymentGroup',
                                                id: 17,
                                                isCustom: false,
                                                name: 'Promissory',
                                                requiresAuthentication: false,
                                                requiresDocument: false,
                                                stringId: '17',
                                                template: 'promissoryPaymentGroup-template',
                                                validator: null,
                                              },
                                            ],
                                          }),
                                        ),
                                      ),
                                      v.description('Payment systems.'),
                                      v.metadata({
                                        examples: [
                                          [
                                            {
                                              availablePayments: null,
                                              description: null,
                                              dueDate: '2021-07-01T18:43:00.0264384Z',
                                              groupName: 'promissoryPaymentGroup',
                                              id: 17,
                                              isCustom: false,
                                              name: 'Promissory',
                                              requiresAuthentication: false,
                                              requiresDocument: false,
                                              stringId: '17',
                                              template: 'promissoryPaymentGroup-template',
                                              validator: null,
                                            },
                                            {
                                              availablePayments: null,
                                              description: null,
                                              dueDate: '2021-07-01T18:43:00.0264384Z',
                                              groupName: 'creditCardPaymentGroup',
                                              id: 2,
                                              isCustom: false,
                                              name: 'Visa',
                                              requiresAuthentication: false,
                                              requiresDocument: false,
                                              stringId: '2',
                                              template: 'creditCardPaymentGroup-template',
                                              validator: null,
                                            },
                                          ],
                                        ],
                                      }),
                                    ),
                                    payments: v.pipe(
                                      v.array(v.any()),
                                      v.description('Payments.'),
                                      v.metadata({ examples: [[]] }),
                                    ),
                                  }),
                                  v.description('Payment options.'),
                                  v.metadata({
                                    examples: [
                                      {
                                        availableAccounts: [],
                                        availableTokens: [],
                                        giftCardMessages: [],
                                        giftCards: [],
                                        installmentOptions: [
                                          {
                                            bin: null,
                                            installments: [
                                              {
                                                count: 1,
                                                hasInterestRate: false,
                                                interestRate: 0,
                                                sellerMerchantInstallments: [
                                                  {
                                                    count: 1,
                                                    hasInterestRate: false,
                                                    id: 'MERCH',
                                                    interestRate: 0,
                                                    total: 4200,
                                                    value: 4200,
                                                  },
                                                ],
                                                total: 4200,
                                                value: 4200,
                                              },
                                              {
                                                count: 2,
                                                hasInterestRate: false,
                                                interestRate: 0,
                                                sellerMerchantInstallments: [
                                                  {
                                                    count: 2,
                                                    hasInterestRate: false,
                                                    id: 'MERCH',
                                                    interestRate: 0,
                                                    total: 4200,
                                                    value: 2100,
                                                  },
                                                ],
                                                total: 4200,
                                                value: 2100,
                                              },
                                              {
                                                count: 3,
                                                hasInterestRate: false,
                                                interestRate: 0,
                                                sellerMerchantInstallments: [
                                                  {
                                                    count: 3,
                                                    hasInterestRate: false,
                                                    id: 'MERCH',
                                                    interestRate: 0,
                                                    total: 4200,
                                                    value: 1400,
                                                  },
                                                ],
                                                total: 4200,
                                                value: 1400,
                                              },
                                              {
                                                count: 4,
                                                hasInterestRate: false,
                                                interestRate: 0,
                                                sellerMerchantInstallments: [
                                                  {
                                                    count: 4,
                                                    hasInterestRate: false,
                                                    id: 'MERCH',
                                                    interestRate: 0,
                                                    total: 4200,
                                                    value: 1050,
                                                  },
                                                ],
                                                total: 4200,
                                                value: 1050,
                                              },
                                            ],
                                            paymentGroupName: 'creditCardPaymentGroup',
                                            paymentName: 'Visa',
                                            paymentSystem: '2',
                                            value: 4200,
                                          },
                                          {
                                            bin: null,
                                            installments: [
                                              {
                                                count: 1,
                                                hasInterestRate: false,
                                                interestRate: 0,
                                                sellerMerchantInstallments: [
                                                  {
                                                    count: 1,
                                                    hasInterestRate: false,
                                                    id: 'MERCH',
                                                    interestRate: 0,
                                                    total: 4200,
                                                    value: 4200,
                                                  },
                                                ],
                                                total: 4200,
                                                value: 4200,
                                              },
                                            ],
                                            paymentGroupName: 'promissoryPaymentGroup',
                                            paymentName: 'Promissory',
                                            paymentSystem: '17',
                                            value: 4200,
                                          },
                                        ],
                                        paymentSystems: [
                                          {
                                            availablePayments: null,
                                            description: null,
                                            dueDate: '2021-07-01T18:43:00.0264384Z',
                                            groupName: 'promissoryPaymentGroup',
                                            id: 17,
                                            isCustom: false,
                                            name: 'Promissory',
                                            requiresAuthentication: false,
                                            requiresDocument: false,
                                            stringId: '17',
                                            template: 'promissoryPaymentGroup-template',
                                            validator: null,
                                          },
                                          {
                                            availablePayments: null,
                                            description: null,
                                            dueDate: '2021-07-01T18:43:00.0264384Z',
                                            groupName: 'creditCardPaymentGroup',
                                            id: 2,
                                            isCustom: false,
                                            name: 'Visa',
                                            requiresAuthentication: false,
                                            requiresDocument: false,
                                            stringId: '2',
                                            template: 'creditCardPaymentGroup-template',
                                            validator: null,
                                          },
                                        ],
                                        payments: [],
                                      },
                                    ],
                                  }),
                                ),
                                Price: v.pipe(
                                  v.number(),
                                  v.description('Price of the product.'),
                                  v.metadata({ examples: [42] }),
                                ),
                                PriceValidUntil: v.pipe(
                                  v.string(),
                                  v.description('Price of the product valid until a certain date.'),
                                  v.metadata({ examples: ['4000-01-01T03:00:00Z'] }),
                                ),
                                PriceWithoutDiscount: v.pipe(
                                  v.number(),
                                  v.description('Price of the product without discount.'),
                                  v.metadata({ examples: [42] }),
                                ),
                                RewardValue: v.pipe(
                                  v.number(),
                                  v.description('Reward value of the product.'),
                                  v.metadata({ examples: [0] }),
                                ),
                                SaleChannel: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Trade policy which the product is contained.'),
                                  v.metadata({ examples: [0] }),
                                ),
                                Tax: v.pipe(
                                  v.number(),
                                  v.description('Tax of the product.'),
                                  v.metadata({ examples: [0] }),
                                ),
                                Teasers: v.pipe(
                                  v.array(v.any()),
                                  v.description('Teasers.'),
                                  v.metadata({ examples: [[]] }),
                                ),
                              }),
                              v.description('AKA Commertial Condition.'),
                              v.metadata({
                                examples: [
                                  {
                                    AvailableQuantity: 16,
                                    BuyTogether: [],
                                    CacheVersionUsedToCallCheckout:
                                      '95EF7E5476DF276E679167A399FE3103_',
                                    DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                                    DeliverySlaSamplesPerRegion: {
                                      '0': { DeliverySlaPerTypes: [], Region: null },
                                    },
                                    DiscountHighLight: [],
                                    GetInfoErrorMessage: null,
                                    GiftSkuIds: [],
                                    Installments: [
                                      {
                                        InterestRate: 0,
                                        Name: 'Visa à vista',
                                        NumberOfInstallments: 1,
                                        PaymentSystemGroupName: 'creditCardPaymentGroup',
                                        PaymentSystemName: 'Visa',
                                        TotalValuePlusInterestRate: 42,
                                        Value: 42,
                                      },
                                      {
                                        InterestRate: 0,
                                        Name: 'Visa 2 vezes sem juros',
                                        NumberOfInstallments: 2,
                                        PaymentSystemGroupName: 'creditCardPaymentGroup',
                                        PaymentSystemName: 'Visa',
                                        TotalValuePlusInterestRate: 42,
                                        Value: 21,
                                      },
                                      {
                                        InterestRate: 0,
                                        Name: 'Visa 3 vezes sem juros',
                                        NumberOfInstallments: 3,
                                        PaymentSystemGroupName: 'creditCardPaymentGroup',
                                        PaymentSystemName: 'Visa',
                                        TotalValuePlusInterestRate: 42,
                                        Value: 14,
                                      },
                                      {
                                        InterestRate: 0,
                                        Name: 'Visa 4 vezes sem juros',
                                        NumberOfInstallments: 4,
                                        PaymentSystemGroupName: 'creditCardPaymentGroup',
                                        PaymentSystemName: 'Visa',
                                        TotalValuePlusInterestRate: 42,
                                        Value: 10.5,
                                      },
                                      {
                                        InterestRate: 0,
                                        Name: 'Promissory à vista',
                                        NumberOfInstallments: 1,
                                        PaymentSystemGroupName: 'promissoryPaymentGroup',
                                        PaymentSystemName: 'Promissory',
                                        TotalValuePlusInterestRate: 42,
                                        Value: 42,
                                      },
                                    ],
                                    IsAvailable: true,
                                    ItemMetadataAttachment: [],
                                    ListPrice: 42,
                                    PaymentOptions: {
                                      availableAccounts: [],
                                      availableTokens: [],
                                      giftCardMessages: [],
                                      giftCards: [],
                                      installmentOptions: [
                                        {
                                          bin: null,
                                          installments: [
                                            {
                                              count: 1,
                                              hasInterestRate: false,
                                              interestRate: 0,
                                              sellerMerchantInstallments: [
                                                {
                                                  count: 1,
                                                  hasInterestRate: false,
                                                  id: 'MERCH',
                                                  interestRate: 0,
                                                  total: 4200,
                                                  value: 4200,
                                                },
                                              ],
                                              total: 4200,
                                              value: 4200,
                                            },
                                            {
                                              count: 2,
                                              hasInterestRate: false,
                                              interestRate: 0,
                                              sellerMerchantInstallments: [
                                                {
                                                  count: 2,
                                                  hasInterestRate: false,
                                                  id: 'MERCH',
                                                  interestRate: 0,
                                                  total: 4200,
                                                  value: 2100,
                                                },
                                              ],
                                              total: 4200,
                                              value: 2100,
                                            },
                                            {
                                              count: 3,
                                              hasInterestRate: false,
                                              interestRate: 0,
                                              sellerMerchantInstallments: [
                                                {
                                                  count: 3,
                                                  hasInterestRate: false,
                                                  id: 'MERCH',
                                                  interestRate: 0,
                                                  total: 4200,
                                                  value: 1400,
                                                },
                                              ],
                                              total: 4200,
                                              value: 1400,
                                            },
                                            {
                                              count: 4,
                                              hasInterestRate: false,
                                              interestRate: 0,
                                              sellerMerchantInstallments: [
                                                {
                                                  count: 4,
                                                  hasInterestRate: false,
                                                  id: 'MERCH',
                                                  interestRate: 0,
                                                  total: 4200,
                                                  value: 1050,
                                                },
                                              ],
                                              total: 4200,
                                              value: 1050,
                                            },
                                          ],
                                          paymentGroupName: 'creditCardPaymentGroup',
                                          paymentName: 'Visa',
                                          paymentSystem: '2',
                                          value: 4200,
                                        },
                                        {
                                          bin: null,
                                          installments: [
                                            {
                                              count: 1,
                                              hasInterestRate: false,
                                              interestRate: 0,
                                              sellerMerchantInstallments: [
                                                {
                                                  count: 1,
                                                  hasInterestRate: false,
                                                  id: 'MERCH',
                                                  interestRate: 0,
                                                  total: 4200,
                                                  value: 4200,
                                                },
                                              ],
                                              total: 4200,
                                              value: 4200,
                                            },
                                          ],
                                          paymentGroupName: 'promissoryPaymentGroup',
                                          paymentName: 'Promissory',
                                          paymentSystem: '17',
                                          value: 4200,
                                        },
                                      ],
                                      paymentSystems: [
                                        {
                                          availablePayments: null,
                                          description: null,
                                          dueDate: '2021-07-01T18:43:00.0264384Z',
                                          groupName: 'promissoryPaymentGroup',
                                          id: 17,
                                          isCustom: false,
                                          name: 'Promissory',
                                          requiresAuthentication: false,
                                          requiresDocument: false,
                                          stringId: '17',
                                          template: 'promissoryPaymentGroup-template',
                                          validator: null,
                                        },
                                        {
                                          availablePayments: null,
                                          description: null,
                                          dueDate: '2021-07-01T18:43:00.0264384Z',
                                          groupName: 'creditCardPaymentGroup',
                                          id: 2,
                                          isCustom: false,
                                          name: 'Visa',
                                          requiresAuthentication: false,
                                          requiresDocument: false,
                                          stringId: '2',
                                          template: 'creditCardPaymentGroup-template',
                                          validator: null,
                                        },
                                      ],
                                      payments: [],
                                    },
                                    Price: 42,
                                    PriceValidUntil: '4000-01-01T03:00:00Z',
                                    PriceWithoutDiscount: 42,
                                    RewardValue: 0,
                                    SaleChannel: 0,
                                    Tax: 0,
                                    Teasers: [],
                                  },
                                ],
                              }),
                            ),
                            sellerDefault: v.pipe(
                              v.boolean(),
                              v.description('If the seller is default or not.'),
                              v.metadata({ examples: [true] }),
                            ),
                            sellerId: v.pipe(
                              v.string(),
                              v.description('SKU seller ID.'),
                              v.metadata({ examples: ['1'] }),
                            ),
                            sellerName: v.pipe(
                              v.string(),
                              v.description('SKU seller name.'),
                              v.metadata({
                                examples: ['COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE'],
                              }),
                            ),
                          }),
                          v.metadata({
                            examples: [
                              {
                                addToCartLink:
                                  'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                                commertialOffer: {
                                  AvailableQuantity: 16,
                                  BuyTogether: [],
                                  CacheVersionUsedToCallCheckout:
                                    '95EF7E5476DF276E679167A399FE3103_',
                                  DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                                  DeliverySlaSamplesPerRegion: {
                                    '0': { DeliverySlaPerTypes: [], Region: null },
                                  },
                                  DiscountHighLight: [],
                                  GetInfoErrorMessage: null,
                                  GiftSkuIds: [],
                                  Installments: [
                                    {
                                      InterestRate: 0,
                                      Name: 'Visa à vista',
                                      NumberOfInstallments: 1,
                                      PaymentSystemGroupName: 'creditCardPaymentGroup',
                                      PaymentSystemName: 'Visa',
                                      TotalValuePlusInterestRate: 42,
                                      Value: 42,
                                    },
                                    {
                                      InterestRate: 0,
                                      Name: 'Visa 2 vezes sem juros',
                                      NumberOfInstallments: 2,
                                      PaymentSystemGroupName: 'creditCardPaymentGroup',
                                      PaymentSystemName: 'Visa',
                                      TotalValuePlusInterestRate: 42,
                                      Value: 21,
                                    },
                                    {
                                      InterestRate: 0,
                                      Name: 'Visa 3 vezes sem juros',
                                      NumberOfInstallments: 3,
                                      PaymentSystemGroupName: 'creditCardPaymentGroup',
                                      PaymentSystemName: 'Visa',
                                      TotalValuePlusInterestRate: 42,
                                      Value: 14,
                                    },
                                    {
                                      InterestRate: 0,
                                      Name: 'Visa 4 vezes sem juros',
                                      NumberOfInstallments: 4,
                                      PaymentSystemGroupName: 'creditCardPaymentGroup',
                                      PaymentSystemName: 'Visa',
                                      TotalValuePlusInterestRate: 42,
                                      Value: 10.5,
                                    },
                                    {
                                      InterestRate: 0,
                                      Name: 'Promissory à vista',
                                      NumberOfInstallments: 1,
                                      PaymentSystemGroupName: 'promissoryPaymentGroup',
                                      PaymentSystemName: 'Promissory',
                                      TotalValuePlusInterestRate: 42,
                                      Value: 42,
                                    },
                                  ],
                                  IsAvailable: true,
                                  ItemMetadataAttachment: [],
                                  ListPrice: 42,
                                  PaymentOptions: {
                                    availableAccounts: [],
                                    availableTokens: [],
                                    giftCardMessages: [],
                                    giftCards: [],
                                    installmentOptions: [
                                      {
                                        bin: null,
                                        installments: [
                                          {
                                            count: 1,
                                            hasInterestRate: false,
                                            interestRate: 0,
                                            sellerMerchantInstallments: [
                                              {
                                                count: 1,
                                                hasInterestRate: false,
                                                id: 'MERCH',
                                                interestRate: 0,
                                                total: 4200,
                                                value: 4200,
                                              },
                                            ],
                                            total: 4200,
                                            value: 4200,
                                          },
                                          {
                                            count: 2,
                                            hasInterestRate: false,
                                            interestRate: 0,
                                            sellerMerchantInstallments: [
                                              {
                                                count: 2,
                                                hasInterestRate: false,
                                                id: 'MERCH',
                                                interestRate: 0,
                                                total: 4200,
                                                value: 2100,
                                              },
                                            ],
                                            total: 4200,
                                            value: 2100,
                                          },
                                          {
                                            count: 3,
                                            hasInterestRate: false,
                                            interestRate: 0,
                                            sellerMerchantInstallments: [
                                              {
                                                count: 3,
                                                hasInterestRate: false,
                                                id: 'MERCH',
                                                interestRate: 0,
                                                total: 4200,
                                                value: 1400,
                                              },
                                            ],
                                            total: 4200,
                                            value: 1400,
                                          },
                                          {
                                            count: 4,
                                            hasInterestRate: false,
                                            interestRate: 0,
                                            sellerMerchantInstallments: [
                                              {
                                                count: 4,
                                                hasInterestRate: false,
                                                id: 'MERCH',
                                                interestRate: 0,
                                                total: 4200,
                                                value: 1050,
                                              },
                                            ],
                                            total: 4200,
                                            value: 1050,
                                          },
                                        ],
                                        paymentGroupName: 'creditCardPaymentGroup',
                                        paymentName: 'Visa',
                                        paymentSystem: '2',
                                        value: 4200,
                                      },
                                      {
                                        bin: null,
                                        installments: [
                                          {
                                            count: 1,
                                            hasInterestRate: false,
                                            interestRate: 0,
                                            sellerMerchantInstallments: [
                                              {
                                                count: 1,
                                                hasInterestRate: false,
                                                id: 'MERCH',
                                                interestRate: 0,
                                                total: 4200,
                                                value: 4200,
                                              },
                                            ],
                                            total: 4200,
                                            value: 4200,
                                          },
                                        ],
                                        paymentGroupName: 'promissoryPaymentGroup',
                                        paymentName: 'Promissory',
                                        paymentSystem: '17',
                                        value: 4200,
                                      },
                                    ],
                                    paymentSystems: [
                                      {
                                        availablePayments: null,
                                        description: null,
                                        dueDate: '2021-07-01T18:43:00.0264384Z',
                                        groupName: 'promissoryPaymentGroup',
                                        id: 17,
                                        isCustom: false,
                                        name: 'Promissory',
                                        requiresAuthentication: false,
                                        requiresDocument: false,
                                        stringId: '17',
                                        template: 'promissoryPaymentGroup-template',
                                        validator: null,
                                      },
                                      {
                                        availablePayments: null,
                                        description: null,
                                        dueDate: '2021-07-01T18:43:00.0264384Z',
                                        groupName: 'creditCardPaymentGroup',
                                        id: 2,
                                        isCustom: false,
                                        name: 'Visa',
                                        requiresAuthentication: false,
                                        requiresDocument: false,
                                        stringId: '2',
                                        template: 'creditCardPaymentGroup-template',
                                        validator: null,
                                      },
                                    ],
                                    payments: [],
                                  },
                                  Price: 42,
                                  PriceValidUntil: '4000-01-01T03:00:00Z',
                                  PriceWithoutDiscount: 42,
                                  RewardValue: 0,
                                  SaleChannel: 0,
                                  Tax: 0,
                                  Teasers: [],
                                },
                                sellerDefault: true,
                                sellerId: '1',
                                sellerName: 'COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE',
                              },
                            ],
                          }),
                        ),
                      ),
                      v.description('Array of SKU sellers.'),
                      v.metadata({
                        examples: [
                          [
                            {
                              addToCartLink:
                                'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                              commertialOffer: {
                                AvailableQuantity: 16,
                                BuyTogether: [],
                                CacheVersionUsedToCallCheckout: '95EF7E5476DF276E679167A399FE3103_',
                                DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                                DeliverySlaSamplesPerRegion: {
                                  '0': { DeliverySlaPerTypes: [], Region: null },
                                },
                                DiscountHighLight: [],
                                GetInfoErrorMessage: null,
                                GiftSkuIds: [],
                                Installments: [
                                  {
                                    InterestRate: 0,
                                    Name: 'Visa à vista',
                                    NumberOfInstallments: 1,
                                    PaymentSystemGroupName: 'creditCardPaymentGroup',
                                    PaymentSystemName: 'Visa',
                                    TotalValuePlusInterestRate: 42,
                                    Value: 42,
                                  },
                                  {
                                    InterestRate: 0,
                                    Name: 'Visa 2 vezes sem juros',
                                    NumberOfInstallments: 2,
                                    PaymentSystemGroupName: 'creditCardPaymentGroup',
                                    PaymentSystemName: 'Visa',
                                    TotalValuePlusInterestRate: 42,
                                    Value: 21,
                                  },
                                  {
                                    InterestRate: 0,
                                    Name: 'Visa 3 vezes sem juros',
                                    NumberOfInstallments: 3,
                                    PaymentSystemGroupName: 'creditCardPaymentGroup',
                                    PaymentSystemName: 'Visa',
                                    TotalValuePlusInterestRate: 42,
                                    Value: 14,
                                  },
                                  {
                                    InterestRate: 0,
                                    Name: 'Visa 4 vezes sem juros',
                                    NumberOfInstallments: 4,
                                    PaymentSystemGroupName: 'creditCardPaymentGroup',
                                    PaymentSystemName: 'Visa',
                                    TotalValuePlusInterestRate: 42,
                                    Value: 10.5,
                                  },
                                  {
                                    InterestRate: 0,
                                    Name: 'Promissory à vista',
                                    NumberOfInstallments: 1,
                                    PaymentSystemGroupName: 'promissoryPaymentGroup',
                                    PaymentSystemName: 'Promissory',
                                    TotalValuePlusInterestRate: 42,
                                    Value: 42,
                                  },
                                ],
                                IsAvailable: true,
                                ItemMetadataAttachment: [],
                                ListPrice: 42,
                                PaymentOptions: {
                                  availableAccounts: [],
                                  availableTokens: [],
                                  giftCardMessages: [],
                                  giftCards: [],
                                  installmentOptions: [
                                    {
                                      bin: null,
                                      installments: [
                                        {
                                          count: 1,
                                          hasInterestRate: false,
                                          interestRate: 0,
                                          sellerMerchantInstallments: [
                                            {
                                              count: 1,
                                              hasInterestRate: false,
                                              id: 'MERCH',
                                              interestRate: 0,
                                              total: 4200,
                                              value: 4200,
                                            },
                                          ],
                                          total: 4200,
                                          value: 4200,
                                        },
                                        {
                                          count: 2,
                                          hasInterestRate: false,
                                          interestRate: 0,
                                          sellerMerchantInstallments: [
                                            {
                                              count: 2,
                                              hasInterestRate: false,
                                              id: 'MERCH',
                                              interestRate: 0,
                                              total: 4200,
                                              value: 2100,
                                            },
                                          ],
                                          total: 4200,
                                          value: 2100,
                                        },
                                        {
                                          count: 3,
                                          hasInterestRate: false,
                                          interestRate: 0,
                                          sellerMerchantInstallments: [
                                            {
                                              count: 3,
                                              hasInterestRate: false,
                                              id: 'MERCH',
                                              interestRate: 0,
                                              total: 4200,
                                              value: 1400,
                                            },
                                          ],
                                          total: 4200,
                                          value: 1400,
                                        },
                                        {
                                          count: 4,
                                          hasInterestRate: false,
                                          interestRate: 0,
                                          sellerMerchantInstallments: [
                                            {
                                              count: 4,
                                              hasInterestRate: false,
                                              id: 'MERCH',
                                              interestRate: 0,
                                              total: 4200,
                                              value: 1050,
                                            },
                                          ],
                                          total: 4200,
                                          value: 1050,
                                        },
                                      ],
                                      paymentGroupName: 'creditCardPaymentGroup',
                                      paymentName: 'Visa',
                                      paymentSystem: '2',
                                      value: 4200,
                                    },
                                    {
                                      bin: null,
                                      installments: [
                                        {
                                          count: 1,
                                          hasInterestRate: false,
                                          interestRate: 0,
                                          sellerMerchantInstallments: [
                                            {
                                              count: 1,
                                              hasInterestRate: false,
                                              id: 'MERCH',
                                              interestRate: 0,
                                              total: 4200,
                                              value: 4200,
                                            },
                                          ],
                                          total: 4200,
                                          value: 4200,
                                        },
                                      ],
                                      paymentGroupName: 'promissoryPaymentGroup',
                                      paymentName: 'Promissory',
                                      paymentSystem: '17',
                                      value: 4200,
                                    },
                                  ],
                                  paymentSystems: [
                                    {
                                      availablePayments: null,
                                      description: null,
                                      dueDate: '2021-07-01T18:43:00.0264384Z',
                                      groupName: 'promissoryPaymentGroup',
                                      id: 17,
                                      isCustom: false,
                                      name: 'Promissory',
                                      requiresAuthentication: false,
                                      requiresDocument: false,
                                      stringId: '17',
                                      template: 'promissoryPaymentGroup-template',
                                      validator: null,
                                    },
                                    {
                                      availablePayments: null,
                                      description: null,
                                      dueDate: '2021-07-01T18:43:00.0264384Z',
                                      groupName: 'creditCardPaymentGroup',
                                      id: 2,
                                      isCustom: false,
                                      name: 'Visa',
                                      requiresAuthentication: false,
                                      requiresDocument: false,
                                      stringId: '2',
                                      template: 'creditCardPaymentGroup-template',
                                      validator: null,
                                    },
                                  ],
                                  payments: [],
                                },
                                Price: 42,
                                PriceValidUntil: '4000-01-01T03:00:00Z',
                                PriceWithoutDiscount: 42,
                                RewardValue: 0,
                                SaleChannel: 0,
                                Tax: 0,
                                Teasers: [],
                              },
                              sellerDefault: true,
                              sellerId: '1',
                              sellerName: 'COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE',
                            },
                          ],
                        ],
                      }),
                    ),
                    unitMultiplier: v.pipe(
                      v.number(),
                      v.description(
                        'numerical unit that multiplies the selected quantity of the product when it is inserted in the cart.',
                      ),
                      v.metadata({ examples: [1] }),
                    ),
                  }),
                  v.metadata({
                    examples: [
                      {
                        Videos: [],
                        complementName: '',
                        ean: '',
                        estimatedDateArrival: null,
                        images: [
                          {
                            imageId: '155489',
                            imageLabel: '',
                            imageLastModified: '2020-10-07T12:49:27.5800000Z',
                            imageTag:
                              '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                            imageText: 'hoegaarden-kit',
                            imageUrl:
                              'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                          },
                        ],
                        isKit: true,
                        itemId: '310118469',
                        kitItems: [{ amount: 6, itemId: '310118466' }],
                        measurementUnit: 'un',
                        modalType: null,
                        name: 'Kit com 6',
                        nameComplete: 'Kit de Hoegaarden Kit com 6',
                        referenceId: [{ Key: 'RefId', Value: '000806' }],
                        sellers: [
                          {
                            addToCartLink:
                              'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                            commertialOffer: {
                              AvailableQuantity: 16,
                              BuyTogether: [],
                              CacheVersionUsedToCallCheckout: '95EF7E5476DF276E679167A399FE3103_',
                              DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                              DeliverySlaSamplesPerRegion: {
                                '0': { DeliverySlaPerTypes: [], Region: null },
                              },
                              DiscountHighLight: [],
                              GetInfoErrorMessage: null,
                              GiftSkuIds: [],
                              Installments: [
                                {
                                  InterestRate: 0,
                                  Name: 'Visa à vista',
                                  NumberOfInstallments: 1,
                                  PaymentSystemGroupName: 'creditCardPaymentGroup',
                                  PaymentSystemName: 'Visa',
                                  TotalValuePlusInterestRate: 42,
                                  Value: 42,
                                },
                                {
                                  InterestRate: 0,
                                  Name: 'Visa 2 vezes sem juros',
                                  NumberOfInstallments: 2,
                                  PaymentSystemGroupName: 'creditCardPaymentGroup',
                                  PaymentSystemName: 'Visa',
                                  TotalValuePlusInterestRate: 42,
                                  Value: 21,
                                },
                                {
                                  InterestRate: 0,
                                  Name: 'Visa 3 vezes sem juros',
                                  NumberOfInstallments: 3,
                                  PaymentSystemGroupName: 'creditCardPaymentGroup',
                                  PaymentSystemName: 'Visa',
                                  TotalValuePlusInterestRate: 42,
                                  Value: 14,
                                },
                                {
                                  InterestRate: 0,
                                  Name: 'Visa 4 vezes sem juros',
                                  NumberOfInstallments: 4,
                                  PaymentSystemGroupName: 'creditCardPaymentGroup',
                                  PaymentSystemName: 'Visa',
                                  TotalValuePlusInterestRate: 42,
                                  Value: 10.5,
                                },
                                {
                                  InterestRate: 0,
                                  Name: 'Promissory à vista',
                                  NumberOfInstallments: 1,
                                  PaymentSystemGroupName: 'promissoryPaymentGroup',
                                  PaymentSystemName: 'Promissory',
                                  TotalValuePlusInterestRate: 42,
                                  Value: 42,
                                },
                              ],
                              IsAvailable: true,
                              ItemMetadataAttachment: [],
                              ListPrice: 42,
                              PaymentOptions: {
                                availableAccounts: [],
                                availableTokens: [],
                                giftCardMessages: [],
                                giftCards: [],
                                installmentOptions: [
                                  {
                                    bin: null,
                                    installments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        interestRate: 0,
                                        sellerMerchantInstallments: [
                                          {
                                            count: 1,
                                            hasInterestRate: false,
                                            id: 'MERCH',
                                            interestRate: 0,
                                            total: 4200,
                                            value: 4200,
                                          },
                                        ],
                                        total: 4200,
                                        value: 4200,
                                      },
                                      {
                                        count: 2,
                                        hasInterestRate: false,
                                        interestRate: 0,
                                        sellerMerchantInstallments: [
                                          {
                                            count: 2,
                                            hasInterestRate: false,
                                            id: 'MERCH',
                                            interestRate: 0,
                                            total: 4200,
                                            value: 2100,
                                          },
                                        ],
                                        total: 4200,
                                        value: 2100,
                                      },
                                      {
                                        count: 3,
                                        hasInterestRate: false,
                                        interestRate: 0,
                                        sellerMerchantInstallments: [
                                          {
                                            count: 3,
                                            hasInterestRate: false,
                                            id: 'MERCH',
                                            interestRate: 0,
                                            total: 4200,
                                            value: 1400,
                                          },
                                        ],
                                        total: 4200,
                                        value: 1400,
                                      },
                                      {
                                        count: 4,
                                        hasInterestRate: false,
                                        interestRate: 0,
                                        sellerMerchantInstallments: [
                                          {
                                            count: 4,
                                            hasInterestRate: false,
                                            id: 'MERCH',
                                            interestRate: 0,
                                            total: 4200,
                                            value: 1050,
                                          },
                                        ],
                                        total: 4200,
                                        value: 1050,
                                      },
                                    ],
                                    paymentGroupName: 'creditCardPaymentGroup',
                                    paymentName: 'Visa',
                                    paymentSystem: '2',
                                    value: 4200,
                                  },
                                  {
                                    bin: null,
                                    installments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        interestRate: 0,
                                        sellerMerchantInstallments: [
                                          {
                                            count: 1,
                                            hasInterestRate: false,
                                            id: 'MERCH',
                                            interestRate: 0,
                                            total: 4200,
                                            value: 4200,
                                          },
                                        ],
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                    paymentGroupName: 'promissoryPaymentGroup',
                                    paymentName: 'Promissory',
                                    paymentSystem: '17',
                                    value: 4200,
                                  },
                                ],
                                paymentSystems: [
                                  {
                                    availablePayments: null,
                                    description: null,
                                    dueDate: '2021-07-01T18:43:00.0264384Z',
                                    groupName: 'promissoryPaymentGroup',
                                    id: 17,
                                    isCustom: false,
                                    name: 'Promissory',
                                    requiresAuthentication: false,
                                    requiresDocument: false,
                                    stringId: '17',
                                    template: 'promissoryPaymentGroup-template',
                                    validator: null,
                                  },
                                  {
                                    availablePayments: null,
                                    description: null,
                                    dueDate: '2021-07-01T18:43:00.0264384Z',
                                    groupName: 'creditCardPaymentGroup',
                                    id: 2,
                                    isCustom: false,
                                    name: 'Visa',
                                    requiresAuthentication: false,
                                    requiresDocument: false,
                                    stringId: '2',
                                    template: 'creditCardPaymentGroup-template',
                                    validator: null,
                                  },
                                ],
                                payments: [],
                              },
                              Price: 42,
                              PriceValidUntil: '4000-01-01T03:00:00Z',
                              PriceWithoutDiscount: 42,
                              RewardValue: 0,
                              SaleChannel: 0,
                              Tax: 0,
                              Teasers: [],
                            },
                            sellerDefault: true,
                            sellerId: '1',
                            sellerName: 'COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE',
                          },
                        ],
                        unitMultiplier: 1,
                      },
                    ],
                  }),
                ),
              ),
              v.description('Array containing the product SKU general information.'),
              v.metadata({
                examples: [
                  [
                    {
                      Videos: [],
                      complementName: '',
                      ean: '',
                      estimatedDateArrival: null,
                      images: [
                        {
                          imageId: '155489',
                          imageLabel: '',
                          imageLastModified: '2020-10-07T12:49:27.5800000Z',
                          imageTag:
                            '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                          imageText: 'hoegaarden-kit',
                          imageUrl:
                            'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                        },
                      ],
                      isKit: true,
                      itemId: '310118469',
                      kitItems: [{ amount: 6, itemId: '310118466' }],
                      measurementUnit: 'un',
                      modalType: null,
                      name: 'Kit com 6',
                      nameComplete: 'Kit de Hoegaarden Kit com 6',
                      referenceId: [{ Key: 'RefId', Value: '000806' }],
                      sellers: [
                        {
                          addToCartLink:
                            'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                          commertialOffer: {
                            AvailableQuantity: 16,
                            BuyTogether: [],
                            CacheVersionUsedToCallCheckout: '95EF7E5476DF276E679167A399FE3103_',
                            DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                            DeliverySlaSamplesPerRegion: {
                              '0': { DeliverySlaPerTypes: [], Region: null },
                            },
                            DiscountHighLight: [],
                            GetInfoErrorMessage: null,
                            GiftSkuIds: [],
                            Installments: [
                              {
                                InterestRate: 0,
                                Name: 'Visa à vista',
                                NumberOfInstallments: 1,
                                PaymentSystemGroupName: 'creditCardPaymentGroup',
                                PaymentSystemName: 'Visa',
                                TotalValuePlusInterestRate: 42,
                                Value: 42,
                              },
                              {
                                InterestRate: 0,
                                Name: 'Visa 2 vezes sem juros',
                                NumberOfInstallments: 2,
                                PaymentSystemGroupName: 'creditCardPaymentGroup',
                                PaymentSystemName: 'Visa',
                                TotalValuePlusInterestRate: 42,
                                Value: 21,
                              },
                              {
                                InterestRate: 0,
                                Name: 'Visa 3 vezes sem juros',
                                NumberOfInstallments: 3,
                                PaymentSystemGroupName: 'creditCardPaymentGroup',
                                PaymentSystemName: 'Visa',
                                TotalValuePlusInterestRate: 42,
                                Value: 14,
                              },
                              {
                                InterestRate: 0,
                                Name: 'Visa 4 vezes sem juros',
                                NumberOfInstallments: 4,
                                PaymentSystemGroupName: 'creditCardPaymentGroup',
                                PaymentSystemName: 'Visa',
                                TotalValuePlusInterestRate: 42,
                                Value: 10.5,
                              },
                              {
                                InterestRate: 0,
                                Name: 'Promissory à vista',
                                NumberOfInstallments: 1,
                                PaymentSystemGroupName: 'promissoryPaymentGroup',
                                PaymentSystemName: 'Promissory',
                                TotalValuePlusInterestRate: 42,
                                Value: 42,
                              },
                            ],
                            IsAvailable: true,
                            ItemMetadataAttachment: [],
                            ListPrice: 42,
                            PaymentOptions: {
                              availableAccounts: [],
                              availableTokens: [],
                              giftCardMessages: [],
                              giftCards: [],
                              installmentOptions: [
                                {
                                  bin: null,
                                  installments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 1,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 4200,
                                        },
                                      ],
                                      total: 4200,
                                      value: 4200,
                                    },
                                    {
                                      count: 2,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 2,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 2100,
                                        },
                                      ],
                                      total: 4200,
                                      value: 2100,
                                    },
                                    {
                                      count: 3,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 3,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 1400,
                                        },
                                      ],
                                      total: 4200,
                                      value: 1400,
                                    },
                                    {
                                      count: 4,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 4,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 1050,
                                        },
                                      ],
                                      total: 4200,
                                      value: 1050,
                                    },
                                  ],
                                  paymentGroupName: 'creditCardPaymentGroup',
                                  paymentName: 'Visa',
                                  paymentSystem: '2',
                                  value: 4200,
                                },
                                {
                                  bin: null,
                                  installments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 1,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 4200,
                                        },
                                      ],
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  paymentGroupName: 'promissoryPaymentGroup',
                                  paymentName: 'Promissory',
                                  paymentSystem: '17',
                                  value: 4200,
                                },
                              ],
                              paymentSystems: [
                                {
                                  availablePayments: null,
                                  description: null,
                                  dueDate: '2021-07-01T18:43:00.0264384Z',
                                  groupName: 'promissoryPaymentGroup',
                                  id: 17,
                                  isCustom: false,
                                  name: 'Promissory',
                                  requiresAuthentication: false,
                                  requiresDocument: false,
                                  stringId: '17',
                                  template: 'promissoryPaymentGroup-template',
                                  validator: null,
                                },
                                {
                                  availablePayments: null,
                                  description: null,
                                  dueDate: '2021-07-01T18:43:00.0264384Z',
                                  groupName: 'creditCardPaymentGroup',
                                  id: 2,
                                  isCustom: false,
                                  name: 'Visa',
                                  requiresAuthentication: false,
                                  requiresDocument: false,
                                  stringId: '2',
                                  template: 'creditCardPaymentGroup-template',
                                  validator: null,
                                },
                              ],
                              payments: [],
                            },
                            Price: 42,
                            PriceValidUntil: '4000-01-01T03:00:00Z',
                            PriceWithoutDiscount: 42,
                            RewardValue: 0,
                            SaleChannel: 0,
                            Tax: 0,
                            Teasers: [],
                          },
                          sellerDefault: true,
                          sellerId: '1',
                          sellerName: 'COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE',
                        },
                      ],
                      unitMultiplier: 1,
                    },
                  ],
                ],
              }),
            ),
            link: v.pipe(
              v.string(),
              v.description('Product URL.'),
              v.metadata({
                examples: ['https://merch.vtexcommercestable.com.br/kit-6-cerveja-hoegaarden/p'],
              }),
            ),
            linkText: v.pipe(
              v.string(),
              v.description('Product URL.'),
              v.metadata({ examples: ['kit-6-cerveja-hoegaarden'] }),
            ),
            metaTagDescription: v.pipe(
              v.string(),
              v.description(
                "Brief description of the category. It's recommended that you don't exceed 150 characters so that the search engines can display it correctly in the results page.",
              ),
              v.metadata({ examples: ['Category for Beers'] }),
            ),
            productClusters: v.pipe(
              v.object({}),
              v.description("Product clusters' IDs and names."),
              v.metadata({
                examples: [
                  {
                    '138': 'teste2',
                    '143': 'NaoPesquisavel',
                    '146': 'colecaotestesubcategoria',
                    '161': 'merch_import_test1',
                  },
                ],
              }),
            ),
            productId: v.pipe(
              v.string(),
              v.description('Product unique identifier.'),
              v.metadata({ examples: ['35'] }),
            ),
            productName: v.pipe(
              v.string(),
              v.description('Product name.'),
              v.metadata({ examples: ['Kit de Hoegaarden'] }),
            ),
            productReference: v.pipe(
              v.string(),
              v.description('Product reference.'),
              v.metadata({ examples: ['000806'] }),
            ),
            productReferenceCode: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description('Product reference ID.'),
              v.metadata({ examples: [1234] }),
            ),
            productTitle: v.pipe(
              v.string(),
              v.description(
                'Text that is in the browser tab and corresponds to the title of the product page. This field is important for SEO.',
              ),
              v.metadata({ examples: ['Kit 6 cerveja Hoegaarden'] }),
            ),
            releaseDate: v.pipe(
              v.string(),
              v.description('Product release date.'),
              v.metadata({ examples: ['2020-10-07T00:00:00'] }),
            ),
            searchableClusters: v.pipe(
              v.object({}),
              v.description('Searchable clusters IDs and names'),
              v.metadata({ examples: [{ '138': 'teste2' }] }),
            ),
          }),
          v.check((input) =>
            [
              'Percentuals',
              'Percentual',
              'Total',
              'Teste de Api',
              'Ale',
              'Teste da Api2',
              'Alcool',
            ].every((key) => key in input),
          ),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPubProductsOffersProductId: t.procedure
    .input(v.object({ productId: v.pipe(v.string(), v.metadata({ examples: ['3'] })) }))
    .output(
      v.pipe(
        v.array(
          v.pipe(
            v.object({
              EanId: v.pipe(
                v.string(),
                v.description(
                  'SKU unique identification code (barcode), accepts up to 13 numerical characters.',
                ),
                v.metadata({ examples: ['272727'] }),
              ),
              IsActive: v.pipe(
                v.boolean(),
                v.description('If the SKU is active or not.'),
                v.metadata({ examples: [true] }),
              ),
              LastModified: v.pipe(
                v.string(),
                v.description('Time that the offer was last modified.'),
                v.metadata({ examples: ['2021-07-06T19:13:45.831483'] }),
              ),
              MainImage: v.pipe(
                v.object({
                  ImageId: v.pipe(
                    v.string(),
                    v.description('Unique identifier of the association of the Image to the SKU.'),
                    v.metadata({ examples: ['172754'] }),
                  ),
                  ImageLabel: v.pipe(
                    v.nullable(v.string()),
                    v.description('Image Label.'),
                    v.metadata({ examples: [''] }),
                  ),
                  ImagePath: v.pipe(
                    v.string(),
                    v.description('Image file path.'),
                    v.metadata({ examples: ['~/arquivos/ids/172754-#width#-#height#/Diablo.jpg'] }),
                  ),
                  ImageTag: v.pipe(
                    v.string(),
                    v.description('Image HTML tag.'),
                    v.metadata({
                      examples: [
                        '<img src="~/arquivos/ids/172754-#width#-#height#/Diablo.jpg" width="#width#" height="#height#" alt="" id="" />',
                      ],
                    }),
                  ),
                  ImageText: v.pipe(
                    v.nullable(v.string()),
                    v.description('General text of the image.'),
                    v.metadata({ examples: [''] }),
                  ),
                  IsMain: v.pipe(
                    v.boolean(),
                    v.description('If the image is the main image of the SKU or not.'),
                    v.metadata({ examples: [true] }),
                  ),
                  IsZoomSize: v.pipe(
                    v.boolean(),
                    v.description('If the image has zoom applied.'),
                    v.metadata({ examples: [false] }),
                  ),
                  LastModified: v.pipe(
                    v.string(),
                    v.description('Time that the image was last modified.'),
                    v.metadata({ examples: ['2021-03-24T15:37:24.877'] }),
                  ),
                }),
                v.description('General information of the main image of the SKU.'),
                v.metadata({
                  examples: [
                    {
                      ImageId: '172754',
                      ImageLabel: null,
                      ImagePath: '~/arquivos/ids/172754-#width#-#height#/Diablo.jpg',
                      ImageTag:
                        '<img src="~/arquivos/ids/172754-#width#-#height#/Diablo.jpg" width="#width#" height="#height#" alt="" id="" />',
                      ImageText: null,
                      IsMain: true,
                      IsZoomSize: false,
                      LastModified: '2021-03-24T15:37:24.877',
                    },
                  ],
                }),
              ),
              Name: v.pipe(
                v.string(),
                v.description('SKU name.'),
                v.metadata({ examples: ['Llf'] }),
              ),
              NameComplete: v.pipe(
                v.string(),
                v.description('SKU complete name.'),
                v.metadata({ examples: ['Cacilds Llf'] }),
              ),
              Offers: v.pipe(
                v.array(
                  v.pipe(
                    v.object({
                      AvailableSalesChannels: v.pipe(
                        v.nullable(v.string()),
                        v.description('Trade policy that the SKU in contained.'),
                        v.metadata({ examples: [''] }),
                      ),
                      OffersPerSalesChannel: v.pipe(
                        v.array(
                          v.pipe(
                            v.object({
                              AvailableQuantity: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('SKU available quantity.'),
                                v.metadata({ examples: [50] }),
                              ),
                              IsAvailable: v.pipe(
                                v.boolean(),
                                v.description('If the SKU is available or not.'),
                                v.metadata({ examples: [true] }),
                              ),
                              ListPrice: v.pipe(
                                v.number(),
                                v.description('SKU list price.'),
                                v.metadata({ examples: [200] }),
                              ),
                              Price: v.pipe(
                                v.number(),
                                v.description('SKU price.'),
                                v.metadata({ examples: [200] }),
                              ),
                              PriceWithoutDiscount: v.pipe(
                                v.number(),
                                v.description('SKU precie without discount.'),
                                v.metadata({ examples: [200] }),
                              ),
                              SaleChannel: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('SKU trade policy.'),
                                v.metadata({ examples: [1] }),
                              ),
                            }),
                            v.metadata({
                              examples: [
                                {
                                  AvailableQuantity: 0,
                                  IsAvailable: false,
                                  ListPrice: 200,
                                  Price: 200,
                                  PriceWithoutDiscount: 200,
                                  SaleChannel: 1,
                                },
                              ],
                            }),
                          ),
                        ),
                        v.description('Offers per trade policy.'),
                        v.metadata({
                          examples: [
                            [
                              {
                                AvailableQuantity: 0,
                                IsAvailable: false,
                                ListPrice: 200,
                                Price: 200,
                                PriceWithoutDiscount: 200,
                                SaleChannel: 1,
                              },
                              {
                                AvailableQuantity: 0,
                                IsAvailable: false,
                                ListPrice: 200,
                                Price: 200,
                                PriceWithoutDiscount: 200,
                                SaleChannel: 2,
                              },
                            ],
                          ],
                        }),
                      ),
                      SellerId: v.pipe(
                        v.string(),
                        v.description('Seller ID.'),
                        v.metadata({ examples: ['1'] }),
                      ),
                      SellerSkuId: v.pipe(
                        v.string(),
                        v.description('ID of the association of the SKU with the seller.'),
                        v.metadata({ examples: ['5'] }),
                      ),
                    }),
                    v.metadata({
                      examples: [
                        {
                          AvailableSalesChannels: null,
                          OffersPerSalesChannel: [
                            {
                              AvailableQuantity: 0,
                              IsAvailable: false,
                              ListPrice: 200,
                              Price: 200,
                              PriceWithoutDiscount: 200,
                              SaleChannel: 1,
                            },
                            {
                              AvailableQuantity: 0,
                              IsAvailable: false,
                              ListPrice: 200,
                              Price: 200,
                              PriceWithoutDiscount: 200,
                              SaleChannel: 2,
                            },
                          ],
                          SellerId: '1',
                          SellerSkuId: '5',
                        },
                      ],
                    }),
                  ),
                ),
                v.description('AKA Commertial Condition.'),
                v.metadata({
                  examples: [
                    [
                      {
                        AvailableSalesChannels: null,
                        OffersPerSalesChannel: [
                          {
                            AvailableQuantity: 0,
                            IsAvailable: false,
                            ListPrice: 200,
                            Price: 200,
                            PriceWithoutDiscount: 200,
                            SaleChannel: 1,
                          },
                          {
                            AvailableQuantity: 0,
                            IsAvailable: false,
                            ListPrice: 200,
                            Price: 200,
                            PriceWithoutDiscount: 200,
                            SaleChannel: 2,
                          },
                        ],
                        SellerId: '1',
                        SellerSkuId: '5',
                      },
                    ],
                  ],
                }),
              ),
              ProductId: v.pipe(
                v.string(),
                v.description('Product ID.'),
                v.metadata({ examples: ['3'] }),
              ),
              RefId: v.pipe(
                v.string(),
                v.description('Unique reference code used internally for organizational purposes.'),
                v.metadata({ examples: ['BIGHEROBML'] }),
              ),
              SkuId: v.pipe(v.string(), v.description('SKU ID.'), v.metadata({ examples: ['5'] })),
            }),
            v.metadata({
              examples: [
                {
                  EanId: '272727',
                  IsActive: true,
                  LastModified: '2021-07-06T19:13:45.831483',
                  MainImage: {
                    ImageId: '172754',
                    ImageLabel: null,
                    ImagePath: '~/arquivos/ids/172754-#width#-#height#/Diablo.jpg',
                    ImageTag:
                      '<img src="~/arquivos/ids/172754-#width#-#height#/Diablo.jpg" width="#width#" height="#height#" alt="" id="" />',
                    ImageText: null,
                    IsMain: true,
                    IsZoomSize: false,
                    LastModified: '2021-03-24T15:37:24.877',
                  },
                  Name: 'Llf',
                  NameComplete: 'Cacilds Llf',
                  Offers: [
                    {
                      AvailableSalesChannels: null,
                      OffersPerSalesChannel: [
                        {
                          AvailableQuantity: 0,
                          IsAvailable: false,
                          ListPrice: 200,
                          Price: 200,
                          PriceWithoutDiscount: 200,
                          SaleChannel: 1,
                        },
                        {
                          AvailableQuantity: 0,
                          IsAvailable: false,
                          ListPrice: 200,
                          Price: 200,
                          PriceWithoutDiscount: 200,
                          SaleChannel: 2,
                        },
                      ],
                      SellerId: '1',
                      SellerSkuId: '5',
                    },
                  ],
                  ProductId: '3',
                  RefId: 'BIGHEROBML',
                  SkuId: '5',
                },
              ],
            }),
          ),
        ),
        v.metadata({
          examples: [
            [
              {
                EanId: '272727',
                IsActive: true,
                LastModified: '2021-07-06T19:13:45.831483',
                MainImage: {
                  ImageId: '172754',
                  ImageLabel: null,
                  ImagePath: '~/arquivos/ids/172754-#width#-#height#/Diablo.jpg',
                  ImageTag:
                    '<img src="~/arquivos/ids/172754-#width#-#height#/Diablo.jpg" width="#width#" height="#height#" alt="" id="" />',
                  ImageText: null,
                  IsMain: true,
                  IsZoomSize: false,
                  LastModified: '2021-03-24T15:37:24.877',
                },
                Name: 'Llf',
                NameComplete: 'Cacilds Llf',
                Offers: [
                  {
                    AvailableSalesChannels: null,
                    OffersPerSalesChannel: [
                      {
                        AvailableQuantity: 0,
                        IsAvailable: false,
                        ListPrice: 200,
                        Price: 200,
                        PriceWithoutDiscount: 200,
                        SaleChannel: 1,
                      },
                      {
                        AvailableQuantity: 0,
                        IsAvailable: false,
                        ListPrice: 200,
                        Price: 200,
                        PriceWithoutDiscount: 200,
                        SaleChannel: 2,
                      },
                    ],
                    SellerId: '1',
                    SellerSkuId: '5',
                  },
                ],
                ProductId: '3',
                RefId: 'BIGHEROBML',
                SkuId: '5',
              },
            ],
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPubProductsOffersProductIdSkuSkuId: t.procedure
    .input(
      v.object({
        productId: v.pipe(v.string(), v.metadata({ examples: ['3'] })),
        skuId: v.pipe(v.string(), v.metadata({ examples: ['5'] })),
      }),
    )
    .output(
      v.pipe(
        v.array(
          v.pipe(
            v.object({
              EanId: v.pipe(
                v.string(),
                v.description(
                  'SKU unique identification code (barcode), accepts up to 13 numerical characters.',
                ),
                v.metadata({ examples: ['272727'] }),
              ),
              IsActive: v.pipe(
                v.boolean(),
                v.description('If the SKU is active or not.'),
                v.metadata({ examples: [true] }),
              ),
              LastModified: v.pipe(
                v.string(),
                v.description('Time that the offer was last modified.'),
                v.metadata({ examples: ['2021-07-06T19:13:45.831483'] }),
              ),
              MainImage: v.pipe(
                v.object({
                  ImageId: v.pipe(
                    v.string(),
                    v.description('Unique identifier of the association of the Image to the SKU.'),
                    v.metadata({ examples: ['172754'] }),
                  ),
                  ImageLabel: v.pipe(
                    v.nullable(v.string()),
                    v.description('Image Label.'),
                    v.metadata({ examples: [''] }),
                  ),
                  ImagePath: v.pipe(
                    v.string(),
                    v.description('Image file path.'),
                    v.metadata({ examples: ['~/arquivos/ids/172754-#width#-#height#/Diablo.jpg'] }),
                  ),
                  ImageTag: v.pipe(
                    v.string(),
                    v.description('Image HTML tag.'),
                    v.metadata({
                      examples: [
                        '<img src="~/arquivos/ids/172754-#width#-#height#/Diablo.jpg" width="#width#" height="#height#" alt="" id="" />',
                      ],
                    }),
                  ),
                  ImageText: v.pipe(
                    v.nullable(v.string()),
                    v.description('General text of the image.'),
                    v.metadata({ examples: [''] }),
                  ),
                  IsMain: v.pipe(
                    v.boolean(),
                    v.description('If the image is the main image of the SKU or not.'),
                    v.metadata({ examples: [true] }),
                  ),
                  IsZoomSize: v.pipe(
                    v.boolean(),
                    v.description('If the image has zoom applied.'),
                    v.metadata({ examples: [false] }),
                  ),
                  LastModified: v.pipe(
                    v.string(),
                    v.description('Time that the image was last modified.'),
                    v.metadata({ examples: ['2021-03-24T15:37:24.877'] }),
                  ),
                }),
                v.description('General information of the main image of the SKU.'),
                v.metadata({
                  examples: [
                    {
                      ImageId: '172754',
                      ImageLabel: null,
                      ImagePath: '~/arquivos/ids/172754-#width#-#height#/Diablo.jpg',
                      ImageTag:
                        '<img src="~/arquivos/ids/172754-#width#-#height#/Diablo.jpg" width="#width#" height="#height#" alt="" id="" />',
                      ImageText: null,
                      IsMain: true,
                      IsZoomSize: false,
                      LastModified: '2021-03-24T15:37:24.877',
                    },
                  ],
                }),
              ),
              Name: v.pipe(
                v.string(),
                v.description('SKU name.'),
                v.metadata({ examples: ['Llf'] }),
              ),
              NameComplete: v.pipe(
                v.string(),
                v.description('SKU complete name.'),
                v.metadata({ examples: ['Cacilds Llf'] }),
              ),
              Offers: v.pipe(
                v.array(
                  v.pipe(
                    v.object({
                      AvailableSalesChannels: v.pipe(
                        v.nullable(v.string()),
                        v.description('Trade policy that the SKU in contained.'),
                        v.metadata({ examples: [''] }),
                      ),
                      OffersPerSalesChannel: v.pipe(
                        v.array(
                          v.pipe(
                            v.object({
                              AvailableQuantity: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('SKU available quantity.'),
                                v.metadata({ examples: [50] }),
                              ),
                              IsAvailable: v.pipe(
                                v.boolean(),
                                v.description('If the SKU is available or not.'),
                                v.metadata({ examples: [true] }),
                              ),
                              ListPrice: v.pipe(
                                v.number(),
                                v.description('SKU list price.'),
                                v.metadata({ examples: [200] }),
                              ),
                              Price: v.pipe(
                                v.number(),
                                v.description('SKU price.'),
                                v.metadata({ examples: [200] }),
                              ),
                              PriceWithoutDiscount: v.pipe(
                                v.number(),
                                v.description('SKU precie without discount.'),
                                v.metadata({ examples: [200] }),
                              ),
                              SaleChannel: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('SKU trade policy.'),
                                v.metadata({ examples: [1] }),
                              ),
                            }),
                            v.metadata({
                              examples: [
                                {
                                  AvailableQuantity: 0,
                                  IsAvailable: false,
                                  ListPrice: 200,
                                  Price: 200,
                                  PriceWithoutDiscount: 200,
                                  SaleChannel: 1,
                                },
                              ],
                            }),
                          ),
                        ),
                        v.description('Offers per trade policy.'),
                        v.metadata({
                          examples: [
                            [
                              {
                                AvailableQuantity: 0,
                                IsAvailable: false,
                                ListPrice: 200,
                                Price: 200,
                                PriceWithoutDiscount: 200,
                                SaleChannel: 1,
                              },
                              {
                                AvailableQuantity: 0,
                                IsAvailable: false,
                                ListPrice: 200,
                                Price: 200,
                                PriceWithoutDiscount: 200,
                                SaleChannel: 2,
                              },
                            ],
                          ],
                        }),
                      ),
                      SellerId: v.pipe(
                        v.string(),
                        v.description('Seller ID.'),
                        v.metadata({ examples: ['1'] }),
                      ),
                      SellerSkuId: v.pipe(
                        v.string(),
                        v.description('ID of the association of the SKU with the seller.'),
                        v.metadata({ examples: ['5'] }),
                      ),
                    }),
                    v.metadata({
                      examples: [
                        {
                          AvailableSalesChannels: null,
                          OffersPerSalesChannel: [
                            {
                              AvailableQuantity: 0,
                              IsAvailable: false,
                              ListPrice: 200,
                              Price: 200,
                              PriceWithoutDiscount: 200,
                              SaleChannel: 1,
                            },
                            {
                              AvailableQuantity: 0,
                              IsAvailable: false,
                              ListPrice: 200,
                              Price: 200,
                              PriceWithoutDiscount: 200,
                              SaleChannel: 2,
                            },
                          ],
                          SellerId: '1',
                          SellerSkuId: '5',
                        },
                      ],
                    }),
                  ),
                ),
                v.description('AKA Commertial Condition.'),
                v.metadata({
                  examples: [
                    [
                      {
                        AvailableSalesChannels: null,
                        OffersPerSalesChannel: [
                          {
                            AvailableQuantity: 0,
                            IsAvailable: false,
                            ListPrice: 200,
                            Price: 200,
                            PriceWithoutDiscount: 200,
                            SaleChannel: 1,
                          },
                          {
                            AvailableQuantity: 0,
                            IsAvailable: false,
                            ListPrice: 200,
                            Price: 200,
                            PriceWithoutDiscount: 200,
                            SaleChannel: 2,
                          },
                        ],
                        SellerId: '1',
                        SellerSkuId: '5',
                      },
                    ],
                  ],
                }),
              ),
              ProductId: v.pipe(
                v.string(),
                v.description('Product ID.'),
                v.metadata({ examples: ['3'] }),
              ),
              RefId: v.pipe(
                v.string(),
                v.description('Unique reference code used internally for organizational purposes.'),
                v.metadata({ examples: ['BIGHEROBML'] }),
              ),
              SkuId: v.pipe(v.string(), v.description('SKU ID.'), v.metadata({ examples: ['5'] })),
            }),
            v.metadata({
              examples: [
                {
                  EanId: '272727',
                  IsActive: true,
                  LastModified: '2021-07-06T19:13:45.831483',
                  MainImage: {
                    ImageId: '172754',
                    ImageLabel: null,
                    ImagePath: '~/arquivos/ids/172754-#width#-#height#/Diablo.jpg',
                    ImageTag:
                      '<img src="~/arquivos/ids/172754-#width#-#height#/Diablo.jpg" width="#width#" height="#height#" alt="" id="" />',
                    ImageText: null,
                    IsMain: true,
                    IsZoomSize: false,
                    LastModified: '2021-03-24T15:37:24.877',
                  },
                  Name: 'Llf',
                  NameComplete: 'Cacilds Llf',
                  Offers: [
                    {
                      AvailableSalesChannels: null,
                      OffersPerSalesChannel: [
                        {
                          AvailableQuantity: 0,
                          IsAvailable: false,
                          ListPrice: 200,
                          Price: 200,
                          PriceWithoutDiscount: 200,
                          SaleChannel: 1,
                        },
                        {
                          AvailableQuantity: 0,
                          IsAvailable: false,
                          ListPrice: 200,
                          Price: 200,
                          PriceWithoutDiscount: 200,
                          SaleChannel: 2,
                        },
                      ],
                      SellerId: '1',
                      SellerSkuId: '5',
                    },
                  ],
                  ProductId: '3',
                  RefId: 'BIGHEROBML',
                  SkuId: '5',
                },
              ],
            }),
          ),
        ),
        v.metadata({
          examples: [
            [
              {
                EanId: '272727',
                IsActive: true,
                LastModified: '2021-07-06T19:13:45.831483',
                MainImage: {
                  ImageId: '172754',
                  ImageLabel: null,
                  ImagePath: '~/arquivos/ids/172754-#width#-#height#/Diablo.jpg',
                  ImageTag:
                    '<img src="~/arquivos/ids/172754-#width#-#height#/Diablo.jpg" width="#width#" height="#height#" alt="" id="" />',
                  ImageText: null,
                  IsMain: true,
                  IsZoomSize: false,
                  LastModified: '2021-03-24T15:37:24.877',
                },
                Name: 'Llf',
                NameComplete: 'Cacilds Llf',
                Offers: [
                  {
                    AvailableSalesChannels: null,
                    OffersPerSalesChannel: [
                      {
                        AvailableQuantity: 0,
                        IsAvailable: false,
                        ListPrice: 200,
                        Price: 200,
                        PriceWithoutDiscount: 200,
                        SaleChannel: 1,
                      },
                      {
                        AvailableQuantity: 0,
                        IsAvailable: false,
                        ListPrice: 200,
                        Price: 200,
                        PriceWithoutDiscount: 200,
                        SaleChannel: 2,
                      },
                    ],
                    SellerId: '1',
                    SellerSkuId: '5',
                  },
                ],
                ProductId: '3',
                RefId: 'BIGHEROBML',
                SkuId: '5',
              },
            ],
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPubProductsSearch: t.procedure
    .input(
      v.partial(
        v.object({
          _from: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
          _to: v.pipe(v.string(), v.metadata({ examples: ['50'] })),
          ft: v.pipe(v.string(), v.metadata({ examples: ['television'] })),
          fq: v.pipe(v.string(), v.metadata({ examples: ['C:/1000041/1000049/'] })),
          O: v.pipe(v.string(), v.metadata({ examples: ['OrderByNameASC'] })),
        }),
      ),
    )
    .output(
      v.array(
        v.pipe(
          v.looseObject({
            allSpecifications: v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.description('Product specification.'),
                  v.metadata({ examples: ['Percentual'] }),
                ),
              ),
              v.description("Array of the product's specifications."),
              v.metadata({ examples: [['Percentuals', 'Percentual']] }),
            ),
            allSpecificationsGroups: v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.description('Product specification group'),
                  v.metadata({ examples: ['Teste da Api2'] }),
                ),
              ),
              v.description("Array of the product's specifications groups."),
              v.metadata({ examples: [['Total', 'Teste da Api2']] }),
            ),
            brand: v.pipe(
              v.string(),
              v.description('Brand name.'),
              v.metadata({ examples: ['Hoegaarden'] }),
            ),
            brandId: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Product brand ID.'),
              v.metadata({ examples: [2000004] }),
            ),
            brandImageUrl: v.pipe(
              v.string(),
              v.description("Product's brand image URL."),
              v.metadata({
                examples: ['https://merch.vteximg.com.br/arquivos/ids/155532/hoegardden-logo.jpg'],
              }),
            ),
            categories: v.pipe(
              v.array(v.any()),
              v.description("Array of the product's categories URLs."),
              v.metadata({ examples: [['/Beers Beers Mesmo/']] }),
            ),
            categoriesIds: v.pipe(
              v.array(v.any()),
              v.description("Array of the product's categories IDs."),
              v.metadata({ examples: [['/1/']] }),
            ),
            categoryId: v.pipe(
              v.string(),
              v.description('Product category ID.'),
              v.metadata({ examples: ['1'] }),
            ),
            clusterHighlights: v.pipe(
              v.object({}),
              v.description('Cluster highlight ID and name.'),
              v.metadata({ examples: [{ '138': 'teste2' }] }),
            ),
            description: v.pipe(
              v.nullable(v.string()),
              v.description(
                'Description of the main information related to the product. A simple and easy to understand summary for the customer.',
              ),
              v.metadata({ examples: ['Description example'] }),
            ),
            items: v.pipe(
              v.array(
                v.pipe(
                  v.object({
                    Videos: v.pipe(
                      v.array(v.any()),
                      v.description('Videos.'),
                      v.metadata({ examples: [[]] }),
                    ),
                    complementName: v.pipe(
                      v.string(),
                      v.description('SKU complement name.'),
                      v.metadata({ examples: ['Complement name'] }),
                    ),
                    ean: v.pipe(
                      v.string(),
                      v.description(
                        'SKU unique identification code (barcode), accepts up to 13 numerical characters.',
                      ),
                      v.metadata({ examples: ['12345567'] }),
                    ),
                    estimatedDateArrival: v.pipe(
                      v.nullable(v.string()),
                      v.description('Estimated date arrival.'),
                      v.metadata({ examples: [''] }),
                    ),
                    images: v.pipe(
                      v.array(
                        v.pipe(
                          v.object({
                            imageId: v.pipe(
                              v.string(),
                              v.description('Image ID.'),
                              v.metadata({ examples: ['155489'] }),
                            ),
                            imageLabel: v.pipe(
                              v.string(),
                              v.description('Image label.'),
                              v.metadata({ examples: ['Label test'] }),
                            ),
                            imageLastModified: v.pipe(
                              v.string(),
                              v.description('Date and time of the last update of the image.'),
                              v.metadata({ examples: ['2020-10-07T12:49:27.5800000Z'] }),
                            ),
                            imageTag: v.pipe(
                              v.string(),
                              v.description('Image tag.'),
                              v.metadata({
                                examples: [
                                  '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                                ],
                              }),
                            ),
                            imageText: v.pipe(
                              v.nullable(v.string()),
                              v.description('Image text.'),
                              v.metadata({ examples: ['hoegaarden-kit'] }),
                            ),
                            imageUrl: v.pipe(
                              v.string(),
                              v.description('Image URL.'),
                              v.metadata({
                                examples: [
                                  'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                                ],
                              }),
                            ),
                          }),
                          v.metadata({
                            examples: [
                              {
                                imageId: '155489',
                                imageLabel: '',
                                imageLastModified: '2020-10-07T12:49:27.5800000Z',
                                imageTag:
                                  '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                                imageText: 'hoegaarden-kit',
                                imageUrl:
                                  'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                              },
                            ],
                          }),
                        ),
                      ),
                      v.description('Array of information about the SKU image.'),
                      v.metadata({
                        examples: [
                          [
                            {
                              imageId: '155489',
                              imageLabel: '',
                              imageLastModified: '2020-10-07T12:49:27.5800000Z',
                              imageTag:
                                '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                              imageText: 'hoegaarden-kit',
                              imageUrl:
                                'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                            },
                          ],
                        ],
                      }),
                    ),
                    isKit: v.pipe(
                      v.boolean(),
                      v.description('If the SKU is part of a kit.'),
                      v.metadata({ examples: [true] }),
                    ),
                    itemId: v.pipe(
                      v.string(),
                      v.description('SKU ID.'),
                      v.metadata({ examples: ['310118469'] }),
                    ),
                    kitItems: v.pipe(
                      v.array(
                        v.pipe(
                          v.object({
                            amount: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Amount of the SKU component in the kit.'),
                              v.metadata({ examples: [6] }),
                            ),
                            itemId: v.pipe(
                              v.string(),
                              v.description('SKU kit component ID.'),
                              v.metadata({ examples: ['310118466'] }),
                            ),
                          }),
                          v.metadata({ examples: [{ amount: 6, itemId: '310118466' }] }),
                        ),
                      ),
                      v.description('Array with information of SKUs components from a Kit.'),
                      v.metadata({ examples: [[{ amount: 6, itemId: '310118466' }]] }),
                    ),
                    measurementUnit: v.pipe(
                      v.string(),
                      v.description(
                        "Used only in cases when you need to convert the unit of measure for sale. In common cases, use 'un'.",
                      ),
                      v.metadata({ examples: ['un'] }),
                    ),
                    modalType: v.pipe(
                      v.nullable(v.string()),
                      v.description('Modal Type.'),
                      v.metadata({ examples: ['Modal Type test'] }),
                    ),
                    name: v.pipe(
                      v.string(),
                      v.description('SKU name.'),
                      v.metadata({ examples: ['Kit com 6'] }),
                    ),
                    nameComplete: v.pipe(
                      v.string(),
                      v.description('SKU complete name.'),
                      v.metadata({ examples: ['Kit de Hoegaarden Kit com 6'] }),
                    ),
                    referenceId: v.pipe(
                      v.array(
                        v.pipe(
                          v.object({
                            Key: v.pipe(
                              v.string(),
                              v.description('Reference Code.'),
                              v.metadata({ examples: ['RefId'] }),
                            ),
                            Value: v.pipe(
                              v.string(),
                              v.description(
                                'Unique reference code used internally for organizational purposes.',
                              ),
                              v.metadata({ examples: ['000806'] }),
                            ),
                          }),
                          v.metadata({ examples: [{ Key: 'RefId', Value: '000806' }] }),
                        ),
                      ),
                      v.description('Reference code ID.'),
                      v.metadata({ examples: [[{ Key: 'RefId', Value: '000806' }]] }),
                    ),
                    sellers: v.pipe(
                      v.array(
                        v.pipe(
                          v.object({
                            addToCartLink: v.pipe(
                              v.string(),
                              v.description('URL to add the product to the cart.'),
                              v.metadata({
                                examples: [
                                  'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                                ],
                              }),
                            ),
                            commertialOffer: v.pipe(
                              v.object({
                                AvailableQuantity: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Use the `IsAvailable` field instead.'),
                                  v.metadata({ examples: [16] }),
                                ),
                                BuyTogether: v.pipe(
                                  v.array(v.any()),
                                  v.description(
                                    'Array of other products that can be bought together with the product in question.',
                                  ),
                                  v.metadata({ examples: [[]] }),
                                ),
                                CacheVersionUsedToCallCheckout: v.pipe(
                                  v.string(),
                                  v.description('Cache version used to call checkout.'),
                                  v.metadata({ examples: ['95EF7E5476DF276E679167A399FE3103_'] }),
                                ),
                                DeliverySlaSamples: v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.object({
                                        DeliverySlaPerTypes: v.pipe(
                                          v.array(v.any()),
                                          v.description('Delivery SLA per types.'),
                                          v.metadata({ examples: [[]] }),
                                        ),
                                        Region: v.pipe(
                                          v.nullable(v.string()),
                                          v.description('Region.'),
                                          v.metadata({ examples: [null] }),
                                        ),
                                      }),
                                      v.metadata({
                                        examples: [{ DeliverySlaPerTypes: [], Region: null }],
                                      }),
                                    ),
                                  ),
                                  v.description('Delivery SLA samples.'),
                                  v.metadata({
                                    examples: [[{ DeliverySlaPerTypes: [], Region: null }]],
                                  }),
                                ),
                                DeliverySlaSamplesPerRegion: v.pipe(
                                  v.partial(
                                    v.object({
                                      '0': v.pipe(
                                        v.object({
                                          DeliverySlaPerTypes: v.pipe(
                                            v.array(v.any()),
                                            v.description('Delivery SLA per types.'),
                                            v.metadata({ examples: [[]] }),
                                          ),
                                          Region: v.pipe(
                                            v.nullable(v.string()),
                                            v.description('Region.'),
                                            v.metadata({ examples: [''] }),
                                          ),
                                        }),
                                        v.description('Delivery SLA ID.'),
                                        v.metadata({
                                          examples: [{ DeliverySlaPerTypes: [], Region: null }],
                                        }),
                                      ),
                                    }),
                                  ),
                                  v.description('Delivery SLA samples per region.'),
                                  v.metadata({
                                    examples: [
                                      { '0': { DeliverySlaPerTypes: [], Region: 'null' } },
                                    ],
                                  }),
                                ),
                                DiscountHighLight: v.pipe(
                                  v.array(v.any()),
                                  v.description('Discount hightlight.'),
                                  v.metadata({ examples: [[]] }),
                                ),
                                GetInfoErrorMessage: v.pipe(
                                  v.nullable(v.string()),
                                  v.description('Get info error message.'),
                                  v.metadata({ examples: [null] }),
                                ),
                                GiftSkuIds: v.pipe(
                                  v.array(v.any()),
                                  v.description('Array of SKU gifts IDs.'),
                                  v.metadata({ examples: [[]] }),
                                ),
                                Installments: v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.object({
                                        InterestRate: v.pipe(
                                          v.number(),
                                          v.description('Interest rate of the installment.'),
                                          v.metadata({ examples: [0] }),
                                        ),
                                        Name: v.pipe(
                                          v.string(),
                                          v.description('Name of the installment.'),
                                          v.metadata({ examples: ['Visa à vista'] }),
                                        ),
                                        NumberOfInstallments: v.pipe(
                                          v.pipe(v.number(), v.integer()),
                                          v.description('Number of the installment.'),
                                          v.metadata({ examples: [1] }),
                                        ),
                                        PaymentSystemGroupName: v.pipe(
                                          v.string(),
                                          v.description(
                                            'Payment system group name of the installment.',
                                          ),
                                          v.metadata({ examples: ['creditCardPaymentGroup'] }),
                                        ),
                                        PaymentSystemName: v.pipe(
                                          v.string(),
                                          v.description('Payment system name of the installment.'),
                                          v.metadata({ examples: ['Visa'] }),
                                        ),
                                        TotalValuePlusInterestRate: v.pipe(
                                          v.number(),
                                          v.description(
                                            'Total value plus interest rate of the installment.',
                                          ),
                                          v.metadata({ examples: [42] }),
                                        ),
                                        Value: v.pipe(
                                          v.number(),
                                          v.description('Value of the installment.'),
                                          v.metadata({ examples: [42] }),
                                        ),
                                      }),
                                      v.metadata({
                                        examples: [
                                          {
                                            InterestRate: 0,
                                            Name: 'Visa à vista',
                                            NumberOfInstallments: 1,
                                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                                            PaymentSystemName: 'Visa',
                                            TotalValuePlusInterestRate: 42,
                                            Value: 42,
                                          },
                                        ],
                                      }),
                                    ),
                                  ),
                                  v.description('Installments options.'),
                                  v.metadata({
                                    examples: [
                                      [
                                        {
                                          InterestRate: 0,
                                          Name: 'Visa à vista',
                                          NumberOfInstallments: 1,
                                          PaymentSystemGroupName: 'creditCardPaymentGroup',
                                          PaymentSystemName: 'Visa',
                                          TotalValuePlusInterestRate: 42,
                                          Value: 42,
                                        },
                                        {
                                          InterestRate: 0,
                                          Name: 'Visa 2 vezes sem juros',
                                          NumberOfInstallments: 2,
                                          PaymentSystemGroupName: 'creditCardPaymentGroup',
                                          PaymentSystemName: 'Visa',
                                          TotalValuePlusInterestRate: 42,
                                          Value: 21,
                                        },
                                      ],
                                    ],
                                  }),
                                ),
                                IsAvailable: v.pipe(
                                  v.boolean(),
                                  v.description('If the product is available or not.'),
                                  v.metadata({ examples: [true] }),
                                ),
                                ItemMetadataAttachment: v.pipe(
                                  v.array(v.any()),
                                  v.description('Item metadata attachment.'),
                                  v.metadata({ examples: [[]] }),
                                ),
                                ListPrice: v.pipe(
                                  v.number(),
                                  v.description('List price of the product.'),
                                  v.metadata({ examples: [42] }),
                                ),
                                PaymentOptions: v.pipe(
                                  v.object({
                                    availableAccounts: v.pipe(
                                      v.array(v.any()),
                                      v.description('Available accounts.'),
                                      v.metadata({ examples: [[]] }),
                                    ),
                                    availableTokens: v.pipe(
                                      v.array(v.any()),
                                      v.description('Available tokens.'),
                                      v.metadata({ examples: [[]] }),
                                    ),
                                    giftCardMessages: v.pipe(
                                      v.array(v.any()),
                                      v.description('GiftCardMessages.'),
                                      v.metadata({ examples: [[]] }),
                                    ),
                                    giftCards: v.pipe(
                                      v.array(v.any()),
                                      v.description('GiftCards.'),
                                      v.metadata({ examples: [[]] }),
                                    ),
                                    installmentOptions: v.pipe(
                                      v.array(
                                        v.pipe(
                                          v.object({
                                            bin: v.pipe(
                                              v.nullable(v.string()),
                                              v.description('Bin.'),
                                              v.metadata({ examples: [null] }),
                                            ),
                                            installments: v.pipe(
                                              v.array(
                                                v.pipe(
                                                  v.object({
                                                    count: v.pipe(
                                                      v.pipe(v.number(), v.integer()),
                                                      v.description('Count.'),
                                                      v.metadata({ examples: [1] }),
                                                    ),
                                                    hasInterestRate: v.pipe(
                                                      v.boolean(),
                                                      v.description('Has interest rate.'),
                                                      v.metadata({ examples: [false] }),
                                                    ),
                                                    interestRate: v.pipe(
                                                      v.pipe(v.number(), v.integer()),
                                                      v.description('Interest rate.'),
                                                      v.metadata({ examples: [0] }),
                                                    ),
                                                    sellerMerchantInstallments: v.pipe(
                                                      v.array(
                                                        v.pipe(
                                                          v.object({
                                                            count: v.pipe(
                                                              v.pipe(v.number(), v.integer()),
                                                              v.description('Count.'),
                                                              v.metadata({ examples: [1] }),
                                                            ),
                                                            hasInterestRate: v.pipe(
                                                              v.boolean(),
                                                              v.description('Has interest rate.'),
                                                              v.metadata({ examples: [false] }),
                                                            ),
                                                            id: v.pipe(
                                                              v.string(),
                                                              v.description('ID.'),
                                                              v.metadata({ examples: ['MERCH'] }),
                                                            ),
                                                            interestRate: v.pipe(
                                                              v.pipe(v.number(), v.integer()),
                                                              v.description('Interest rate.'),
                                                              v.metadata({ examples: [0] }),
                                                            ),
                                                            total: v.pipe(
                                                              v.pipe(v.number(), v.integer()),
                                                              v.description('Total.'),
                                                              v.metadata({ examples: [4200] }),
                                                            ),
                                                            value: v.pipe(
                                                              v.pipe(v.number(), v.integer()),
                                                              v.description('Value.'),
                                                              v.metadata({ examples: [4200] }),
                                                            ),
                                                          }),
                                                          v.metadata({
                                                            examples: [
                                                              {
                                                                count: 1,
                                                                hasInterestRate: false,
                                                                id: 'MERCH',
                                                                interestRate: 0,
                                                                total: 4200,
                                                                value: 4200,
                                                              },
                                                            ],
                                                          }),
                                                        ),
                                                      ),
                                                      v.description(
                                                        'Seller merchant installments.',
                                                      ),
                                                      v.metadata({
                                                        examples: [
                                                          [
                                                            {
                                                              count: 1,
                                                              hasInterestRate: false,
                                                              id: 'MERCH',
                                                              interestRate: 0,
                                                              total: 4200,
                                                              value: 4200,
                                                            },
                                                          ],
                                                        ],
                                                      }),
                                                    ),
                                                    total: v.pipe(
                                                      v.pipe(v.number(), v.integer()),
                                                      v.description('Total.'),
                                                      v.metadata({ examples: [4200] }),
                                                    ),
                                                    value: v.pipe(
                                                      v.pipe(v.number(), v.integer()),
                                                      v.description('Value.'),
                                                      v.metadata({ examples: [4200] }),
                                                    ),
                                                  }),
                                                  v.metadata({
                                                    examples: [
                                                      {
                                                        count: 1,
                                                        hasInterestRate: false,
                                                        interestRate: 0,
                                                        sellerMerchantInstallments: [
                                                          {
                                                            count: 1,
                                                            hasInterestRate: false,
                                                            id: 'MERCH',
                                                            interestRate: 0,
                                                            total: 4200,
                                                            value: 4200,
                                                          },
                                                        ],
                                                        total: 4200,
                                                        value: 4200,
                                                      },
                                                    ],
                                                  }),
                                                ),
                                              ),
                                              v.description('Installments.'),
                                              v.metadata({
                                                examples: [
                                                  [
                                                    {
                                                      count: 1,
                                                      hasInterestRate: false,
                                                      interestRate: 0,
                                                      sellerMerchantInstallments: [
                                                        {
                                                          count: 1,
                                                          hasInterestRate: false,
                                                          id: 'MERCH',
                                                          interestRate: 0,
                                                          total: 4200,
                                                          value: 4200,
                                                        },
                                                      ],
                                                      total: 4200,
                                                      value: 4200,
                                                    },
                                                    {
                                                      count: 2,
                                                      hasInterestRate: false,
                                                      interestRate: 0,
                                                      sellerMerchantInstallments: [
                                                        {
                                                          count: 2,
                                                          hasInterestRate: false,
                                                          id: 'MERCH',
                                                          interestRate: 0,
                                                          total: 4200,
                                                          value: 2100,
                                                        },
                                                      ],
                                                      total: 4200,
                                                      value: 2100,
                                                    },
                                                  ],
                                                ],
                                              }),
                                            ),
                                            paymentGroupName: v.pipe(
                                              v.string(),
                                              v.description('Payment group name.'),
                                              v.metadata({ examples: ['creditCardPaymentGroup'] }),
                                            ),
                                            paymentName: v.pipe(
                                              v.string(),
                                              v.description('Payment name.'),
                                              v.metadata({ examples: ['Visa'] }),
                                            ),
                                            paymentSystem: v.pipe(
                                              v.string(),
                                              v.description('Payment system.'),
                                              v.metadata({ examples: ['2'] }),
                                            ),
                                            value: v.pipe(
                                              v.pipe(v.number(), v.integer()),
                                              v.description('Value.'),
                                              v.metadata({ examples: [4200] }),
                                            ),
                                          }),
                                          v.metadata({
                                            examples: [
                                              {
                                                bin: null,
                                                installments: [
                                                  {
                                                    count: 1,
                                                    hasInterestRate: false,
                                                    interestRate: 0,
                                                    sellerMerchantInstallments: [
                                                      {
                                                        count: 1,
                                                        hasInterestRate: false,
                                                        id: 'MERCH',
                                                        interestRate: 0,
                                                        total: 4200,
                                                        value: 4200,
                                                      },
                                                    ],
                                                    total: 4200,
                                                    value: 4200,
                                                  },
                                                  {
                                                    count: 2,
                                                    hasInterestRate: false,
                                                    interestRate: 0,
                                                    sellerMerchantInstallments: [
                                                      {
                                                        count: 2,
                                                        hasInterestRate: false,
                                                        id: 'MERCH',
                                                        interestRate: 0,
                                                        total: 4200,
                                                        value: 2100,
                                                      },
                                                    ],
                                                    total: 4200,
                                                    value: 2100,
                                                  },
                                                  {
                                                    count: 3,
                                                    hasInterestRate: false,
                                                    interestRate: 0,
                                                    sellerMerchantInstallments: [
                                                      {
                                                        count: 3,
                                                        hasInterestRate: false,
                                                        id: 'MERCH',
                                                        interestRate: 0,
                                                        total: 4200,
                                                        value: 1400,
                                                      },
                                                    ],
                                                    total: 4200,
                                                    value: 1400,
                                                  },
                                                  {
                                                    count: 4,
                                                    hasInterestRate: false,
                                                    interestRate: 0,
                                                    sellerMerchantInstallments: [
                                                      {
                                                        count: 4,
                                                        hasInterestRate: false,
                                                        id: 'MERCH',
                                                        interestRate: 0,
                                                        total: 4200,
                                                        value: 1050,
                                                      },
                                                    ],
                                                    total: 4200,
                                                    value: 1050,
                                                  },
                                                ],
                                                paymentGroupName: 'creditCardPaymentGroup',
                                                paymentName: 'Visa',
                                                paymentSystem: '2',
                                                value: 4200,
                                              },
                                            ],
                                          }),
                                        ),
                                      ),
                                      v.description('installment options.'),
                                      v.metadata({
                                        examples: [
                                          [
                                            {
                                              bin: null,
                                              installments: [
                                                {
                                                  count: 1,
                                                  hasInterestRate: false,
                                                  interestRate: 0,
                                                  sellerMerchantInstallments: [
                                                    {
                                                      count: 1,
                                                      hasInterestRate: false,
                                                      id: 'MERCH',
                                                      interestRate: 0,
                                                      total: 4200,
                                                      value: 4200,
                                                    },
                                                  ],
                                                  total: 4200,
                                                  value: 4200,
                                                },
                                                {
                                                  count: 2,
                                                  hasInterestRate: false,
                                                  interestRate: 0,
                                                  sellerMerchantInstallments: [
                                                    {
                                                      count: 2,
                                                      hasInterestRate: false,
                                                      id: 'MERCH',
                                                      interestRate: 0,
                                                      total: 4200,
                                                      value: 2100,
                                                    },
                                                  ],
                                                  total: 4200,
                                                  value: 2100,
                                                },
                                                {
                                                  count: 3,
                                                  hasInterestRate: false,
                                                  interestRate: 0,
                                                  sellerMerchantInstallments: [
                                                    {
                                                      count: 3,
                                                      hasInterestRate: false,
                                                      id: 'MERCH',
                                                      interestRate: 0,
                                                      total: 4200,
                                                      value: 1400,
                                                    },
                                                  ],
                                                  total: 4200,
                                                  value: 1400,
                                                },
                                                {
                                                  count: 4,
                                                  hasInterestRate: false,
                                                  interestRate: 0,
                                                  sellerMerchantInstallments: [
                                                    {
                                                      count: 4,
                                                      hasInterestRate: false,
                                                      id: 'MERCH',
                                                      interestRate: 0,
                                                      total: 4200,
                                                      value: 1050,
                                                    },
                                                  ],
                                                  total: 4200,
                                                  value: 1050,
                                                },
                                              ],
                                              paymentGroupName: 'creditCardPaymentGroup',
                                              paymentName: 'Visa',
                                              paymentSystem: '2',
                                              value: 4200,
                                            },
                                            {
                                              bin: null,
                                              installments: [
                                                {
                                                  count: 1,
                                                  hasInterestRate: false,
                                                  interestRate: 0,
                                                  sellerMerchantInstallments: [
                                                    {
                                                      count: 1,
                                                      hasInterestRate: false,
                                                      id: 'MERCH',
                                                      interestRate: 0,
                                                      total: 4200,
                                                      value: 4200,
                                                    },
                                                  ],
                                                  total: 4200,
                                                  value: 4200,
                                                },
                                              ],
                                              paymentGroupName: 'promissoryPaymentGroup',
                                              paymentName: 'Promissory',
                                              paymentSystem: '17',
                                              value: 4200,
                                            },
                                          ],
                                        ],
                                      }),
                                    ),
                                    paymentSystems: v.pipe(
                                      v.array(
                                        v.pipe(
                                          v.object({
                                            availablePayments: v.pipe(
                                              v.nullable(v.string()),
                                              v.description('Available payments.'),
                                              v.metadata({ examples: [''] }),
                                            ),
                                            description: v.pipe(
                                              v.nullable(v.string()),
                                              v.description('Description.'),
                                              v.metadata({ examples: [''] }),
                                            ),
                                            dueDate: v.pipe(
                                              v.string(),
                                              v.description('Due date.'),
                                              v.metadata({
                                                examples: ['2021-07-01T18:43:00.0264384Z'],
                                              }),
                                            ),
                                            groupName: v.pipe(
                                              v.string(),
                                              v.description('Group name.'),
                                              v.metadata({ examples: ['promissoryPaymentGroup'] }),
                                            ),
                                            id: v.pipe(
                                              v.pipe(v.number(), v.integer()),
                                              v.description('ID.'),
                                              v.metadata({ examples: [17] }),
                                            ),
                                            isCustom: v.pipe(
                                              v.boolean(),
                                              v.description('If is custom or not.'),
                                              v.metadata({ examples: [false] }),
                                            ),
                                            name: v.pipe(
                                              v.string(),
                                              v.description('Name.'),
                                              v.metadata({ examples: ['Promissory'] }),
                                            ),
                                            requiresAuthentication: v.pipe(
                                              v.boolean(),
                                              v.description('If requires authentication.'),
                                              v.metadata({ examples: [false] }),
                                            ),
                                            requiresDocument: v.pipe(
                                              v.boolean(),
                                              v.description('If requires document or not.'),
                                              v.metadata({ examples: [false] }),
                                            ),
                                            stringId: v.pipe(
                                              v.string(),
                                              v.description('String ID.'),
                                              v.metadata({ examples: ['17'] }),
                                            ),
                                            template: v.pipe(
                                              v.string(),
                                              v.description('Template.'),
                                              v.metadata({
                                                examples: ['promissoryPaymentGroup-template'],
                                              }),
                                            ),
                                            validator: v.pipe(
                                              v.nullable(v.string()),
                                              v.description('Validator.'),
                                              v.metadata({ examples: [''] }),
                                            ),
                                          }),
                                          v.metadata({
                                            examples: [
                                              {
                                                availablePayments: null,
                                                description: null,
                                                dueDate: '2021-07-01T18:43:00.0264384Z',
                                                groupName: 'promissoryPaymentGroup',
                                                id: 17,
                                                isCustom: false,
                                                name: 'Promissory',
                                                requiresAuthentication: false,
                                                requiresDocument: false,
                                                stringId: '17',
                                                template: 'promissoryPaymentGroup-template',
                                                validator: null,
                                              },
                                            ],
                                          }),
                                        ),
                                      ),
                                      v.description('Payment systems.'),
                                      v.metadata({
                                        examples: [
                                          [
                                            {
                                              availablePayments: null,
                                              description: null,
                                              dueDate: '2021-07-01T18:43:00.0264384Z',
                                              groupName: 'promissoryPaymentGroup',
                                              id: 17,
                                              isCustom: false,
                                              name: 'Promissory',
                                              requiresAuthentication: false,
                                              requiresDocument: false,
                                              stringId: '17',
                                              template: 'promissoryPaymentGroup-template',
                                              validator: null,
                                            },
                                            {
                                              availablePayments: null,
                                              description: null,
                                              dueDate: '2021-07-01T18:43:00.0264384Z',
                                              groupName: 'creditCardPaymentGroup',
                                              id: 2,
                                              isCustom: false,
                                              name: 'Visa',
                                              requiresAuthentication: false,
                                              requiresDocument: false,
                                              stringId: '2',
                                              template: 'creditCardPaymentGroup-template',
                                              validator: null,
                                            },
                                          ],
                                        ],
                                      }),
                                    ),
                                    payments: v.pipe(
                                      v.array(v.any()),
                                      v.description('Payments.'),
                                      v.metadata({ examples: [[]] }),
                                    ),
                                  }),
                                  v.description('Payment options.'),
                                  v.metadata({
                                    examples: [
                                      {
                                        availableAccounts: [],
                                        availableTokens: [],
                                        giftCardMessages: [],
                                        giftCards: [],
                                        installmentOptions: [
                                          {
                                            bin: null,
                                            installments: [
                                              {
                                                count: 1,
                                                hasInterestRate: false,
                                                interestRate: 0,
                                                sellerMerchantInstallments: [
                                                  {
                                                    count: 1,
                                                    hasInterestRate: false,
                                                    id: 'MERCH',
                                                    interestRate: 0,
                                                    total: 4200,
                                                    value: 4200,
                                                  },
                                                ],
                                                total: 4200,
                                                value: 4200,
                                              },
                                              {
                                                count: 2,
                                                hasInterestRate: false,
                                                interestRate: 0,
                                                sellerMerchantInstallments: [
                                                  {
                                                    count: 2,
                                                    hasInterestRate: false,
                                                    id: 'MERCH',
                                                    interestRate: 0,
                                                    total: 4200,
                                                    value: 2100,
                                                  },
                                                ],
                                                total: 4200,
                                                value: 2100,
                                              },
                                              {
                                                count: 3,
                                                hasInterestRate: false,
                                                interestRate: 0,
                                                sellerMerchantInstallments: [
                                                  {
                                                    count: 3,
                                                    hasInterestRate: false,
                                                    id: 'MERCH',
                                                    interestRate: 0,
                                                    total: 4200,
                                                    value: 1400,
                                                  },
                                                ],
                                                total: 4200,
                                                value: 1400,
                                              },
                                              {
                                                count: 4,
                                                hasInterestRate: false,
                                                interestRate: 0,
                                                sellerMerchantInstallments: [
                                                  {
                                                    count: 4,
                                                    hasInterestRate: false,
                                                    id: 'MERCH',
                                                    interestRate: 0,
                                                    total: 4200,
                                                    value: 1050,
                                                  },
                                                ],
                                                total: 4200,
                                                value: 1050,
                                              },
                                            ],
                                            paymentGroupName: 'creditCardPaymentGroup',
                                            paymentName: 'Visa',
                                            paymentSystem: '2',
                                            value: 4200,
                                          },
                                          {
                                            bin: null,
                                            installments: [
                                              {
                                                count: 1,
                                                hasInterestRate: false,
                                                interestRate: 0,
                                                sellerMerchantInstallments: [
                                                  {
                                                    count: 1,
                                                    hasInterestRate: false,
                                                    id: 'MERCH',
                                                    interestRate: 0,
                                                    total: 4200,
                                                    value: 4200,
                                                  },
                                                ],
                                                total: 4200,
                                                value: 4200,
                                              },
                                            ],
                                            paymentGroupName: 'promissoryPaymentGroup',
                                            paymentName: 'Promissory',
                                            paymentSystem: '17',
                                            value: 4200,
                                          },
                                        ],
                                        paymentSystems: [
                                          {
                                            availablePayments: null,
                                            description: null,
                                            dueDate: '2021-07-01T18:43:00.0264384Z',
                                            groupName: 'promissoryPaymentGroup',
                                            id: 17,
                                            isCustom: false,
                                            name: 'Promissory',
                                            requiresAuthentication: false,
                                            requiresDocument: false,
                                            stringId: '17',
                                            template: 'promissoryPaymentGroup-template',
                                            validator: null,
                                          },
                                          {
                                            availablePayments: null,
                                            description: null,
                                            dueDate: '2021-07-01T18:43:00.0264384Z',
                                            groupName: 'creditCardPaymentGroup',
                                            id: 2,
                                            isCustom: false,
                                            name: 'Visa',
                                            requiresAuthentication: false,
                                            requiresDocument: false,
                                            stringId: '2',
                                            template: 'creditCardPaymentGroup-template',
                                            validator: null,
                                          },
                                        ],
                                        payments: [],
                                      },
                                    ],
                                  }),
                                ),
                                Price: v.pipe(
                                  v.number(),
                                  v.description('Price of the product.'),
                                  v.metadata({ examples: [42] }),
                                ),
                                PriceValidUntil: v.pipe(
                                  v.string(),
                                  v.description('Price of the product valid until a certain date.'),
                                  v.metadata({ examples: ['4000-01-01T03:00:00Z'] }),
                                ),
                                PriceWithoutDiscount: v.pipe(
                                  v.number(),
                                  v.description('Price of the product without discount.'),
                                  v.metadata({ examples: [42] }),
                                ),
                                RewardValue: v.pipe(
                                  v.number(),
                                  v.description('Reward value of the product.'),
                                  v.metadata({ examples: [0] }),
                                ),
                                SaleChannel: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Trade policy which the product is contained.'),
                                  v.metadata({ examples: [0] }),
                                ),
                                Tax: v.pipe(
                                  v.number(),
                                  v.description('Tax of the product.'),
                                  v.metadata({ examples: [0] }),
                                ),
                                Teasers: v.pipe(
                                  v.array(v.any()),
                                  v.description('Teasers.'),
                                  v.metadata({ examples: [[]] }),
                                ),
                              }),
                              v.description('AKA Commertial Condition.'),
                              v.metadata({
                                examples: [
                                  {
                                    AvailableQuantity: 16,
                                    BuyTogether: [],
                                    CacheVersionUsedToCallCheckout:
                                      '95EF7E5476DF276E679167A399FE3103_',
                                    DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                                    DeliverySlaSamplesPerRegion: {
                                      '0': { DeliverySlaPerTypes: [], Region: null },
                                    },
                                    DiscountHighLight: [],
                                    GetInfoErrorMessage: null,
                                    GiftSkuIds: [],
                                    Installments: [
                                      {
                                        InterestRate: 0,
                                        Name: 'Visa à vista',
                                        NumberOfInstallments: 1,
                                        PaymentSystemGroupName: 'creditCardPaymentGroup',
                                        PaymentSystemName: 'Visa',
                                        TotalValuePlusInterestRate: 42,
                                        Value: 42,
                                      },
                                      {
                                        InterestRate: 0,
                                        Name: 'Visa 2 vezes sem juros',
                                        NumberOfInstallments: 2,
                                        PaymentSystemGroupName: 'creditCardPaymentGroup',
                                        PaymentSystemName: 'Visa',
                                        TotalValuePlusInterestRate: 42,
                                        Value: 21,
                                      },
                                      {
                                        InterestRate: 0,
                                        Name: 'Visa 3 vezes sem juros',
                                        NumberOfInstallments: 3,
                                        PaymentSystemGroupName: 'creditCardPaymentGroup',
                                        PaymentSystemName: 'Visa',
                                        TotalValuePlusInterestRate: 42,
                                        Value: 14,
                                      },
                                      {
                                        InterestRate: 0,
                                        Name: 'Visa 4 vezes sem juros',
                                        NumberOfInstallments: 4,
                                        PaymentSystemGroupName: 'creditCardPaymentGroup',
                                        PaymentSystemName: 'Visa',
                                        TotalValuePlusInterestRate: 42,
                                        Value: 10.5,
                                      },
                                      {
                                        InterestRate: 0,
                                        Name: 'Promissory à vista',
                                        NumberOfInstallments: 1,
                                        PaymentSystemGroupName: 'promissoryPaymentGroup',
                                        PaymentSystemName: 'Promissory',
                                        TotalValuePlusInterestRate: 42,
                                        Value: 42,
                                      },
                                    ],
                                    IsAvailable: true,
                                    ItemMetadataAttachment: [],
                                    ListPrice: 42,
                                    PaymentOptions: {
                                      availableAccounts: [],
                                      availableTokens: [],
                                      giftCardMessages: [],
                                      giftCards: [],
                                      installmentOptions: [
                                        {
                                          bin: null,
                                          installments: [
                                            {
                                              count: 1,
                                              hasInterestRate: false,
                                              interestRate: 0,
                                              sellerMerchantInstallments: [
                                                {
                                                  count: 1,
                                                  hasInterestRate: false,
                                                  id: 'MERCH',
                                                  interestRate: 0,
                                                  total: 4200,
                                                  value: 4200,
                                                },
                                              ],
                                              total: 4200,
                                              value: 4200,
                                            },
                                            {
                                              count: 2,
                                              hasInterestRate: false,
                                              interestRate: 0,
                                              sellerMerchantInstallments: [
                                                {
                                                  count: 2,
                                                  hasInterestRate: false,
                                                  id: 'MERCH',
                                                  interestRate: 0,
                                                  total: 4200,
                                                  value: 2100,
                                                },
                                              ],
                                              total: 4200,
                                              value: 2100,
                                            },
                                            {
                                              count: 3,
                                              hasInterestRate: false,
                                              interestRate: 0,
                                              sellerMerchantInstallments: [
                                                {
                                                  count: 3,
                                                  hasInterestRate: false,
                                                  id: 'MERCH',
                                                  interestRate: 0,
                                                  total: 4200,
                                                  value: 1400,
                                                },
                                              ],
                                              total: 4200,
                                              value: 1400,
                                            },
                                            {
                                              count: 4,
                                              hasInterestRate: false,
                                              interestRate: 0,
                                              sellerMerchantInstallments: [
                                                {
                                                  count: 4,
                                                  hasInterestRate: false,
                                                  id: 'MERCH',
                                                  interestRate: 0,
                                                  total: 4200,
                                                  value: 1050,
                                                },
                                              ],
                                              total: 4200,
                                              value: 1050,
                                            },
                                          ],
                                          paymentGroupName: 'creditCardPaymentGroup',
                                          paymentName: 'Visa',
                                          paymentSystem: '2',
                                          value: 4200,
                                        },
                                        {
                                          bin: null,
                                          installments: [
                                            {
                                              count: 1,
                                              hasInterestRate: false,
                                              interestRate: 0,
                                              sellerMerchantInstallments: [
                                                {
                                                  count: 1,
                                                  hasInterestRate: false,
                                                  id: 'MERCH',
                                                  interestRate: 0,
                                                  total: 4200,
                                                  value: 4200,
                                                },
                                              ],
                                              total: 4200,
                                              value: 4200,
                                            },
                                          ],
                                          paymentGroupName: 'promissoryPaymentGroup',
                                          paymentName: 'Promissory',
                                          paymentSystem: '17',
                                          value: 4200,
                                        },
                                      ],
                                      paymentSystems: [
                                        {
                                          availablePayments: null,
                                          description: null,
                                          dueDate: '2021-07-01T18:43:00.0264384Z',
                                          groupName: 'promissoryPaymentGroup',
                                          id: 17,
                                          isCustom: false,
                                          name: 'Promissory',
                                          requiresAuthentication: false,
                                          requiresDocument: false,
                                          stringId: '17',
                                          template: 'promissoryPaymentGroup-template',
                                          validator: null,
                                        },
                                        {
                                          availablePayments: null,
                                          description: null,
                                          dueDate: '2021-07-01T18:43:00.0264384Z',
                                          groupName: 'creditCardPaymentGroup',
                                          id: 2,
                                          isCustom: false,
                                          name: 'Visa',
                                          requiresAuthentication: false,
                                          requiresDocument: false,
                                          stringId: '2',
                                          template: 'creditCardPaymentGroup-template',
                                          validator: null,
                                        },
                                      ],
                                      payments: [],
                                    },
                                    Price: 42,
                                    PriceValidUntil: '4000-01-01T03:00:00Z',
                                    PriceWithoutDiscount: 42,
                                    RewardValue: 0,
                                    SaleChannel: 0,
                                    Tax: 0,
                                    Teasers: [],
                                  },
                                ],
                              }),
                            ),
                            sellerDefault: v.pipe(
                              v.boolean(),
                              v.description('If the seller is default or not.'),
                              v.metadata({ examples: [true] }),
                            ),
                            sellerId: v.pipe(
                              v.string(),
                              v.description('SKU seller ID.'),
                              v.metadata({ examples: ['1'] }),
                            ),
                            sellerName: v.pipe(
                              v.string(),
                              v.description('SKU seller name.'),
                              v.metadata({
                                examples: ['COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE'],
                              }),
                            ),
                          }),
                          v.metadata({
                            examples: [
                              {
                                addToCartLink:
                                  'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                                commertialOffer: {
                                  AvailableQuantity: 16,
                                  BuyTogether: [],
                                  CacheVersionUsedToCallCheckout:
                                    '95EF7E5476DF276E679167A399FE3103_',
                                  DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                                  DeliverySlaSamplesPerRegion: {
                                    '0': { DeliverySlaPerTypes: [], Region: null },
                                  },
                                  DiscountHighLight: [],
                                  GetInfoErrorMessage: null,
                                  GiftSkuIds: [],
                                  Installments: [
                                    {
                                      InterestRate: 0,
                                      Name: 'Visa à vista',
                                      NumberOfInstallments: 1,
                                      PaymentSystemGroupName: 'creditCardPaymentGroup',
                                      PaymentSystemName: 'Visa',
                                      TotalValuePlusInterestRate: 42,
                                      Value: 42,
                                    },
                                    {
                                      InterestRate: 0,
                                      Name: 'Visa 2 vezes sem juros',
                                      NumberOfInstallments: 2,
                                      PaymentSystemGroupName: 'creditCardPaymentGroup',
                                      PaymentSystemName: 'Visa',
                                      TotalValuePlusInterestRate: 42,
                                      Value: 21,
                                    },
                                    {
                                      InterestRate: 0,
                                      Name: 'Visa 3 vezes sem juros',
                                      NumberOfInstallments: 3,
                                      PaymentSystemGroupName: 'creditCardPaymentGroup',
                                      PaymentSystemName: 'Visa',
                                      TotalValuePlusInterestRate: 42,
                                      Value: 14,
                                    },
                                    {
                                      InterestRate: 0,
                                      Name: 'Visa 4 vezes sem juros',
                                      NumberOfInstallments: 4,
                                      PaymentSystemGroupName: 'creditCardPaymentGroup',
                                      PaymentSystemName: 'Visa',
                                      TotalValuePlusInterestRate: 42,
                                      Value: 10.5,
                                    },
                                    {
                                      InterestRate: 0,
                                      Name: 'Promissory à vista',
                                      NumberOfInstallments: 1,
                                      PaymentSystemGroupName: 'promissoryPaymentGroup',
                                      PaymentSystemName: 'Promissory',
                                      TotalValuePlusInterestRate: 42,
                                      Value: 42,
                                    },
                                  ],
                                  IsAvailable: true,
                                  ItemMetadataAttachment: [],
                                  ListPrice: 42,
                                  PaymentOptions: {
                                    availableAccounts: [],
                                    availableTokens: [],
                                    giftCardMessages: [],
                                    giftCards: [],
                                    installmentOptions: [
                                      {
                                        bin: null,
                                        installments: [
                                          {
                                            count: 1,
                                            hasInterestRate: false,
                                            interestRate: 0,
                                            sellerMerchantInstallments: [
                                              {
                                                count: 1,
                                                hasInterestRate: false,
                                                id: 'MERCH',
                                                interestRate: 0,
                                                total: 4200,
                                                value: 4200,
                                              },
                                            ],
                                            total: 4200,
                                            value: 4200,
                                          },
                                          {
                                            count: 2,
                                            hasInterestRate: false,
                                            interestRate: 0,
                                            sellerMerchantInstallments: [
                                              {
                                                count: 2,
                                                hasInterestRate: false,
                                                id: 'MERCH',
                                                interestRate: 0,
                                                total: 4200,
                                                value: 2100,
                                              },
                                            ],
                                            total: 4200,
                                            value: 2100,
                                          },
                                          {
                                            count: 3,
                                            hasInterestRate: false,
                                            interestRate: 0,
                                            sellerMerchantInstallments: [
                                              {
                                                count: 3,
                                                hasInterestRate: false,
                                                id: 'MERCH',
                                                interestRate: 0,
                                                total: 4200,
                                                value: 1400,
                                              },
                                            ],
                                            total: 4200,
                                            value: 1400,
                                          },
                                          {
                                            count: 4,
                                            hasInterestRate: false,
                                            interestRate: 0,
                                            sellerMerchantInstallments: [
                                              {
                                                count: 4,
                                                hasInterestRate: false,
                                                id: 'MERCH',
                                                interestRate: 0,
                                                total: 4200,
                                                value: 1050,
                                              },
                                            ],
                                            total: 4200,
                                            value: 1050,
                                          },
                                        ],
                                        paymentGroupName: 'creditCardPaymentGroup',
                                        paymentName: 'Visa',
                                        paymentSystem: '2',
                                        value: 4200,
                                      },
                                      {
                                        bin: null,
                                        installments: [
                                          {
                                            count: 1,
                                            hasInterestRate: false,
                                            interestRate: 0,
                                            sellerMerchantInstallments: [
                                              {
                                                count: 1,
                                                hasInterestRate: false,
                                                id: 'MERCH',
                                                interestRate: 0,
                                                total: 4200,
                                                value: 4200,
                                              },
                                            ],
                                            total: 4200,
                                            value: 4200,
                                          },
                                        ],
                                        paymentGroupName: 'promissoryPaymentGroup',
                                        paymentName: 'Promissory',
                                        paymentSystem: '17',
                                        value: 4200,
                                      },
                                    ],
                                    paymentSystems: [
                                      {
                                        availablePayments: null,
                                        description: null,
                                        dueDate: '2021-07-01T18:43:00.0264384Z',
                                        groupName: 'promissoryPaymentGroup',
                                        id: 17,
                                        isCustom: false,
                                        name: 'Promissory',
                                        requiresAuthentication: false,
                                        requiresDocument: false,
                                        stringId: '17',
                                        template: 'promissoryPaymentGroup-template',
                                        validator: null,
                                      },
                                      {
                                        availablePayments: null,
                                        description: null,
                                        dueDate: '2021-07-01T18:43:00.0264384Z',
                                        groupName: 'creditCardPaymentGroup',
                                        id: 2,
                                        isCustom: false,
                                        name: 'Visa',
                                        requiresAuthentication: false,
                                        requiresDocument: false,
                                        stringId: '2',
                                        template: 'creditCardPaymentGroup-template',
                                        validator: null,
                                      },
                                    ],
                                    payments: [],
                                  },
                                  Price: 42,
                                  PriceValidUntil: '4000-01-01T03:00:00Z',
                                  PriceWithoutDiscount: 42,
                                  RewardValue: 0,
                                  SaleChannel: 0,
                                  Tax: 0,
                                  Teasers: [],
                                },
                                sellerDefault: true,
                                sellerId: '1',
                                sellerName: 'COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE',
                              },
                            ],
                          }),
                        ),
                      ),
                      v.description('Array of SKU sellers.'),
                      v.metadata({
                        examples: [
                          [
                            {
                              addToCartLink:
                                'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                              commertialOffer: {
                                AvailableQuantity: 16,
                                BuyTogether: [],
                                CacheVersionUsedToCallCheckout: '95EF7E5476DF276E679167A399FE3103_',
                                DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                                DeliverySlaSamplesPerRegion: {
                                  '0': { DeliverySlaPerTypes: [], Region: null },
                                },
                                DiscountHighLight: [],
                                GetInfoErrorMessage: null,
                                GiftSkuIds: [],
                                Installments: [
                                  {
                                    InterestRate: 0,
                                    Name: 'Visa à vista',
                                    NumberOfInstallments: 1,
                                    PaymentSystemGroupName: 'creditCardPaymentGroup',
                                    PaymentSystemName: 'Visa',
                                    TotalValuePlusInterestRate: 42,
                                    Value: 42,
                                  },
                                  {
                                    InterestRate: 0,
                                    Name: 'Visa 2 vezes sem juros',
                                    NumberOfInstallments: 2,
                                    PaymentSystemGroupName: 'creditCardPaymentGroup',
                                    PaymentSystemName: 'Visa',
                                    TotalValuePlusInterestRate: 42,
                                    Value: 21,
                                  },
                                  {
                                    InterestRate: 0,
                                    Name: 'Visa 3 vezes sem juros',
                                    NumberOfInstallments: 3,
                                    PaymentSystemGroupName: 'creditCardPaymentGroup',
                                    PaymentSystemName: 'Visa',
                                    TotalValuePlusInterestRate: 42,
                                    Value: 14,
                                  },
                                  {
                                    InterestRate: 0,
                                    Name: 'Visa 4 vezes sem juros',
                                    NumberOfInstallments: 4,
                                    PaymentSystemGroupName: 'creditCardPaymentGroup',
                                    PaymentSystemName: 'Visa',
                                    TotalValuePlusInterestRate: 42,
                                    Value: 10.5,
                                  },
                                  {
                                    InterestRate: 0,
                                    Name: 'Promissory à vista',
                                    NumberOfInstallments: 1,
                                    PaymentSystemGroupName: 'promissoryPaymentGroup',
                                    PaymentSystemName: 'Promissory',
                                    TotalValuePlusInterestRate: 42,
                                    Value: 42,
                                  },
                                ],
                                IsAvailable: true,
                                ItemMetadataAttachment: [],
                                ListPrice: 42,
                                PaymentOptions: {
                                  availableAccounts: [],
                                  availableTokens: [],
                                  giftCardMessages: [],
                                  giftCards: [],
                                  installmentOptions: [
                                    {
                                      bin: null,
                                      installments: [
                                        {
                                          count: 1,
                                          hasInterestRate: false,
                                          interestRate: 0,
                                          sellerMerchantInstallments: [
                                            {
                                              count: 1,
                                              hasInterestRate: false,
                                              id: 'MERCH',
                                              interestRate: 0,
                                              total: 4200,
                                              value: 4200,
                                            },
                                          ],
                                          total: 4200,
                                          value: 4200,
                                        },
                                        {
                                          count: 2,
                                          hasInterestRate: false,
                                          interestRate: 0,
                                          sellerMerchantInstallments: [
                                            {
                                              count: 2,
                                              hasInterestRate: false,
                                              id: 'MERCH',
                                              interestRate: 0,
                                              total: 4200,
                                              value: 2100,
                                            },
                                          ],
                                          total: 4200,
                                          value: 2100,
                                        },
                                        {
                                          count: 3,
                                          hasInterestRate: false,
                                          interestRate: 0,
                                          sellerMerchantInstallments: [
                                            {
                                              count: 3,
                                              hasInterestRate: false,
                                              id: 'MERCH',
                                              interestRate: 0,
                                              total: 4200,
                                              value: 1400,
                                            },
                                          ],
                                          total: 4200,
                                          value: 1400,
                                        },
                                        {
                                          count: 4,
                                          hasInterestRate: false,
                                          interestRate: 0,
                                          sellerMerchantInstallments: [
                                            {
                                              count: 4,
                                              hasInterestRate: false,
                                              id: 'MERCH',
                                              interestRate: 0,
                                              total: 4200,
                                              value: 1050,
                                            },
                                          ],
                                          total: 4200,
                                          value: 1050,
                                        },
                                      ],
                                      paymentGroupName: 'creditCardPaymentGroup',
                                      paymentName: 'Visa',
                                      paymentSystem: '2',
                                      value: 4200,
                                    },
                                    {
                                      bin: null,
                                      installments: [
                                        {
                                          count: 1,
                                          hasInterestRate: false,
                                          interestRate: 0,
                                          sellerMerchantInstallments: [
                                            {
                                              count: 1,
                                              hasInterestRate: false,
                                              id: 'MERCH',
                                              interestRate: 0,
                                              total: 4200,
                                              value: 4200,
                                            },
                                          ],
                                          total: 4200,
                                          value: 4200,
                                        },
                                      ],
                                      paymentGroupName: 'promissoryPaymentGroup',
                                      paymentName: 'Promissory',
                                      paymentSystem: '17',
                                      value: 4200,
                                    },
                                  ],
                                  paymentSystems: [
                                    {
                                      availablePayments: null,
                                      description: null,
                                      dueDate: '2021-07-01T18:43:00.0264384Z',
                                      groupName: 'promissoryPaymentGroup',
                                      id: 17,
                                      isCustom: false,
                                      name: 'Promissory',
                                      requiresAuthentication: false,
                                      requiresDocument: false,
                                      stringId: '17',
                                      template: 'promissoryPaymentGroup-template',
                                      validator: null,
                                    },
                                    {
                                      availablePayments: null,
                                      description: null,
                                      dueDate: '2021-07-01T18:43:00.0264384Z',
                                      groupName: 'creditCardPaymentGroup',
                                      id: 2,
                                      isCustom: false,
                                      name: 'Visa',
                                      requiresAuthentication: false,
                                      requiresDocument: false,
                                      stringId: '2',
                                      template: 'creditCardPaymentGroup-template',
                                      validator: null,
                                    },
                                  ],
                                  payments: [],
                                },
                                Price: 42,
                                PriceValidUntil: '4000-01-01T03:00:00Z',
                                PriceWithoutDiscount: 42,
                                RewardValue: 0,
                                SaleChannel: 0,
                                Tax: 0,
                                Teasers: [],
                              },
                              sellerDefault: true,
                              sellerId: '1',
                              sellerName: 'COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE',
                            },
                          ],
                        ],
                      }),
                    ),
                    unitMultiplier: v.pipe(
                      v.number(),
                      v.description(
                        'numerical unit that multiplies the selected quantity of the product when it is inserted in the cart.',
                      ),
                      v.metadata({ examples: [1] }),
                    ),
                  }),
                  v.metadata({
                    examples: [
                      {
                        Videos: [],
                        complementName: '',
                        ean: '',
                        estimatedDateArrival: null,
                        images: [
                          {
                            imageId: '155489',
                            imageLabel: '',
                            imageLastModified: '2020-10-07T12:49:27.5800000Z',
                            imageTag:
                              '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                            imageText: 'hoegaarden-kit',
                            imageUrl:
                              'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                          },
                        ],
                        isKit: true,
                        itemId: '310118469',
                        kitItems: [{ amount: 6, itemId: '310118466' }],
                        measurementUnit: 'un',
                        modalType: null,
                        name: 'Kit com 6',
                        nameComplete: 'Kit de Hoegaarden Kit com 6',
                        referenceId: [{ Key: 'RefId', Value: '000806' }],
                        sellers: [
                          {
                            addToCartLink:
                              'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                            commertialOffer: {
                              AvailableQuantity: 16,
                              BuyTogether: [],
                              CacheVersionUsedToCallCheckout: '95EF7E5476DF276E679167A399FE3103_',
                              DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                              DeliverySlaSamplesPerRegion: {
                                '0': { DeliverySlaPerTypes: [], Region: null },
                              },
                              DiscountHighLight: [],
                              GetInfoErrorMessage: null,
                              GiftSkuIds: [],
                              Installments: [
                                {
                                  InterestRate: 0,
                                  Name: 'Visa à vista',
                                  NumberOfInstallments: 1,
                                  PaymentSystemGroupName: 'creditCardPaymentGroup',
                                  PaymentSystemName: 'Visa',
                                  TotalValuePlusInterestRate: 42,
                                  Value: 42,
                                },
                                {
                                  InterestRate: 0,
                                  Name: 'Visa 2 vezes sem juros',
                                  NumberOfInstallments: 2,
                                  PaymentSystemGroupName: 'creditCardPaymentGroup',
                                  PaymentSystemName: 'Visa',
                                  TotalValuePlusInterestRate: 42,
                                  Value: 21,
                                },
                                {
                                  InterestRate: 0,
                                  Name: 'Visa 3 vezes sem juros',
                                  NumberOfInstallments: 3,
                                  PaymentSystemGroupName: 'creditCardPaymentGroup',
                                  PaymentSystemName: 'Visa',
                                  TotalValuePlusInterestRate: 42,
                                  Value: 14,
                                },
                                {
                                  InterestRate: 0,
                                  Name: 'Visa 4 vezes sem juros',
                                  NumberOfInstallments: 4,
                                  PaymentSystemGroupName: 'creditCardPaymentGroup',
                                  PaymentSystemName: 'Visa',
                                  TotalValuePlusInterestRate: 42,
                                  Value: 10.5,
                                },
                                {
                                  InterestRate: 0,
                                  Name: 'Promissory à vista',
                                  NumberOfInstallments: 1,
                                  PaymentSystemGroupName: 'promissoryPaymentGroup',
                                  PaymentSystemName: 'Promissory',
                                  TotalValuePlusInterestRate: 42,
                                  Value: 42,
                                },
                              ],
                              IsAvailable: true,
                              ItemMetadataAttachment: [],
                              ListPrice: 42,
                              PaymentOptions: {
                                availableAccounts: [],
                                availableTokens: [],
                                giftCardMessages: [],
                                giftCards: [],
                                installmentOptions: [
                                  {
                                    bin: null,
                                    installments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        interestRate: 0,
                                        sellerMerchantInstallments: [
                                          {
                                            count: 1,
                                            hasInterestRate: false,
                                            id: 'MERCH',
                                            interestRate: 0,
                                            total: 4200,
                                            value: 4200,
                                          },
                                        ],
                                        total: 4200,
                                        value: 4200,
                                      },
                                      {
                                        count: 2,
                                        hasInterestRate: false,
                                        interestRate: 0,
                                        sellerMerchantInstallments: [
                                          {
                                            count: 2,
                                            hasInterestRate: false,
                                            id: 'MERCH',
                                            interestRate: 0,
                                            total: 4200,
                                            value: 2100,
                                          },
                                        ],
                                        total: 4200,
                                        value: 2100,
                                      },
                                      {
                                        count: 3,
                                        hasInterestRate: false,
                                        interestRate: 0,
                                        sellerMerchantInstallments: [
                                          {
                                            count: 3,
                                            hasInterestRate: false,
                                            id: 'MERCH',
                                            interestRate: 0,
                                            total: 4200,
                                            value: 1400,
                                          },
                                        ],
                                        total: 4200,
                                        value: 1400,
                                      },
                                      {
                                        count: 4,
                                        hasInterestRate: false,
                                        interestRate: 0,
                                        sellerMerchantInstallments: [
                                          {
                                            count: 4,
                                            hasInterestRate: false,
                                            id: 'MERCH',
                                            interestRate: 0,
                                            total: 4200,
                                            value: 1050,
                                          },
                                        ],
                                        total: 4200,
                                        value: 1050,
                                      },
                                    ],
                                    paymentGroupName: 'creditCardPaymentGroup',
                                    paymentName: 'Visa',
                                    paymentSystem: '2',
                                    value: 4200,
                                  },
                                  {
                                    bin: null,
                                    installments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        interestRate: 0,
                                        sellerMerchantInstallments: [
                                          {
                                            count: 1,
                                            hasInterestRate: false,
                                            id: 'MERCH',
                                            interestRate: 0,
                                            total: 4200,
                                            value: 4200,
                                          },
                                        ],
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                    paymentGroupName: 'promissoryPaymentGroup',
                                    paymentName: 'Promissory',
                                    paymentSystem: '17',
                                    value: 4200,
                                  },
                                ],
                                paymentSystems: [
                                  {
                                    availablePayments: null,
                                    description: null,
                                    dueDate: '2021-07-01T18:43:00.0264384Z',
                                    groupName: 'promissoryPaymentGroup',
                                    id: 17,
                                    isCustom: false,
                                    name: 'Promissory',
                                    requiresAuthentication: false,
                                    requiresDocument: false,
                                    stringId: '17',
                                    template: 'promissoryPaymentGroup-template',
                                    validator: null,
                                  },
                                  {
                                    availablePayments: null,
                                    description: null,
                                    dueDate: '2021-07-01T18:43:00.0264384Z',
                                    groupName: 'creditCardPaymentGroup',
                                    id: 2,
                                    isCustom: false,
                                    name: 'Visa',
                                    requiresAuthentication: false,
                                    requiresDocument: false,
                                    stringId: '2',
                                    template: 'creditCardPaymentGroup-template',
                                    validator: null,
                                  },
                                ],
                                payments: [],
                              },
                              Price: 42,
                              PriceValidUntil: '4000-01-01T03:00:00Z',
                              PriceWithoutDiscount: 42,
                              RewardValue: 0,
                              SaleChannel: 0,
                              Tax: 0,
                              Teasers: [],
                            },
                            sellerDefault: true,
                            sellerId: '1',
                            sellerName: 'COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE',
                          },
                        ],
                        unitMultiplier: 1,
                      },
                    ],
                  }),
                ),
              ),
              v.description('Array containing the product SKU general information.'),
              v.metadata({
                examples: [
                  [
                    {
                      Videos: [],
                      complementName: '',
                      ean: '',
                      estimatedDateArrival: null,
                      images: [
                        {
                          imageId: '155489',
                          imageLabel: '',
                          imageLastModified: '2020-10-07T12:49:27.5800000Z',
                          imageTag:
                            '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                          imageText: 'hoegaarden-kit',
                          imageUrl:
                            'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                        },
                      ],
                      isKit: true,
                      itemId: '310118469',
                      kitItems: [{ amount: 6, itemId: '310118466' }],
                      measurementUnit: 'un',
                      modalType: null,
                      name: 'Kit com 6',
                      nameComplete: 'Kit de Hoegaarden Kit com 6',
                      referenceId: [{ Key: 'RefId', Value: '000806' }],
                      sellers: [
                        {
                          addToCartLink:
                            'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                          commertialOffer: {
                            AvailableQuantity: 16,
                            BuyTogether: [],
                            CacheVersionUsedToCallCheckout: '95EF7E5476DF276E679167A399FE3103_',
                            DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                            DeliverySlaSamplesPerRegion: {
                              '0': { DeliverySlaPerTypes: [], Region: null },
                            },
                            DiscountHighLight: [],
                            GetInfoErrorMessage: null,
                            GiftSkuIds: [],
                            Installments: [
                              {
                                InterestRate: 0,
                                Name: 'Visa à vista',
                                NumberOfInstallments: 1,
                                PaymentSystemGroupName: 'creditCardPaymentGroup',
                                PaymentSystemName: 'Visa',
                                TotalValuePlusInterestRate: 42,
                                Value: 42,
                              },
                              {
                                InterestRate: 0,
                                Name: 'Visa 2 vezes sem juros',
                                NumberOfInstallments: 2,
                                PaymentSystemGroupName: 'creditCardPaymentGroup',
                                PaymentSystemName: 'Visa',
                                TotalValuePlusInterestRate: 42,
                                Value: 21,
                              },
                              {
                                InterestRate: 0,
                                Name: 'Visa 3 vezes sem juros',
                                NumberOfInstallments: 3,
                                PaymentSystemGroupName: 'creditCardPaymentGroup',
                                PaymentSystemName: 'Visa',
                                TotalValuePlusInterestRate: 42,
                                Value: 14,
                              },
                              {
                                InterestRate: 0,
                                Name: 'Visa 4 vezes sem juros',
                                NumberOfInstallments: 4,
                                PaymentSystemGroupName: 'creditCardPaymentGroup',
                                PaymentSystemName: 'Visa',
                                TotalValuePlusInterestRate: 42,
                                Value: 10.5,
                              },
                              {
                                InterestRate: 0,
                                Name: 'Promissory à vista',
                                NumberOfInstallments: 1,
                                PaymentSystemGroupName: 'promissoryPaymentGroup',
                                PaymentSystemName: 'Promissory',
                                TotalValuePlusInterestRate: 42,
                                Value: 42,
                              },
                            ],
                            IsAvailable: true,
                            ItemMetadataAttachment: [],
                            ListPrice: 42,
                            PaymentOptions: {
                              availableAccounts: [],
                              availableTokens: [],
                              giftCardMessages: [],
                              giftCards: [],
                              installmentOptions: [
                                {
                                  bin: null,
                                  installments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 1,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 4200,
                                        },
                                      ],
                                      total: 4200,
                                      value: 4200,
                                    },
                                    {
                                      count: 2,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 2,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 2100,
                                        },
                                      ],
                                      total: 4200,
                                      value: 2100,
                                    },
                                    {
                                      count: 3,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 3,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 1400,
                                        },
                                      ],
                                      total: 4200,
                                      value: 1400,
                                    },
                                    {
                                      count: 4,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 4,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 1050,
                                        },
                                      ],
                                      total: 4200,
                                      value: 1050,
                                    },
                                  ],
                                  paymentGroupName: 'creditCardPaymentGroup',
                                  paymentName: 'Visa',
                                  paymentSystem: '2',
                                  value: 4200,
                                },
                                {
                                  bin: null,
                                  installments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 1,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 4200,
                                        },
                                      ],
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  paymentGroupName: 'promissoryPaymentGroup',
                                  paymentName: 'Promissory',
                                  paymentSystem: '17',
                                  value: 4200,
                                },
                              ],
                              paymentSystems: [
                                {
                                  availablePayments: null,
                                  description: null,
                                  dueDate: '2021-07-01T18:43:00.0264384Z',
                                  groupName: 'promissoryPaymentGroup',
                                  id: 17,
                                  isCustom: false,
                                  name: 'Promissory',
                                  requiresAuthentication: false,
                                  requiresDocument: false,
                                  stringId: '17',
                                  template: 'promissoryPaymentGroup-template',
                                  validator: null,
                                },
                                {
                                  availablePayments: null,
                                  description: null,
                                  dueDate: '2021-07-01T18:43:00.0264384Z',
                                  groupName: 'creditCardPaymentGroup',
                                  id: 2,
                                  isCustom: false,
                                  name: 'Visa',
                                  requiresAuthentication: false,
                                  requiresDocument: false,
                                  stringId: '2',
                                  template: 'creditCardPaymentGroup-template',
                                  validator: null,
                                },
                              ],
                              payments: [],
                            },
                            Price: 42,
                            PriceValidUntil: '4000-01-01T03:00:00Z',
                            PriceWithoutDiscount: 42,
                            RewardValue: 0,
                            SaleChannel: 0,
                            Tax: 0,
                            Teasers: [],
                          },
                          sellerDefault: true,
                          sellerId: '1',
                          sellerName: 'COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE',
                        },
                      ],
                      unitMultiplier: 1,
                    },
                  ],
                ],
              }),
            ),
            link: v.pipe(
              v.string(),
              v.description('Product URL.'),
              v.metadata({
                examples: ['https://merch.vtexcommercestable.com.br/kit-6-cerveja-hoegaarden/p'],
              }),
            ),
            linkText: v.pipe(
              v.string(),
              v.description('Product URL.'),
              v.metadata({ examples: ['kit-6-cerveja-hoegaarden'] }),
            ),
            metaTagDescription: v.pipe(
              v.string(),
              v.description(
                "Brief description of the category. It's recommended that you don't exceed 150 characters so that the search engines can display it correctly in the results page.",
              ),
              v.metadata({ examples: ['Category for Beers'] }),
            ),
            productClusters: v.pipe(
              v.object({}),
              v.description("Product clusters' IDs and names."),
              v.metadata({
                examples: [
                  {
                    '138': 'teste2',
                    '143': 'NaoPesquisavel',
                    '146': 'colecaotestesubcategoria',
                    '161': 'merch_import_test1',
                  },
                ],
              }),
            ),
            productId: v.pipe(
              v.string(),
              v.description('Product unique identifier.'),
              v.metadata({ examples: ['35'] }),
            ),
            productName: v.pipe(
              v.string(),
              v.description('Product name.'),
              v.metadata({ examples: ['Kit de Hoegaarden'] }),
            ),
            productReference: v.pipe(
              v.string(),
              v.description('Product reference.'),
              v.metadata({ examples: ['000806'] }),
            ),
            productReferenceCode: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description('Product reference ID.'),
              v.metadata({ examples: [1234] }),
            ),
            productTitle: v.pipe(
              v.string(),
              v.description(
                'Text that is in the browser tab and corresponds to the title of the product page. This field is important for SEO.',
              ),
              v.metadata({ examples: ['Kit 6 cerveja Hoegaarden'] }),
            ),
            releaseDate: v.pipe(
              v.string(),
              v.description('Product release date.'),
              v.metadata({ examples: ['2020-10-07T00:00:00'] }),
            ),
            searchableClusters: v.pipe(
              v.object({}),
              v.description('Searchable clusters IDs and names'),
              v.metadata({ examples: [{ '138': 'teste2' }] }),
            ),
          }),
          v.check((input) =>
            [
              'Percentuals',
              'Percentual',
              'Total',
              'Teste de Api',
              'Ale',
              'Teste da Api2',
              'Alcool',
            ].every((key) => key in input),
          ),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPubProductsSearchProductTextLinkP: t.procedure
    .input(
      v.object({
        'product-text-link': v.pipe(v.string(), v.metadata({ examples: ['blue-shirt'] })),
      }),
    )
    .output(
      v.array(
        v.pipe(
          v.looseObject({
            allSpecifications: v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.description('Product specification.'),
                  v.metadata({ examples: ['Percentual'] }),
                ),
              ),
              v.description("Array of the product's specifications."),
              v.metadata({ examples: [['Percentuals', 'Percentual']] }),
            ),
            allSpecificationsGroups: v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.description('Product specification group'),
                  v.metadata({ examples: ['Teste da Api2'] }),
                ),
              ),
              v.description("Array of the product's specifications groups."),
              v.metadata({ examples: [['Total', 'Teste da Api2']] }),
            ),
            brand: v.pipe(
              v.string(),
              v.description('Brand name.'),
              v.metadata({ examples: ['Hoegaarden'] }),
            ),
            brandId: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Product brand ID.'),
              v.metadata({ examples: [2000004] }),
            ),
            brandImageUrl: v.pipe(
              v.string(),
              v.description("Product's brand image URL."),
              v.metadata({
                examples: ['https://merch.vteximg.com.br/arquivos/ids/155532/hoegardden-logo.jpg'],
              }),
            ),
            categories: v.pipe(
              v.array(v.any()),
              v.description("Array of the product's categories URLs."),
              v.metadata({ examples: [['/Beers Beers Mesmo/']] }),
            ),
            categoriesIds: v.pipe(
              v.array(v.any()),
              v.description("Array of the product's categories IDs."),
              v.metadata({ examples: [['/1/']] }),
            ),
            categoryId: v.pipe(
              v.string(),
              v.description('Product category ID.'),
              v.metadata({ examples: ['1'] }),
            ),
            clusterHighlights: v.pipe(
              v.object({}),
              v.description('Cluster highlight ID and name.'),
              v.metadata({ examples: [{ '138': 'teste2' }] }),
            ),
            description: v.pipe(
              v.nullable(v.string()),
              v.description(
                'Description of the main information related to the product. A simple and easy to understand summary for the customer.',
              ),
              v.metadata({ examples: ['Description example'] }),
            ),
            items: v.pipe(
              v.array(
                v.pipe(
                  v.object({
                    Videos: v.pipe(
                      v.array(v.any()),
                      v.description('Videos.'),
                      v.metadata({ examples: [[]] }),
                    ),
                    complementName: v.pipe(
                      v.string(),
                      v.description('SKU complement name.'),
                      v.metadata({ examples: ['Complement name'] }),
                    ),
                    ean: v.pipe(
                      v.string(),
                      v.description(
                        'SKU unique identification code (barcode), accepts up to 13 numerical characters.',
                      ),
                      v.metadata({ examples: ['12345567'] }),
                    ),
                    estimatedDateArrival: v.pipe(
                      v.nullable(v.string()),
                      v.description('Estimated date arrival.'),
                      v.metadata({ examples: [''] }),
                    ),
                    images: v.pipe(
                      v.array(
                        v.pipe(
                          v.object({
                            imageId: v.pipe(
                              v.string(),
                              v.description('Image ID.'),
                              v.metadata({ examples: ['155489'] }),
                            ),
                            imageLabel: v.pipe(
                              v.string(),
                              v.description('Image label.'),
                              v.metadata({ examples: ['Label test'] }),
                            ),
                            imageLastModified: v.pipe(
                              v.string(),
                              v.description('Date and time of the last update of the image.'),
                              v.metadata({ examples: ['2020-10-07T12:49:27.5800000Z'] }),
                            ),
                            imageTag: v.pipe(
                              v.string(),
                              v.description('Image tag.'),
                              v.metadata({
                                examples: [
                                  '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                                ],
                              }),
                            ),
                            imageText: v.pipe(
                              v.nullable(v.string()),
                              v.description('Image text.'),
                              v.metadata({ examples: ['hoegaarden-kit'] }),
                            ),
                            imageUrl: v.pipe(
                              v.string(),
                              v.description('Image URL.'),
                              v.metadata({
                                examples: [
                                  'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                                ],
                              }),
                            ),
                          }),
                          v.metadata({
                            examples: [
                              {
                                imageId: '155489',
                                imageLabel: '',
                                imageLastModified: '2020-10-07T12:49:27.5800000Z',
                                imageTag:
                                  '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                                imageText: 'hoegaarden-kit',
                                imageUrl:
                                  'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                              },
                            ],
                          }),
                        ),
                      ),
                      v.description('Array of information about the SKU image.'),
                      v.metadata({
                        examples: [
                          [
                            {
                              imageId: '155489',
                              imageLabel: '',
                              imageLastModified: '2020-10-07T12:49:27.5800000Z',
                              imageTag:
                                '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                              imageText: 'hoegaarden-kit',
                              imageUrl:
                                'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                            },
                          ],
                        ],
                      }),
                    ),
                    isKit: v.pipe(
                      v.boolean(),
                      v.description('If the SKU is part of a kit.'),
                      v.metadata({ examples: [true] }),
                    ),
                    itemId: v.pipe(
                      v.string(),
                      v.description('SKU ID.'),
                      v.metadata({ examples: ['310118469'] }),
                    ),
                    kitItems: v.pipe(
                      v.array(
                        v.pipe(
                          v.object({
                            amount: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Amount of the SKU component in the kit.'),
                              v.metadata({ examples: [6] }),
                            ),
                            itemId: v.pipe(
                              v.string(),
                              v.description('SKU kit component ID.'),
                              v.metadata({ examples: ['310118466'] }),
                            ),
                          }),
                          v.metadata({ examples: [{ amount: 6, itemId: '310118466' }] }),
                        ),
                      ),
                      v.description('Array with information of SKUs components from a Kit.'),
                      v.metadata({ examples: [[{ amount: 6, itemId: '310118466' }]] }),
                    ),
                    measurementUnit: v.pipe(
                      v.string(),
                      v.description(
                        "Used only in cases when you need to convert the unit of measure for sale. In common cases, use 'un'.",
                      ),
                      v.metadata({ examples: ['un'] }),
                    ),
                    modalType: v.pipe(
                      v.nullable(v.string()),
                      v.description('Modal Type.'),
                      v.metadata({ examples: ['Modal Type test'] }),
                    ),
                    name: v.pipe(
                      v.string(),
                      v.description('SKU name.'),
                      v.metadata({ examples: ['Kit com 6'] }),
                    ),
                    nameComplete: v.pipe(
                      v.string(),
                      v.description('SKU complete name.'),
                      v.metadata({ examples: ['Kit de Hoegaarden Kit com 6'] }),
                    ),
                    referenceId: v.pipe(
                      v.array(
                        v.pipe(
                          v.object({
                            Key: v.pipe(
                              v.string(),
                              v.description('Reference Code.'),
                              v.metadata({ examples: ['RefId'] }),
                            ),
                            Value: v.pipe(
                              v.string(),
                              v.description(
                                'Unique reference code used internally for organizational purposes.',
                              ),
                              v.metadata({ examples: ['000806'] }),
                            ),
                          }),
                          v.metadata({ examples: [{ Key: 'RefId', Value: '000806' }] }),
                        ),
                      ),
                      v.description('Reference code ID.'),
                      v.metadata({ examples: [[{ Key: 'RefId', Value: '000806' }]] }),
                    ),
                    sellers: v.pipe(
                      v.array(
                        v.pipe(
                          v.object({
                            addToCartLink: v.pipe(
                              v.string(),
                              v.description('URL to add the product to the cart.'),
                              v.metadata({
                                examples: [
                                  'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                                ],
                              }),
                            ),
                            commertialOffer: v.pipe(
                              v.object({
                                AvailableQuantity: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Use the `IsAvailable` field instead.'),
                                  v.metadata({ examples: [16] }),
                                ),
                                BuyTogether: v.pipe(
                                  v.array(v.any()),
                                  v.description(
                                    'Array of other products that can be bought together with the product in question.',
                                  ),
                                  v.metadata({ examples: [[]] }),
                                ),
                                CacheVersionUsedToCallCheckout: v.pipe(
                                  v.string(),
                                  v.description('Cache version used to call checkout.'),
                                  v.metadata({ examples: ['95EF7E5476DF276E679167A399FE3103_'] }),
                                ),
                                DeliverySlaSamples: v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.object({
                                        DeliverySlaPerTypes: v.pipe(
                                          v.array(v.any()),
                                          v.description('Delivery SLA per types.'),
                                          v.metadata({ examples: [[]] }),
                                        ),
                                        Region: v.pipe(
                                          v.nullable(v.string()),
                                          v.description('Region.'),
                                          v.metadata({ examples: [null] }),
                                        ),
                                      }),
                                      v.metadata({
                                        examples: [{ DeliverySlaPerTypes: [], Region: null }],
                                      }),
                                    ),
                                  ),
                                  v.description('Delivery SLA samples.'),
                                  v.metadata({
                                    examples: [[{ DeliverySlaPerTypes: [], Region: null }]],
                                  }),
                                ),
                                DeliverySlaSamplesPerRegion: v.pipe(
                                  v.partial(
                                    v.object({
                                      '0': v.pipe(
                                        v.object({
                                          DeliverySlaPerTypes: v.pipe(
                                            v.array(v.any()),
                                            v.description('Delivery SLA per types.'),
                                            v.metadata({ examples: [[]] }),
                                          ),
                                          Region: v.pipe(
                                            v.nullable(v.string()),
                                            v.description('Region.'),
                                            v.metadata({ examples: [''] }),
                                          ),
                                        }),
                                        v.description('Delivery SLA ID.'),
                                        v.metadata({
                                          examples: [{ DeliverySlaPerTypes: [], Region: null }],
                                        }),
                                      ),
                                    }),
                                  ),
                                  v.description('Delivery SLA samples per region.'),
                                  v.metadata({
                                    examples: [
                                      { '0': { DeliverySlaPerTypes: [], Region: 'null' } },
                                    ],
                                  }),
                                ),
                                DiscountHighLight: v.pipe(
                                  v.array(v.any()),
                                  v.description('Discount hightlight.'),
                                  v.metadata({ examples: [[]] }),
                                ),
                                GetInfoErrorMessage: v.pipe(
                                  v.nullable(v.string()),
                                  v.description('Get info error message.'),
                                  v.metadata({ examples: [null] }),
                                ),
                                GiftSkuIds: v.pipe(
                                  v.array(v.any()),
                                  v.description('Array of SKU gifts IDs.'),
                                  v.metadata({ examples: [[]] }),
                                ),
                                Installments: v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.object({
                                        InterestRate: v.pipe(
                                          v.number(),
                                          v.description('Interest rate of the installment.'),
                                          v.metadata({ examples: [0] }),
                                        ),
                                        Name: v.pipe(
                                          v.string(),
                                          v.description('Name of the installment.'),
                                          v.metadata({ examples: ['Visa à vista'] }),
                                        ),
                                        NumberOfInstallments: v.pipe(
                                          v.pipe(v.number(), v.integer()),
                                          v.description('Number of the installment.'),
                                          v.metadata({ examples: [1] }),
                                        ),
                                        PaymentSystemGroupName: v.pipe(
                                          v.string(),
                                          v.description(
                                            'Payment system group name of the installment.',
                                          ),
                                          v.metadata({ examples: ['creditCardPaymentGroup'] }),
                                        ),
                                        PaymentSystemName: v.pipe(
                                          v.string(),
                                          v.description('Payment system name of the installment.'),
                                          v.metadata({ examples: ['Visa'] }),
                                        ),
                                        TotalValuePlusInterestRate: v.pipe(
                                          v.number(),
                                          v.description(
                                            'Total value plus interest rate of the installment.',
                                          ),
                                          v.metadata({ examples: [42] }),
                                        ),
                                        Value: v.pipe(
                                          v.number(),
                                          v.description('Value of the installment.'),
                                          v.metadata({ examples: [42] }),
                                        ),
                                      }),
                                      v.metadata({
                                        examples: [
                                          {
                                            InterestRate: 0,
                                            Name: 'Visa à vista',
                                            NumberOfInstallments: 1,
                                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                                            PaymentSystemName: 'Visa',
                                            TotalValuePlusInterestRate: 42,
                                            Value: 42,
                                          },
                                        ],
                                      }),
                                    ),
                                  ),
                                  v.description('Installments options.'),
                                  v.metadata({
                                    examples: [
                                      [
                                        {
                                          InterestRate: 0,
                                          Name: 'Visa à vista',
                                          NumberOfInstallments: 1,
                                          PaymentSystemGroupName: 'creditCardPaymentGroup',
                                          PaymentSystemName: 'Visa',
                                          TotalValuePlusInterestRate: 42,
                                          Value: 42,
                                        },
                                        {
                                          InterestRate: 0,
                                          Name: 'Visa 2 vezes sem juros',
                                          NumberOfInstallments: 2,
                                          PaymentSystemGroupName: 'creditCardPaymentGroup',
                                          PaymentSystemName: 'Visa',
                                          TotalValuePlusInterestRate: 42,
                                          Value: 21,
                                        },
                                      ],
                                    ],
                                  }),
                                ),
                                IsAvailable: v.pipe(
                                  v.boolean(),
                                  v.description('If the product is available or not.'),
                                  v.metadata({ examples: [true] }),
                                ),
                                ItemMetadataAttachment: v.pipe(
                                  v.array(v.any()),
                                  v.description('Item metadata attachment.'),
                                  v.metadata({ examples: [[]] }),
                                ),
                                ListPrice: v.pipe(
                                  v.number(),
                                  v.description('List price of the product.'),
                                  v.metadata({ examples: [42] }),
                                ),
                                PaymentOptions: v.pipe(
                                  v.object({
                                    availableAccounts: v.pipe(
                                      v.array(v.any()),
                                      v.description('Available accounts.'),
                                      v.metadata({ examples: [[]] }),
                                    ),
                                    availableTokens: v.pipe(
                                      v.array(v.any()),
                                      v.description('Available tokens.'),
                                      v.metadata({ examples: [[]] }),
                                    ),
                                    giftCardMessages: v.pipe(
                                      v.array(v.any()),
                                      v.description('GiftCardMessages.'),
                                      v.metadata({ examples: [[]] }),
                                    ),
                                    giftCards: v.pipe(
                                      v.array(v.any()),
                                      v.description('GiftCards.'),
                                      v.metadata({ examples: [[]] }),
                                    ),
                                    installmentOptions: v.pipe(
                                      v.array(
                                        v.pipe(
                                          v.object({
                                            bin: v.pipe(
                                              v.nullable(v.string()),
                                              v.description('Bin.'),
                                              v.metadata({ examples: [null] }),
                                            ),
                                            installments: v.pipe(
                                              v.array(
                                                v.pipe(
                                                  v.object({
                                                    count: v.pipe(
                                                      v.pipe(v.number(), v.integer()),
                                                      v.description('Count.'),
                                                      v.metadata({ examples: [1] }),
                                                    ),
                                                    hasInterestRate: v.pipe(
                                                      v.boolean(),
                                                      v.description('Has interest rate.'),
                                                      v.metadata({ examples: [false] }),
                                                    ),
                                                    interestRate: v.pipe(
                                                      v.pipe(v.number(), v.integer()),
                                                      v.description('Interest rate.'),
                                                      v.metadata({ examples: [0] }),
                                                    ),
                                                    sellerMerchantInstallments: v.pipe(
                                                      v.array(
                                                        v.pipe(
                                                          v.object({
                                                            count: v.pipe(
                                                              v.pipe(v.number(), v.integer()),
                                                              v.description('Count.'),
                                                              v.metadata({ examples: [1] }),
                                                            ),
                                                            hasInterestRate: v.pipe(
                                                              v.boolean(),
                                                              v.description('Has interest rate.'),
                                                              v.metadata({ examples: [false] }),
                                                            ),
                                                            id: v.pipe(
                                                              v.string(),
                                                              v.description('ID.'),
                                                              v.metadata({ examples: ['MERCH'] }),
                                                            ),
                                                            interestRate: v.pipe(
                                                              v.pipe(v.number(), v.integer()),
                                                              v.description('Interest rate.'),
                                                              v.metadata({ examples: [0] }),
                                                            ),
                                                            total: v.pipe(
                                                              v.pipe(v.number(), v.integer()),
                                                              v.description('Total.'),
                                                              v.metadata({ examples: [4200] }),
                                                            ),
                                                            value: v.pipe(
                                                              v.pipe(v.number(), v.integer()),
                                                              v.description('Value.'),
                                                              v.metadata({ examples: [4200] }),
                                                            ),
                                                          }),
                                                          v.metadata({
                                                            examples: [
                                                              {
                                                                count: 1,
                                                                hasInterestRate: false,
                                                                id: 'MERCH',
                                                                interestRate: 0,
                                                                total: 4200,
                                                                value: 4200,
                                                              },
                                                            ],
                                                          }),
                                                        ),
                                                      ),
                                                      v.description(
                                                        'Seller merchant installments.',
                                                      ),
                                                      v.metadata({
                                                        examples: [
                                                          [
                                                            {
                                                              count: 1,
                                                              hasInterestRate: false,
                                                              id: 'MERCH',
                                                              interestRate: 0,
                                                              total: 4200,
                                                              value: 4200,
                                                            },
                                                          ],
                                                        ],
                                                      }),
                                                    ),
                                                    total: v.pipe(
                                                      v.pipe(v.number(), v.integer()),
                                                      v.description('Total.'),
                                                      v.metadata({ examples: [4200] }),
                                                    ),
                                                    value: v.pipe(
                                                      v.pipe(v.number(), v.integer()),
                                                      v.description('Value.'),
                                                      v.metadata({ examples: [4200] }),
                                                    ),
                                                  }),
                                                  v.metadata({
                                                    examples: [
                                                      {
                                                        count: 1,
                                                        hasInterestRate: false,
                                                        interestRate: 0,
                                                        sellerMerchantInstallments: [
                                                          {
                                                            count: 1,
                                                            hasInterestRate: false,
                                                            id: 'MERCH',
                                                            interestRate: 0,
                                                            total: 4200,
                                                            value: 4200,
                                                          },
                                                        ],
                                                        total: 4200,
                                                        value: 4200,
                                                      },
                                                    ],
                                                  }),
                                                ),
                                              ),
                                              v.description('Installments.'),
                                              v.metadata({
                                                examples: [
                                                  [
                                                    {
                                                      count: 1,
                                                      hasInterestRate: false,
                                                      interestRate: 0,
                                                      sellerMerchantInstallments: [
                                                        {
                                                          count: 1,
                                                          hasInterestRate: false,
                                                          id: 'MERCH',
                                                          interestRate: 0,
                                                          total: 4200,
                                                          value: 4200,
                                                        },
                                                      ],
                                                      total: 4200,
                                                      value: 4200,
                                                    },
                                                    {
                                                      count: 2,
                                                      hasInterestRate: false,
                                                      interestRate: 0,
                                                      sellerMerchantInstallments: [
                                                        {
                                                          count: 2,
                                                          hasInterestRate: false,
                                                          id: 'MERCH',
                                                          interestRate: 0,
                                                          total: 4200,
                                                          value: 2100,
                                                        },
                                                      ],
                                                      total: 4200,
                                                      value: 2100,
                                                    },
                                                  ],
                                                ],
                                              }),
                                            ),
                                            paymentGroupName: v.pipe(
                                              v.string(),
                                              v.description('Payment group name.'),
                                              v.metadata({ examples: ['creditCardPaymentGroup'] }),
                                            ),
                                            paymentName: v.pipe(
                                              v.string(),
                                              v.description('Payment name.'),
                                              v.metadata({ examples: ['Visa'] }),
                                            ),
                                            paymentSystem: v.pipe(
                                              v.string(),
                                              v.description('Payment system.'),
                                              v.metadata({ examples: ['2'] }),
                                            ),
                                            value: v.pipe(
                                              v.pipe(v.number(), v.integer()),
                                              v.description('Value.'),
                                              v.metadata({ examples: [4200] }),
                                            ),
                                          }),
                                          v.metadata({
                                            examples: [
                                              {
                                                bin: null,
                                                installments: [
                                                  {
                                                    count: 1,
                                                    hasInterestRate: false,
                                                    interestRate: 0,
                                                    sellerMerchantInstallments: [
                                                      {
                                                        count: 1,
                                                        hasInterestRate: false,
                                                        id: 'MERCH',
                                                        interestRate: 0,
                                                        total: 4200,
                                                        value: 4200,
                                                      },
                                                    ],
                                                    total: 4200,
                                                    value: 4200,
                                                  },
                                                  {
                                                    count: 2,
                                                    hasInterestRate: false,
                                                    interestRate: 0,
                                                    sellerMerchantInstallments: [
                                                      {
                                                        count: 2,
                                                        hasInterestRate: false,
                                                        id: 'MERCH',
                                                        interestRate: 0,
                                                        total: 4200,
                                                        value: 2100,
                                                      },
                                                    ],
                                                    total: 4200,
                                                    value: 2100,
                                                  },
                                                  {
                                                    count: 3,
                                                    hasInterestRate: false,
                                                    interestRate: 0,
                                                    sellerMerchantInstallments: [
                                                      {
                                                        count: 3,
                                                        hasInterestRate: false,
                                                        id: 'MERCH',
                                                        interestRate: 0,
                                                        total: 4200,
                                                        value: 1400,
                                                      },
                                                    ],
                                                    total: 4200,
                                                    value: 1400,
                                                  },
                                                  {
                                                    count: 4,
                                                    hasInterestRate: false,
                                                    interestRate: 0,
                                                    sellerMerchantInstallments: [
                                                      {
                                                        count: 4,
                                                        hasInterestRate: false,
                                                        id: 'MERCH',
                                                        interestRate: 0,
                                                        total: 4200,
                                                        value: 1050,
                                                      },
                                                    ],
                                                    total: 4200,
                                                    value: 1050,
                                                  },
                                                ],
                                                paymentGroupName: 'creditCardPaymentGroup',
                                                paymentName: 'Visa',
                                                paymentSystem: '2',
                                                value: 4200,
                                              },
                                            ],
                                          }),
                                        ),
                                      ),
                                      v.description('installment options.'),
                                      v.metadata({
                                        examples: [
                                          [
                                            {
                                              bin: null,
                                              installments: [
                                                {
                                                  count: 1,
                                                  hasInterestRate: false,
                                                  interestRate: 0,
                                                  sellerMerchantInstallments: [
                                                    {
                                                      count: 1,
                                                      hasInterestRate: false,
                                                      id: 'MERCH',
                                                      interestRate: 0,
                                                      total: 4200,
                                                      value: 4200,
                                                    },
                                                  ],
                                                  total: 4200,
                                                  value: 4200,
                                                },
                                                {
                                                  count: 2,
                                                  hasInterestRate: false,
                                                  interestRate: 0,
                                                  sellerMerchantInstallments: [
                                                    {
                                                      count: 2,
                                                      hasInterestRate: false,
                                                      id: 'MERCH',
                                                      interestRate: 0,
                                                      total: 4200,
                                                      value: 2100,
                                                    },
                                                  ],
                                                  total: 4200,
                                                  value: 2100,
                                                },
                                                {
                                                  count: 3,
                                                  hasInterestRate: false,
                                                  interestRate: 0,
                                                  sellerMerchantInstallments: [
                                                    {
                                                      count: 3,
                                                      hasInterestRate: false,
                                                      id: 'MERCH',
                                                      interestRate: 0,
                                                      total: 4200,
                                                      value: 1400,
                                                    },
                                                  ],
                                                  total: 4200,
                                                  value: 1400,
                                                },
                                                {
                                                  count: 4,
                                                  hasInterestRate: false,
                                                  interestRate: 0,
                                                  sellerMerchantInstallments: [
                                                    {
                                                      count: 4,
                                                      hasInterestRate: false,
                                                      id: 'MERCH',
                                                      interestRate: 0,
                                                      total: 4200,
                                                      value: 1050,
                                                    },
                                                  ],
                                                  total: 4200,
                                                  value: 1050,
                                                },
                                              ],
                                              paymentGroupName: 'creditCardPaymentGroup',
                                              paymentName: 'Visa',
                                              paymentSystem: '2',
                                              value: 4200,
                                            },
                                            {
                                              bin: null,
                                              installments: [
                                                {
                                                  count: 1,
                                                  hasInterestRate: false,
                                                  interestRate: 0,
                                                  sellerMerchantInstallments: [
                                                    {
                                                      count: 1,
                                                      hasInterestRate: false,
                                                      id: 'MERCH',
                                                      interestRate: 0,
                                                      total: 4200,
                                                      value: 4200,
                                                    },
                                                  ],
                                                  total: 4200,
                                                  value: 4200,
                                                },
                                              ],
                                              paymentGroupName: 'promissoryPaymentGroup',
                                              paymentName: 'Promissory',
                                              paymentSystem: '17',
                                              value: 4200,
                                            },
                                          ],
                                        ],
                                      }),
                                    ),
                                    paymentSystems: v.pipe(
                                      v.array(
                                        v.pipe(
                                          v.object({
                                            availablePayments: v.pipe(
                                              v.nullable(v.string()),
                                              v.description('Available payments.'),
                                              v.metadata({ examples: [''] }),
                                            ),
                                            description: v.pipe(
                                              v.nullable(v.string()),
                                              v.description('Description.'),
                                              v.metadata({ examples: [''] }),
                                            ),
                                            dueDate: v.pipe(
                                              v.string(),
                                              v.description('Due date.'),
                                              v.metadata({
                                                examples: ['2021-07-01T18:43:00.0264384Z'],
                                              }),
                                            ),
                                            groupName: v.pipe(
                                              v.string(),
                                              v.description('Group name.'),
                                              v.metadata({ examples: ['promissoryPaymentGroup'] }),
                                            ),
                                            id: v.pipe(
                                              v.pipe(v.number(), v.integer()),
                                              v.description('ID.'),
                                              v.metadata({ examples: [17] }),
                                            ),
                                            isCustom: v.pipe(
                                              v.boolean(),
                                              v.description('If is custom or not.'),
                                              v.metadata({ examples: [false] }),
                                            ),
                                            name: v.pipe(
                                              v.string(),
                                              v.description('Name.'),
                                              v.metadata({ examples: ['Promissory'] }),
                                            ),
                                            requiresAuthentication: v.pipe(
                                              v.boolean(),
                                              v.description('If requires authentication.'),
                                              v.metadata({ examples: [false] }),
                                            ),
                                            requiresDocument: v.pipe(
                                              v.boolean(),
                                              v.description('If requires document or not.'),
                                              v.metadata({ examples: [false] }),
                                            ),
                                            stringId: v.pipe(
                                              v.string(),
                                              v.description('String ID.'),
                                              v.metadata({ examples: ['17'] }),
                                            ),
                                            template: v.pipe(
                                              v.string(),
                                              v.description('Template.'),
                                              v.metadata({
                                                examples: ['promissoryPaymentGroup-template'],
                                              }),
                                            ),
                                            validator: v.pipe(
                                              v.nullable(v.string()),
                                              v.description('Validator.'),
                                              v.metadata({ examples: [''] }),
                                            ),
                                          }),
                                          v.metadata({
                                            examples: [
                                              {
                                                availablePayments: null,
                                                description: null,
                                                dueDate: '2021-07-01T18:43:00.0264384Z',
                                                groupName: 'promissoryPaymentGroup',
                                                id: 17,
                                                isCustom: false,
                                                name: 'Promissory',
                                                requiresAuthentication: false,
                                                requiresDocument: false,
                                                stringId: '17',
                                                template: 'promissoryPaymentGroup-template',
                                                validator: null,
                                              },
                                            ],
                                          }),
                                        ),
                                      ),
                                      v.description('Payment systems.'),
                                      v.metadata({
                                        examples: [
                                          [
                                            {
                                              availablePayments: null,
                                              description: null,
                                              dueDate: '2021-07-01T18:43:00.0264384Z',
                                              groupName: 'promissoryPaymentGroup',
                                              id: 17,
                                              isCustom: false,
                                              name: 'Promissory',
                                              requiresAuthentication: false,
                                              requiresDocument: false,
                                              stringId: '17',
                                              template: 'promissoryPaymentGroup-template',
                                              validator: null,
                                            },
                                            {
                                              availablePayments: null,
                                              description: null,
                                              dueDate: '2021-07-01T18:43:00.0264384Z',
                                              groupName: 'creditCardPaymentGroup',
                                              id: 2,
                                              isCustom: false,
                                              name: 'Visa',
                                              requiresAuthentication: false,
                                              requiresDocument: false,
                                              stringId: '2',
                                              template: 'creditCardPaymentGroup-template',
                                              validator: null,
                                            },
                                          ],
                                        ],
                                      }),
                                    ),
                                    payments: v.pipe(
                                      v.array(v.any()),
                                      v.description('Payments.'),
                                      v.metadata({ examples: [[]] }),
                                    ),
                                  }),
                                  v.description('Payment options.'),
                                  v.metadata({
                                    examples: [
                                      {
                                        availableAccounts: [],
                                        availableTokens: [],
                                        giftCardMessages: [],
                                        giftCards: [],
                                        installmentOptions: [
                                          {
                                            bin: null,
                                            installments: [
                                              {
                                                count: 1,
                                                hasInterestRate: false,
                                                interestRate: 0,
                                                sellerMerchantInstallments: [
                                                  {
                                                    count: 1,
                                                    hasInterestRate: false,
                                                    id: 'MERCH',
                                                    interestRate: 0,
                                                    total: 4200,
                                                    value: 4200,
                                                  },
                                                ],
                                                total: 4200,
                                                value: 4200,
                                              },
                                              {
                                                count: 2,
                                                hasInterestRate: false,
                                                interestRate: 0,
                                                sellerMerchantInstallments: [
                                                  {
                                                    count: 2,
                                                    hasInterestRate: false,
                                                    id: 'MERCH',
                                                    interestRate: 0,
                                                    total: 4200,
                                                    value: 2100,
                                                  },
                                                ],
                                                total: 4200,
                                                value: 2100,
                                              },
                                              {
                                                count: 3,
                                                hasInterestRate: false,
                                                interestRate: 0,
                                                sellerMerchantInstallments: [
                                                  {
                                                    count: 3,
                                                    hasInterestRate: false,
                                                    id: 'MERCH',
                                                    interestRate: 0,
                                                    total: 4200,
                                                    value: 1400,
                                                  },
                                                ],
                                                total: 4200,
                                                value: 1400,
                                              },
                                              {
                                                count: 4,
                                                hasInterestRate: false,
                                                interestRate: 0,
                                                sellerMerchantInstallments: [
                                                  {
                                                    count: 4,
                                                    hasInterestRate: false,
                                                    id: 'MERCH',
                                                    interestRate: 0,
                                                    total: 4200,
                                                    value: 1050,
                                                  },
                                                ],
                                                total: 4200,
                                                value: 1050,
                                              },
                                            ],
                                            paymentGroupName: 'creditCardPaymentGroup',
                                            paymentName: 'Visa',
                                            paymentSystem: '2',
                                            value: 4200,
                                          },
                                          {
                                            bin: null,
                                            installments: [
                                              {
                                                count: 1,
                                                hasInterestRate: false,
                                                interestRate: 0,
                                                sellerMerchantInstallments: [
                                                  {
                                                    count: 1,
                                                    hasInterestRate: false,
                                                    id: 'MERCH',
                                                    interestRate: 0,
                                                    total: 4200,
                                                    value: 4200,
                                                  },
                                                ],
                                                total: 4200,
                                                value: 4200,
                                              },
                                            ],
                                            paymentGroupName: 'promissoryPaymentGroup',
                                            paymentName: 'Promissory',
                                            paymentSystem: '17',
                                            value: 4200,
                                          },
                                        ],
                                        paymentSystems: [
                                          {
                                            availablePayments: null,
                                            description: null,
                                            dueDate: '2021-07-01T18:43:00.0264384Z',
                                            groupName: 'promissoryPaymentGroup',
                                            id: 17,
                                            isCustom: false,
                                            name: 'Promissory',
                                            requiresAuthentication: false,
                                            requiresDocument: false,
                                            stringId: '17',
                                            template: 'promissoryPaymentGroup-template',
                                            validator: null,
                                          },
                                          {
                                            availablePayments: null,
                                            description: null,
                                            dueDate: '2021-07-01T18:43:00.0264384Z',
                                            groupName: 'creditCardPaymentGroup',
                                            id: 2,
                                            isCustom: false,
                                            name: 'Visa',
                                            requiresAuthentication: false,
                                            requiresDocument: false,
                                            stringId: '2',
                                            template: 'creditCardPaymentGroup-template',
                                            validator: null,
                                          },
                                        ],
                                        payments: [],
                                      },
                                    ],
                                  }),
                                ),
                                Price: v.pipe(
                                  v.number(),
                                  v.description('Price of the product.'),
                                  v.metadata({ examples: [42] }),
                                ),
                                PriceValidUntil: v.pipe(
                                  v.string(),
                                  v.description('Price of the product valid until a certain date.'),
                                  v.metadata({ examples: ['4000-01-01T03:00:00Z'] }),
                                ),
                                PriceWithoutDiscount: v.pipe(
                                  v.number(),
                                  v.description('Price of the product without discount.'),
                                  v.metadata({ examples: [42] }),
                                ),
                                RewardValue: v.pipe(
                                  v.number(),
                                  v.description('Reward value of the product.'),
                                  v.metadata({ examples: [0] }),
                                ),
                                SaleChannel: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Trade policy which the product is contained.'),
                                  v.metadata({ examples: [0] }),
                                ),
                                Tax: v.pipe(
                                  v.number(),
                                  v.description('Tax of the product.'),
                                  v.metadata({ examples: [0] }),
                                ),
                                Teasers: v.pipe(
                                  v.array(v.any()),
                                  v.description('Teasers.'),
                                  v.metadata({ examples: [[]] }),
                                ),
                              }),
                              v.description('AKA Commertial Condition.'),
                              v.metadata({
                                examples: [
                                  {
                                    AvailableQuantity: 16,
                                    BuyTogether: [],
                                    CacheVersionUsedToCallCheckout:
                                      '95EF7E5476DF276E679167A399FE3103_',
                                    DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                                    DeliverySlaSamplesPerRegion: {
                                      '0': { DeliverySlaPerTypes: [], Region: null },
                                    },
                                    DiscountHighLight: [],
                                    GetInfoErrorMessage: null,
                                    GiftSkuIds: [],
                                    Installments: [
                                      {
                                        InterestRate: 0,
                                        Name: 'Visa à vista',
                                        NumberOfInstallments: 1,
                                        PaymentSystemGroupName: 'creditCardPaymentGroup',
                                        PaymentSystemName: 'Visa',
                                        TotalValuePlusInterestRate: 42,
                                        Value: 42,
                                      },
                                      {
                                        InterestRate: 0,
                                        Name: 'Visa 2 vezes sem juros',
                                        NumberOfInstallments: 2,
                                        PaymentSystemGroupName: 'creditCardPaymentGroup',
                                        PaymentSystemName: 'Visa',
                                        TotalValuePlusInterestRate: 42,
                                        Value: 21,
                                      },
                                      {
                                        InterestRate: 0,
                                        Name: 'Visa 3 vezes sem juros',
                                        NumberOfInstallments: 3,
                                        PaymentSystemGroupName: 'creditCardPaymentGroup',
                                        PaymentSystemName: 'Visa',
                                        TotalValuePlusInterestRate: 42,
                                        Value: 14,
                                      },
                                      {
                                        InterestRate: 0,
                                        Name: 'Visa 4 vezes sem juros',
                                        NumberOfInstallments: 4,
                                        PaymentSystemGroupName: 'creditCardPaymentGroup',
                                        PaymentSystemName: 'Visa',
                                        TotalValuePlusInterestRate: 42,
                                        Value: 10.5,
                                      },
                                      {
                                        InterestRate: 0,
                                        Name: 'Promissory à vista',
                                        NumberOfInstallments: 1,
                                        PaymentSystemGroupName: 'promissoryPaymentGroup',
                                        PaymentSystemName: 'Promissory',
                                        TotalValuePlusInterestRate: 42,
                                        Value: 42,
                                      },
                                    ],
                                    IsAvailable: true,
                                    ItemMetadataAttachment: [],
                                    ListPrice: 42,
                                    PaymentOptions: {
                                      availableAccounts: [],
                                      availableTokens: [],
                                      giftCardMessages: [],
                                      giftCards: [],
                                      installmentOptions: [
                                        {
                                          bin: null,
                                          installments: [
                                            {
                                              count: 1,
                                              hasInterestRate: false,
                                              interestRate: 0,
                                              sellerMerchantInstallments: [
                                                {
                                                  count: 1,
                                                  hasInterestRate: false,
                                                  id: 'MERCH',
                                                  interestRate: 0,
                                                  total: 4200,
                                                  value: 4200,
                                                },
                                              ],
                                              total: 4200,
                                              value: 4200,
                                            },
                                            {
                                              count: 2,
                                              hasInterestRate: false,
                                              interestRate: 0,
                                              sellerMerchantInstallments: [
                                                {
                                                  count: 2,
                                                  hasInterestRate: false,
                                                  id: 'MERCH',
                                                  interestRate: 0,
                                                  total: 4200,
                                                  value: 2100,
                                                },
                                              ],
                                              total: 4200,
                                              value: 2100,
                                            },
                                            {
                                              count: 3,
                                              hasInterestRate: false,
                                              interestRate: 0,
                                              sellerMerchantInstallments: [
                                                {
                                                  count: 3,
                                                  hasInterestRate: false,
                                                  id: 'MERCH',
                                                  interestRate: 0,
                                                  total: 4200,
                                                  value: 1400,
                                                },
                                              ],
                                              total: 4200,
                                              value: 1400,
                                            },
                                            {
                                              count: 4,
                                              hasInterestRate: false,
                                              interestRate: 0,
                                              sellerMerchantInstallments: [
                                                {
                                                  count: 4,
                                                  hasInterestRate: false,
                                                  id: 'MERCH',
                                                  interestRate: 0,
                                                  total: 4200,
                                                  value: 1050,
                                                },
                                              ],
                                              total: 4200,
                                              value: 1050,
                                            },
                                          ],
                                          paymentGroupName: 'creditCardPaymentGroup',
                                          paymentName: 'Visa',
                                          paymentSystem: '2',
                                          value: 4200,
                                        },
                                        {
                                          bin: null,
                                          installments: [
                                            {
                                              count: 1,
                                              hasInterestRate: false,
                                              interestRate: 0,
                                              sellerMerchantInstallments: [
                                                {
                                                  count: 1,
                                                  hasInterestRate: false,
                                                  id: 'MERCH',
                                                  interestRate: 0,
                                                  total: 4200,
                                                  value: 4200,
                                                },
                                              ],
                                              total: 4200,
                                              value: 4200,
                                            },
                                          ],
                                          paymentGroupName: 'promissoryPaymentGroup',
                                          paymentName: 'Promissory',
                                          paymentSystem: '17',
                                          value: 4200,
                                        },
                                      ],
                                      paymentSystems: [
                                        {
                                          availablePayments: null,
                                          description: null,
                                          dueDate: '2021-07-01T18:43:00.0264384Z',
                                          groupName: 'promissoryPaymentGroup',
                                          id: 17,
                                          isCustom: false,
                                          name: 'Promissory',
                                          requiresAuthentication: false,
                                          requiresDocument: false,
                                          stringId: '17',
                                          template: 'promissoryPaymentGroup-template',
                                          validator: null,
                                        },
                                        {
                                          availablePayments: null,
                                          description: null,
                                          dueDate: '2021-07-01T18:43:00.0264384Z',
                                          groupName: 'creditCardPaymentGroup',
                                          id: 2,
                                          isCustom: false,
                                          name: 'Visa',
                                          requiresAuthentication: false,
                                          requiresDocument: false,
                                          stringId: '2',
                                          template: 'creditCardPaymentGroup-template',
                                          validator: null,
                                        },
                                      ],
                                      payments: [],
                                    },
                                    Price: 42,
                                    PriceValidUntil: '4000-01-01T03:00:00Z',
                                    PriceWithoutDiscount: 42,
                                    RewardValue: 0,
                                    SaleChannel: 0,
                                    Tax: 0,
                                    Teasers: [],
                                  },
                                ],
                              }),
                            ),
                            sellerDefault: v.pipe(
                              v.boolean(),
                              v.description('If the seller is default or not.'),
                              v.metadata({ examples: [true] }),
                            ),
                            sellerId: v.pipe(
                              v.string(),
                              v.description('SKU seller ID.'),
                              v.metadata({ examples: ['1'] }),
                            ),
                            sellerName: v.pipe(
                              v.string(),
                              v.description('SKU seller name.'),
                              v.metadata({
                                examples: ['COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE'],
                              }),
                            ),
                          }),
                          v.metadata({
                            examples: [
                              {
                                addToCartLink:
                                  'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                                commertialOffer: {
                                  AvailableQuantity: 16,
                                  BuyTogether: [],
                                  CacheVersionUsedToCallCheckout:
                                    '95EF7E5476DF276E679167A399FE3103_',
                                  DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                                  DeliverySlaSamplesPerRegion: {
                                    '0': { DeliverySlaPerTypes: [], Region: null },
                                  },
                                  DiscountHighLight: [],
                                  GetInfoErrorMessage: null,
                                  GiftSkuIds: [],
                                  Installments: [
                                    {
                                      InterestRate: 0,
                                      Name: 'Visa à vista',
                                      NumberOfInstallments: 1,
                                      PaymentSystemGroupName: 'creditCardPaymentGroup',
                                      PaymentSystemName: 'Visa',
                                      TotalValuePlusInterestRate: 42,
                                      Value: 42,
                                    },
                                    {
                                      InterestRate: 0,
                                      Name: 'Visa 2 vezes sem juros',
                                      NumberOfInstallments: 2,
                                      PaymentSystemGroupName: 'creditCardPaymentGroup',
                                      PaymentSystemName: 'Visa',
                                      TotalValuePlusInterestRate: 42,
                                      Value: 21,
                                    },
                                    {
                                      InterestRate: 0,
                                      Name: 'Visa 3 vezes sem juros',
                                      NumberOfInstallments: 3,
                                      PaymentSystemGroupName: 'creditCardPaymentGroup',
                                      PaymentSystemName: 'Visa',
                                      TotalValuePlusInterestRate: 42,
                                      Value: 14,
                                    },
                                    {
                                      InterestRate: 0,
                                      Name: 'Visa 4 vezes sem juros',
                                      NumberOfInstallments: 4,
                                      PaymentSystemGroupName: 'creditCardPaymentGroup',
                                      PaymentSystemName: 'Visa',
                                      TotalValuePlusInterestRate: 42,
                                      Value: 10.5,
                                    },
                                    {
                                      InterestRate: 0,
                                      Name: 'Promissory à vista',
                                      NumberOfInstallments: 1,
                                      PaymentSystemGroupName: 'promissoryPaymentGroup',
                                      PaymentSystemName: 'Promissory',
                                      TotalValuePlusInterestRate: 42,
                                      Value: 42,
                                    },
                                  ],
                                  IsAvailable: true,
                                  ItemMetadataAttachment: [],
                                  ListPrice: 42,
                                  PaymentOptions: {
                                    availableAccounts: [],
                                    availableTokens: [],
                                    giftCardMessages: [],
                                    giftCards: [],
                                    installmentOptions: [
                                      {
                                        bin: null,
                                        installments: [
                                          {
                                            count: 1,
                                            hasInterestRate: false,
                                            interestRate: 0,
                                            sellerMerchantInstallments: [
                                              {
                                                count: 1,
                                                hasInterestRate: false,
                                                id: 'MERCH',
                                                interestRate: 0,
                                                total: 4200,
                                                value: 4200,
                                              },
                                            ],
                                            total: 4200,
                                            value: 4200,
                                          },
                                          {
                                            count: 2,
                                            hasInterestRate: false,
                                            interestRate: 0,
                                            sellerMerchantInstallments: [
                                              {
                                                count: 2,
                                                hasInterestRate: false,
                                                id: 'MERCH',
                                                interestRate: 0,
                                                total: 4200,
                                                value: 2100,
                                              },
                                            ],
                                            total: 4200,
                                            value: 2100,
                                          },
                                          {
                                            count: 3,
                                            hasInterestRate: false,
                                            interestRate: 0,
                                            sellerMerchantInstallments: [
                                              {
                                                count: 3,
                                                hasInterestRate: false,
                                                id: 'MERCH',
                                                interestRate: 0,
                                                total: 4200,
                                                value: 1400,
                                              },
                                            ],
                                            total: 4200,
                                            value: 1400,
                                          },
                                          {
                                            count: 4,
                                            hasInterestRate: false,
                                            interestRate: 0,
                                            sellerMerchantInstallments: [
                                              {
                                                count: 4,
                                                hasInterestRate: false,
                                                id: 'MERCH',
                                                interestRate: 0,
                                                total: 4200,
                                                value: 1050,
                                              },
                                            ],
                                            total: 4200,
                                            value: 1050,
                                          },
                                        ],
                                        paymentGroupName: 'creditCardPaymentGroup',
                                        paymentName: 'Visa',
                                        paymentSystem: '2',
                                        value: 4200,
                                      },
                                      {
                                        bin: null,
                                        installments: [
                                          {
                                            count: 1,
                                            hasInterestRate: false,
                                            interestRate: 0,
                                            sellerMerchantInstallments: [
                                              {
                                                count: 1,
                                                hasInterestRate: false,
                                                id: 'MERCH',
                                                interestRate: 0,
                                                total: 4200,
                                                value: 4200,
                                              },
                                            ],
                                            total: 4200,
                                            value: 4200,
                                          },
                                        ],
                                        paymentGroupName: 'promissoryPaymentGroup',
                                        paymentName: 'Promissory',
                                        paymentSystem: '17',
                                        value: 4200,
                                      },
                                    ],
                                    paymentSystems: [
                                      {
                                        availablePayments: null,
                                        description: null,
                                        dueDate: '2021-07-01T18:43:00.0264384Z',
                                        groupName: 'promissoryPaymentGroup',
                                        id: 17,
                                        isCustom: false,
                                        name: 'Promissory',
                                        requiresAuthentication: false,
                                        requiresDocument: false,
                                        stringId: '17',
                                        template: 'promissoryPaymentGroup-template',
                                        validator: null,
                                      },
                                      {
                                        availablePayments: null,
                                        description: null,
                                        dueDate: '2021-07-01T18:43:00.0264384Z',
                                        groupName: 'creditCardPaymentGroup',
                                        id: 2,
                                        isCustom: false,
                                        name: 'Visa',
                                        requiresAuthentication: false,
                                        requiresDocument: false,
                                        stringId: '2',
                                        template: 'creditCardPaymentGroup-template',
                                        validator: null,
                                      },
                                    ],
                                    payments: [],
                                  },
                                  Price: 42,
                                  PriceValidUntil: '4000-01-01T03:00:00Z',
                                  PriceWithoutDiscount: 42,
                                  RewardValue: 0,
                                  SaleChannel: 0,
                                  Tax: 0,
                                  Teasers: [],
                                },
                                sellerDefault: true,
                                sellerId: '1',
                                sellerName: 'COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE',
                              },
                            ],
                          }),
                        ),
                      ),
                      v.description('Array of SKU sellers.'),
                      v.metadata({
                        examples: [
                          [
                            {
                              addToCartLink:
                                'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                              commertialOffer: {
                                AvailableQuantity: 16,
                                BuyTogether: [],
                                CacheVersionUsedToCallCheckout: '95EF7E5476DF276E679167A399FE3103_',
                                DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                                DeliverySlaSamplesPerRegion: {
                                  '0': { DeliverySlaPerTypes: [], Region: null },
                                },
                                DiscountHighLight: [],
                                GetInfoErrorMessage: null,
                                GiftSkuIds: [],
                                Installments: [
                                  {
                                    InterestRate: 0,
                                    Name: 'Visa à vista',
                                    NumberOfInstallments: 1,
                                    PaymentSystemGroupName: 'creditCardPaymentGroup',
                                    PaymentSystemName: 'Visa',
                                    TotalValuePlusInterestRate: 42,
                                    Value: 42,
                                  },
                                  {
                                    InterestRate: 0,
                                    Name: 'Visa 2 vezes sem juros',
                                    NumberOfInstallments: 2,
                                    PaymentSystemGroupName: 'creditCardPaymentGroup',
                                    PaymentSystemName: 'Visa',
                                    TotalValuePlusInterestRate: 42,
                                    Value: 21,
                                  },
                                  {
                                    InterestRate: 0,
                                    Name: 'Visa 3 vezes sem juros',
                                    NumberOfInstallments: 3,
                                    PaymentSystemGroupName: 'creditCardPaymentGroup',
                                    PaymentSystemName: 'Visa',
                                    TotalValuePlusInterestRate: 42,
                                    Value: 14,
                                  },
                                  {
                                    InterestRate: 0,
                                    Name: 'Visa 4 vezes sem juros',
                                    NumberOfInstallments: 4,
                                    PaymentSystemGroupName: 'creditCardPaymentGroup',
                                    PaymentSystemName: 'Visa',
                                    TotalValuePlusInterestRate: 42,
                                    Value: 10.5,
                                  },
                                  {
                                    InterestRate: 0,
                                    Name: 'Promissory à vista',
                                    NumberOfInstallments: 1,
                                    PaymentSystemGroupName: 'promissoryPaymentGroup',
                                    PaymentSystemName: 'Promissory',
                                    TotalValuePlusInterestRate: 42,
                                    Value: 42,
                                  },
                                ],
                                IsAvailable: true,
                                ItemMetadataAttachment: [],
                                ListPrice: 42,
                                PaymentOptions: {
                                  availableAccounts: [],
                                  availableTokens: [],
                                  giftCardMessages: [],
                                  giftCards: [],
                                  installmentOptions: [
                                    {
                                      bin: null,
                                      installments: [
                                        {
                                          count: 1,
                                          hasInterestRate: false,
                                          interestRate: 0,
                                          sellerMerchantInstallments: [
                                            {
                                              count: 1,
                                              hasInterestRate: false,
                                              id: 'MERCH',
                                              interestRate: 0,
                                              total: 4200,
                                              value: 4200,
                                            },
                                          ],
                                          total: 4200,
                                          value: 4200,
                                        },
                                        {
                                          count: 2,
                                          hasInterestRate: false,
                                          interestRate: 0,
                                          sellerMerchantInstallments: [
                                            {
                                              count: 2,
                                              hasInterestRate: false,
                                              id: 'MERCH',
                                              interestRate: 0,
                                              total: 4200,
                                              value: 2100,
                                            },
                                          ],
                                          total: 4200,
                                          value: 2100,
                                        },
                                        {
                                          count: 3,
                                          hasInterestRate: false,
                                          interestRate: 0,
                                          sellerMerchantInstallments: [
                                            {
                                              count: 3,
                                              hasInterestRate: false,
                                              id: 'MERCH',
                                              interestRate: 0,
                                              total: 4200,
                                              value: 1400,
                                            },
                                          ],
                                          total: 4200,
                                          value: 1400,
                                        },
                                        {
                                          count: 4,
                                          hasInterestRate: false,
                                          interestRate: 0,
                                          sellerMerchantInstallments: [
                                            {
                                              count: 4,
                                              hasInterestRate: false,
                                              id: 'MERCH',
                                              interestRate: 0,
                                              total: 4200,
                                              value: 1050,
                                            },
                                          ],
                                          total: 4200,
                                          value: 1050,
                                        },
                                      ],
                                      paymentGroupName: 'creditCardPaymentGroup',
                                      paymentName: 'Visa',
                                      paymentSystem: '2',
                                      value: 4200,
                                    },
                                    {
                                      bin: null,
                                      installments: [
                                        {
                                          count: 1,
                                          hasInterestRate: false,
                                          interestRate: 0,
                                          sellerMerchantInstallments: [
                                            {
                                              count: 1,
                                              hasInterestRate: false,
                                              id: 'MERCH',
                                              interestRate: 0,
                                              total: 4200,
                                              value: 4200,
                                            },
                                          ],
                                          total: 4200,
                                          value: 4200,
                                        },
                                      ],
                                      paymentGroupName: 'promissoryPaymentGroup',
                                      paymentName: 'Promissory',
                                      paymentSystem: '17',
                                      value: 4200,
                                    },
                                  ],
                                  paymentSystems: [
                                    {
                                      availablePayments: null,
                                      description: null,
                                      dueDate: '2021-07-01T18:43:00.0264384Z',
                                      groupName: 'promissoryPaymentGroup',
                                      id: 17,
                                      isCustom: false,
                                      name: 'Promissory',
                                      requiresAuthentication: false,
                                      requiresDocument: false,
                                      stringId: '17',
                                      template: 'promissoryPaymentGroup-template',
                                      validator: null,
                                    },
                                    {
                                      availablePayments: null,
                                      description: null,
                                      dueDate: '2021-07-01T18:43:00.0264384Z',
                                      groupName: 'creditCardPaymentGroup',
                                      id: 2,
                                      isCustom: false,
                                      name: 'Visa',
                                      requiresAuthentication: false,
                                      requiresDocument: false,
                                      stringId: '2',
                                      template: 'creditCardPaymentGroup-template',
                                      validator: null,
                                    },
                                  ],
                                  payments: [],
                                },
                                Price: 42,
                                PriceValidUntil: '4000-01-01T03:00:00Z',
                                PriceWithoutDiscount: 42,
                                RewardValue: 0,
                                SaleChannel: 0,
                                Tax: 0,
                                Teasers: [],
                              },
                              sellerDefault: true,
                              sellerId: '1',
                              sellerName: 'COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE',
                            },
                          ],
                        ],
                      }),
                    ),
                    unitMultiplier: v.pipe(
                      v.number(),
                      v.description(
                        'numerical unit that multiplies the selected quantity of the product when it is inserted in the cart.',
                      ),
                      v.metadata({ examples: [1] }),
                    ),
                  }),
                  v.metadata({
                    examples: [
                      {
                        Videos: [],
                        complementName: '',
                        ean: '',
                        estimatedDateArrival: null,
                        images: [
                          {
                            imageId: '155489',
                            imageLabel: '',
                            imageLastModified: '2020-10-07T12:49:27.5800000Z',
                            imageTag:
                              '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                            imageText: 'hoegaarden-kit',
                            imageUrl:
                              'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                          },
                        ],
                        isKit: true,
                        itemId: '310118469',
                        kitItems: [{ amount: 6, itemId: '310118466' }],
                        measurementUnit: 'un',
                        modalType: null,
                        name: 'Kit com 6',
                        nameComplete: 'Kit de Hoegaarden Kit com 6',
                        referenceId: [{ Key: 'RefId', Value: '000806' }],
                        sellers: [
                          {
                            addToCartLink:
                              'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                            commertialOffer: {
                              AvailableQuantity: 16,
                              BuyTogether: [],
                              CacheVersionUsedToCallCheckout: '95EF7E5476DF276E679167A399FE3103_',
                              DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                              DeliverySlaSamplesPerRegion: {
                                '0': { DeliverySlaPerTypes: [], Region: null },
                              },
                              DiscountHighLight: [],
                              GetInfoErrorMessage: null,
                              GiftSkuIds: [],
                              Installments: [
                                {
                                  InterestRate: 0,
                                  Name: 'Visa à vista',
                                  NumberOfInstallments: 1,
                                  PaymentSystemGroupName: 'creditCardPaymentGroup',
                                  PaymentSystemName: 'Visa',
                                  TotalValuePlusInterestRate: 42,
                                  Value: 42,
                                },
                                {
                                  InterestRate: 0,
                                  Name: 'Visa 2 vezes sem juros',
                                  NumberOfInstallments: 2,
                                  PaymentSystemGroupName: 'creditCardPaymentGroup',
                                  PaymentSystemName: 'Visa',
                                  TotalValuePlusInterestRate: 42,
                                  Value: 21,
                                },
                                {
                                  InterestRate: 0,
                                  Name: 'Visa 3 vezes sem juros',
                                  NumberOfInstallments: 3,
                                  PaymentSystemGroupName: 'creditCardPaymentGroup',
                                  PaymentSystemName: 'Visa',
                                  TotalValuePlusInterestRate: 42,
                                  Value: 14,
                                },
                                {
                                  InterestRate: 0,
                                  Name: 'Visa 4 vezes sem juros',
                                  NumberOfInstallments: 4,
                                  PaymentSystemGroupName: 'creditCardPaymentGroup',
                                  PaymentSystemName: 'Visa',
                                  TotalValuePlusInterestRate: 42,
                                  Value: 10.5,
                                },
                                {
                                  InterestRate: 0,
                                  Name: 'Promissory à vista',
                                  NumberOfInstallments: 1,
                                  PaymentSystemGroupName: 'promissoryPaymentGroup',
                                  PaymentSystemName: 'Promissory',
                                  TotalValuePlusInterestRate: 42,
                                  Value: 42,
                                },
                              ],
                              IsAvailable: true,
                              ItemMetadataAttachment: [],
                              ListPrice: 42,
                              PaymentOptions: {
                                availableAccounts: [],
                                availableTokens: [],
                                giftCardMessages: [],
                                giftCards: [],
                                installmentOptions: [
                                  {
                                    bin: null,
                                    installments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        interestRate: 0,
                                        sellerMerchantInstallments: [
                                          {
                                            count: 1,
                                            hasInterestRate: false,
                                            id: 'MERCH',
                                            interestRate: 0,
                                            total: 4200,
                                            value: 4200,
                                          },
                                        ],
                                        total: 4200,
                                        value: 4200,
                                      },
                                      {
                                        count: 2,
                                        hasInterestRate: false,
                                        interestRate: 0,
                                        sellerMerchantInstallments: [
                                          {
                                            count: 2,
                                            hasInterestRate: false,
                                            id: 'MERCH',
                                            interestRate: 0,
                                            total: 4200,
                                            value: 2100,
                                          },
                                        ],
                                        total: 4200,
                                        value: 2100,
                                      },
                                      {
                                        count: 3,
                                        hasInterestRate: false,
                                        interestRate: 0,
                                        sellerMerchantInstallments: [
                                          {
                                            count: 3,
                                            hasInterestRate: false,
                                            id: 'MERCH',
                                            interestRate: 0,
                                            total: 4200,
                                            value: 1400,
                                          },
                                        ],
                                        total: 4200,
                                        value: 1400,
                                      },
                                      {
                                        count: 4,
                                        hasInterestRate: false,
                                        interestRate: 0,
                                        sellerMerchantInstallments: [
                                          {
                                            count: 4,
                                            hasInterestRate: false,
                                            id: 'MERCH',
                                            interestRate: 0,
                                            total: 4200,
                                            value: 1050,
                                          },
                                        ],
                                        total: 4200,
                                        value: 1050,
                                      },
                                    ],
                                    paymentGroupName: 'creditCardPaymentGroup',
                                    paymentName: 'Visa',
                                    paymentSystem: '2',
                                    value: 4200,
                                  },
                                  {
                                    bin: null,
                                    installments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        interestRate: 0,
                                        sellerMerchantInstallments: [
                                          {
                                            count: 1,
                                            hasInterestRate: false,
                                            id: 'MERCH',
                                            interestRate: 0,
                                            total: 4200,
                                            value: 4200,
                                          },
                                        ],
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                    paymentGroupName: 'promissoryPaymentGroup',
                                    paymentName: 'Promissory',
                                    paymentSystem: '17',
                                    value: 4200,
                                  },
                                ],
                                paymentSystems: [
                                  {
                                    availablePayments: null,
                                    description: null,
                                    dueDate: '2021-07-01T18:43:00.0264384Z',
                                    groupName: 'promissoryPaymentGroup',
                                    id: 17,
                                    isCustom: false,
                                    name: 'Promissory',
                                    requiresAuthentication: false,
                                    requiresDocument: false,
                                    stringId: '17',
                                    template: 'promissoryPaymentGroup-template',
                                    validator: null,
                                  },
                                  {
                                    availablePayments: null,
                                    description: null,
                                    dueDate: '2021-07-01T18:43:00.0264384Z',
                                    groupName: 'creditCardPaymentGroup',
                                    id: 2,
                                    isCustom: false,
                                    name: 'Visa',
                                    requiresAuthentication: false,
                                    requiresDocument: false,
                                    stringId: '2',
                                    template: 'creditCardPaymentGroup-template',
                                    validator: null,
                                  },
                                ],
                                payments: [],
                              },
                              Price: 42,
                              PriceValidUntil: '4000-01-01T03:00:00Z',
                              PriceWithoutDiscount: 42,
                              RewardValue: 0,
                              SaleChannel: 0,
                              Tax: 0,
                              Teasers: [],
                            },
                            sellerDefault: true,
                            sellerId: '1',
                            sellerName: 'COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE',
                          },
                        ],
                        unitMultiplier: 1,
                      },
                    ],
                  }),
                ),
              ),
              v.description('Array containing the product SKU general information.'),
              v.metadata({
                examples: [
                  [
                    {
                      Videos: [],
                      complementName: '',
                      ean: '',
                      estimatedDateArrival: null,
                      images: [
                        {
                          imageId: '155489',
                          imageLabel: '',
                          imageLastModified: '2020-10-07T12:49:27.5800000Z',
                          imageTag:
                            '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                          imageText: 'hoegaarden-kit',
                          imageUrl:
                            'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                        },
                      ],
                      isKit: true,
                      itemId: '310118469',
                      kitItems: [{ amount: 6, itemId: '310118466' }],
                      measurementUnit: 'un',
                      modalType: null,
                      name: 'Kit com 6',
                      nameComplete: 'Kit de Hoegaarden Kit com 6',
                      referenceId: [{ Key: 'RefId', Value: '000806' }],
                      sellers: [
                        {
                          addToCartLink:
                            'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                          commertialOffer: {
                            AvailableQuantity: 16,
                            BuyTogether: [],
                            CacheVersionUsedToCallCheckout: '95EF7E5476DF276E679167A399FE3103_',
                            DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                            DeliverySlaSamplesPerRegion: {
                              '0': { DeliverySlaPerTypes: [], Region: null },
                            },
                            DiscountHighLight: [],
                            GetInfoErrorMessage: null,
                            GiftSkuIds: [],
                            Installments: [
                              {
                                InterestRate: 0,
                                Name: 'Visa à vista',
                                NumberOfInstallments: 1,
                                PaymentSystemGroupName: 'creditCardPaymentGroup',
                                PaymentSystemName: 'Visa',
                                TotalValuePlusInterestRate: 42,
                                Value: 42,
                              },
                              {
                                InterestRate: 0,
                                Name: 'Visa 2 vezes sem juros',
                                NumberOfInstallments: 2,
                                PaymentSystemGroupName: 'creditCardPaymentGroup',
                                PaymentSystemName: 'Visa',
                                TotalValuePlusInterestRate: 42,
                                Value: 21,
                              },
                              {
                                InterestRate: 0,
                                Name: 'Visa 3 vezes sem juros',
                                NumberOfInstallments: 3,
                                PaymentSystemGroupName: 'creditCardPaymentGroup',
                                PaymentSystemName: 'Visa',
                                TotalValuePlusInterestRate: 42,
                                Value: 14,
                              },
                              {
                                InterestRate: 0,
                                Name: 'Visa 4 vezes sem juros',
                                NumberOfInstallments: 4,
                                PaymentSystemGroupName: 'creditCardPaymentGroup',
                                PaymentSystemName: 'Visa',
                                TotalValuePlusInterestRate: 42,
                                Value: 10.5,
                              },
                              {
                                InterestRate: 0,
                                Name: 'Promissory à vista',
                                NumberOfInstallments: 1,
                                PaymentSystemGroupName: 'promissoryPaymentGroup',
                                PaymentSystemName: 'Promissory',
                                TotalValuePlusInterestRate: 42,
                                Value: 42,
                              },
                            ],
                            IsAvailable: true,
                            ItemMetadataAttachment: [],
                            ListPrice: 42,
                            PaymentOptions: {
                              availableAccounts: [],
                              availableTokens: [],
                              giftCardMessages: [],
                              giftCards: [],
                              installmentOptions: [
                                {
                                  bin: null,
                                  installments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 1,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 4200,
                                        },
                                      ],
                                      total: 4200,
                                      value: 4200,
                                    },
                                    {
                                      count: 2,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 2,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 2100,
                                        },
                                      ],
                                      total: 4200,
                                      value: 2100,
                                    },
                                    {
                                      count: 3,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 3,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 1400,
                                        },
                                      ],
                                      total: 4200,
                                      value: 1400,
                                    },
                                    {
                                      count: 4,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 4,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 1050,
                                        },
                                      ],
                                      total: 4200,
                                      value: 1050,
                                    },
                                  ],
                                  paymentGroupName: 'creditCardPaymentGroup',
                                  paymentName: 'Visa',
                                  paymentSystem: '2',
                                  value: 4200,
                                },
                                {
                                  bin: null,
                                  installments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 1,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 4200,
                                        },
                                      ],
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  paymentGroupName: 'promissoryPaymentGroup',
                                  paymentName: 'Promissory',
                                  paymentSystem: '17',
                                  value: 4200,
                                },
                              ],
                              paymentSystems: [
                                {
                                  availablePayments: null,
                                  description: null,
                                  dueDate: '2021-07-01T18:43:00.0264384Z',
                                  groupName: 'promissoryPaymentGroup',
                                  id: 17,
                                  isCustom: false,
                                  name: 'Promissory',
                                  requiresAuthentication: false,
                                  requiresDocument: false,
                                  stringId: '17',
                                  template: 'promissoryPaymentGroup-template',
                                  validator: null,
                                },
                                {
                                  availablePayments: null,
                                  description: null,
                                  dueDate: '2021-07-01T18:43:00.0264384Z',
                                  groupName: 'creditCardPaymentGroup',
                                  id: 2,
                                  isCustom: false,
                                  name: 'Visa',
                                  requiresAuthentication: false,
                                  requiresDocument: false,
                                  stringId: '2',
                                  template: 'creditCardPaymentGroup-template',
                                  validator: null,
                                },
                              ],
                              payments: [],
                            },
                            Price: 42,
                            PriceValidUntil: '4000-01-01T03:00:00Z',
                            PriceWithoutDiscount: 42,
                            RewardValue: 0,
                            SaleChannel: 0,
                            Tax: 0,
                            Teasers: [],
                          },
                          sellerDefault: true,
                          sellerId: '1',
                          sellerName: 'COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE',
                        },
                      ],
                      unitMultiplier: 1,
                    },
                  ],
                ],
              }),
            ),
            link: v.pipe(
              v.string(),
              v.description('Product URL.'),
              v.metadata({
                examples: ['https://merch.vtexcommercestable.com.br/kit-6-cerveja-hoegaarden/p'],
              }),
            ),
            linkText: v.pipe(
              v.string(),
              v.description('Product URL.'),
              v.metadata({ examples: ['kit-6-cerveja-hoegaarden'] }),
            ),
            metaTagDescription: v.pipe(
              v.string(),
              v.description(
                "Brief description of the category. It's recommended that you don't exceed 150 characters so that the search engines can display it correctly in the results page.",
              ),
              v.metadata({ examples: ['Category for Beers'] }),
            ),
            productClusters: v.pipe(
              v.object({}),
              v.description("Product clusters' IDs and names."),
              v.metadata({
                examples: [
                  {
                    '138': 'teste2',
                    '143': 'NaoPesquisavel',
                    '146': 'colecaotestesubcategoria',
                    '161': 'merch_import_test1',
                  },
                ],
              }),
            ),
            productId: v.pipe(
              v.string(),
              v.description('Product unique identifier.'),
              v.metadata({ examples: ['35'] }),
            ),
            productName: v.pipe(
              v.string(),
              v.description('Product name.'),
              v.metadata({ examples: ['Kit de Hoegaarden'] }),
            ),
            productReference: v.pipe(
              v.string(),
              v.description('Product reference.'),
              v.metadata({ examples: ['000806'] }),
            ),
            productReferenceCode: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description('Product reference ID.'),
              v.metadata({ examples: [1234] }),
            ),
            productTitle: v.pipe(
              v.string(),
              v.description(
                'Text that is in the browser tab and corresponds to the title of the product page. This field is important for SEO.',
              ),
              v.metadata({ examples: ['Kit 6 cerveja Hoegaarden'] }),
            ),
            releaseDate: v.pipe(
              v.string(),
              v.description('Product release date.'),
              v.metadata({ examples: ['2020-10-07T00:00:00'] }),
            ),
            searchableClusters: v.pipe(
              v.object({}),
              v.description('Searchable clusters IDs and names'),
              v.metadata({ examples: [{ '138': 'teste2' }] }),
            ),
          }),
          v.check((input) =>
            [
              'Percentuals',
              'Percentual',
              'Total',
              'Teste de Api',
              'Ale',
              'Teste da Api2',
              'Alcool',
            ].every((key) => key in input),
          ),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPubProductsSearchSearch: t.procedure
    .input(v.object({ search: v.pipe(v.string(), v.metadata({ examples: ['jacket'] })) }))
    .output(
      v.array(
        v.pipe(
          v.looseObject({
            allSpecifications: v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.description('Product specification.'),
                  v.metadata({ examples: ['Percentual'] }),
                ),
              ),
              v.description("Array of the product's specifications."),
              v.metadata({ examples: [['Percentuals', 'Percentual']] }),
            ),
            allSpecificationsGroups: v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.description('Product specification group'),
                  v.metadata({ examples: ['Teste da Api2'] }),
                ),
              ),
              v.description("Array of the product's specifications groups."),
              v.metadata({ examples: [['Total', 'Teste da Api2']] }),
            ),
            brand: v.pipe(
              v.string(),
              v.description('Brand name.'),
              v.metadata({ examples: ['Hoegaarden'] }),
            ),
            brandId: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Product brand ID.'),
              v.metadata({ examples: [2000004] }),
            ),
            brandImageUrl: v.pipe(
              v.string(),
              v.description("Product's brand image URL."),
              v.metadata({
                examples: ['https://merch.vteximg.com.br/arquivos/ids/155532/hoegardden-logo.jpg'],
              }),
            ),
            categories: v.pipe(
              v.array(v.any()),
              v.description("Array of the product's categories URLs."),
              v.metadata({ examples: [['/Beers Beers Mesmo/']] }),
            ),
            categoriesIds: v.pipe(
              v.array(v.any()),
              v.description("Array of the product's categories IDs."),
              v.metadata({ examples: [['/1/']] }),
            ),
            categoryId: v.pipe(
              v.string(),
              v.description('Product category ID.'),
              v.metadata({ examples: ['1'] }),
            ),
            clusterHighlights: v.pipe(
              v.object({}),
              v.description('Cluster highlight ID and name.'),
              v.metadata({ examples: [{ '138': 'teste2' }] }),
            ),
            description: v.pipe(
              v.nullable(v.string()),
              v.description(
                'Description of the main information related to the product. A simple and easy to understand summary for the customer.',
              ),
              v.metadata({ examples: ['Description example'] }),
            ),
            items: v.pipe(
              v.array(
                v.pipe(
                  v.object({
                    Videos: v.pipe(
                      v.array(v.any()),
                      v.description('Videos.'),
                      v.metadata({ examples: [[]] }),
                    ),
                    complementName: v.pipe(
                      v.string(),
                      v.description('SKU complement name.'),
                      v.metadata({ examples: ['Complement name'] }),
                    ),
                    ean: v.pipe(
                      v.string(),
                      v.description(
                        'SKU unique identification code (barcode), accepts up to 13 numerical characters.',
                      ),
                      v.metadata({ examples: ['12345567'] }),
                    ),
                    estimatedDateArrival: v.pipe(
                      v.nullable(v.string()),
                      v.description('Estimated date arrival.'),
                      v.metadata({ examples: [''] }),
                    ),
                    images: v.pipe(
                      v.array(
                        v.pipe(
                          v.object({
                            imageId: v.pipe(
                              v.string(),
                              v.description('Image ID.'),
                              v.metadata({ examples: ['155489'] }),
                            ),
                            imageLabel: v.pipe(
                              v.string(),
                              v.description('Image label.'),
                              v.metadata({ examples: ['Label test'] }),
                            ),
                            imageLastModified: v.pipe(
                              v.string(),
                              v.description('Date and time of the last update of the image.'),
                              v.metadata({ examples: ['2020-10-07T12:49:27.5800000Z'] }),
                            ),
                            imageTag: v.pipe(
                              v.string(),
                              v.description('Image tag.'),
                              v.metadata({
                                examples: [
                                  '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                                ],
                              }),
                            ),
                            imageText: v.pipe(
                              v.nullable(v.string()),
                              v.description('Image text.'),
                              v.metadata({ examples: ['hoegaarden-kit'] }),
                            ),
                            imageUrl: v.pipe(
                              v.string(),
                              v.description('Image URL.'),
                              v.metadata({
                                examples: [
                                  'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                                ],
                              }),
                            ),
                          }),
                          v.metadata({
                            examples: [
                              {
                                imageId: '155489',
                                imageLabel: '',
                                imageLastModified: '2020-10-07T12:49:27.5800000Z',
                                imageTag:
                                  '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                                imageText: 'hoegaarden-kit',
                                imageUrl:
                                  'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                              },
                            ],
                          }),
                        ),
                      ),
                      v.description('Array of information about the SKU image.'),
                      v.metadata({
                        examples: [
                          [
                            {
                              imageId: '155489',
                              imageLabel: '',
                              imageLastModified: '2020-10-07T12:49:27.5800000Z',
                              imageTag:
                                '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                              imageText: 'hoegaarden-kit',
                              imageUrl:
                                'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                            },
                          ],
                        ],
                      }),
                    ),
                    isKit: v.pipe(
                      v.boolean(),
                      v.description('If the SKU is part of a kit.'),
                      v.metadata({ examples: [true] }),
                    ),
                    itemId: v.pipe(
                      v.string(),
                      v.description('SKU ID.'),
                      v.metadata({ examples: ['310118469'] }),
                    ),
                    kitItems: v.pipe(
                      v.array(
                        v.pipe(
                          v.object({
                            amount: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Amount of the SKU component in the kit.'),
                              v.metadata({ examples: [6] }),
                            ),
                            itemId: v.pipe(
                              v.string(),
                              v.description('SKU kit component ID.'),
                              v.metadata({ examples: ['310118466'] }),
                            ),
                          }),
                          v.metadata({ examples: [{ amount: 6, itemId: '310118466' }] }),
                        ),
                      ),
                      v.description('Array with information of SKUs components from a Kit.'),
                      v.metadata({ examples: [[{ amount: 6, itemId: '310118466' }]] }),
                    ),
                    measurementUnit: v.pipe(
                      v.string(),
                      v.description(
                        "Used only in cases when you need to convert the unit of measure for sale. In common cases, use 'un'.",
                      ),
                      v.metadata({ examples: ['un'] }),
                    ),
                    modalType: v.pipe(
                      v.nullable(v.string()),
                      v.description('Modal Type.'),
                      v.metadata({ examples: ['Modal Type test'] }),
                    ),
                    name: v.pipe(
                      v.string(),
                      v.description('SKU name.'),
                      v.metadata({ examples: ['Kit com 6'] }),
                    ),
                    nameComplete: v.pipe(
                      v.string(),
                      v.description('SKU complete name.'),
                      v.metadata({ examples: ['Kit de Hoegaarden Kit com 6'] }),
                    ),
                    referenceId: v.pipe(
                      v.array(
                        v.pipe(
                          v.object({
                            Key: v.pipe(
                              v.string(),
                              v.description('Reference Code.'),
                              v.metadata({ examples: ['RefId'] }),
                            ),
                            Value: v.pipe(
                              v.string(),
                              v.description(
                                'Unique reference code used internally for organizational purposes.',
                              ),
                              v.metadata({ examples: ['000806'] }),
                            ),
                          }),
                          v.metadata({ examples: [{ Key: 'RefId', Value: '000806' }] }),
                        ),
                      ),
                      v.description('Reference code ID.'),
                      v.metadata({ examples: [[{ Key: 'RefId', Value: '000806' }]] }),
                    ),
                    sellers: v.pipe(
                      v.array(
                        v.pipe(
                          v.object({
                            addToCartLink: v.pipe(
                              v.string(),
                              v.description('URL to add the product to the cart.'),
                              v.metadata({
                                examples: [
                                  'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                                ],
                              }),
                            ),
                            commertialOffer: v.pipe(
                              v.object({
                                AvailableQuantity: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Use the `IsAvailable` field instead.'),
                                  v.metadata({ examples: [16] }),
                                ),
                                BuyTogether: v.pipe(
                                  v.array(v.any()),
                                  v.description(
                                    'Array of other products that can be bought together with the product in question.',
                                  ),
                                  v.metadata({ examples: [[]] }),
                                ),
                                CacheVersionUsedToCallCheckout: v.pipe(
                                  v.string(),
                                  v.description('Cache version used to call checkout.'),
                                  v.metadata({ examples: ['95EF7E5476DF276E679167A399FE3103_'] }),
                                ),
                                DeliverySlaSamples: v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.object({
                                        DeliverySlaPerTypes: v.pipe(
                                          v.array(v.any()),
                                          v.description('Delivery SLA per types.'),
                                          v.metadata({ examples: [[]] }),
                                        ),
                                        Region: v.pipe(
                                          v.nullable(v.string()),
                                          v.description('Region.'),
                                          v.metadata({ examples: [null] }),
                                        ),
                                      }),
                                      v.metadata({
                                        examples: [{ DeliverySlaPerTypes: [], Region: null }],
                                      }),
                                    ),
                                  ),
                                  v.description('Delivery SLA samples.'),
                                  v.metadata({
                                    examples: [[{ DeliverySlaPerTypes: [], Region: null }]],
                                  }),
                                ),
                                DeliverySlaSamplesPerRegion: v.pipe(
                                  v.partial(
                                    v.object({
                                      '0': v.pipe(
                                        v.object({
                                          DeliverySlaPerTypes: v.pipe(
                                            v.array(v.any()),
                                            v.description('Delivery SLA per types.'),
                                            v.metadata({ examples: [[]] }),
                                          ),
                                          Region: v.pipe(
                                            v.nullable(v.string()),
                                            v.description('Region.'),
                                            v.metadata({ examples: [''] }),
                                          ),
                                        }),
                                        v.description('Delivery SLA ID.'),
                                        v.metadata({
                                          examples: [{ DeliverySlaPerTypes: [], Region: null }],
                                        }),
                                      ),
                                    }),
                                  ),
                                  v.description('Delivery SLA samples per region.'),
                                  v.metadata({
                                    examples: [
                                      { '0': { DeliverySlaPerTypes: [], Region: 'null' } },
                                    ],
                                  }),
                                ),
                                DiscountHighLight: v.pipe(
                                  v.array(v.any()),
                                  v.description('Discount hightlight.'),
                                  v.metadata({ examples: [[]] }),
                                ),
                                GetInfoErrorMessage: v.pipe(
                                  v.nullable(v.string()),
                                  v.description('Get info error message.'),
                                  v.metadata({ examples: [null] }),
                                ),
                                GiftSkuIds: v.pipe(
                                  v.array(v.any()),
                                  v.description('Array of SKU gifts IDs.'),
                                  v.metadata({ examples: [[]] }),
                                ),
                                Installments: v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.object({
                                        InterestRate: v.pipe(
                                          v.number(),
                                          v.description('Interest rate of the installment.'),
                                          v.metadata({ examples: [0] }),
                                        ),
                                        Name: v.pipe(
                                          v.string(),
                                          v.description('Name of the installment.'),
                                          v.metadata({ examples: ['Visa à vista'] }),
                                        ),
                                        NumberOfInstallments: v.pipe(
                                          v.pipe(v.number(), v.integer()),
                                          v.description('Number of the installment.'),
                                          v.metadata({ examples: [1] }),
                                        ),
                                        PaymentSystemGroupName: v.pipe(
                                          v.string(),
                                          v.description(
                                            'Payment system group name of the installment.',
                                          ),
                                          v.metadata({ examples: ['creditCardPaymentGroup'] }),
                                        ),
                                        PaymentSystemName: v.pipe(
                                          v.string(),
                                          v.description('Payment system name of the installment.'),
                                          v.metadata({ examples: ['Visa'] }),
                                        ),
                                        TotalValuePlusInterestRate: v.pipe(
                                          v.number(),
                                          v.description(
                                            'Total value plus interest rate of the installment.',
                                          ),
                                          v.metadata({ examples: [42] }),
                                        ),
                                        Value: v.pipe(
                                          v.number(),
                                          v.description('Value of the installment.'),
                                          v.metadata({ examples: [42] }),
                                        ),
                                      }),
                                      v.metadata({
                                        examples: [
                                          {
                                            InterestRate: 0,
                                            Name: 'Visa à vista',
                                            NumberOfInstallments: 1,
                                            PaymentSystemGroupName: 'creditCardPaymentGroup',
                                            PaymentSystemName: 'Visa',
                                            TotalValuePlusInterestRate: 42,
                                            Value: 42,
                                          },
                                        ],
                                      }),
                                    ),
                                  ),
                                  v.description('Installments options.'),
                                  v.metadata({
                                    examples: [
                                      [
                                        {
                                          InterestRate: 0,
                                          Name: 'Visa à vista',
                                          NumberOfInstallments: 1,
                                          PaymentSystemGroupName: 'creditCardPaymentGroup',
                                          PaymentSystemName: 'Visa',
                                          TotalValuePlusInterestRate: 42,
                                          Value: 42,
                                        },
                                        {
                                          InterestRate: 0,
                                          Name: 'Visa 2 vezes sem juros',
                                          NumberOfInstallments: 2,
                                          PaymentSystemGroupName: 'creditCardPaymentGroup',
                                          PaymentSystemName: 'Visa',
                                          TotalValuePlusInterestRate: 42,
                                          Value: 21,
                                        },
                                      ],
                                    ],
                                  }),
                                ),
                                IsAvailable: v.pipe(
                                  v.boolean(),
                                  v.description('If the product is available or not.'),
                                  v.metadata({ examples: [true] }),
                                ),
                                ItemMetadataAttachment: v.pipe(
                                  v.array(v.any()),
                                  v.description('Item metadata attachment.'),
                                  v.metadata({ examples: [[]] }),
                                ),
                                ListPrice: v.pipe(
                                  v.number(),
                                  v.description('List price of the product.'),
                                  v.metadata({ examples: [42] }),
                                ),
                                PaymentOptions: v.pipe(
                                  v.object({
                                    availableAccounts: v.pipe(
                                      v.array(v.any()),
                                      v.description('Available accounts.'),
                                      v.metadata({ examples: [[]] }),
                                    ),
                                    availableTokens: v.pipe(
                                      v.array(v.any()),
                                      v.description('Available tokens.'),
                                      v.metadata({ examples: [[]] }),
                                    ),
                                    giftCardMessages: v.pipe(
                                      v.array(v.any()),
                                      v.description('GiftCardMessages.'),
                                      v.metadata({ examples: [[]] }),
                                    ),
                                    giftCards: v.pipe(
                                      v.array(v.any()),
                                      v.description('GiftCards.'),
                                      v.metadata({ examples: [[]] }),
                                    ),
                                    installmentOptions: v.pipe(
                                      v.array(
                                        v.pipe(
                                          v.object({
                                            bin: v.pipe(
                                              v.nullable(v.string()),
                                              v.description('Bin.'),
                                              v.metadata({ examples: [null] }),
                                            ),
                                            installments: v.pipe(
                                              v.array(
                                                v.pipe(
                                                  v.object({
                                                    count: v.pipe(
                                                      v.pipe(v.number(), v.integer()),
                                                      v.description('Count.'),
                                                      v.metadata({ examples: [1] }),
                                                    ),
                                                    hasInterestRate: v.pipe(
                                                      v.boolean(),
                                                      v.description('Has interest rate.'),
                                                      v.metadata({ examples: [false] }),
                                                    ),
                                                    interestRate: v.pipe(
                                                      v.pipe(v.number(), v.integer()),
                                                      v.description('Interest rate.'),
                                                      v.metadata({ examples: [0] }),
                                                    ),
                                                    sellerMerchantInstallments: v.pipe(
                                                      v.array(
                                                        v.pipe(
                                                          v.object({
                                                            count: v.pipe(
                                                              v.pipe(v.number(), v.integer()),
                                                              v.description('Count.'),
                                                              v.metadata({ examples: [1] }),
                                                            ),
                                                            hasInterestRate: v.pipe(
                                                              v.boolean(),
                                                              v.description('Has interest rate.'),
                                                              v.metadata({ examples: [false] }),
                                                            ),
                                                            id: v.pipe(
                                                              v.string(),
                                                              v.description('ID.'),
                                                              v.metadata({ examples: ['MERCH'] }),
                                                            ),
                                                            interestRate: v.pipe(
                                                              v.pipe(v.number(), v.integer()),
                                                              v.description('Interest rate.'),
                                                              v.metadata({ examples: [0] }),
                                                            ),
                                                            total: v.pipe(
                                                              v.pipe(v.number(), v.integer()),
                                                              v.description('Total.'),
                                                              v.metadata({ examples: [4200] }),
                                                            ),
                                                            value: v.pipe(
                                                              v.pipe(v.number(), v.integer()),
                                                              v.description('Value.'),
                                                              v.metadata({ examples: [4200] }),
                                                            ),
                                                          }),
                                                          v.metadata({
                                                            examples: [
                                                              {
                                                                count: 1,
                                                                hasInterestRate: false,
                                                                id: 'MERCH',
                                                                interestRate: 0,
                                                                total: 4200,
                                                                value: 4200,
                                                              },
                                                            ],
                                                          }),
                                                        ),
                                                      ),
                                                      v.description(
                                                        'Seller merchant installments.',
                                                      ),
                                                      v.metadata({
                                                        examples: [
                                                          [
                                                            {
                                                              count: 1,
                                                              hasInterestRate: false,
                                                              id: 'MERCH',
                                                              interestRate: 0,
                                                              total: 4200,
                                                              value: 4200,
                                                            },
                                                          ],
                                                        ],
                                                      }),
                                                    ),
                                                    total: v.pipe(
                                                      v.pipe(v.number(), v.integer()),
                                                      v.description('Total.'),
                                                      v.metadata({ examples: [4200] }),
                                                    ),
                                                    value: v.pipe(
                                                      v.pipe(v.number(), v.integer()),
                                                      v.description('Value.'),
                                                      v.metadata({ examples: [4200] }),
                                                    ),
                                                  }),
                                                  v.metadata({
                                                    examples: [
                                                      {
                                                        count: 1,
                                                        hasInterestRate: false,
                                                        interestRate: 0,
                                                        sellerMerchantInstallments: [
                                                          {
                                                            count: 1,
                                                            hasInterestRate: false,
                                                            id: 'MERCH',
                                                            interestRate: 0,
                                                            total: 4200,
                                                            value: 4200,
                                                          },
                                                        ],
                                                        total: 4200,
                                                        value: 4200,
                                                      },
                                                    ],
                                                  }),
                                                ),
                                              ),
                                              v.description('Installments.'),
                                              v.metadata({
                                                examples: [
                                                  [
                                                    {
                                                      count: 1,
                                                      hasInterestRate: false,
                                                      interestRate: 0,
                                                      sellerMerchantInstallments: [
                                                        {
                                                          count: 1,
                                                          hasInterestRate: false,
                                                          id: 'MERCH',
                                                          interestRate: 0,
                                                          total: 4200,
                                                          value: 4200,
                                                        },
                                                      ],
                                                      total: 4200,
                                                      value: 4200,
                                                    },
                                                    {
                                                      count: 2,
                                                      hasInterestRate: false,
                                                      interestRate: 0,
                                                      sellerMerchantInstallments: [
                                                        {
                                                          count: 2,
                                                          hasInterestRate: false,
                                                          id: 'MERCH',
                                                          interestRate: 0,
                                                          total: 4200,
                                                          value: 2100,
                                                        },
                                                      ],
                                                      total: 4200,
                                                      value: 2100,
                                                    },
                                                  ],
                                                ],
                                              }),
                                            ),
                                            paymentGroupName: v.pipe(
                                              v.string(),
                                              v.description('Payment group name.'),
                                              v.metadata({ examples: ['creditCardPaymentGroup'] }),
                                            ),
                                            paymentName: v.pipe(
                                              v.string(),
                                              v.description('Payment name.'),
                                              v.metadata({ examples: ['Visa'] }),
                                            ),
                                            paymentSystem: v.pipe(
                                              v.string(),
                                              v.description('Payment system.'),
                                              v.metadata({ examples: ['2'] }),
                                            ),
                                            value: v.pipe(
                                              v.pipe(v.number(), v.integer()),
                                              v.description('Value.'),
                                              v.metadata({ examples: [4200] }),
                                            ),
                                          }),
                                          v.metadata({
                                            examples: [
                                              {
                                                bin: null,
                                                installments: [
                                                  {
                                                    count: 1,
                                                    hasInterestRate: false,
                                                    interestRate: 0,
                                                    sellerMerchantInstallments: [
                                                      {
                                                        count: 1,
                                                        hasInterestRate: false,
                                                        id: 'MERCH',
                                                        interestRate: 0,
                                                        total: 4200,
                                                        value: 4200,
                                                      },
                                                    ],
                                                    total: 4200,
                                                    value: 4200,
                                                  },
                                                  {
                                                    count: 2,
                                                    hasInterestRate: false,
                                                    interestRate: 0,
                                                    sellerMerchantInstallments: [
                                                      {
                                                        count: 2,
                                                        hasInterestRate: false,
                                                        id: 'MERCH',
                                                        interestRate: 0,
                                                        total: 4200,
                                                        value: 2100,
                                                      },
                                                    ],
                                                    total: 4200,
                                                    value: 2100,
                                                  },
                                                  {
                                                    count: 3,
                                                    hasInterestRate: false,
                                                    interestRate: 0,
                                                    sellerMerchantInstallments: [
                                                      {
                                                        count: 3,
                                                        hasInterestRate: false,
                                                        id: 'MERCH',
                                                        interestRate: 0,
                                                        total: 4200,
                                                        value: 1400,
                                                      },
                                                    ],
                                                    total: 4200,
                                                    value: 1400,
                                                  },
                                                  {
                                                    count: 4,
                                                    hasInterestRate: false,
                                                    interestRate: 0,
                                                    sellerMerchantInstallments: [
                                                      {
                                                        count: 4,
                                                        hasInterestRate: false,
                                                        id: 'MERCH',
                                                        interestRate: 0,
                                                        total: 4200,
                                                        value: 1050,
                                                      },
                                                    ],
                                                    total: 4200,
                                                    value: 1050,
                                                  },
                                                ],
                                                paymentGroupName: 'creditCardPaymentGroup',
                                                paymentName: 'Visa',
                                                paymentSystem: '2',
                                                value: 4200,
                                              },
                                            ],
                                          }),
                                        ),
                                      ),
                                      v.description('installment options.'),
                                      v.metadata({
                                        examples: [
                                          [
                                            {
                                              bin: null,
                                              installments: [
                                                {
                                                  count: 1,
                                                  hasInterestRate: false,
                                                  interestRate: 0,
                                                  sellerMerchantInstallments: [
                                                    {
                                                      count: 1,
                                                      hasInterestRate: false,
                                                      id: 'MERCH',
                                                      interestRate: 0,
                                                      total: 4200,
                                                      value: 4200,
                                                    },
                                                  ],
                                                  total: 4200,
                                                  value: 4200,
                                                },
                                                {
                                                  count: 2,
                                                  hasInterestRate: false,
                                                  interestRate: 0,
                                                  sellerMerchantInstallments: [
                                                    {
                                                      count: 2,
                                                      hasInterestRate: false,
                                                      id: 'MERCH',
                                                      interestRate: 0,
                                                      total: 4200,
                                                      value: 2100,
                                                    },
                                                  ],
                                                  total: 4200,
                                                  value: 2100,
                                                },
                                                {
                                                  count: 3,
                                                  hasInterestRate: false,
                                                  interestRate: 0,
                                                  sellerMerchantInstallments: [
                                                    {
                                                      count: 3,
                                                      hasInterestRate: false,
                                                      id: 'MERCH',
                                                      interestRate: 0,
                                                      total: 4200,
                                                      value: 1400,
                                                    },
                                                  ],
                                                  total: 4200,
                                                  value: 1400,
                                                },
                                                {
                                                  count: 4,
                                                  hasInterestRate: false,
                                                  interestRate: 0,
                                                  sellerMerchantInstallments: [
                                                    {
                                                      count: 4,
                                                      hasInterestRate: false,
                                                      id: 'MERCH',
                                                      interestRate: 0,
                                                      total: 4200,
                                                      value: 1050,
                                                    },
                                                  ],
                                                  total: 4200,
                                                  value: 1050,
                                                },
                                              ],
                                              paymentGroupName: 'creditCardPaymentGroup',
                                              paymentName: 'Visa',
                                              paymentSystem: '2',
                                              value: 4200,
                                            },
                                            {
                                              bin: null,
                                              installments: [
                                                {
                                                  count: 1,
                                                  hasInterestRate: false,
                                                  interestRate: 0,
                                                  sellerMerchantInstallments: [
                                                    {
                                                      count: 1,
                                                      hasInterestRate: false,
                                                      id: 'MERCH',
                                                      interestRate: 0,
                                                      total: 4200,
                                                      value: 4200,
                                                    },
                                                  ],
                                                  total: 4200,
                                                  value: 4200,
                                                },
                                              ],
                                              paymentGroupName: 'promissoryPaymentGroup',
                                              paymentName: 'Promissory',
                                              paymentSystem: '17',
                                              value: 4200,
                                            },
                                          ],
                                        ],
                                      }),
                                    ),
                                    paymentSystems: v.pipe(
                                      v.array(
                                        v.pipe(
                                          v.object({
                                            availablePayments: v.pipe(
                                              v.nullable(v.string()),
                                              v.description('Available payments.'),
                                              v.metadata({ examples: [''] }),
                                            ),
                                            description: v.pipe(
                                              v.nullable(v.string()),
                                              v.description('Description.'),
                                              v.metadata({ examples: [''] }),
                                            ),
                                            dueDate: v.pipe(
                                              v.string(),
                                              v.description('Due date.'),
                                              v.metadata({
                                                examples: ['2021-07-01T18:43:00.0264384Z'],
                                              }),
                                            ),
                                            groupName: v.pipe(
                                              v.string(),
                                              v.description('Group name.'),
                                              v.metadata({ examples: ['promissoryPaymentGroup'] }),
                                            ),
                                            id: v.pipe(
                                              v.pipe(v.number(), v.integer()),
                                              v.description('ID.'),
                                              v.metadata({ examples: [17] }),
                                            ),
                                            isCustom: v.pipe(
                                              v.boolean(),
                                              v.description('If is custom or not.'),
                                              v.metadata({ examples: [false] }),
                                            ),
                                            name: v.pipe(
                                              v.string(),
                                              v.description('Name.'),
                                              v.metadata({ examples: ['Promissory'] }),
                                            ),
                                            requiresAuthentication: v.pipe(
                                              v.boolean(),
                                              v.description('If requires authentication.'),
                                              v.metadata({ examples: [false] }),
                                            ),
                                            requiresDocument: v.pipe(
                                              v.boolean(),
                                              v.description('If requires document or not.'),
                                              v.metadata({ examples: [false] }),
                                            ),
                                            stringId: v.pipe(
                                              v.string(),
                                              v.description('String ID.'),
                                              v.metadata({ examples: ['17'] }),
                                            ),
                                            template: v.pipe(
                                              v.string(),
                                              v.description('Template.'),
                                              v.metadata({
                                                examples: ['promissoryPaymentGroup-template'],
                                              }),
                                            ),
                                            validator: v.pipe(
                                              v.nullable(v.string()),
                                              v.description('Validator.'),
                                              v.metadata({ examples: [''] }),
                                            ),
                                          }),
                                          v.metadata({
                                            examples: [
                                              {
                                                availablePayments: null,
                                                description: null,
                                                dueDate: '2021-07-01T18:43:00.0264384Z',
                                                groupName: 'promissoryPaymentGroup',
                                                id: 17,
                                                isCustom: false,
                                                name: 'Promissory',
                                                requiresAuthentication: false,
                                                requiresDocument: false,
                                                stringId: '17',
                                                template: 'promissoryPaymentGroup-template',
                                                validator: null,
                                              },
                                            ],
                                          }),
                                        ),
                                      ),
                                      v.description('Payment systems.'),
                                      v.metadata({
                                        examples: [
                                          [
                                            {
                                              availablePayments: null,
                                              description: null,
                                              dueDate: '2021-07-01T18:43:00.0264384Z',
                                              groupName: 'promissoryPaymentGroup',
                                              id: 17,
                                              isCustom: false,
                                              name: 'Promissory',
                                              requiresAuthentication: false,
                                              requiresDocument: false,
                                              stringId: '17',
                                              template: 'promissoryPaymentGroup-template',
                                              validator: null,
                                            },
                                            {
                                              availablePayments: null,
                                              description: null,
                                              dueDate: '2021-07-01T18:43:00.0264384Z',
                                              groupName: 'creditCardPaymentGroup',
                                              id: 2,
                                              isCustom: false,
                                              name: 'Visa',
                                              requiresAuthentication: false,
                                              requiresDocument: false,
                                              stringId: '2',
                                              template: 'creditCardPaymentGroup-template',
                                              validator: null,
                                            },
                                          ],
                                        ],
                                      }),
                                    ),
                                    payments: v.pipe(
                                      v.array(v.any()),
                                      v.description('Payments.'),
                                      v.metadata({ examples: [[]] }),
                                    ),
                                  }),
                                  v.description('Payment options.'),
                                  v.metadata({
                                    examples: [
                                      {
                                        availableAccounts: [],
                                        availableTokens: [],
                                        giftCardMessages: [],
                                        giftCards: [],
                                        installmentOptions: [
                                          {
                                            bin: null,
                                            installments: [
                                              {
                                                count: 1,
                                                hasInterestRate: false,
                                                interestRate: 0,
                                                sellerMerchantInstallments: [
                                                  {
                                                    count: 1,
                                                    hasInterestRate: false,
                                                    id: 'MERCH',
                                                    interestRate: 0,
                                                    total: 4200,
                                                    value: 4200,
                                                  },
                                                ],
                                                total: 4200,
                                                value: 4200,
                                              },
                                              {
                                                count: 2,
                                                hasInterestRate: false,
                                                interestRate: 0,
                                                sellerMerchantInstallments: [
                                                  {
                                                    count: 2,
                                                    hasInterestRate: false,
                                                    id: 'MERCH',
                                                    interestRate: 0,
                                                    total: 4200,
                                                    value: 2100,
                                                  },
                                                ],
                                                total: 4200,
                                                value: 2100,
                                              },
                                              {
                                                count: 3,
                                                hasInterestRate: false,
                                                interestRate: 0,
                                                sellerMerchantInstallments: [
                                                  {
                                                    count: 3,
                                                    hasInterestRate: false,
                                                    id: 'MERCH',
                                                    interestRate: 0,
                                                    total: 4200,
                                                    value: 1400,
                                                  },
                                                ],
                                                total: 4200,
                                                value: 1400,
                                              },
                                              {
                                                count: 4,
                                                hasInterestRate: false,
                                                interestRate: 0,
                                                sellerMerchantInstallments: [
                                                  {
                                                    count: 4,
                                                    hasInterestRate: false,
                                                    id: 'MERCH',
                                                    interestRate: 0,
                                                    total: 4200,
                                                    value: 1050,
                                                  },
                                                ],
                                                total: 4200,
                                                value: 1050,
                                              },
                                            ],
                                            paymentGroupName: 'creditCardPaymentGroup',
                                            paymentName: 'Visa',
                                            paymentSystem: '2',
                                            value: 4200,
                                          },
                                          {
                                            bin: null,
                                            installments: [
                                              {
                                                count: 1,
                                                hasInterestRate: false,
                                                interestRate: 0,
                                                sellerMerchantInstallments: [
                                                  {
                                                    count: 1,
                                                    hasInterestRate: false,
                                                    id: 'MERCH',
                                                    interestRate: 0,
                                                    total: 4200,
                                                    value: 4200,
                                                  },
                                                ],
                                                total: 4200,
                                                value: 4200,
                                              },
                                            ],
                                            paymentGroupName: 'promissoryPaymentGroup',
                                            paymentName: 'Promissory',
                                            paymentSystem: '17',
                                            value: 4200,
                                          },
                                        ],
                                        paymentSystems: [
                                          {
                                            availablePayments: null,
                                            description: null,
                                            dueDate: '2021-07-01T18:43:00.0264384Z',
                                            groupName: 'promissoryPaymentGroup',
                                            id: 17,
                                            isCustom: false,
                                            name: 'Promissory',
                                            requiresAuthentication: false,
                                            requiresDocument: false,
                                            stringId: '17',
                                            template: 'promissoryPaymentGroup-template',
                                            validator: null,
                                          },
                                          {
                                            availablePayments: null,
                                            description: null,
                                            dueDate: '2021-07-01T18:43:00.0264384Z',
                                            groupName: 'creditCardPaymentGroup',
                                            id: 2,
                                            isCustom: false,
                                            name: 'Visa',
                                            requiresAuthentication: false,
                                            requiresDocument: false,
                                            stringId: '2',
                                            template: 'creditCardPaymentGroup-template',
                                            validator: null,
                                          },
                                        ],
                                        payments: [],
                                      },
                                    ],
                                  }),
                                ),
                                Price: v.pipe(
                                  v.number(),
                                  v.description('Price of the product.'),
                                  v.metadata({ examples: [42] }),
                                ),
                                PriceValidUntil: v.pipe(
                                  v.string(),
                                  v.description('Price of the product valid until a certain date.'),
                                  v.metadata({ examples: ['4000-01-01T03:00:00Z'] }),
                                ),
                                PriceWithoutDiscount: v.pipe(
                                  v.number(),
                                  v.description('Price of the product without discount.'),
                                  v.metadata({ examples: [42] }),
                                ),
                                RewardValue: v.pipe(
                                  v.number(),
                                  v.description('Reward value of the product.'),
                                  v.metadata({ examples: [0] }),
                                ),
                                SaleChannel: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Trade policy which the product is contained.'),
                                  v.metadata({ examples: [0] }),
                                ),
                                Tax: v.pipe(
                                  v.number(),
                                  v.description('Tax of the product.'),
                                  v.metadata({ examples: [0] }),
                                ),
                                Teasers: v.pipe(
                                  v.array(v.any()),
                                  v.description('Teasers.'),
                                  v.metadata({ examples: [[]] }),
                                ),
                              }),
                              v.description('AKA Commertial Condition.'),
                              v.metadata({
                                examples: [
                                  {
                                    AvailableQuantity: 16,
                                    BuyTogether: [],
                                    CacheVersionUsedToCallCheckout:
                                      '95EF7E5476DF276E679167A399FE3103_',
                                    DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                                    DeliverySlaSamplesPerRegion: {
                                      '0': { DeliverySlaPerTypes: [], Region: null },
                                    },
                                    DiscountHighLight: [],
                                    GetInfoErrorMessage: null,
                                    GiftSkuIds: [],
                                    Installments: [
                                      {
                                        InterestRate: 0,
                                        Name: 'Visa à vista',
                                        NumberOfInstallments: 1,
                                        PaymentSystemGroupName: 'creditCardPaymentGroup',
                                        PaymentSystemName: 'Visa',
                                        TotalValuePlusInterestRate: 42,
                                        Value: 42,
                                      },
                                      {
                                        InterestRate: 0,
                                        Name: 'Visa 2 vezes sem juros',
                                        NumberOfInstallments: 2,
                                        PaymentSystemGroupName: 'creditCardPaymentGroup',
                                        PaymentSystemName: 'Visa',
                                        TotalValuePlusInterestRate: 42,
                                        Value: 21,
                                      },
                                      {
                                        InterestRate: 0,
                                        Name: 'Visa 3 vezes sem juros',
                                        NumberOfInstallments: 3,
                                        PaymentSystemGroupName: 'creditCardPaymentGroup',
                                        PaymentSystemName: 'Visa',
                                        TotalValuePlusInterestRate: 42,
                                        Value: 14,
                                      },
                                      {
                                        InterestRate: 0,
                                        Name: 'Visa 4 vezes sem juros',
                                        NumberOfInstallments: 4,
                                        PaymentSystemGroupName: 'creditCardPaymentGroup',
                                        PaymentSystemName: 'Visa',
                                        TotalValuePlusInterestRate: 42,
                                        Value: 10.5,
                                      },
                                      {
                                        InterestRate: 0,
                                        Name: 'Promissory à vista',
                                        NumberOfInstallments: 1,
                                        PaymentSystemGroupName: 'promissoryPaymentGroup',
                                        PaymentSystemName: 'Promissory',
                                        TotalValuePlusInterestRate: 42,
                                        Value: 42,
                                      },
                                    ],
                                    IsAvailable: true,
                                    ItemMetadataAttachment: [],
                                    ListPrice: 42,
                                    PaymentOptions: {
                                      availableAccounts: [],
                                      availableTokens: [],
                                      giftCardMessages: [],
                                      giftCards: [],
                                      installmentOptions: [
                                        {
                                          bin: null,
                                          installments: [
                                            {
                                              count: 1,
                                              hasInterestRate: false,
                                              interestRate: 0,
                                              sellerMerchantInstallments: [
                                                {
                                                  count: 1,
                                                  hasInterestRate: false,
                                                  id: 'MERCH',
                                                  interestRate: 0,
                                                  total: 4200,
                                                  value: 4200,
                                                },
                                              ],
                                              total: 4200,
                                              value: 4200,
                                            },
                                            {
                                              count: 2,
                                              hasInterestRate: false,
                                              interestRate: 0,
                                              sellerMerchantInstallments: [
                                                {
                                                  count: 2,
                                                  hasInterestRate: false,
                                                  id: 'MERCH',
                                                  interestRate: 0,
                                                  total: 4200,
                                                  value: 2100,
                                                },
                                              ],
                                              total: 4200,
                                              value: 2100,
                                            },
                                            {
                                              count: 3,
                                              hasInterestRate: false,
                                              interestRate: 0,
                                              sellerMerchantInstallments: [
                                                {
                                                  count: 3,
                                                  hasInterestRate: false,
                                                  id: 'MERCH',
                                                  interestRate: 0,
                                                  total: 4200,
                                                  value: 1400,
                                                },
                                              ],
                                              total: 4200,
                                              value: 1400,
                                            },
                                            {
                                              count: 4,
                                              hasInterestRate: false,
                                              interestRate: 0,
                                              sellerMerchantInstallments: [
                                                {
                                                  count: 4,
                                                  hasInterestRate: false,
                                                  id: 'MERCH',
                                                  interestRate: 0,
                                                  total: 4200,
                                                  value: 1050,
                                                },
                                              ],
                                              total: 4200,
                                              value: 1050,
                                            },
                                          ],
                                          paymentGroupName: 'creditCardPaymentGroup',
                                          paymentName: 'Visa',
                                          paymentSystem: '2',
                                          value: 4200,
                                        },
                                        {
                                          bin: null,
                                          installments: [
                                            {
                                              count: 1,
                                              hasInterestRate: false,
                                              interestRate: 0,
                                              sellerMerchantInstallments: [
                                                {
                                                  count: 1,
                                                  hasInterestRate: false,
                                                  id: 'MERCH',
                                                  interestRate: 0,
                                                  total: 4200,
                                                  value: 4200,
                                                },
                                              ],
                                              total: 4200,
                                              value: 4200,
                                            },
                                          ],
                                          paymentGroupName: 'promissoryPaymentGroup',
                                          paymentName: 'Promissory',
                                          paymentSystem: '17',
                                          value: 4200,
                                        },
                                      ],
                                      paymentSystems: [
                                        {
                                          availablePayments: null,
                                          description: null,
                                          dueDate: '2021-07-01T18:43:00.0264384Z',
                                          groupName: 'promissoryPaymentGroup',
                                          id: 17,
                                          isCustom: false,
                                          name: 'Promissory',
                                          requiresAuthentication: false,
                                          requiresDocument: false,
                                          stringId: '17',
                                          template: 'promissoryPaymentGroup-template',
                                          validator: null,
                                        },
                                        {
                                          availablePayments: null,
                                          description: null,
                                          dueDate: '2021-07-01T18:43:00.0264384Z',
                                          groupName: 'creditCardPaymentGroup',
                                          id: 2,
                                          isCustom: false,
                                          name: 'Visa',
                                          requiresAuthentication: false,
                                          requiresDocument: false,
                                          stringId: '2',
                                          template: 'creditCardPaymentGroup-template',
                                          validator: null,
                                        },
                                      ],
                                      payments: [],
                                    },
                                    Price: 42,
                                    PriceValidUntil: '4000-01-01T03:00:00Z',
                                    PriceWithoutDiscount: 42,
                                    RewardValue: 0,
                                    SaleChannel: 0,
                                    Tax: 0,
                                    Teasers: [],
                                  },
                                ],
                              }),
                            ),
                            sellerDefault: v.pipe(
                              v.boolean(),
                              v.description('If the seller is default or not.'),
                              v.metadata({ examples: [true] }),
                            ),
                            sellerId: v.pipe(
                              v.string(),
                              v.description('SKU seller ID.'),
                              v.metadata({ examples: ['1'] }),
                            ),
                            sellerName: v.pipe(
                              v.string(),
                              v.description('SKU seller name.'),
                              v.metadata({
                                examples: ['COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE'],
                              }),
                            ),
                          }),
                          v.metadata({
                            examples: [
                              {
                                addToCartLink:
                                  'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                                commertialOffer: {
                                  AvailableQuantity: 16,
                                  BuyTogether: [],
                                  CacheVersionUsedToCallCheckout:
                                    '95EF7E5476DF276E679167A399FE3103_',
                                  DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                                  DeliverySlaSamplesPerRegion: {
                                    '0': { DeliverySlaPerTypes: [], Region: null },
                                  },
                                  DiscountHighLight: [],
                                  GetInfoErrorMessage: null,
                                  GiftSkuIds: [],
                                  Installments: [
                                    {
                                      InterestRate: 0,
                                      Name: 'Visa à vista',
                                      NumberOfInstallments: 1,
                                      PaymentSystemGroupName: 'creditCardPaymentGroup',
                                      PaymentSystemName: 'Visa',
                                      TotalValuePlusInterestRate: 42,
                                      Value: 42,
                                    },
                                    {
                                      InterestRate: 0,
                                      Name: 'Visa 2 vezes sem juros',
                                      NumberOfInstallments: 2,
                                      PaymentSystemGroupName: 'creditCardPaymentGroup',
                                      PaymentSystemName: 'Visa',
                                      TotalValuePlusInterestRate: 42,
                                      Value: 21,
                                    },
                                    {
                                      InterestRate: 0,
                                      Name: 'Visa 3 vezes sem juros',
                                      NumberOfInstallments: 3,
                                      PaymentSystemGroupName: 'creditCardPaymentGroup',
                                      PaymentSystemName: 'Visa',
                                      TotalValuePlusInterestRate: 42,
                                      Value: 14,
                                    },
                                    {
                                      InterestRate: 0,
                                      Name: 'Visa 4 vezes sem juros',
                                      NumberOfInstallments: 4,
                                      PaymentSystemGroupName: 'creditCardPaymentGroup',
                                      PaymentSystemName: 'Visa',
                                      TotalValuePlusInterestRate: 42,
                                      Value: 10.5,
                                    },
                                    {
                                      InterestRate: 0,
                                      Name: 'Promissory à vista',
                                      NumberOfInstallments: 1,
                                      PaymentSystemGroupName: 'promissoryPaymentGroup',
                                      PaymentSystemName: 'Promissory',
                                      TotalValuePlusInterestRate: 42,
                                      Value: 42,
                                    },
                                  ],
                                  IsAvailable: true,
                                  ItemMetadataAttachment: [],
                                  ListPrice: 42,
                                  PaymentOptions: {
                                    availableAccounts: [],
                                    availableTokens: [],
                                    giftCardMessages: [],
                                    giftCards: [],
                                    installmentOptions: [
                                      {
                                        bin: null,
                                        installments: [
                                          {
                                            count: 1,
                                            hasInterestRate: false,
                                            interestRate: 0,
                                            sellerMerchantInstallments: [
                                              {
                                                count: 1,
                                                hasInterestRate: false,
                                                id: 'MERCH',
                                                interestRate: 0,
                                                total: 4200,
                                                value: 4200,
                                              },
                                            ],
                                            total: 4200,
                                            value: 4200,
                                          },
                                          {
                                            count: 2,
                                            hasInterestRate: false,
                                            interestRate: 0,
                                            sellerMerchantInstallments: [
                                              {
                                                count: 2,
                                                hasInterestRate: false,
                                                id: 'MERCH',
                                                interestRate: 0,
                                                total: 4200,
                                                value: 2100,
                                              },
                                            ],
                                            total: 4200,
                                            value: 2100,
                                          },
                                          {
                                            count: 3,
                                            hasInterestRate: false,
                                            interestRate: 0,
                                            sellerMerchantInstallments: [
                                              {
                                                count: 3,
                                                hasInterestRate: false,
                                                id: 'MERCH',
                                                interestRate: 0,
                                                total: 4200,
                                                value: 1400,
                                              },
                                            ],
                                            total: 4200,
                                            value: 1400,
                                          },
                                          {
                                            count: 4,
                                            hasInterestRate: false,
                                            interestRate: 0,
                                            sellerMerchantInstallments: [
                                              {
                                                count: 4,
                                                hasInterestRate: false,
                                                id: 'MERCH',
                                                interestRate: 0,
                                                total: 4200,
                                                value: 1050,
                                              },
                                            ],
                                            total: 4200,
                                            value: 1050,
                                          },
                                        ],
                                        paymentGroupName: 'creditCardPaymentGroup',
                                        paymentName: 'Visa',
                                        paymentSystem: '2',
                                        value: 4200,
                                      },
                                      {
                                        bin: null,
                                        installments: [
                                          {
                                            count: 1,
                                            hasInterestRate: false,
                                            interestRate: 0,
                                            sellerMerchantInstallments: [
                                              {
                                                count: 1,
                                                hasInterestRate: false,
                                                id: 'MERCH',
                                                interestRate: 0,
                                                total: 4200,
                                                value: 4200,
                                              },
                                            ],
                                            total: 4200,
                                            value: 4200,
                                          },
                                        ],
                                        paymentGroupName: 'promissoryPaymentGroup',
                                        paymentName: 'Promissory',
                                        paymentSystem: '17',
                                        value: 4200,
                                      },
                                    ],
                                    paymentSystems: [
                                      {
                                        availablePayments: null,
                                        description: null,
                                        dueDate: '2021-07-01T18:43:00.0264384Z',
                                        groupName: 'promissoryPaymentGroup',
                                        id: 17,
                                        isCustom: false,
                                        name: 'Promissory',
                                        requiresAuthentication: false,
                                        requiresDocument: false,
                                        stringId: '17',
                                        template: 'promissoryPaymentGroup-template',
                                        validator: null,
                                      },
                                      {
                                        availablePayments: null,
                                        description: null,
                                        dueDate: '2021-07-01T18:43:00.0264384Z',
                                        groupName: 'creditCardPaymentGroup',
                                        id: 2,
                                        isCustom: false,
                                        name: 'Visa',
                                        requiresAuthentication: false,
                                        requiresDocument: false,
                                        stringId: '2',
                                        template: 'creditCardPaymentGroup-template',
                                        validator: null,
                                      },
                                    ],
                                    payments: [],
                                  },
                                  Price: 42,
                                  PriceValidUntil: '4000-01-01T03:00:00Z',
                                  PriceWithoutDiscount: 42,
                                  RewardValue: 0,
                                  SaleChannel: 0,
                                  Tax: 0,
                                  Teasers: [],
                                },
                                sellerDefault: true,
                                sellerId: '1',
                                sellerName: 'COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE',
                              },
                            ],
                          }),
                        ),
                      ),
                      v.description('Array of SKU sellers.'),
                      v.metadata({
                        examples: [
                          [
                            {
                              addToCartLink:
                                'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                              commertialOffer: {
                                AvailableQuantity: 16,
                                BuyTogether: [],
                                CacheVersionUsedToCallCheckout: '95EF7E5476DF276E679167A399FE3103_',
                                DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                                DeliverySlaSamplesPerRegion: {
                                  '0': { DeliverySlaPerTypes: [], Region: null },
                                },
                                DiscountHighLight: [],
                                GetInfoErrorMessage: null,
                                GiftSkuIds: [],
                                Installments: [
                                  {
                                    InterestRate: 0,
                                    Name: 'Visa à vista',
                                    NumberOfInstallments: 1,
                                    PaymentSystemGroupName: 'creditCardPaymentGroup',
                                    PaymentSystemName: 'Visa',
                                    TotalValuePlusInterestRate: 42,
                                    Value: 42,
                                  },
                                  {
                                    InterestRate: 0,
                                    Name: 'Visa 2 vezes sem juros',
                                    NumberOfInstallments: 2,
                                    PaymentSystemGroupName: 'creditCardPaymentGroup',
                                    PaymentSystemName: 'Visa',
                                    TotalValuePlusInterestRate: 42,
                                    Value: 21,
                                  },
                                  {
                                    InterestRate: 0,
                                    Name: 'Visa 3 vezes sem juros',
                                    NumberOfInstallments: 3,
                                    PaymentSystemGroupName: 'creditCardPaymentGroup',
                                    PaymentSystemName: 'Visa',
                                    TotalValuePlusInterestRate: 42,
                                    Value: 14,
                                  },
                                  {
                                    InterestRate: 0,
                                    Name: 'Visa 4 vezes sem juros',
                                    NumberOfInstallments: 4,
                                    PaymentSystemGroupName: 'creditCardPaymentGroup',
                                    PaymentSystemName: 'Visa',
                                    TotalValuePlusInterestRate: 42,
                                    Value: 10.5,
                                  },
                                  {
                                    InterestRate: 0,
                                    Name: 'Promissory à vista',
                                    NumberOfInstallments: 1,
                                    PaymentSystemGroupName: 'promissoryPaymentGroup',
                                    PaymentSystemName: 'Promissory',
                                    TotalValuePlusInterestRate: 42,
                                    Value: 42,
                                  },
                                ],
                                IsAvailable: true,
                                ItemMetadataAttachment: [],
                                ListPrice: 42,
                                PaymentOptions: {
                                  availableAccounts: [],
                                  availableTokens: [],
                                  giftCardMessages: [],
                                  giftCards: [],
                                  installmentOptions: [
                                    {
                                      bin: null,
                                      installments: [
                                        {
                                          count: 1,
                                          hasInterestRate: false,
                                          interestRate: 0,
                                          sellerMerchantInstallments: [
                                            {
                                              count: 1,
                                              hasInterestRate: false,
                                              id: 'MERCH',
                                              interestRate: 0,
                                              total: 4200,
                                              value: 4200,
                                            },
                                          ],
                                          total: 4200,
                                          value: 4200,
                                        },
                                        {
                                          count: 2,
                                          hasInterestRate: false,
                                          interestRate: 0,
                                          sellerMerchantInstallments: [
                                            {
                                              count: 2,
                                              hasInterestRate: false,
                                              id: 'MERCH',
                                              interestRate: 0,
                                              total: 4200,
                                              value: 2100,
                                            },
                                          ],
                                          total: 4200,
                                          value: 2100,
                                        },
                                        {
                                          count: 3,
                                          hasInterestRate: false,
                                          interestRate: 0,
                                          sellerMerchantInstallments: [
                                            {
                                              count: 3,
                                              hasInterestRate: false,
                                              id: 'MERCH',
                                              interestRate: 0,
                                              total: 4200,
                                              value: 1400,
                                            },
                                          ],
                                          total: 4200,
                                          value: 1400,
                                        },
                                        {
                                          count: 4,
                                          hasInterestRate: false,
                                          interestRate: 0,
                                          sellerMerchantInstallments: [
                                            {
                                              count: 4,
                                              hasInterestRate: false,
                                              id: 'MERCH',
                                              interestRate: 0,
                                              total: 4200,
                                              value: 1050,
                                            },
                                          ],
                                          total: 4200,
                                          value: 1050,
                                        },
                                      ],
                                      paymentGroupName: 'creditCardPaymentGroup',
                                      paymentName: 'Visa',
                                      paymentSystem: '2',
                                      value: 4200,
                                    },
                                    {
                                      bin: null,
                                      installments: [
                                        {
                                          count: 1,
                                          hasInterestRate: false,
                                          interestRate: 0,
                                          sellerMerchantInstallments: [
                                            {
                                              count: 1,
                                              hasInterestRate: false,
                                              id: 'MERCH',
                                              interestRate: 0,
                                              total: 4200,
                                              value: 4200,
                                            },
                                          ],
                                          total: 4200,
                                          value: 4200,
                                        },
                                      ],
                                      paymentGroupName: 'promissoryPaymentGroup',
                                      paymentName: 'Promissory',
                                      paymentSystem: '17',
                                      value: 4200,
                                    },
                                  ],
                                  paymentSystems: [
                                    {
                                      availablePayments: null,
                                      description: null,
                                      dueDate: '2021-07-01T18:43:00.0264384Z',
                                      groupName: 'promissoryPaymentGroup',
                                      id: 17,
                                      isCustom: false,
                                      name: 'Promissory',
                                      requiresAuthentication: false,
                                      requiresDocument: false,
                                      stringId: '17',
                                      template: 'promissoryPaymentGroup-template',
                                      validator: null,
                                    },
                                    {
                                      availablePayments: null,
                                      description: null,
                                      dueDate: '2021-07-01T18:43:00.0264384Z',
                                      groupName: 'creditCardPaymentGroup',
                                      id: 2,
                                      isCustom: false,
                                      name: 'Visa',
                                      requiresAuthentication: false,
                                      requiresDocument: false,
                                      stringId: '2',
                                      template: 'creditCardPaymentGroup-template',
                                      validator: null,
                                    },
                                  ],
                                  payments: [],
                                },
                                Price: 42,
                                PriceValidUntil: '4000-01-01T03:00:00Z',
                                PriceWithoutDiscount: 42,
                                RewardValue: 0,
                                SaleChannel: 0,
                                Tax: 0,
                                Teasers: [],
                              },
                              sellerDefault: true,
                              sellerId: '1',
                              sellerName: 'COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE',
                            },
                          ],
                        ],
                      }),
                    ),
                    unitMultiplier: v.pipe(
                      v.number(),
                      v.description(
                        'numerical unit that multiplies the selected quantity of the product when it is inserted in the cart.',
                      ),
                      v.metadata({ examples: [1] }),
                    ),
                  }),
                  v.metadata({
                    examples: [
                      {
                        Videos: [],
                        complementName: '',
                        ean: '',
                        estimatedDateArrival: null,
                        images: [
                          {
                            imageId: '155489',
                            imageLabel: '',
                            imageLastModified: '2020-10-07T12:49:27.5800000Z',
                            imageTag:
                              '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                            imageText: 'hoegaarden-kit',
                            imageUrl:
                              'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                          },
                        ],
                        isKit: true,
                        itemId: '310118469',
                        kitItems: [{ amount: 6, itemId: '310118466' }],
                        measurementUnit: 'un',
                        modalType: null,
                        name: 'Kit com 6',
                        nameComplete: 'Kit de Hoegaarden Kit com 6',
                        referenceId: [{ Key: 'RefId', Value: '000806' }],
                        sellers: [
                          {
                            addToCartLink:
                              'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                            commertialOffer: {
                              AvailableQuantity: 16,
                              BuyTogether: [],
                              CacheVersionUsedToCallCheckout: '95EF7E5476DF276E679167A399FE3103_',
                              DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                              DeliverySlaSamplesPerRegion: {
                                '0': { DeliverySlaPerTypes: [], Region: null },
                              },
                              DiscountHighLight: [],
                              GetInfoErrorMessage: null,
                              GiftSkuIds: [],
                              Installments: [
                                {
                                  InterestRate: 0,
                                  Name: 'Visa à vista',
                                  NumberOfInstallments: 1,
                                  PaymentSystemGroupName: 'creditCardPaymentGroup',
                                  PaymentSystemName: 'Visa',
                                  TotalValuePlusInterestRate: 42,
                                  Value: 42,
                                },
                                {
                                  InterestRate: 0,
                                  Name: 'Visa 2 vezes sem juros',
                                  NumberOfInstallments: 2,
                                  PaymentSystemGroupName: 'creditCardPaymentGroup',
                                  PaymentSystemName: 'Visa',
                                  TotalValuePlusInterestRate: 42,
                                  Value: 21,
                                },
                                {
                                  InterestRate: 0,
                                  Name: 'Visa 3 vezes sem juros',
                                  NumberOfInstallments: 3,
                                  PaymentSystemGroupName: 'creditCardPaymentGroup',
                                  PaymentSystemName: 'Visa',
                                  TotalValuePlusInterestRate: 42,
                                  Value: 14,
                                },
                                {
                                  InterestRate: 0,
                                  Name: 'Visa 4 vezes sem juros',
                                  NumberOfInstallments: 4,
                                  PaymentSystemGroupName: 'creditCardPaymentGroup',
                                  PaymentSystemName: 'Visa',
                                  TotalValuePlusInterestRate: 42,
                                  Value: 10.5,
                                },
                                {
                                  InterestRate: 0,
                                  Name: 'Promissory à vista',
                                  NumberOfInstallments: 1,
                                  PaymentSystemGroupName: 'promissoryPaymentGroup',
                                  PaymentSystemName: 'Promissory',
                                  TotalValuePlusInterestRate: 42,
                                  Value: 42,
                                },
                              ],
                              IsAvailable: true,
                              ItemMetadataAttachment: [],
                              ListPrice: 42,
                              PaymentOptions: {
                                availableAccounts: [],
                                availableTokens: [],
                                giftCardMessages: [],
                                giftCards: [],
                                installmentOptions: [
                                  {
                                    bin: null,
                                    installments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        interestRate: 0,
                                        sellerMerchantInstallments: [
                                          {
                                            count: 1,
                                            hasInterestRate: false,
                                            id: 'MERCH',
                                            interestRate: 0,
                                            total: 4200,
                                            value: 4200,
                                          },
                                        ],
                                        total: 4200,
                                        value: 4200,
                                      },
                                      {
                                        count: 2,
                                        hasInterestRate: false,
                                        interestRate: 0,
                                        sellerMerchantInstallments: [
                                          {
                                            count: 2,
                                            hasInterestRate: false,
                                            id: 'MERCH',
                                            interestRate: 0,
                                            total: 4200,
                                            value: 2100,
                                          },
                                        ],
                                        total: 4200,
                                        value: 2100,
                                      },
                                      {
                                        count: 3,
                                        hasInterestRate: false,
                                        interestRate: 0,
                                        sellerMerchantInstallments: [
                                          {
                                            count: 3,
                                            hasInterestRate: false,
                                            id: 'MERCH',
                                            interestRate: 0,
                                            total: 4200,
                                            value: 1400,
                                          },
                                        ],
                                        total: 4200,
                                        value: 1400,
                                      },
                                      {
                                        count: 4,
                                        hasInterestRate: false,
                                        interestRate: 0,
                                        sellerMerchantInstallments: [
                                          {
                                            count: 4,
                                            hasInterestRate: false,
                                            id: 'MERCH',
                                            interestRate: 0,
                                            total: 4200,
                                            value: 1050,
                                          },
                                        ],
                                        total: 4200,
                                        value: 1050,
                                      },
                                    ],
                                    paymentGroupName: 'creditCardPaymentGroup',
                                    paymentName: 'Visa',
                                    paymentSystem: '2',
                                    value: 4200,
                                  },
                                  {
                                    bin: null,
                                    installments: [
                                      {
                                        count: 1,
                                        hasInterestRate: false,
                                        interestRate: 0,
                                        sellerMerchantInstallments: [
                                          {
                                            count: 1,
                                            hasInterestRate: false,
                                            id: 'MERCH',
                                            interestRate: 0,
                                            total: 4200,
                                            value: 4200,
                                          },
                                        ],
                                        total: 4200,
                                        value: 4200,
                                      },
                                    ],
                                    paymentGroupName: 'promissoryPaymentGroup',
                                    paymentName: 'Promissory',
                                    paymentSystem: '17',
                                    value: 4200,
                                  },
                                ],
                                paymentSystems: [
                                  {
                                    availablePayments: null,
                                    description: null,
                                    dueDate: '2021-07-01T18:43:00.0264384Z',
                                    groupName: 'promissoryPaymentGroup',
                                    id: 17,
                                    isCustom: false,
                                    name: 'Promissory',
                                    requiresAuthentication: false,
                                    requiresDocument: false,
                                    stringId: '17',
                                    template: 'promissoryPaymentGroup-template',
                                    validator: null,
                                  },
                                  {
                                    availablePayments: null,
                                    description: null,
                                    dueDate: '2021-07-01T18:43:00.0264384Z',
                                    groupName: 'creditCardPaymentGroup',
                                    id: 2,
                                    isCustom: false,
                                    name: 'Visa',
                                    requiresAuthentication: false,
                                    requiresDocument: false,
                                    stringId: '2',
                                    template: 'creditCardPaymentGroup-template',
                                    validator: null,
                                  },
                                ],
                                payments: [],
                              },
                              Price: 42,
                              PriceValidUntil: '4000-01-01T03:00:00Z',
                              PriceWithoutDiscount: 42,
                              RewardValue: 0,
                              SaleChannel: 0,
                              Tax: 0,
                              Teasers: [],
                            },
                            sellerDefault: true,
                            sellerId: '1',
                            sellerName: 'COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE',
                          },
                        ],
                        unitMultiplier: 1,
                      },
                    ],
                  }),
                ),
              ),
              v.description('Array containing the product SKU general information.'),
              v.metadata({
                examples: [
                  [
                    {
                      Videos: [],
                      complementName: '',
                      ean: '',
                      estimatedDateArrival: null,
                      images: [
                        {
                          imageId: '155489',
                          imageLabel: '',
                          imageLastModified: '2020-10-07T12:49:27.5800000Z',
                          imageTag:
                            '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                          imageText: 'hoegaarden-kit',
                          imageUrl:
                            'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                        },
                      ],
                      isKit: true,
                      itemId: '310118469',
                      kitItems: [{ amount: 6, itemId: '310118466' }],
                      measurementUnit: 'un',
                      modalType: null,
                      name: 'Kit com 6',
                      nameComplete: 'Kit de Hoegaarden Kit com 6',
                      referenceId: [{ Key: 'RefId', Value: '000806' }],
                      sellers: [
                        {
                          addToCartLink:
                            'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                          commertialOffer: {
                            AvailableQuantity: 16,
                            BuyTogether: [],
                            CacheVersionUsedToCallCheckout: '95EF7E5476DF276E679167A399FE3103_',
                            DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                            DeliverySlaSamplesPerRegion: {
                              '0': { DeliverySlaPerTypes: [], Region: null },
                            },
                            DiscountHighLight: [],
                            GetInfoErrorMessage: null,
                            GiftSkuIds: [],
                            Installments: [
                              {
                                InterestRate: 0,
                                Name: 'Visa à vista',
                                NumberOfInstallments: 1,
                                PaymentSystemGroupName: 'creditCardPaymentGroup',
                                PaymentSystemName: 'Visa',
                                TotalValuePlusInterestRate: 42,
                                Value: 42,
                              },
                              {
                                InterestRate: 0,
                                Name: 'Visa 2 vezes sem juros',
                                NumberOfInstallments: 2,
                                PaymentSystemGroupName: 'creditCardPaymentGroup',
                                PaymentSystemName: 'Visa',
                                TotalValuePlusInterestRate: 42,
                                Value: 21,
                              },
                              {
                                InterestRate: 0,
                                Name: 'Visa 3 vezes sem juros',
                                NumberOfInstallments: 3,
                                PaymentSystemGroupName: 'creditCardPaymentGroup',
                                PaymentSystemName: 'Visa',
                                TotalValuePlusInterestRate: 42,
                                Value: 14,
                              },
                              {
                                InterestRate: 0,
                                Name: 'Visa 4 vezes sem juros',
                                NumberOfInstallments: 4,
                                PaymentSystemGroupName: 'creditCardPaymentGroup',
                                PaymentSystemName: 'Visa',
                                TotalValuePlusInterestRate: 42,
                                Value: 10.5,
                              },
                              {
                                InterestRate: 0,
                                Name: 'Promissory à vista',
                                NumberOfInstallments: 1,
                                PaymentSystemGroupName: 'promissoryPaymentGroup',
                                PaymentSystemName: 'Promissory',
                                TotalValuePlusInterestRate: 42,
                                Value: 42,
                              },
                            ],
                            IsAvailable: true,
                            ItemMetadataAttachment: [],
                            ListPrice: 42,
                            PaymentOptions: {
                              availableAccounts: [],
                              availableTokens: [],
                              giftCardMessages: [],
                              giftCards: [],
                              installmentOptions: [
                                {
                                  bin: null,
                                  installments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 1,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 4200,
                                        },
                                      ],
                                      total: 4200,
                                      value: 4200,
                                    },
                                    {
                                      count: 2,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 2,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 2100,
                                        },
                                      ],
                                      total: 4200,
                                      value: 2100,
                                    },
                                    {
                                      count: 3,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 3,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 1400,
                                        },
                                      ],
                                      total: 4200,
                                      value: 1400,
                                    },
                                    {
                                      count: 4,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 4,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 1050,
                                        },
                                      ],
                                      total: 4200,
                                      value: 1050,
                                    },
                                  ],
                                  paymentGroupName: 'creditCardPaymentGroup',
                                  paymentName: 'Visa',
                                  paymentSystem: '2',
                                  value: 4200,
                                },
                                {
                                  bin: null,
                                  installments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 1,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 4200,
                                        },
                                      ],
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  paymentGroupName: 'promissoryPaymentGroup',
                                  paymentName: 'Promissory',
                                  paymentSystem: '17',
                                  value: 4200,
                                },
                              ],
                              paymentSystems: [
                                {
                                  availablePayments: null,
                                  description: null,
                                  dueDate: '2021-07-01T18:43:00.0264384Z',
                                  groupName: 'promissoryPaymentGroup',
                                  id: 17,
                                  isCustom: false,
                                  name: 'Promissory',
                                  requiresAuthentication: false,
                                  requiresDocument: false,
                                  stringId: '17',
                                  template: 'promissoryPaymentGroup-template',
                                  validator: null,
                                },
                                {
                                  availablePayments: null,
                                  description: null,
                                  dueDate: '2021-07-01T18:43:00.0264384Z',
                                  groupName: 'creditCardPaymentGroup',
                                  id: 2,
                                  isCustom: false,
                                  name: 'Visa',
                                  requiresAuthentication: false,
                                  requiresDocument: false,
                                  stringId: '2',
                                  template: 'creditCardPaymentGroup-template',
                                  validator: null,
                                },
                              ],
                              payments: [],
                            },
                            Price: 42,
                            PriceValidUntil: '4000-01-01T03:00:00Z',
                            PriceWithoutDiscount: 42,
                            RewardValue: 0,
                            SaleChannel: 0,
                            Tax: 0,
                            Teasers: [],
                          },
                          sellerDefault: true,
                          sellerId: '1',
                          sellerName: 'COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE',
                        },
                      ],
                      unitMultiplier: 1,
                    },
                  ],
                ],
              }),
            ),
            link: v.pipe(
              v.string(),
              v.description('Product URL.'),
              v.metadata({
                examples: ['https://merch.vtexcommercestable.com.br/kit-6-cerveja-hoegaarden/p'],
              }),
            ),
            linkText: v.pipe(
              v.string(),
              v.description('Product URL.'),
              v.metadata({ examples: ['kit-6-cerveja-hoegaarden'] }),
            ),
            metaTagDescription: v.pipe(
              v.string(),
              v.description(
                "Brief description of the category. It's recommended that you don't exceed 150 characters so that the search engines can display it correctly in the results page.",
              ),
              v.metadata({ examples: ['Category for Beers'] }),
            ),
            productClusters: v.pipe(
              v.object({}),
              v.description("Product clusters' IDs and names."),
              v.metadata({
                examples: [
                  {
                    '138': 'teste2',
                    '143': 'NaoPesquisavel',
                    '146': 'colecaotestesubcategoria',
                    '161': 'merch_import_test1',
                  },
                ],
              }),
            ),
            productId: v.pipe(
              v.string(),
              v.description('Product unique identifier.'),
              v.metadata({ examples: ['35'] }),
            ),
            productName: v.pipe(
              v.string(),
              v.description('Product name.'),
              v.metadata({ examples: ['Kit de Hoegaarden'] }),
            ),
            productReference: v.pipe(
              v.string(),
              v.description('Product reference.'),
              v.metadata({ examples: ['000806'] }),
            ),
            productReferenceCode: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description('Product reference ID.'),
              v.metadata({ examples: [1234] }),
            ),
            productTitle: v.pipe(
              v.string(),
              v.description(
                'Text that is in the browser tab and corresponds to the title of the product page. This field is important for SEO.',
              ),
              v.metadata({ examples: ['Kit 6 cerveja Hoegaarden'] }),
            ),
            releaseDate: v.pipe(
              v.string(),
              v.description('Product release date.'),
              v.metadata({ examples: ['2020-10-07T00:00:00'] }),
            ),
            searchableClusters: v.pipe(
              v.object({}),
              v.description('Searchable clusters IDs and names'),
              v.metadata({ examples: [{ '138': 'teste2' }] }),
            ),
          }),
          v.check((input) =>
            [
              'Percentuals',
              'Percentual',
              'Total',
              'Teste de Api',
              'Ale',
              'Teste da Api2',
              'Alcool',
            ].every((key) => key in input),
          ),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
