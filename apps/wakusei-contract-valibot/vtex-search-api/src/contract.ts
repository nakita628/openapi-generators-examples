import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  getApiCatalogSystemPubFacetsCategoryCategoryId: oc
    .route({
      method: 'GET',
      path: '/api/catalog_system/pub/facets/category/{categoryId}',
      tags: ['Facets'],
      summary: 'Get Category Facets',
      description:
        'Retrieves the names and IDs of the categories facets. \r\n>⚠️ This endpoint returns a maximum of 50 items per response, so the difference between `_from` and `_to` should not exceed this number. The result order is descending, from the highest product ID to the lowest.\r\n\r\n## Response body example:\r\n\r\n```json\r\n[\r\n\t[\r\n    {\r\n      "Name":"Tamanho Global",\r\n      "Id":45\r\n\t\t},\r\n\t\t{\r\n      "Name":"Percentuals",\r\n      "Id":25\r\n\t\t}\r\n\t]\r\n]\r\n```',
    })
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
    ),
  getApiCatalogSystemPubFacetsSearchTerm: oc
    .route({
      method: 'GET',
      path: '/api/catalog_system/pub/facets/search/{term}',
      tags: ['Facets'],
      summary: 'Search by Store Facets',
      description:
        'Retrieves products by store facets. \r\n>⚠️ This endpoint returns a maximum of 50 items per response, so the difference between `_from` and `_to` should not exceed this number. The result order is descending, from the highest product ID to the lowest.\r\n\r\n## Response body example:\r\n\r\n```json\r\n{\r\n\t"Departments": [\r\n  \t{\r\n    \t"Quantity": 2,\r\n      "Position": null,\r\n      "Name": "Beers Beers Mesmo",\r\n      "Link": "/Beers-Beers-Mesmo/1?map=c,b",\r\n      "LinkEncoded": "/Beers-Beers-Mesmo/1?map=c,b",\r\n      "Map": "c",\r\n      "Value": "Beers-Beers-Mesmo"\r\n     },\r\n     {\r\n     \t"Quantity": 2,\r\n      "Position": null,\r\n      "Name": "Merch Integration Category ||",\r\n      "Link": "/Merch-Integration-Category-||/1?map=c,b",\r\n      "LinkEncoded": "/Merch-Integration-Category-%7C%7C/1?map=c,b",\r\n      "Map": "c",\r\n      "Value": "Merch-Integration-Category-||"\r\n     },\r\n     {\r\n      "Quantity": 1,\r\n      "Position": null,\r\n      "Name": "Jogos",\r\n      "Link": "/Jogos/1?map=c,b",\r\n      "LinkEncoded": "/Jogos/1?map=c,b",\r\n      "Map": "c",\r\n      "Value": "Jogos"\r\n     },\r\n     {\r\n      "Quantity": 3,\r\n      "Position": null,\r\n      "Name": "189",\r\n      "Link": "/189/1?map=c,b",\r\n      "LinkEncoded": "/189/1?map=c,b",\r\n      "Map": "c",\r\n      "Value": "189"\r\n     },\r\n     {\r\n      "Quantity": 1,\r\n      "Position": null,\r\n      "Name": "Tests",\r\n      "Link": "/Tests/1?map=c,b",\r\n      "LinkEncoded": "/Tests/1?map=c,b",\r\n      "Map": "c",\r\n      "Value": "Tests"\r\n     },\r\n     {\r\n      "Quantity": 1,\r\n      "Position": null,\r\n      "Name": "Accessories",\r\n      "Link": "/Accessories/1?map=c,b",\r\n      "LinkEncoded": "/Accessories/1?map=c,b",\r\n      "Map": "c",\r\n      "Value": "Accessories"\r\n     },\r\n     {\r\n      "Quantity": 2,\r\n      "Position": null,\r\n      "Name": "Bars",\r\n      "Link": "/Bars/1?map=c,b",\r\n      "LinkEncoded": "/Bars/1?map=c,b",\r\n      "Map": "c",\r\n      "Value": "Bars"\r\n     },\r\n     {\r\n      "Quantity": 5,\r\n      "Position": null,\r\n      "Name": "Categoria Teste Timeout",\r\n      "Link": "/Categoria-Teste-Timeout/1?map=c,b",\r\n      "LinkEncoded": "/Categoria-Teste-Timeout/1?map=c,b",\r\n      "Map": "c",\r\n      "Value": "Categoria-Teste-Timeout"\r\n     }\r\n    ],\r\n    "Brands": [\r\n     {\r\n      "Quantity": 2,\r\n      "Position": null,\r\n      "Name": "Merch XP",\r\n      "Link": "/1/1234600/1/Merch-XP?map=c,c,b,b",\r\n      "LinkEncoded": "/1/1234600/1/Merch-XP?map=c,c,b,b",\r\n      "Map": "b",\r\n      "Value": "Merch-XP"\r\n     },\r\n     {\r\n      "Quantity": 2,\r\n      "Position": null,\r\n      "Name": "Zé",\r\n      "Link": "/1/1234600/1/Ze?map=c,c,b,b",\r\n      "LinkEncoded": "/1/1234600/1/Ze?map=c,c,b,b",\r\n      "Map": "b",\r\n      "Value": "Ze"\r\n     },\r\n     {\r\n      "Quantity": 1,\r\n      "Position": null,\r\n      "Name": "Odin",\r\n      "Link": "/1/1234600/1/Odin?map=c,c,b,b",\r\n      "LinkEncoded": "/1/1234600/1/Odin?map=c,c,b,b",\r\n      "Map": "b",\r\n      "Value": "Odin"\r\n     },\r\n     {\r\n      "Quantity": 2,\r\n      "Position": null,\r\n      "Name": "Hoegaarden",\r\n      "Link": "/1/1234600/1/Hoegaarden?map=c,c,b,b",\r\n      "LinkEncoded": "/1/1234600/1/Hoegaarden?map=c,c,b,b",\r\n      "Map": "b",\r\n      "Value": "Hoegaarden"\r\n     },\r\n     {\r\n      "Quantity": 1,\r\n      "Position": null,\r\n      "Name": "Teste marcas",\r\n      "Link": "/1/1234600/1/Teste-marcas?map=c,c,b,b",\r\n      "LinkEncoded": "/1/1234600/1/Teste-marcas?map=c,c,b,b",\r\n      "Map": "b",\r\n      "Value": "Teste-marcas"\r\n     },\r\n     {\r\n       "Quantity": 1,\r\n       "Position": null,\r\n       "Name": "Bitmap Bureau",\r\n       "Link": "/1/1234600/1/Bitmap-Bureau?map=c,c,b,b",\r\n       "LinkEncoded": "/1/1234600/1/Bitmap-Bureau?map=c,c,b,b",\r\n       "Map": "b",\r\n       "Value": "Bitmap-Bureau"\r\n     },\r\n      {\r\n        "Quantity": 1,\r\n        "Position": null,\r\n        "Name": "Sega",\r\n        "Link": "/1/1234600/1/Sega?map=c,c,b,b",\r\n        "LinkEncoded": "/1/1234600/1/Sega?map=c,c,b,b",\r\n        "Map": "b",\r\n        "Value": "Sega"\r\n      },\r\n      {\r\n        "Quantity": 3,\r\n        "Position": null,\r\n        "Name": "Technogym",\r\n        "Link": "/1/1234600/1/Technogym?map=c,c,b,b",\r\n        "LinkEncoded": "/1/1234600/1/Technogym?map=c,c,b,b",\r\n        "Map": "b",\r\n        "Value": "Technogym"\r\n      },\r\n      {\r\n        "Quantity": 3,\r\n        "Position": null,\r\n        "Name": "Aptany",\r\n        "Link": "/1/1234600/1/Aptany?map=c,c,b,b",\r\n        "LinkEncoded": "/1/1234600/1/Aptany?map=c,c,b,b",\r\n        "Map": "b",\r\n        "Value": "Aptany"\r\n      },\r\n      {\r\n        "Quantity": 1,\r\n        "Position": null,\r\n        "Name": "Tectoy",\r\n        "Link": "/1/1234600/1/Tectoy?map=c,c,b,b",\r\n        "LinkEncoded": "/1/1234600/1/Tectoy?map=c,c,b,b",\r\n        "Map": "b",\r\n        "Value": "Tectoy"\r\n      }\r\n    ],\r\n      "SpecificationFilters": {},\r\n        "CategoriesTrees": [\r\n          {\r\n            "Id": 1,\r\n            "Quantity": 4,\r\n            "Position": null,\r\n            "Name": "Beers Beers Mesmo",\r\n            "Link": "/Beers-Beers-Mesmo/1?map=c,b",\r\n            "LinkEncoded": "/Beers-Beers-Mesmo/1?map=c,b",\r\n            "Map": "c",\r\n            "Value": "Beers-Beers-Mesmo",\r\n            "Children": [\r\n              {\r\n                "Id": 2,\r\n                "Quantity": 1,\r\n                "Position": null,\r\n                "Name": "Lager Beers",\r\n                "Link": "/Beers-Beers-Mesmo/Lager-Beers/1?map=c,c,b",\r\n                "LinkEncoded": "/Beers-Beers-Mesmo/Lager-Beers/1?map=c,c,b",\r\n                "Map": "c",\r\n                "Value": "Lager-Beers",\r\n                "Children": []\r\n              }\r\n            ]\r\n          },\r\n          {\r\n            "Id": 1234571,\r\n            "Quantity": 2,\r\n            "Position": null,\r\n            "Name": "Jogos",\r\n            "Link": "/Jogos/1?map=c,b",\r\n            "LinkEncoded": "/Jogos/1?map=c,b",\r\n            "Map": "c",\r\n            "Value": "Jogos",\r\n            "Children": []\r\n          },\r\n          {\r\n            "Id": 1234579,\r\n            "Quantity": 3,\r\n            "Position": null,\r\n            "Name": "189",\r\n            "Link": "/189/1?map=c,b",\r\n            "LinkEncoded": "/189/1?map=c,b",\r\n            "Map": "c",\r\n            "Value": "189",\r\n            "Children": []\r\n          },\r\n          {\r\n            "Id": 1234587,\r\n            "Quantity": 1,\r\n            "Position": null,\r\n            "Name": "Tests",\r\n            "Link": "/Tests/1?map=c,b",\r\n            "LinkEncoded": "/Tests/1?map=c,b",\r\n            "Map": "c",\r\n            "Value": "Tests",\r\n            "Children": []\r\n          },\r\n          {\r\n            "Id": 1234595,\r\n            "Quantity": 1,\r\n            "Position": null,\r\n            "Name": "Accessories",\r\n            "Link": "/Accessories/1?map=c,b",\r\n            "LinkEncoded": "/Accessories/1?map=c,b",\r\n            "Map": "c",\r\n            "Value": "Accessories",\r\n            "Children": [\r\n              {\r\n                "Id": 1234596,\r\n                "Quantity": 1,\r\n                "Position": null,\r\n                "Name": "Foam rollers",\r\n                "Link": "/Accessories/Foam-rollers/1?map=c,c,b",\r\n                "LinkEncoded": "/Accessories/Foam-rollers/1?map=c,c,b",\r\n                "Map": "c",\r\n                "Value": "Foam-rollers",\r\n                "Children": []\r\n              }\r\n            ]\r\n          },\r\n          {\r\n            "Id": 1234597,\r\n            "Quantity": 2,\r\n            "Position": null,\r\n            "Name": "Bars",\r\n            "Link": "/Bars/1?map=c,b",\r\n            "LinkEncoded": "/Bars/1?map=c,b",\r\n            "Map": "c",\r\n            "Value": "Bars",\r\n            "Children": [\r\n              {\r\n                "Id": 1234598,\r\n                "Quantity": 1,\r\n                "Position": null,\r\n                "Name": "Training Bars",\r\n                "Link": "/Bars/Training-Bars/1?map=c,c,b",\r\n                "LinkEncoded": "/Bars/Training-Bars/1?map=c,c,b",\r\n                "Map": "c",\r\n                "Value": "Training-Bars",\r\n                "Children": []\r\n              },\r\n              {\r\n                "Id": 1234599,\r\n                "Quantity": 1,\r\n                "Position": null,\r\n                "Name": "Curl Bars",\r\n                "Link": "/Bars/Curl-Bars/1?map=c,c,b",\r\n                "LinkEncoded": "/Bars/Curl-Bars/1?map=c,c,b",\r\n                "Map": "c",\r\n                "Value": "Curl-Bars",\r\n                "Children": []\r\n              }\r\n            ]\r\n          },\r\n          {\r\n            "Id": 15,\r\n            "Quantity": 1,\r\n            "Position": null,\r\n            "Name": "Coronas",\r\n            "Link": "/Coronas/1?map=c,b",\r\n            "LinkEncoded": "/Coronas/1?map=c,b",\r\n            "Map": "c",\r\n            "Value": "Coronas",\r\n            "Children": [\r\n              {\r\n                "Id": 13,\r\n                "Quantity": 1,\r\n                "Position": null,\r\n                "Name": "não tem limite!",\r\n                "Link": "/Coronas/nao-tem-limite-/1?map=c,c,b",\r\n                "LinkEncoded": "/Coronas/nao-tem-limite-/1?map=c,c,b",\r\n                "Map": "c",\r\n                "Value": "nao-tem-limite-",\r\n                "Children": []\r\n              }\r\n            ]\r\n          },\r\n          {\r\n            "Id": 4,\r\n            "Quantity": 4,\r\n            "Position": null,\r\n            "Name": "Merch Integration Category ||",\r\n            "Link": "/Merch-Integration-Category-||/1?map=c,b",\r\n            "LinkEncoded": "/Merch-Integration-Category-%7C%7C/1?map=c,b",\r\n            "Map": "c",\r\n            "Value": "Merch-Integration-Category-||",\r\n            "Children": []\r\n          }\r\n        ],\r\n          "PriceRanges": [],\r\n            "Summary": {\r\n              "Departments": {\r\n                "DisplayedItems": 8,\r\n                  "TotalItems": 8\r\n              },\r\n                "CategoriesTrees": {\r\n                  "DisplayedItems": 13,\r\n                    "TotalItems": 13\r\n                },\r\n                  "Brands": {\r\n                    "DisplayedItems": 10,\r\n                      "TotalItems": 10\r\n                  },\r\n                    "PriceRanges": {\r\n                      "DisplayedItems": 0,\r\n                        "TotalItems": 0\r\n                    },\r\n                      "SpecificationFilters": {}\r\n            }\r\n}\r\n```',
    })
    .input(
      v.object({
        term: v.pipe(v.string(), v.metadata({ examples: ['2'] })),
        map: v.pipe(v.string(), v.metadata({ examples: ['c'] })),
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
    ),
  getApiCatalogSystemPubProductsCrosssellingAccessoriesProductId: oc
    .route({
      method: 'GET',
      path: '/api/catalog_system/pub/products/crossselling/accessories/{productId}',
      tags: ['CrossSelling'],
      summary: 'Get Product Search of Accessories',
      description: "Retrieves general information about the product's accessories.",
    })
    .input(
      v.object({
        productId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
  getApiCatalogSystemPubProductsCrosssellingShowtogetherProductId: oc
    .route({
      method: 'GET',
      path: '/api/catalog_system/pub/products/crossselling/showtogether/{productId}',
      tags: ['CrossSelling'],
      summary: 'Get Product Search of Show Together',
      description:
        'Retrieves general information about the products that are show together with the product in question.',
    })
    .input(
      v.object({
        productId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
  getApiCatalogSystemPubProductsCrosssellingSimilarsProductId: oc
    .route({
      method: 'GET',
      path: '/api/catalog_system/pub/products/crossselling/similars/{productId}',
      tags: ['CrossSelling'],
      summary: 'Get Product Search of Similars',
      description: 'Retrieves general information about related product searches.',
    })
    .input(
      v.object({
        productId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
  getApiCatalogSystemPubProductsCrosssellingSuggestionsProductId: oc
    .route({
      method: 'GET',
      path: '/api/catalog_system/pub/products/crossselling/suggestions/{productId}',
      tags: ['CrossSelling'],
      summary: 'Get Product Search of Suggestions',
      description:
        'Retrieves general information about other product suggestions related to the product.',
    })
    .input(
      v.object({
        productId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
  getApiCatalogSystemPubProductsCrosssellingWhoboughtalsoboughtProductId: oc
    .route({
      method: 'GET',
      path: '/api/catalog_system/pub/products/crossselling/whoboughtalsobought/{productId}',
      tags: ['CrossSelling'],
      summary: 'Get Product Search of Who Bought Also Bought',
      description:
        'Retrieves general information about other related products that the user also bought.',
    })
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
    ),
  getApiCatalogSystemPubProductsCrosssellingWhosawalsoboughtProductId: oc
    .route({
      method: 'GET',
      path: '/api/catalog_system/pub/products/crossselling/whosawalsobought/{productId}',
      tags: ['CrossSelling'],
      summary: 'Get Product Search of Who Saw Also Bought',
      description:
        'Retrieves general information about other related products that the users saw and also bought.',
    })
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
    ),
  getApiCatalogSystemPubProductsCrosssellingWhosawalsosawProductId: oc
    .route({
      method: 'GET',
      path: '/api/catalog_system/pub/products/crossselling/whosawalsosaw/{productId}',
      tags: ['CrossSelling'],
      summary: 'Get Product Search of Who Saw Also Saw',
      description:
        'Retrieves general information about other related products that the users also saw.',
    })
    .input(
      v.object({
        productId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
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
    ),
  getApiCatalogSystemPubProductsOffersProductId: oc
    .route({
      method: 'GET',
      path: '/api/catalog_system/pub/products/offers/{productId}',
      tags: ['Offers'],
      summary: 'Search Product offers',
      description: 'Retrieves existing offers of a specific product.',
    })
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
    ),
  getApiCatalogSystemPubProductsOffersProductIdSkuSkuId: oc
    .route({
      method: 'GET',
      path: '/api/catalog_system/pub/products/offers/{productId}/sku/{skuId}',
      tags: ['Offers'],
      summary: 'Search SKU offers',
      description: 'Retrieves existing offers of a specific SKU.',
    })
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
    ),
  getApiCatalogSystemPubProductsSearch: oc
    .route({
      method: 'GET',
      path: '/api/catalog_system/pub/products/search',
      tags: ['Search'],
      summary: 'Search for Products with Filter, Order and Pagination',
      description:
        'Retrieves general information about the store products. This information can be filtered and ordered by a number of options. It also can be paginated, filtered and ordered. \r\n\r\n## Filters  \r\n\r\n- **Filter by full text** - `ft={searchWord}`  \r\nE.g.: `ft=television`\r\n\r\n- **Filter by category** - `fq=C:/{a}/{b}`  \r\n`{a}` and `{b}` are Category IDs   \r\nE.g.: `fq=C:/1000041/1000049/`\r\n\r\n- **Filter by brand** - `fq=B:/{a}/{b}`  \r\n`{a}` and `{b}` are Brand IDs\r\nE.g.: `fq=B:/189385/189387/`\r\n\r\n- **Filter by specification** - `fq=specificationFilter_{a}:{b}`  \r\n`{a}` is the specification ID\r\n`{b}` is the specification value\r\nE.g.: To filter products where the color is Blue, find the specification ID for color. Suppose it is 123, then the query will be: `fq=specificationFilter_123:Blue`\r\n\r\n- **Filter by price range** - `fq=P:[{a} TO {b}]`  \r\n`{a}`  is the minimum price "from"\r\n`{b}` is the highest price "to"  \r\nE.g.: `fq=P:[0 TO 20]` will search products between 0.00 and 20.00.  \r\n\r\n- **Filter by collection** - `fq=productClusterIds:{{productClusterId}}` \r\n`productClusterId` is the same as `collectionId`  \r\nFor more information about collections, read [Creating a product collection](https://help.vtex.com/en/tutorial/creating-a-product-collection).\r\n\r\n- **Filter by product ID** - `fq=productId:{{productId}}`\r\n\r\n- **Filter by SKU ID** - `fq=skuId:{{skuId}}`\r\n\r\n- **Filter by referenceId** - `fq=alternateIds_RefId:{{referenceId}}`\r\n\r\n- **Filter by EAN13** - `fq=alternateIds_Ean:{{ean13}}`\r\n\r\n- **Filter by availability at a specific sales channel** - `fq=isAvailablePerSalesChannel_{{sc}}:{{bool}}`  \r\n`{{sc}}` is the desired sales channel  \r\n`{{bool}}` is true ou false, 1 or 0.  \r\nE.g.: seaching available products for the sales channel 4 would be `fq=isAvailablePerSalesChannel_4:1`\r\n\r\n- **Filter by available at a specific seller** - `fq=sellerId:{{sellerId}}`\r\nThe search does not include White Label Sellers.\r\n\r\n## Pagination\r\n\r\n- **Initial item number** - `_from={{first}}`\r\n- **Final item number** - `_to={{last}}`\r\n\r\n>⚠️ This endpoint returns a maximum of 50 items per response, so the difference between `_from` and `_to` should not exceed this number. The result order is descending, from the highest product ID to the lowest.\r\n\r\n## Sorting\r\n\r\n- **Price**  \r\n`O=OrderByPriceDESC`  \r\n`O=OrderByPriceASC`\r\n\r\n- **Top Selling Products**  \r\n`O=OrderByTopSaleDESC`\r\n\r\n- **Best Reviews**  \r\n`O=OrderByReviewRateDESC`\r\n\r\n- **Name**  \r\n`O=OrderByNameASC`  \r\n`O=OrderByNameDESC`\r\n\r\n- **Release Date**  \r\n`O=OrderByReleaseDateDESC`\r\n\r\n- **Best Discounts**  \r\n`O=OrderByBestDiscountDESC`\r\n\r\n- **Score**  \r\n`O=OrderByScoreDESC`',
    })
    .input(
      v.object({
        _from: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1'] }))),
        _to: v.optional(v.pipe(v.string(), v.metadata({ examples: ['50'] }))),
        ft: v.optional(v.pipe(v.string(), v.metadata({ examples: ['television'] }))),
        fq: v.optional(v.pipe(v.string(), v.metadata({ examples: ['C:/1000041/1000049/'] }))),
        O: v.optional(v.pipe(v.string(), v.metadata({ examples: ['OrderByNameASC'] }))),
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
    ),
  getApiCatalogSystemPubProductsSearchProductTextLinkP: oc
    .route({
      method: 'GET',
      path: '/api/catalog_system/pub/products/search/{product-text-link}/p',
      tags: ['Search'],
      summary: 'Search Product by Product URL',
      description: 'Retrieves general information about the product of the URL you searched for.',
    })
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
    ),
  getApiCatalogSystemPubProductsSearchSearch: oc
    .route({
      method: 'GET',
      path: '/api/catalog_system/pub/products/search/{search}',
      tags: ['Search'],
      summary: 'Search for Products',
      description:
        'Retrieves general information about the products related to the term searched. \r\nThis is the main search used by the store. The user can type anything to be searched.  \r\n\r\nFor example, if they search for a "decanter", this is the URL: `https://{{accountName}}.{{environment}}.com.br/api/catalog_system/pub/products/search/decanter`. \r\n\r\nNote that maybe the response can be HTTP 200 or 206, 206 means that it\'s a partial content response.\r\n\r\nIf it is a 206 take a look at the Headers, will be an entry called resources. E.g.: resources → 0-9/19. This means that the response is showing items from 0 to 9, 10 items, but there were 19 items found. See more information at the paging route example.',
    })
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
    ),
  getBuscaautocomplete: oc
    .route({
      method: 'GET',
      path: '/buscaautocomplete',
      tags: ['Autocomplete'],
      summary: 'Product Search Autocomplete',
      description:
        "Retrieves product's information related to the searched string.\r\n`{{searchString}} is the part of string the user is looking for.\r\nE.g.: `ref` | `refrig` | `refrigerator`",
    })
    .input(
      v.object({ productNameContains: v.pipe(v.string(), v.metadata({ examples: ['jeans'] })) }),
    )
    .output(
      v.pipe(
        v.object({
          itemsReturned: v.pipe(
            v.array(
              v.pipe(
                v.object({
                  criteria: v.pipe(
                    v.nullable(v.string()),
                    v.description('Item criteria.'),
                    v.metadata({ examples: ['£Cacilds in Coronas¢/coronas/Cacilds'] }),
                  ),
                  href: v.pipe(
                    v.string(),
                    v.description('Item URL.'),
                    v.metadata({
                      examples: ['https://merch.vtexcommercestable.com.br/bay-max-3/p'],
                    }),
                  ),
                  items: v.pipe(
                    v.partial(
                      v.object({
                        imageUrl: v.pipe(
                          v.string(),
                          v.description('Product image URL.'),
                          v.metadata({
                            examples: [
                              'https://merch.vteximg.com.br/arquivos/ids/172754-25-25/Diablo.jpg?v=637521970448770000',
                            ],
                          }),
                        ),
                        itemId: v.pipe(
                          v.string(),
                          v.description('Item ID.'),
                          v.metadata({ examples: ['3'] }),
                        ),
                        name: v.pipe(
                          v.string(),
                          v.description('Product name.'),
                          v.metadata({ examples: ['Llf'] }),
                        ),
                        nameComplete: v.pipe(
                          v.string(),
                          v.description('Complete product name.'),
                          v.metadata({ examples: ['Cacilds Llf'] }),
                        ),
                        productId: v.pipe(
                          v.string(),
                          v.description('Product ID.'),
                          v.metadata({ examples: ['1'] }),
                        ),
                      }),
                    ),
                    v.description('Array of products.'),
                    v.metadata({
                      examples: [
                        [
                          {
                            imageUrl:
                              'https://merch.vteximg.com.br/arquivos/ids/172754-25-25/Diablo.jpg?v=637521970448770000',
                            itemId: '5',
                            name: 'Llf',
                            nameComplete: 'Cacilds Llf',
                            productId: '3',
                          },
                        ],
                      ],
                    }),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.description('Item name.'),
                    v.metadata({ examples: ['cacilds - llf'] }),
                  ),
                  thumb: v.pipe(
                    v.string(),
                    v.description('Item thumbnail.'),
                    v.metadata({
                      examples: [
                        '<img src="https://merch.vteximg.com.br/arquivos/ids/155400-25-25/image-433ec3e72d7e4b94964481e843c9dd88.jpg?v=637172099619830000" width="25" height="25" alt="image-433ec3e72d7e4b94964481e843c9dd88" id="" />',
                      ],
                    }),
                  ),
                  thumbUrl: v.pipe(
                    v.nullable(v.string()),
                    v.description('Item thumbnail URL.'),
                    v.metadata({
                      examples: [
                        'https://merch.vteximg.com.br/arquivos/ids/172754-25-25/Diablo.jpg?v=637521970448770000',
                      ],
                    }),
                  ),
                }),
                v.metadata({
                  examples: [
                    {
                      criteria: '£Cacilds in Coronas¢/coronas/Cacilds',
                      href: 'https://merch.vtexcommercestable.com.br/coronas/Cacilds',
                      items: [],
                      name: 'Cacilds in Coronas',
                      thumb: '',
                      thumbUrl: null,
                    },
                  ],
                }),
              ),
            ),
            v.description('Autocomplete returned items.'),
            v.metadata({
              examples: [
                [
                  {
                    criteria: '£Cacilds in Coronas¢/coronas/Cacilds',
                    href: 'https://merch.vtexcommercestable.com.br/coronas/Cacilds',
                    items: [],
                    name: 'Cacilds in Coronas',
                    thumb: '',
                    thumbUrl: null,
                  },
                  {
                    criteria: null,
                    href: 'https://merch.vtexcommercestable.com.br/bay-max-3/p',
                    items: [
                      {
                        imageUrl:
                          'https://merch.vteximg.com.br/arquivos/ids/172754-25-25/Diablo.jpg?v=637521970448770000',
                        itemId: '5',
                        name: 'Llf',
                        nameComplete: 'Cacilds Llf',
                        productId: '3',
                      },
                    ],
                    name: 'cacilds - llf',
                    thumb:
                      '<img src="https://merch.vteximg.com.br/arquivos/ids/155400-25-25/image-433ec3e72d7e4b94964481e843c9dd88.jpg?v=637172099619830000" width="25" height="25" alt="image-433ec3e72d7e4b94964481e843c9dd88" id="" />',
                    thumbUrl:
                      'https://merch.vteximg.com.br/arquivos/ids/172754-25-25/Diablo.jpg?v=637521970448770000',
                  },
                ],
              ],
            }),
          ),
        }),
        v.description('The root schema comprises the entire JSON document.'),
        v.metadata({
          examples: [
            {
              itemsReturned: [
                {
                  criteria: '£Cacilds in Coronas¢/coronas/Cacilds',
                  href: 'https://merch.vtexcommercestable.com.br/coronas/Cacilds',
                  items: [],
                  name: 'Cacilds in Coronas',
                  thumb: '',
                  thumbUrl: null,
                },
                {
                  criteria: null,
                  href: 'https://merch.vtexcommercestable.com.br/bay-max-3/p',
                  items: [
                    {
                      imageUrl:
                        'https://merch.vteximg.com.br/arquivos/ids/172754-25-25/Diablo.jpg?v=637521970448770000',
                      itemId: '5',
                      name: 'Llf',
                      nameComplete: 'Cacilds Llf',
                      productId: '3',
                    },
                  ],
                  name: 'cacilds - llf',
                  thumb:
                    '<img src="https://merch.vteximg.com.br/arquivos/ids/155400-25-25/image-433ec3e72d7e4b94964481e843c9dd88.jpg?v=637172099619830000" width="25" height="25" alt="image-433ec3e72d7e4b94964481e843c9dd88" id="" />',
                  thumbUrl:
                    'https://merch.vteximg.com.br/arquivos/ids/172754-25-25/Diablo.jpg?v=637521970448770000',
                },
              ],
            },
          ],
        }),
      ),
    ),
}
