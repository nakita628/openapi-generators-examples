import { oc } from '@orpc/contract'
import * as z from 'zod'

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
      z.object({
        categoryId: z.string().meta({ examples: ['1'] }),
        _from: z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
        _to: z
          .string()
          .meta({ examples: ['50'] })
          .exactOptional(),
      }),
    )
    .output(
      z.array(
        z
          .object({
            Id: z.int().meta({ description: "Category's facet ID.", examples: [45] }),
            Name: z
              .string()
              .meta({ description: "Category's facet name.", examples: ['Tamanho Global'] }),
          })
          .meta({
            description: "Object with name and ID of the category's facet.",
            examples: [{ Id: 45, Name: 'Tamanho Global' }],
          }),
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
      z.object({
        term: z.string().meta({ examples: ['2'] }),
        map: z.string().meta({ examples: ['c'] }),
        _from: z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
        _to: z
          .string()
          .meta({ examples: ['50'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        Brands: z
          .array(
            z
              .object({
                Link: z
                  .string()
                  .meta({
                    description: 'Link of the facet.',
                    examples: ['/1/1234600/1/Merch-XP?map=c,c,b,b'],
                  }),
                LinkEncoded: z
                  .string()
                  .meta({
                    description: 'Enconded link of the facet.',
                    examples: ['/1/1234600/1/Merch-XP?map=c,c,b,b'],
                  }),
                Map: z.string().meta({ description: 'Mapping of the facet.', examples: ['b'] }),
                Name: z.string().meta({ description: 'Brand name.', examples: ['Merch XP'] }),
                Position: z
                  .int()
                  .nullable()
                  .meta({ description: 'Position of the facet.', examples: [1] }),
                Quantity: z.int().meta({ description: 'Quantity of facets.', examples: [2] }),
                Value: z
                  .string()
                  .meta({ description: 'Value of the facet.', examples: ['Merch-XP'] }),
              })
              .meta({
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
          )
          .meta({
            description: 'Array of general information about the brands.',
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
        CategoriesTrees: z
          .array(
            z
              .object({
                Children: z
                  .array(
                    z
                      .object({
                        Children: z
                          .array(z.any())
                          .meta({ description: 'Category children.', examples: [[]] }),
                        Id: z.int().meta({ description: 'Category ID.', examples: [1] }),
                        Link: z
                          .string()
                          .meta({
                            description: 'Link of the facet.',
                            examples: ['/Beers-Beers-Mesmo/1?map=c,b'],
                          }),
                        LinkEncoded: z
                          .string()
                          .meta({
                            description: 'Encoded link of the facet.',
                            examples: ['/Beers-Beers-Mesmo/1?map=c,b'],
                          }),
                        Map: z
                          .string()
                          .meta({ description: 'Mapping of the facet.', examples: ['c'] }),
                        Name: z
                          .string()
                          .meta({ description: 'Category name.', examples: ['Beers Beers Mesmo'] }),
                        Position: z
                          .int()
                          .nullable()
                          .meta({ description: 'Position of the facet.', examples: [1] }),
                        Quantity: z
                          .int()
                          .meta({ description: 'Quantity of the facets.', examples: [4] }),
                        Value: z
                          .string()
                          .meta({
                            description: 'Value of the facet.',
                            examples: ['Beers-Beers-Mesmo'],
                          }),
                      })
                      .meta({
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
                  )
                  .meta({
                    description: 'Category children.',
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
                Id: z.int().meta({ description: 'Category ID.', examples: [1] }),
                Link: z
                  .string()
                  .meta({
                    description: 'Link of the facet.',
                    examples: ['/Beers-Beers-Mesmo/1?map=c,b'],
                  }),
                LinkEncoded: z
                  .string()
                  .meta({
                    description: 'Encoded link of the facet.',
                    examples: ['/Beers-Beers-Mesmo/1?map=c,b'],
                  }),
                Map: z.string().meta({ description: 'Mapping of the facet.', examples: ['c'] }),
                Name: z
                  .string()
                  .meta({ description: 'Category name.', examples: ['Beers Beers Mesmo'] }),
                Position: z
                  .int()
                  .nullable()
                  .meta({ description: 'Position of the facet.', examples: [1] }),
                Quantity: z.int().meta({ description: 'Quantity of the facets.', examples: [4] }),
                Value: z
                  .string()
                  .meta({ description: 'Value of the facet.', examples: ['Beers-Beers-Mesmo'] }),
              })
              .meta({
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
          )
          .meta({
            description: 'Array of the category tree.',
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
        Departments: z
          .array(
            z
              .object({
                Link: z
                  .string()
                  .meta({
                    description: 'Link of the facet.',
                    examples: ['/Beers-Beers-Mesmo/1?map=c,b'],
                  }),
                LinkEncoded: z
                  .string()
                  .meta({
                    description: 'Encoded link of the facet.',
                    examples: ['/Beers-Beers-Mesmo/1?map=c,b'],
                  }),
                Map: z.string().meta({ description: 'Mapping of the facet.', examples: ['c'] }),
                Name: z
                  .string()
                  .meta({ description: 'Category name.', examples: ['Beers Beers Mesmo'] }),
                Position: z
                  .int()
                  .nullable()
                  .meta({ description: 'Position of the facets.', examples: [1] }),
                Quantity: z.int().meta({ description: 'Quantity of facets.', examples: [2] }),
                Value: z
                  .string()
                  .meta({ description: 'Value of the facet.', examples: ['Beers-Beers-Mesmo'] }),
              })
              .meta({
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
          )
          .meta({
            description: 'Array of general information about the categories.',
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
        PriceRanges: z
          .array(z.any())
          .meta({
            description: 'Array with general information of the price ranges.',
            examples: [[]],
          }),
        SpecificationFilters: z
          .object({})
          .meta({
            description: 'Object with general information of specifications.',
            examples: [{}],
          }),
        Summary: z
          .object({
            Brands: z
              .object({
                DisplayedItems: z
                  .int()
                  .meta({ description: 'Quantity of displayed items.', examples: [10] }),
                TotalItems: z
                  .int()
                  .meta({ description: 'Quantity of total items.', examples: [10] }),
              })
              .meta({
                description: "Brands' quantity of displayed and total items.",
                examples: [{ DisplayedItems: 10, TotalItems: 10 }],
              }),
            CategoriesTrees: z
              .object({
                DisplayedItems: z
                  .int()
                  .meta({ description: 'Quantity of displayed items.', examples: [13] }),
                TotalItems: z
                  .int()
                  .meta({ description: 'Quantity of total items.', examples: [13] }),
              })
              .meta({
                description: "Category tree's quantity of displayed and total items.",
                examples: [{ DisplayedItems: 13, TotalItems: 13 }],
              }),
            Departments: z
              .object({
                DisplayedItems: z
                  .int()
                  .meta({ description: 'Quantity of displayed items.', examples: [8] }),
                TotalItems: z
                  .int()
                  .meta({ description: 'Quantity of total items.', examples: [8] }),
              })
              .meta({
                description: "Departments' quantity of displayed and total items.",
                examples: [{ DisplayedItems: 8, TotalItems: 8 }],
              }),
            PriceRanges: z
              .object({
                DisplayedItems: z
                  .int()
                  .meta({ description: 'Quantity of displayed items.', examples: [0] }),
                TotalItems: z
                  .int()
                  .meta({ description: 'Quantity of total items.', examples: [0] }),
              })
              .meta({
                description: "Price ranges' quantity of displayed and total items.",
                examples: [{ DisplayedItems: 0, TotalItems: 0 }],
              }),
            SpecificationFilters: z
              .object({})
              .meta({
                description: "Specification filters' quantity of displayed and total items.",
                examples: [{}],
              }),
          })
          .meta({
            description: 'Summary of the facets.',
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
      z.object({
        productId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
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
      z.object({
        productId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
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
      z.object({
        productId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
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
      z.object({
        productId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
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
    .input(z.object({ productId: z.string().meta({ examples: ['1'] }) }))
    .output(
      z.array(
        z
          .looseObject({
            allSpecifications: z
              .array(
                z
                  .string()
                  .meta({ description: 'Product specification.', examples: ['Percentual'] }),
              )
              .meta({
                description: "Array of the product's specifications.",
                examples: [['Percentuals', 'Percentual']],
              }),
            allSpecificationsGroups: z
              .array(
                z
                  .string()
                  .meta({
                    description: 'Product specification group',
                    examples: ['Teste da Api2'],
                  }),
              )
              .meta({
                description: "Array of the product's specifications groups.",
                examples: [['Total', 'Teste da Api2']],
              }),
            brand: z.string().meta({ description: 'Brand name.', examples: ['Hoegaarden'] }),
            brandId: z.int().meta({ description: 'Product brand ID.', examples: [2000004] }),
            brandImageUrl: z
              .string()
              .meta({
                description: "Product's brand image URL.",
                examples: ['https://merch.vteximg.com.br/arquivos/ids/155532/hoegardden-logo.jpg'],
              }),
            categories: z
              .array(z.any())
              .meta({
                description: "Array of the product's categories URLs.",
                examples: [['/Beers Beers Mesmo/']],
              }),
            categoriesIds: z
              .array(z.any())
              .meta({ description: "Array of the product's categories IDs.", examples: [['/1/']] }),
            categoryId: z.string().meta({ description: 'Product category ID.', examples: ['1'] }),
            clusterHighlights: z
              .object({})
              .meta({
                description: 'Cluster highlight ID and name.',
                examples: [{ '138': 'teste2' }],
              }),
            description: z
              .string()
              .nullable()
              .meta({
                description:
                  'Description of the main information related to the product. A simple and easy to understand summary for the customer.',
                examples: ['Description example'],
              }),
            items: z
              .array(
                z
                  .object({
                    Videos: z.array(z.any()).meta({ description: 'Videos.', examples: [[]] }),
                    complementName: z
                      .string()
                      .meta({ description: 'SKU complement name.', examples: ['Complement name'] }),
                    ean: z
                      .string()
                      .meta({
                        description:
                          'SKU unique identification code (barcode), accepts up to 13 numerical characters.',
                        examples: ['12345567'],
                      }),
                    estimatedDateArrival: z
                      .string()
                      .nullable()
                      .meta({ description: 'Estimated date arrival.', examples: [''] }),
                    images: z
                      .array(
                        z
                          .object({
                            imageId: z
                              .string()
                              .meta({ description: 'Image ID.', examples: ['155489'] }),
                            imageLabel: z
                              .string()
                              .meta({ description: 'Image label.', examples: ['Label test'] }),
                            imageLastModified: z
                              .string()
                              .meta({
                                description: 'Date and time of the last update of the image.',
                                examples: ['2020-10-07T12:49:27.5800000Z'],
                              }),
                            imageTag: z
                              .string()
                              .meta({
                                description: 'Image tag.',
                                examples: [
                                  '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                                ],
                              }),
                            imageText: z
                              .string()
                              .nullable()
                              .meta({ description: 'Image text.', examples: ['hoegaarden-kit'] }),
                            imageUrl: z
                              .string()
                              .meta({
                                description: 'Image URL.',
                                examples: [
                                  'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                                ],
                              }),
                          })
                          .meta({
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
                      )
                      .meta({
                        description: 'Array of information about the SKU image.',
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
                    isKit: z
                      .boolean()
                      .meta({ description: 'If the SKU is part of a kit.', examples: [true] }),
                    itemId: z.string().meta({ description: 'SKU ID.', examples: ['310118469'] }),
                    kitItems: z
                      .array(
                        z
                          .object({
                            amount: z
                              .int()
                              .meta({
                                description: 'Amount of the SKU component in the kit.',
                                examples: [6],
                              }),
                            itemId: z
                              .string()
                              .meta({
                                description: 'SKU kit component ID.',
                                examples: ['310118466'],
                              }),
                          })
                          .meta({ examples: [{ amount: 6, itemId: '310118466' }] }),
                      )
                      .meta({
                        description: 'Array with information of SKUs components from a Kit.',
                        examples: [[{ amount: 6, itemId: '310118466' }]],
                      }),
                    measurementUnit: z
                      .string()
                      .meta({
                        description:
                          "Used only in cases when you need to convert the unit of measure for sale. In common cases, use 'un'.",
                        examples: ['un'],
                      }),
                    modalType: z
                      .string()
                      .nullable()
                      .meta({ description: 'Modal Type.', examples: ['Modal Type test'] }),
                    name: z.string().meta({ description: 'SKU name.', examples: ['Kit com 6'] }),
                    nameComplete: z
                      .string()
                      .meta({
                        description: 'SKU complete name.',
                        examples: ['Kit de Hoegaarden Kit com 6'],
                      }),
                    referenceId: z
                      .array(
                        z
                          .object({
                            Key: z
                              .string()
                              .meta({ description: 'Reference Code.', examples: ['RefId'] }),
                            Value: z
                              .string()
                              .meta({
                                description:
                                  'Unique reference code used internally for organizational purposes.',
                                examples: ['000806'],
                              }),
                          })
                          .meta({ examples: [{ Key: 'RefId', Value: '000806' }] }),
                      )
                      .meta({
                        description: 'Reference code ID.',
                        examples: [[{ Key: 'RefId', Value: '000806' }]],
                      }),
                    sellers: z
                      .array(
                        z
                          .object({
                            addToCartLink: z
                              .string()
                              .meta({
                                description: 'URL to add the product to the cart.',
                                examples: [
                                  'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                                ],
                              }),
                            commertialOffer: z
                              .object({
                                AvailableQuantity: z
                                  .int()
                                  .meta({
                                    description: 'Use the `IsAvailable` field instead.',
                                    examples: [16],
                                  }),
                                BuyTogether: z
                                  .array(z.any())
                                  .meta({
                                    description:
                                      'Array of other products that can be bought together with the product in question.',
                                    examples: [[]],
                                  }),
                                CacheVersionUsedToCallCheckout: z
                                  .string()
                                  .meta({
                                    description: 'Cache version used to call checkout.',
                                    examples: ['95EF7E5476DF276E679167A399FE3103_'],
                                  }),
                                DeliverySlaSamples: z
                                  .array(
                                    z
                                      .object({
                                        DeliverySlaPerTypes: z
                                          .array(z.any())
                                          .meta({
                                            description: 'Delivery SLA per types.',
                                            examples: [[]],
                                          }),
                                        Region: z
                                          .string()
                                          .nullable()
                                          .meta({ description: 'Region.', examples: [null] }),
                                      })
                                      .meta({
                                        examples: [{ DeliverySlaPerTypes: [], Region: null }],
                                      }),
                                  )
                                  .meta({
                                    description: 'Delivery SLA samples.',
                                    examples: [[{ DeliverySlaPerTypes: [], Region: null }]],
                                  }),
                                DeliverySlaSamplesPerRegion: z
                                  .object({
                                    '0': z
                                      .object({
                                        DeliverySlaPerTypes: z
                                          .array(z.any())
                                          .meta({
                                            description: 'Delivery SLA per types.',
                                            examples: [[]],
                                          }),
                                        Region: z
                                          .string()
                                          .nullable()
                                          .meta({ description: 'Region.', examples: [''] }),
                                      })
                                      .meta({
                                        description: 'Delivery SLA ID.',
                                        examples: [{ DeliverySlaPerTypes: [], Region: null }],
                                      })
                                      .exactOptional(),
                                  })
                                  .meta({
                                    description: 'Delivery SLA samples per region.',
                                    examples: [
                                      { '0': { DeliverySlaPerTypes: [], Region: 'null' } },
                                    ],
                                  }),
                                DiscountHighLight: z
                                  .array(z.any())
                                  .meta({ description: 'Discount hightlight.', examples: [[]] }),
                                GetInfoErrorMessage: z
                                  .string()
                                  .nullable()
                                  .meta({
                                    description: 'Get info error message.',
                                    examples: [null],
                                  }),
                                GiftSkuIds: z
                                  .array(z.any())
                                  .meta({ description: 'Array of SKU gifts IDs.', examples: [[]] }),
                                Installments: z
                                  .array(
                                    z
                                      .object({
                                        InterestRate: z
                                          .number()
                                          .meta({
                                            description: 'Interest rate of the installment.',
                                            examples: [0],
                                          }),
                                        Name: z
                                          .string()
                                          .meta({
                                            description: 'Name of the installment.',
                                            examples: ['Visa à vista'],
                                          }),
                                        NumberOfInstallments: z
                                          .int()
                                          .meta({
                                            description: 'Number of the installment.',
                                            examples: [1],
                                          }),
                                        PaymentSystemGroupName: z
                                          .string()
                                          .meta({
                                            description:
                                              'Payment system group name of the installment.',
                                            examples: ['creditCardPaymentGroup'],
                                          }),
                                        PaymentSystemName: z
                                          .string()
                                          .meta({
                                            description: 'Payment system name of the installment.',
                                            examples: ['Visa'],
                                          }),
                                        TotalValuePlusInterestRate: z
                                          .number()
                                          .meta({
                                            description:
                                              'Total value plus interest rate of the installment.',
                                            examples: [42],
                                          }),
                                        Value: z
                                          .number()
                                          .meta({
                                            description: 'Value of the installment.',
                                            examples: [42],
                                          }),
                                      })
                                      .meta({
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
                                  )
                                  .meta({
                                    description: 'Installments options.',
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
                                IsAvailable: z
                                  .boolean()
                                  .meta({
                                    description: 'If the product is available or not.',
                                    examples: [true],
                                  }),
                                ItemMetadataAttachment: z
                                  .array(z.any())
                                  .meta({
                                    description: 'Item metadata attachment.',
                                    examples: [[]],
                                  }),
                                ListPrice: z
                                  .number()
                                  .meta({
                                    description: 'List price of the product.',
                                    examples: [42],
                                  }),
                                PaymentOptions: z
                                  .object({
                                    availableAccounts: z
                                      .array(z.any())
                                      .meta({ description: 'Available accounts.', examples: [[]] }),
                                    availableTokens: z
                                      .array(z.any())
                                      .meta({ description: 'Available tokens.', examples: [[]] }),
                                    giftCardMessages: z
                                      .array(z.any())
                                      .meta({ description: 'GiftCardMessages.', examples: [[]] }),
                                    giftCards: z
                                      .array(z.any())
                                      .meta({ description: 'GiftCards.', examples: [[]] }),
                                    installmentOptions: z
                                      .array(
                                        z
                                          .object({
                                            bin: z
                                              .string()
                                              .nullable()
                                              .meta({ description: 'Bin.', examples: [null] }),
                                            installments: z
                                              .array(
                                                z
                                                  .object({
                                                    count: z
                                                      .int()
                                                      .meta({
                                                        description: 'Count.',
                                                        examples: [1],
                                                      }),
                                                    hasInterestRate: z
                                                      .boolean()
                                                      .meta({
                                                        description: 'Has interest rate.',
                                                        examples: [false],
                                                      }),
                                                    interestRate: z
                                                      .int()
                                                      .meta({
                                                        description: 'Interest rate.',
                                                        examples: [0],
                                                      }),
                                                    sellerMerchantInstallments: z
                                                      .array(
                                                        z
                                                          .object({
                                                            count: z
                                                              .int()
                                                              .meta({
                                                                description: 'Count.',
                                                                examples: [1],
                                                              }),
                                                            hasInterestRate: z
                                                              .boolean()
                                                              .meta({
                                                                description: 'Has interest rate.',
                                                                examples: [false],
                                                              }),
                                                            id: z
                                                              .string()
                                                              .meta({
                                                                description: 'ID.',
                                                                examples: ['MERCH'],
                                                              }),
                                                            interestRate: z
                                                              .int()
                                                              .meta({
                                                                description: 'Interest rate.',
                                                                examples: [0],
                                                              }),
                                                            total: z
                                                              .int()
                                                              .meta({
                                                                description: 'Total.',
                                                                examples: [4200],
                                                              }),
                                                            value: z
                                                              .int()
                                                              .meta({
                                                                description: 'Value.',
                                                                examples: [4200],
                                                              }),
                                                          })
                                                          .meta({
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
                                                      )
                                                      .meta({
                                                        description:
                                                          'Seller merchant installments.',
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
                                                    total: z
                                                      .int()
                                                      .meta({
                                                        description: 'Total.',
                                                        examples: [4200],
                                                      }),
                                                    value: z
                                                      .int()
                                                      .meta({
                                                        description: 'Value.',
                                                        examples: [4200],
                                                      }),
                                                  })
                                                  .meta({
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
                                              )
                                              .meta({
                                                description: 'Installments.',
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
                                            paymentGroupName: z
                                              .string()
                                              .meta({
                                                description: 'Payment group name.',
                                                examples: ['creditCardPaymentGroup'],
                                              }),
                                            paymentName: z
                                              .string()
                                              .meta({
                                                description: 'Payment name.',
                                                examples: ['Visa'],
                                              }),
                                            paymentSystem: z
                                              .string()
                                              .meta({
                                                description: 'Payment system.',
                                                examples: ['2'],
                                              }),
                                            value: z
                                              .int()
                                              .meta({ description: 'Value.', examples: [4200] }),
                                          })
                                          .meta({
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
                                      )
                                      .meta({
                                        description: 'installment options.',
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
                                    paymentSystems: z
                                      .array(
                                        z
                                          .object({
                                            availablePayments: z
                                              .string()
                                              .nullable()
                                              .meta({
                                                description: 'Available payments.',
                                                examples: [''],
                                              }),
                                            description: z
                                              .string()
                                              .nullable()
                                              .meta({
                                                description: 'Description.',
                                                examples: [''],
                                              }),
                                            dueDate: z
                                              .string()
                                              .meta({
                                                description: 'Due date.',
                                                examples: ['2021-07-01T18:43:00.0264384Z'],
                                              }),
                                            groupName: z
                                              .string()
                                              .meta({
                                                description: 'Group name.',
                                                examples: ['promissoryPaymentGroup'],
                                              }),
                                            id: z
                                              .int()
                                              .meta({ description: 'ID.', examples: [17] }),
                                            isCustom: z
                                              .boolean()
                                              .meta({
                                                description: 'If is custom or not.',
                                                examples: [false],
                                              }),
                                            name: z
                                              .string()
                                              .meta({
                                                description: 'Name.',
                                                examples: ['Promissory'],
                                              }),
                                            requiresAuthentication: z
                                              .boolean()
                                              .meta({
                                                description: 'If requires authentication.',
                                                examples: [false],
                                              }),
                                            requiresDocument: z
                                              .boolean()
                                              .meta({
                                                description: 'If requires document or not.',
                                                examples: [false],
                                              }),
                                            stringId: z
                                              .string()
                                              .meta({
                                                description: 'String ID.',
                                                examples: ['17'],
                                              }),
                                            template: z
                                              .string()
                                              .meta({
                                                description: 'Template.',
                                                examples: ['promissoryPaymentGroup-template'],
                                              }),
                                            validator: z
                                              .string()
                                              .nullable()
                                              .meta({ description: 'Validator.', examples: [''] }),
                                          })
                                          .meta({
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
                                      )
                                      .meta({
                                        description: 'Payment systems.',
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
                                    payments: z
                                      .array(z.any())
                                      .meta({ description: 'Payments.', examples: [[]] }),
                                  })
                                  .meta({
                                    description: 'Payment options.',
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
                                Price: z
                                  .number()
                                  .meta({ description: 'Price of the product.', examples: [42] }),
                                PriceValidUntil: z
                                  .string()
                                  .meta({
                                    description: 'Price of the product valid until a certain date.',
                                    examples: ['4000-01-01T03:00:00Z'],
                                  }),
                                PriceWithoutDiscount: z
                                  .number()
                                  .meta({
                                    description: 'Price of the product without discount.',
                                    examples: [42],
                                  }),
                                RewardValue: z
                                  .number()
                                  .meta({
                                    description: 'Reward value of the product.',
                                    examples: [0],
                                  }),
                                SaleChannel: z
                                  .int()
                                  .meta({
                                    description: 'Trade policy which the product is contained.',
                                    examples: [0],
                                  }),
                                Tax: z
                                  .number()
                                  .meta({ description: 'Tax of the product.', examples: [0] }),
                                Teasers: z
                                  .array(z.any())
                                  .meta({ description: 'Teasers.', examples: [[]] }),
                              })
                              .meta({
                                description: 'AKA Commertial Condition.',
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
                            sellerDefault: z
                              .boolean()
                              .meta({
                                description: 'If the seller is default or not.',
                                examples: [true],
                              }),
                            sellerId: z
                              .string()
                              .meta({ description: 'SKU seller ID.', examples: ['1'] }),
                            sellerName: z
                              .string()
                              .meta({
                                description: 'SKU seller name.',
                                examples: ['COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE'],
                              }),
                          })
                          .meta({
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
                      )
                      .meta({
                        description: 'Array of SKU sellers.',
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
                    unitMultiplier: z
                      .number()
                      .meta({
                        description:
                          'numerical unit that multiplies the selected quantity of the product when it is inserted in the cart.',
                        examples: [1],
                      }),
                  })
                  .meta({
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
              )
              .meta({
                description: 'Array containing the product SKU general information.',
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
            link: z
              .string()
              .meta({
                description: 'Product URL.',
                examples: ['https://merch.vtexcommercestable.com.br/kit-6-cerveja-hoegaarden/p'],
              }),
            linkText: z
              .string()
              .meta({ description: 'Product URL.', examples: ['kit-6-cerveja-hoegaarden'] }),
            metaTagDescription: z
              .string()
              .meta({
                description:
                  "Brief description of the category. It's recommended that you don't exceed 150 characters so that the search engines can display it correctly in the results page.",
                examples: ['Category for Beers'],
              }),
            productClusters: z
              .object({})
              .meta({
                description: "Product clusters' IDs and names.",
                examples: [
                  {
                    '138': 'teste2',
                    '143': 'NaoPesquisavel',
                    '146': 'colecaotestesubcategoria',
                    '161': 'merch_import_test1',
                  },
                ],
              }),
            productId: z
              .string()
              .meta({ description: 'Product unique identifier.', examples: ['35'] }),
            productName: z
              .string()
              .meta({ description: 'Product name.', examples: ['Kit de Hoegaarden'] }),
            productReference: z
              .string()
              .meta({ description: 'Product reference.', examples: ['000806'] }),
            productReferenceCode: z
              .int()
              .nullable()
              .meta({ description: 'Product reference ID.', examples: [1234] }),
            productTitle: z
              .string()
              .meta({
                description:
                  'Text that is in the browser tab and corresponds to the title of the product page. This field is important for SEO.',
                examples: ['Kit 6 cerveja Hoegaarden'],
              }),
            releaseDate: z
              .string()
              .meta({ description: 'Product release date.', examples: ['2020-10-07T00:00:00'] }),
            searchableClusters: z
              .object({})
              .meta({
                description: 'Searchable clusters IDs and names',
                examples: [{ '138': 'teste2' }],
              }),
          })
          .refine((val) =>
            [
              'Percentuals',
              'Percentual',
              'Total',
              'Teste de Api',
              'Ale',
              'Teste da Api2',
              'Alcool',
            ].every((key) => key in val),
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
    .input(z.object({ productId: z.string().meta({ examples: ['1'] }) }))
    .output(
      z.array(
        z
          .looseObject({
            allSpecifications: z
              .array(
                z
                  .string()
                  .meta({ description: 'Product specification.', examples: ['Percentual'] }),
              )
              .meta({
                description: "Array of the product's specifications.",
                examples: [['Percentuals', 'Percentual']],
              }),
            allSpecificationsGroups: z
              .array(
                z
                  .string()
                  .meta({
                    description: 'Product specification group',
                    examples: ['Teste da Api2'],
                  }),
              )
              .meta({
                description: "Array of the product's specifications groups.",
                examples: [['Total', 'Teste da Api2']],
              }),
            brand: z.string().meta({ description: 'Brand name.', examples: ['Hoegaarden'] }),
            brandId: z.int().meta({ description: 'Product brand ID.', examples: [2000004] }),
            brandImageUrl: z
              .string()
              .meta({
                description: "Product's brand image URL.",
                examples: ['https://merch.vteximg.com.br/arquivos/ids/155532/hoegardden-logo.jpg'],
              }),
            categories: z
              .array(z.any())
              .meta({
                description: "Array of the product's categories URLs.",
                examples: [['/Beers Beers Mesmo/']],
              }),
            categoriesIds: z
              .array(z.any())
              .meta({ description: "Array of the product's categories IDs.", examples: [['/1/']] }),
            categoryId: z.string().meta({ description: 'Product category ID.', examples: ['1'] }),
            clusterHighlights: z
              .object({})
              .meta({
                description: 'Cluster highlight ID and name.',
                examples: [{ '138': 'teste2' }],
              }),
            description: z
              .string()
              .nullable()
              .meta({
                description:
                  'Description of the main information related to the product. A simple and easy to understand summary for the customer.',
                examples: ['Description example'],
              }),
            items: z
              .array(
                z
                  .object({
                    Videos: z.array(z.any()).meta({ description: 'Videos.', examples: [[]] }),
                    complementName: z
                      .string()
                      .meta({ description: 'SKU complement name.', examples: ['Complement name'] }),
                    ean: z
                      .string()
                      .meta({
                        description:
                          'SKU unique identification code (barcode), accepts up to 13 numerical characters.',
                        examples: ['12345567'],
                      }),
                    estimatedDateArrival: z
                      .string()
                      .nullable()
                      .meta({ description: 'Estimated date arrival.', examples: [''] }),
                    images: z
                      .array(
                        z
                          .object({
                            imageId: z
                              .string()
                              .meta({ description: 'Image ID.', examples: ['155489'] }),
                            imageLabel: z
                              .string()
                              .meta({ description: 'Image label.', examples: ['Label test'] }),
                            imageLastModified: z
                              .string()
                              .meta({
                                description: 'Date and time of the last update of the image.',
                                examples: ['2020-10-07T12:49:27.5800000Z'],
                              }),
                            imageTag: z
                              .string()
                              .meta({
                                description: 'Image tag.',
                                examples: [
                                  '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                                ],
                              }),
                            imageText: z
                              .string()
                              .nullable()
                              .meta({ description: 'Image text.', examples: ['hoegaarden-kit'] }),
                            imageUrl: z
                              .string()
                              .meta({
                                description: 'Image URL.',
                                examples: [
                                  'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                                ],
                              }),
                          })
                          .meta({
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
                      )
                      .meta({
                        description: 'Array of information about the SKU image.',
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
                    isKit: z
                      .boolean()
                      .meta({ description: 'If the SKU is part of a kit.', examples: [true] }),
                    itemId: z.string().meta({ description: 'SKU ID.', examples: ['310118469'] }),
                    kitItems: z
                      .array(
                        z
                          .object({
                            amount: z
                              .int()
                              .meta({
                                description: 'Amount of the SKU component in the kit.',
                                examples: [6],
                              }),
                            itemId: z
                              .string()
                              .meta({
                                description: 'SKU kit component ID.',
                                examples: ['310118466'],
                              }),
                          })
                          .meta({ examples: [{ amount: 6, itemId: '310118466' }] }),
                      )
                      .meta({
                        description: 'Array with information of SKUs components from a Kit.',
                        examples: [[{ amount: 6, itemId: '310118466' }]],
                      }),
                    measurementUnit: z
                      .string()
                      .meta({
                        description:
                          "Used only in cases when you need to convert the unit of measure for sale. In common cases, use 'un'.",
                        examples: ['un'],
                      }),
                    modalType: z
                      .string()
                      .nullable()
                      .meta({ description: 'Modal Type.', examples: ['Modal Type test'] }),
                    name: z.string().meta({ description: 'SKU name.', examples: ['Kit com 6'] }),
                    nameComplete: z
                      .string()
                      .meta({
                        description: 'SKU complete name.',
                        examples: ['Kit de Hoegaarden Kit com 6'],
                      }),
                    referenceId: z
                      .array(
                        z
                          .object({
                            Key: z
                              .string()
                              .meta({ description: 'Reference Code.', examples: ['RefId'] }),
                            Value: z
                              .string()
                              .meta({
                                description:
                                  'Unique reference code used internally for organizational purposes.',
                                examples: ['000806'],
                              }),
                          })
                          .meta({ examples: [{ Key: 'RefId', Value: '000806' }] }),
                      )
                      .meta({
                        description: 'Reference code ID.',
                        examples: [[{ Key: 'RefId', Value: '000806' }]],
                      }),
                    sellers: z
                      .array(
                        z
                          .object({
                            addToCartLink: z
                              .string()
                              .meta({
                                description: 'URL to add the product to the cart.',
                                examples: [
                                  'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                                ],
                              }),
                            commertialOffer: z
                              .object({
                                AvailableQuantity: z
                                  .int()
                                  .meta({
                                    description: 'Use the `IsAvailable` field instead.',
                                    examples: [16],
                                  }),
                                BuyTogether: z
                                  .array(z.any())
                                  .meta({
                                    description:
                                      'Array of other products that can be bought together with the product in question.',
                                    examples: [[]],
                                  }),
                                CacheVersionUsedToCallCheckout: z
                                  .string()
                                  .meta({
                                    description: 'Cache version used to call checkout.',
                                    examples: ['95EF7E5476DF276E679167A399FE3103_'],
                                  }),
                                DeliverySlaSamples: z
                                  .array(
                                    z
                                      .object({
                                        DeliverySlaPerTypes: z
                                          .array(z.any())
                                          .meta({
                                            description: 'Delivery SLA per types.',
                                            examples: [[]],
                                          }),
                                        Region: z
                                          .string()
                                          .nullable()
                                          .meta({ description: 'Region.', examples: [null] }),
                                      })
                                      .meta({
                                        examples: [{ DeliverySlaPerTypes: [], Region: null }],
                                      }),
                                  )
                                  .meta({
                                    description: 'Delivery SLA samples.',
                                    examples: [[{ DeliverySlaPerTypes: [], Region: null }]],
                                  }),
                                DeliverySlaSamplesPerRegion: z
                                  .object({
                                    '0': z
                                      .object({
                                        DeliverySlaPerTypes: z
                                          .array(z.any())
                                          .meta({
                                            description: 'Delivery SLA per types.',
                                            examples: [[]],
                                          }),
                                        Region: z
                                          .string()
                                          .nullable()
                                          .meta({ description: 'Region.', examples: [''] }),
                                      })
                                      .meta({
                                        description: 'Delivery SLA ID.',
                                        examples: [{ DeliverySlaPerTypes: [], Region: null }],
                                      })
                                      .exactOptional(),
                                  })
                                  .meta({
                                    description: 'Delivery SLA samples per region.',
                                    examples: [
                                      { '0': { DeliverySlaPerTypes: [], Region: 'null' } },
                                    ],
                                  }),
                                DiscountHighLight: z
                                  .array(z.any())
                                  .meta({ description: 'Discount hightlight.', examples: [[]] }),
                                GetInfoErrorMessage: z
                                  .string()
                                  .nullable()
                                  .meta({
                                    description: 'Get info error message.',
                                    examples: [null],
                                  }),
                                GiftSkuIds: z
                                  .array(z.any())
                                  .meta({ description: 'Array of SKU gifts IDs.', examples: [[]] }),
                                Installments: z
                                  .array(
                                    z
                                      .object({
                                        InterestRate: z
                                          .number()
                                          .meta({
                                            description: 'Interest rate of the installment.',
                                            examples: [0],
                                          }),
                                        Name: z
                                          .string()
                                          .meta({
                                            description: 'Name of the installment.',
                                            examples: ['Visa à vista'],
                                          }),
                                        NumberOfInstallments: z
                                          .int()
                                          .meta({
                                            description: 'Number of the installment.',
                                            examples: [1],
                                          }),
                                        PaymentSystemGroupName: z
                                          .string()
                                          .meta({
                                            description:
                                              'Payment system group name of the installment.',
                                            examples: ['creditCardPaymentGroup'],
                                          }),
                                        PaymentSystemName: z
                                          .string()
                                          .meta({
                                            description: 'Payment system name of the installment.',
                                            examples: ['Visa'],
                                          }),
                                        TotalValuePlusInterestRate: z
                                          .number()
                                          .meta({
                                            description:
                                              'Total value plus interest rate of the installment.',
                                            examples: [42],
                                          }),
                                        Value: z
                                          .number()
                                          .meta({
                                            description: 'Value of the installment.',
                                            examples: [42],
                                          }),
                                      })
                                      .meta({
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
                                  )
                                  .meta({
                                    description: 'Installments options.',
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
                                IsAvailable: z
                                  .boolean()
                                  .meta({
                                    description: 'If the product is available or not.',
                                    examples: [true],
                                  }),
                                ItemMetadataAttachment: z
                                  .array(z.any())
                                  .meta({
                                    description: 'Item metadata attachment.',
                                    examples: [[]],
                                  }),
                                ListPrice: z
                                  .number()
                                  .meta({
                                    description: 'List price of the product.',
                                    examples: [42],
                                  }),
                                PaymentOptions: z
                                  .object({
                                    availableAccounts: z
                                      .array(z.any())
                                      .meta({ description: 'Available accounts.', examples: [[]] }),
                                    availableTokens: z
                                      .array(z.any())
                                      .meta({ description: 'Available tokens.', examples: [[]] }),
                                    giftCardMessages: z
                                      .array(z.any())
                                      .meta({ description: 'GiftCardMessages.', examples: [[]] }),
                                    giftCards: z
                                      .array(z.any())
                                      .meta({ description: 'GiftCards.', examples: [[]] }),
                                    installmentOptions: z
                                      .array(
                                        z
                                          .object({
                                            bin: z
                                              .string()
                                              .nullable()
                                              .meta({ description: 'Bin.', examples: [null] }),
                                            installments: z
                                              .array(
                                                z
                                                  .object({
                                                    count: z
                                                      .int()
                                                      .meta({
                                                        description: 'Count.',
                                                        examples: [1],
                                                      }),
                                                    hasInterestRate: z
                                                      .boolean()
                                                      .meta({
                                                        description: 'Has interest rate.',
                                                        examples: [false],
                                                      }),
                                                    interestRate: z
                                                      .int()
                                                      .meta({
                                                        description: 'Interest rate.',
                                                        examples: [0],
                                                      }),
                                                    sellerMerchantInstallments: z
                                                      .array(
                                                        z
                                                          .object({
                                                            count: z
                                                              .int()
                                                              .meta({
                                                                description: 'Count.',
                                                                examples: [1],
                                                              }),
                                                            hasInterestRate: z
                                                              .boolean()
                                                              .meta({
                                                                description: 'Has interest rate.',
                                                                examples: [false],
                                                              }),
                                                            id: z
                                                              .string()
                                                              .meta({
                                                                description: 'ID.',
                                                                examples: ['MERCH'],
                                                              }),
                                                            interestRate: z
                                                              .int()
                                                              .meta({
                                                                description: 'Interest rate.',
                                                                examples: [0],
                                                              }),
                                                            total: z
                                                              .int()
                                                              .meta({
                                                                description: 'Total.',
                                                                examples: [4200],
                                                              }),
                                                            value: z
                                                              .int()
                                                              .meta({
                                                                description: 'Value.',
                                                                examples: [4200],
                                                              }),
                                                          })
                                                          .meta({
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
                                                      )
                                                      .meta({
                                                        description:
                                                          'Seller merchant installments.',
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
                                                    total: z
                                                      .int()
                                                      .meta({
                                                        description: 'Total.',
                                                        examples: [4200],
                                                      }),
                                                    value: z
                                                      .int()
                                                      .meta({
                                                        description: 'Value.',
                                                        examples: [4200],
                                                      }),
                                                  })
                                                  .meta({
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
                                              )
                                              .meta({
                                                description: 'Installments.',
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
                                            paymentGroupName: z
                                              .string()
                                              .meta({
                                                description: 'Payment group name.',
                                                examples: ['creditCardPaymentGroup'],
                                              }),
                                            paymentName: z
                                              .string()
                                              .meta({
                                                description: 'Payment name.',
                                                examples: ['Visa'],
                                              }),
                                            paymentSystem: z
                                              .string()
                                              .meta({
                                                description: 'Payment system.',
                                                examples: ['2'],
                                              }),
                                            value: z
                                              .int()
                                              .meta({ description: 'Value.', examples: [4200] }),
                                          })
                                          .meta({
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
                                      )
                                      .meta({
                                        description: 'installment options.',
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
                                    paymentSystems: z
                                      .array(
                                        z
                                          .object({
                                            availablePayments: z
                                              .string()
                                              .nullable()
                                              .meta({
                                                description: 'Available payments.',
                                                examples: [''],
                                              }),
                                            description: z
                                              .string()
                                              .nullable()
                                              .meta({
                                                description: 'Description.',
                                                examples: [''],
                                              }),
                                            dueDate: z
                                              .string()
                                              .meta({
                                                description: 'Due date.',
                                                examples: ['2021-07-01T18:43:00.0264384Z'],
                                              }),
                                            groupName: z
                                              .string()
                                              .meta({
                                                description: 'Group name.',
                                                examples: ['promissoryPaymentGroup'],
                                              }),
                                            id: z
                                              .int()
                                              .meta({ description: 'ID.', examples: [17] }),
                                            isCustom: z
                                              .boolean()
                                              .meta({
                                                description: 'If is custom or not.',
                                                examples: [false],
                                              }),
                                            name: z
                                              .string()
                                              .meta({
                                                description: 'Name.',
                                                examples: ['Promissory'],
                                              }),
                                            requiresAuthentication: z
                                              .boolean()
                                              .meta({
                                                description: 'If requires authentication.',
                                                examples: [false],
                                              }),
                                            requiresDocument: z
                                              .boolean()
                                              .meta({
                                                description: 'If requires document or not.',
                                                examples: [false],
                                              }),
                                            stringId: z
                                              .string()
                                              .meta({
                                                description: 'String ID.',
                                                examples: ['17'],
                                              }),
                                            template: z
                                              .string()
                                              .meta({
                                                description: 'Template.',
                                                examples: ['promissoryPaymentGroup-template'],
                                              }),
                                            validator: z
                                              .string()
                                              .nullable()
                                              .meta({ description: 'Validator.', examples: [''] }),
                                          })
                                          .meta({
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
                                      )
                                      .meta({
                                        description: 'Payment systems.',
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
                                    payments: z
                                      .array(z.any())
                                      .meta({ description: 'Payments.', examples: [[]] }),
                                  })
                                  .meta({
                                    description: 'Payment options.',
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
                                Price: z
                                  .number()
                                  .meta({ description: 'Price of the product.', examples: [42] }),
                                PriceValidUntil: z
                                  .string()
                                  .meta({
                                    description: 'Price of the product valid until a certain date.',
                                    examples: ['4000-01-01T03:00:00Z'],
                                  }),
                                PriceWithoutDiscount: z
                                  .number()
                                  .meta({
                                    description: 'Price of the product without discount.',
                                    examples: [42],
                                  }),
                                RewardValue: z
                                  .number()
                                  .meta({
                                    description: 'Reward value of the product.',
                                    examples: [0],
                                  }),
                                SaleChannel: z
                                  .int()
                                  .meta({
                                    description: 'Trade policy which the product is contained.',
                                    examples: [0],
                                  }),
                                Tax: z
                                  .number()
                                  .meta({ description: 'Tax of the product.', examples: [0] }),
                                Teasers: z
                                  .array(z.any())
                                  .meta({ description: 'Teasers.', examples: [[]] }),
                              })
                              .meta({
                                description: 'AKA Commertial Condition.',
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
                            sellerDefault: z
                              .boolean()
                              .meta({
                                description: 'If the seller is default or not.',
                                examples: [true],
                              }),
                            sellerId: z
                              .string()
                              .meta({ description: 'SKU seller ID.', examples: ['1'] }),
                            sellerName: z
                              .string()
                              .meta({
                                description: 'SKU seller name.',
                                examples: ['COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE'],
                              }),
                          })
                          .meta({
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
                      )
                      .meta({
                        description: 'Array of SKU sellers.',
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
                    unitMultiplier: z
                      .number()
                      .meta({
                        description:
                          'numerical unit that multiplies the selected quantity of the product when it is inserted in the cart.',
                        examples: [1],
                      }),
                  })
                  .meta({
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
              )
              .meta({
                description: 'Array containing the product SKU general information.',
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
            link: z
              .string()
              .meta({
                description: 'Product URL.',
                examples: ['https://merch.vtexcommercestable.com.br/kit-6-cerveja-hoegaarden/p'],
              }),
            linkText: z
              .string()
              .meta({ description: 'Product URL.', examples: ['kit-6-cerveja-hoegaarden'] }),
            metaTagDescription: z
              .string()
              .meta({
                description:
                  "Brief description of the category. It's recommended that you don't exceed 150 characters so that the search engines can display it correctly in the results page.",
                examples: ['Category for Beers'],
              }),
            productClusters: z
              .object({})
              .meta({
                description: "Product clusters' IDs and names.",
                examples: [
                  {
                    '138': 'teste2',
                    '143': 'NaoPesquisavel',
                    '146': 'colecaotestesubcategoria',
                    '161': 'merch_import_test1',
                  },
                ],
              }),
            productId: z
              .string()
              .meta({ description: 'Product unique identifier.', examples: ['35'] }),
            productName: z
              .string()
              .meta({ description: 'Product name.', examples: ['Kit de Hoegaarden'] }),
            productReference: z
              .string()
              .meta({ description: 'Product reference.', examples: ['000806'] }),
            productReferenceCode: z
              .int()
              .nullable()
              .meta({ description: 'Product reference ID.', examples: [1234] }),
            productTitle: z
              .string()
              .meta({
                description:
                  'Text that is in the browser tab and corresponds to the title of the product page. This field is important for SEO.',
                examples: ['Kit 6 cerveja Hoegaarden'],
              }),
            releaseDate: z
              .string()
              .meta({ description: 'Product release date.', examples: ['2020-10-07T00:00:00'] }),
            searchableClusters: z
              .object({})
              .meta({
                description: 'Searchable clusters IDs and names',
                examples: [{ '138': 'teste2' }],
              }),
          })
          .refine((val) =>
            [
              'Percentuals',
              'Percentual',
              'Total',
              'Teste de Api',
              'Ale',
              'Teste da Api2',
              'Alcool',
            ].every((key) => key in val),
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
      z.object({
        productId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    )
    .output(
      z.array(
        z
          .looseObject({
            allSpecifications: z
              .array(
                z
                  .string()
                  .meta({ description: 'Product specification.', examples: ['Percentual'] }),
              )
              .meta({
                description: "Array of the product's specifications.",
                examples: [['Percentuals', 'Percentual']],
              }),
            allSpecificationsGroups: z
              .array(
                z
                  .string()
                  .meta({
                    description: 'Product specification group',
                    examples: ['Teste da Api2'],
                  }),
              )
              .meta({
                description: "Array of the product's specifications groups.",
                examples: [['Total', 'Teste da Api2']],
              }),
            brand: z.string().meta({ description: 'Brand name.', examples: ['Hoegaarden'] }),
            brandId: z.int().meta({ description: 'Product brand ID.', examples: [2000004] }),
            brandImageUrl: z
              .string()
              .meta({
                description: "Product's brand image URL.",
                examples: ['https://merch.vteximg.com.br/arquivos/ids/155532/hoegardden-logo.jpg'],
              }),
            categories: z
              .array(z.any())
              .meta({
                description: "Array of the product's categories URLs.",
                examples: [['/Beers Beers Mesmo/']],
              }),
            categoriesIds: z
              .array(z.any())
              .meta({ description: "Array of the product's categories IDs.", examples: [['/1/']] }),
            categoryId: z.string().meta({ description: 'Product category ID.', examples: ['1'] }),
            clusterHighlights: z
              .object({})
              .meta({
                description: 'Cluster highlight ID and name.',
                examples: [{ '138': 'teste2' }],
              }),
            description: z
              .string()
              .nullable()
              .meta({
                description:
                  'Description of the main information related to the product. A simple and easy to understand summary for the customer.',
                examples: ['Description example'],
              }),
            items: z
              .array(
                z
                  .object({
                    Videos: z.array(z.any()).meta({ description: 'Videos.', examples: [[]] }),
                    complementName: z
                      .string()
                      .meta({ description: 'SKU complement name.', examples: ['Complement name'] }),
                    ean: z
                      .string()
                      .meta({
                        description:
                          'SKU unique identification code (barcode), accepts up to 13 numerical characters.',
                        examples: ['12345567'],
                      }),
                    estimatedDateArrival: z
                      .string()
                      .nullable()
                      .meta({ description: 'Estimated date arrival.', examples: [''] }),
                    images: z
                      .array(
                        z
                          .object({
                            imageId: z
                              .string()
                              .meta({ description: 'Image ID.', examples: ['155489'] }),
                            imageLabel: z
                              .string()
                              .meta({ description: 'Image label.', examples: ['Label test'] }),
                            imageLastModified: z
                              .string()
                              .meta({
                                description: 'Date and time of the last update of the image.',
                                examples: ['2020-10-07T12:49:27.5800000Z'],
                              }),
                            imageTag: z
                              .string()
                              .meta({
                                description: 'Image tag.',
                                examples: [
                                  '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                                ],
                              }),
                            imageText: z
                              .string()
                              .nullable()
                              .meta({ description: 'Image text.', examples: ['hoegaarden-kit'] }),
                            imageUrl: z
                              .string()
                              .meta({
                                description: 'Image URL.',
                                examples: [
                                  'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                                ],
                              }),
                          })
                          .meta({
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
                      )
                      .meta({
                        description: 'Array of information about the SKU image.',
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
                    isKit: z
                      .boolean()
                      .meta({ description: 'If the SKU is part of a kit.', examples: [true] }),
                    itemId: z.string().meta({ description: 'SKU ID.', examples: ['310118469'] }),
                    kitItems: z
                      .array(
                        z
                          .object({
                            amount: z
                              .int()
                              .meta({
                                description: 'Amount of the SKU component in the kit.',
                                examples: [6],
                              }),
                            itemId: z
                              .string()
                              .meta({
                                description: 'SKU kit component ID.',
                                examples: ['310118466'],
                              }),
                          })
                          .meta({ examples: [{ amount: 6, itemId: '310118466' }] }),
                      )
                      .meta({
                        description: 'Array with information of SKUs components from a Kit.',
                        examples: [[{ amount: 6, itemId: '310118466' }]],
                      }),
                    measurementUnit: z
                      .string()
                      .meta({
                        description:
                          "Used only in cases when you need to convert the unit of measure for sale. In common cases, use 'un'.",
                        examples: ['un'],
                      }),
                    modalType: z
                      .string()
                      .nullable()
                      .meta({ description: 'Modal Type.', examples: ['Modal Type test'] }),
                    name: z.string().meta({ description: 'SKU name.', examples: ['Kit com 6'] }),
                    nameComplete: z
                      .string()
                      .meta({
                        description: 'SKU complete name.',
                        examples: ['Kit de Hoegaarden Kit com 6'],
                      }),
                    referenceId: z
                      .array(
                        z
                          .object({
                            Key: z
                              .string()
                              .meta({ description: 'Reference Code.', examples: ['RefId'] }),
                            Value: z
                              .string()
                              .meta({
                                description:
                                  'Unique reference code used internally for organizational purposes.',
                                examples: ['000806'],
                              }),
                          })
                          .meta({ examples: [{ Key: 'RefId', Value: '000806' }] }),
                      )
                      .meta({
                        description: 'Reference code ID.',
                        examples: [[{ Key: 'RefId', Value: '000806' }]],
                      }),
                    sellers: z
                      .array(
                        z
                          .object({
                            addToCartLink: z
                              .string()
                              .meta({
                                description: 'URL to add the product to the cart.',
                                examples: [
                                  'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                                ],
                              }),
                            commertialOffer: z
                              .object({
                                AvailableQuantity: z
                                  .int()
                                  .meta({
                                    description: 'Use the `IsAvailable` field instead.',
                                    examples: [16],
                                  }),
                                BuyTogether: z
                                  .array(z.any())
                                  .meta({
                                    description:
                                      'Array of other products that can be bought together with the product in question.',
                                    examples: [[]],
                                  }),
                                CacheVersionUsedToCallCheckout: z
                                  .string()
                                  .meta({
                                    description: 'Cache version used to call checkout.',
                                    examples: ['95EF7E5476DF276E679167A399FE3103_'],
                                  }),
                                DeliverySlaSamples: z
                                  .array(
                                    z
                                      .object({
                                        DeliverySlaPerTypes: z
                                          .array(z.any())
                                          .meta({
                                            description: 'Delivery SLA per types.',
                                            examples: [[]],
                                          }),
                                        Region: z
                                          .string()
                                          .nullable()
                                          .meta({ description: 'Region.', examples: [null] }),
                                      })
                                      .meta({
                                        examples: [{ DeliverySlaPerTypes: [], Region: null }],
                                      }),
                                  )
                                  .meta({
                                    description: 'Delivery SLA samples.',
                                    examples: [[{ DeliverySlaPerTypes: [], Region: null }]],
                                  }),
                                DeliverySlaSamplesPerRegion: z
                                  .object({
                                    '0': z
                                      .object({
                                        DeliverySlaPerTypes: z
                                          .array(z.any())
                                          .meta({
                                            description: 'Delivery SLA per types.',
                                            examples: [[]],
                                          }),
                                        Region: z
                                          .string()
                                          .nullable()
                                          .meta({ description: 'Region.', examples: [''] }),
                                      })
                                      .meta({
                                        description: 'Delivery SLA ID.',
                                        examples: [{ DeliverySlaPerTypes: [], Region: null }],
                                      })
                                      .exactOptional(),
                                  })
                                  .meta({
                                    description: 'Delivery SLA samples per region.',
                                    examples: [
                                      { '0': { DeliverySlaPerTypes: [], Region: 'null' } },
                                    ],
                                  }),
                                DiscountHighLight: z
                                  .array(z.any())
                                  .meta({ description: 'Discount hightlight.', examples: [[]] }),
                                GetInfoErrorMessage: z
                                  .string()
                                  .nullable()
                                  .meta({
                                    description: 'Get info error message.',
                                    examples: [null],
                                  }),
                                GiftSkuIds: z
                                  .array(z.any())
                                  .meta({ description: 'Array of SKU gifts IDs.', examples: [[]] }),
                                Installments: z
                                  .array(
                                    z
                                      .object({
                                        InterestRate: z
                                          .number()
                                          .meta({
                                            description: 'Interest rate of the installment.',
                                            examples: [0],
                                          }),
                                        Name: z
                                          .string()
                                          .meta({
                                            description: 'Name of the installment.',
                                            examples: ['Visa à vista'],
                                          }),
                                        NumberOfInstallments: z
                                          .int()
                                          .meta({
                                            description: 'Number of the installment.',
                                            examples: [1],
                                          }),
                                        PaymentSystemGroupName: z
                                          .string()
                                          .meta({
                                            description:
                                              'Payment system group name of the installment.',
                                            examples: ['creditCardPaymentGroup'],
                                          }),
                                        PaymentSystemName: z
                                          .string()
                                          .meta({
                                            description: 'Payment system name of the installment.',
                                            examples: ['Visa'],
                                          }),
                                        TotalValuePlusInterestRate: z
                                          .number()
                                          .meta({
                                            description:
                                              'Total value plus interest rate of the installment.',
                                            examples: [42],
                                          }),
                                        Value: z
                                          .number()
                                          .meta({
                                            description: 'Value of the installment.',
                                            examples: [42],
                                          }),
                                      })
                                      .meta({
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
                                  )
                                  .meta({
                                    description: 'Installments options.',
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
                                IsAvailable: z
                                  .boolean()
                                  .meta({
                                    description: 'If the product is available or not.',
                                    examples: [true],
                                  }),
                                ItemMetadataAttachment: z
                                  .array(z.any())
                                  .meta({
                                    description: 'Item metadata attachment.',
                                    examples: [[]],
                                  }),
                                ListPrice: z
                                  .number()
                                  .meta({
                                    description: 'List price of the product.',
                                    examples: [42],
                                  }),
                                PaymentOptions: z
                                  .object({
                                    availableAccounts: z
                                      .array(z.any())
                                      .meta({ description: 'Available accounts.', examples: [[]] }),
                                    availableTokens: z
                                      .array(z.any())
                                      .meta({ description: 'Available tokens.', examples: [[]] }),
                                    giftCardMessages: z
                                      .array(z.any())
                                      .meta({ description: 'GiftCardMessages.', examples: [[]] }),
                                    giftCards: z
                                      .array(z.any())
                                      .meta({ description: 'GiftCards.', examples: [[]] }),
                                    installmentOptions: z
                                      .array(
                                        z
                                          .object({
                                            bin: z
                                              .string()
                                              .nullable()
                                              .meta({ description: 'Bin.', examples: [null] }),
                                            installments: z
                                              .array(
                                                z
                                                  .object({
                                                    count: z
                                                      .int()
                                                      .meta({
                                                        description: 'Count.',
                                                        examples: [1],
                                                      }),
                                                    hasInterestRate: z
                                                      .boolean()
                                                      .meta({
                                                        description: 'Has interest rate.',
                                                        examples: [false],
                                                      }),
                                                    interestRate: z
                                                      .int()
                                                      .meta({
                                                        description: 'Interest rate.',
                                                        examples: [0],
                                                      }),
                                                    sellerMerchantInstallments: z
                                                      .array(
                                                        z
                                                          .object({
                                                            count: z
                                                              .int()
                                                              .meta({
                                                                description: 'Count.',
                                                                examples: [1],
                                                              }),
                                                            hasInterestRate: z
                                                              .boolean()
                                                              .meta({
                                                                description: 'Has interest rate.',
                                                                examples: [false],
                                                              }),
                                                            id: z
                                                              .string()
                                                              .meta({
                                                                description: 'ID.',
                                                                examples: ['MERCH'],
                                                              }),
                                                            interestRate: z
                                                              .int()
                                                              .meta({
                                                                description: 'Interest rate.',
                                                                examples: [0],
                                                              }),
                                                            total: z
                                                              .int()
                                                              .meta({
                                                                description: 'Total.',
                                                                examples: [4200],
                                                              }),
                                                            value: z
                                                              .int()
                                                              .meta({
                                                                description: 'Value.',
                                                                examples: [4200],
                                                              }),
                                                          })
                                                          .meta({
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
                                                      )
                                                      .meta({
                                                        description:
                                                          'Seller merchant installments.',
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
                                                    total: z
                                                      .int()
                                                      .meta({
                                                        description: 'Total.',
                                                        examples: [4200],
                                                      }),
                                                    value: z
                                                      .int()
                                                      .meta({
                                                        description: 'Value.',
                                                        examples: [4200],
                                                      }),
                                                  })
                                                  .meta({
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
                                              )
                                              .meta({
                                                description: 'Installments.',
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
                                            paymentGroupName: z
                                              .string()
                                              .meta({
                                                description: 'Payment group name.',
                                                examples: ['creditCardPaymentGroup'],
                                              }),
                                            paymentName: z
                                              .string()
                                              .meta({
                                                description: 'Payment name.',
                                                examples: ['Visa'],
                                              }),
                                            paymentSystem: z
                                              .string()
                                              .meta({
                                                description: 'Payment system.',
                                                examples: ['2'],
                                              }),
                                            value: z
                                              .int()
                                              .meta({ description: 'Value.', examples: [4200] }),
                                          })
                                          .meta({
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
                                      )
                                      .meta({
                                        description: 'installment options.',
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
                                    paymentSystems: z
                                      .array(
                                        z
                                          .object({
                                            availablePayments: z
                                              .string()
                                              .nullable()
                                              .meta({
                                                description: 'Available payments.',
                                                examples: [''],
                                              }),
                                            description: z
                                              .string()
                                              .nullable()
                                              .meta({
                                                description: 'Description.',
                                                examples: [''],
                                              }),
                                            dueDate: z
                                              .string()
                                              .meta({
                                                description: 'Due date.',
                                                examples: ['2021-07-01T18:43:00.0264384Z'],
                                              }),
                                            groupName: z
                                              .string()
                                              .meta({
                                                description: 'Group name.',
                                                examples: ['promissoryPaymentGroup'],
                                              }),
                                            id: z
                                              .int()
                                              .meta({ description: 'ID.', examples: [17] }),
                                            isCustom: z
                                              .boolean()
                                              .meta({
                                                description: 'If is custom or not.',
                                                examples: [false],
                                              }),
                                            name: z
                                              .string()
                                              .meta({
                                                description: 'Name.',
                                                examples: ['Promissory'],
                                              }),
                                            requiresAuthentication: z
                                              .boolean()
                                              .meta({
                                                description: 'If requires authentication.',
                                                examples: [false],
                                              }),
                                            requiresDocument: z
                                              .boolean()
                                              .meta({
                                                description: 'If requires document or not.',
                                                examples: [false],
                                              }),
                                            stringId: z
                                              .string()
                                              .meta({
                                                description: 'String ID.',
                                                examples: ['17'],
                                              }),
                                            template: z
                                              .string()
                                              .meta({
                                                description: 'Template.',
                                                examples: ['promissoryPaymentGroup-template'],
                                              }),
                                            validator: z
                                              .string()
                                              .nullable()
                                              .meta({ description: 'Validator.', examples: [''] }),
                                          })
                                          .meta({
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
                                      )
                                      .meta({
                                        description: 'Payment systems.',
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
                                    payments: z
                                      .array(z.any())
                                      .meta({ description: 'Payments.', examples: [[]] }),
                                  })
                                  .meta({
                                    description: 'Payment options.',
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
                                Price: z
                                  .number()
                                  .meta({ description: 'Price of the product.', examples: [42] }),
                                PriceValidUntil: z
                                  .string()
                                  .meta({
                                    description: 'Price of the product valid until a certain date.',
                                    examples: ['4000-01-01T03:00:00Z'],
                                  }),
                                PriceWithoutDiscount: z
                                  .number()
                                  .meta({
                                    description: 'Price of the product without discount.',
                                    examples: [42],
                                  }),
                                RewardValue: z
                                  .number()
                                  .meta({
                                    description: 'Reward value of the product.',
                                    examples: [0],
                                  }),
                                SaleChannel: z
                                  .int()
                                  .meta({
                                    description: 'Trade policy which the product is contained.',
                                    examples: [0],
                                  }),
                                Tax: z
                                  .number()
                                  .meta({ description: 'Tax of the product.', examples: [0] }),
                                Teasers: z
                                  .array(z.any())
                                  .meta({ description: 'Teasers.', examples: [[]] }),
                              })
                              .meta({
                                description: 'AKA Commertial Condition.',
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
                            sellerDefault: z
                              .boolean()
                              .meta({
                                description: 'If the seller is default or not.',
                                examples: [true],
                              }),
                            sellerId: z
                              .string()
                              .meta({ description: 'SKU seller ID.', examples: ['1'] }),
                            sellerName: z
                              .string()
                              .meta({
                                description: 'SKU seller name.',
                                examples: ['COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE'],
                              }),
                          })
                          .meta({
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
                      )
                      .meta({
                        description: 'Array of SKU sellers.',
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
                    unitMultiplier: z
                      .number()
                      .meta({
                        description:
                          'numerical unit that multiplies the selected quantity of the product when it is inserted in the cart.',
                        examples: [1],
                      }),
                  })
                  .meta({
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
              )
              .meta({
                description: 'Array containing the product SKU general information.',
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
            link: z
              .string()
              .meta({
                description: 'Product URL.',
                examples: ['https://merch.vtexcommercestable.com.br/kit-6-cerveja-hoegaarden/p'],
              }),
            linkText: z
              .string()
              .meta({ description: 'Product URL.', examples: ['kit-6-cerveja-hoegaarden'] }),
            metaTagDescription: z
              .string()
              .meta({
                description:
                  "Brief description of the category. It's recommended that you don't exceed 150 characters so that the search engines can display it correctly in the results page.",
                examples: ['Category for Beers'],
              }),
            productClusters: z
              .object({})
              .meta({
                description: "Product clusters' IDs and names.",
                examples: [
                  {
                    '138': 'teste2',
                    '143': 'NaoPesquisavel',
                    '146': 'colecaotestesubcategoria',
                    '161': 'merch_import_test1',
                  },
                ],
              }),
            productId: z
              .string()
              .meta({ description: 'Product unique identifier.', examples: ['35'] }),
            productName: z
              .string()
              .meta({ description: 'Product name.', examples: ['Kit de Hoegaarden'] }),
            productReference: z
              .string()
              .meta({ description: 'Product reference.', examples: ['000806'] }),
            productReferenceCode: z
              .int()
              .nullable()
              .meta({ description: 'Product reference ID.', examples: [1234] }),
            productTitle: z
              .string()
              .meta({
                description:
                  'Text that is in the browser tab and corresponds to the title of the product page. This field is important for SEO.',
                examples: ['Kit 6 cerveja Hoegaarden'],
              }),
            releaseDate: z
              .string()
              .meta({ description: 'Product release date.', examples: ['2020-10-07T00:00:00'] }),
            searchableClusters: z
              .object({})
              .meta({
                description: 'Searchable clusters IDs and names',
                examples: [{ '138': 'teste2' }],
              }),
          })
          .refine((val) =>
            [
              'Percentuals',
              'Percentual',
              'Total',
              'Teste de Api',
              'Ale',
              'Teste da Api2',
              'Alcool',
            ].every((key) => key in val),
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
    .input(z.object({ productId: z.string().meta({ examples: ['3'] }) }))
    .output(
      z
        .array(
          z
            .object({
              EanId: z
                .string()
                .meta({
                  description:
                    'SKU unique identification code (barcode), accepts up to 13 numerical characters.',
                  examples: ['272727'],
                }),
              IsActive: z
                .boolean()
                .meta({ description: 'If the SKU is active or not.', examples: [true] }),
              LastModified: z
                .string()
                .meta({
                  description: 'Time that the offer was last modified.',
                  examples: ['2021-07-06T19:13:45.831483'],
                }),
              MainImage: z
                .object({
                  ImageId: z
                    .string()
                    .meta({
                      description: 'Unique identifier of the association of the Image to the SKU.',
                      examples: ['172754'],
                    }),
                  ImageLabel: z
                    .string()
                    .nullable()
                    .meta({ description: 'Image Label.', examples: [''] }),
                  ImagePath: z
                    .string()
                    .meta({
                      description: 'Image file path.',
                      examples: ['~/arquivos/ids/172754-#width#-#height#/Diablo.jpg'],
                    }),
                  ImageTag: z
                    .string()
                    .meta({
                      description: 'Image HTML tag.',
                      examples: [
                        '<img src="~/arquivos/ids/172754-#width#-#height#/Diablo.jpg" width="#width#" height="#height#" alt="" id="" />',
                      ],
                    }),
                  ImageText: z
                    .string()
                    .nullable()
                    .meta({ description: 'General text of the image.', examples: [''] }),
                  IsMain: z
                    .boolean()
                    .meta({
                      description: 'If the image is the main image of the SKU or not.',
                      examples: [true],
                    }),
                  IsZoomSize: z
                    .boolean()
                    .meta({ description: 'If the image has zoom applied.', examples: [false] }),
                  LastModified: z
                    .string()
                    .meta({
                      description: 'Time that the image was last modified.',
                      examples: ['2021-03-24T15:37:24.877'],
                    }),
                })
                .meta({
                  description: 'General information of the main image of the SKU.',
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
              Name: z.string().meta({ description: 'SKU name.', examples: ['Llf'] }),
              NameComplete: z
                .string()
                .meta({ description: 'SKU complete name.', examples: ['Cacilds Llf'] }),
              Offers: z
                .array(
                  z
                    .object({
                      AvailableSalesChannels: z
                        .string()
                        .nullable()
                        .meta({
                          description: 'Trade policy that the SKU in contained.',
                          examples: [''],
                        }),
                      OffersPerSalesChannel: z
                        .array(
                          z
                            .object({
                              AvailableQuantity: z
                                .int()
                                .meta({ description: 'SKU available quantity.', examples: [50] }),
                              IsAvailable: z
                                .boolean()
                                .meta({
                                  description: 'If the SKU is available or not.',
                                  examples: [true],
                                }),
                              ListPrice: z
                                .number()
                                .meta({ description: 'SKU list price.', examples: [200] }),
                              Price: z
                                .number()
                                .meta({ description: 'SKU price.', examples: [200] }),
                              PriceWithoutDiscount: z
                                .number()
                                .meta({
                                  description: 'SKU precie without discount.',
                                  examples: [200],
                                }),
                              SaleChannel: z
                                .int()
                                .meta({ description: 'SKU trade policy.', examples: [1] }),
                            })
                            .meta({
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
                        )
                        .meta({
                          description: 'Offers per trade policy.',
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
                      SellerId: z.string().meta({ description: 'Seller ID.', examples: ['1'] }),
                      SellerSkuId: z
                        .string()
                        .meta({
                          description: 'ID of the association of the SKU with the seller.',
                          examples: ['5'],
                        }),
                    })
                    .meta({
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
                )
                .meta({
                  description: 'AKA Commertial Condition.',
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
              ProductId: z.string().meta({ description: 'Product ID.', examples: ['3'] }),
              RefId: z
                .string()
                .meta({
                  description: 'Unique reference code used internally for organizational purposes.',
                  examples: ['BIGHEROBML'],
                }),
              SkuId: z.string().meta({ description: 'SKU ID.', examples: ['5'] }),
            })
            .meta({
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
        )
        .meta({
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
  getApiCatalogSystemPubProductsOffersProductIdSkuSkuId: oc
    .route({
      method: 'GET',
      path: '/api/catalog_system/pub/products/offers/{productId}/sku/{skuId}',
      tags: ['Offers'],
      summary: 'Search SKU offers',
      description: 'Retrieves existing offers of a specific SKU.',
    })
    .input(
      z.object({
        productId: z.string().meta({ examples: ['3'] }),
        skuId: z.string().meta({ examples: ['5'] }),
      }),
    )
    .output(
      z
        .array(
          z
            .object({
              EanId: z
                .string()
                .meta({
                  description:
                    'SKU unique identification code (barcode), accepts up to 13 numerical characters.',
                  examples: ['272727'],
                }),
              IsActive: z
                .boolean()
                .meta({ description: 'If the SKU is active or not.', examples: [true] }),
              LastModified: z
                .string()
                .meta({
                  description: 'Time that the offer was last modified.',
                  examples: ['2021-07-06T19:13:45.831483'],
                }),
              MainImage: z
                .object({
                  ImageId: z
                    .string()
                    .meta({
                      description: 'Unique identifier of the association of the Image to the SKU.',
                      examples: ['172754'],
                    }),
                  ImageLabel: z
                    .string()
                    .nullable()
                    .meta({ description: 'Image Label.', examples: [''] }),
                  ImagePath: z
                    .string()
                    .meta({
                      description: 'Image file path.',
                      examples: ['~/arquivos/ids/172754-#width#-#height#/Diablo.jpg'],
                    }),
                  ImageTag: z
                    .string()
                    .meta({
                      description: 'Image HTML tag.',
                      examples: [
                        '<img src="~/arquivos/ids/172754-#width#-#height#/Diablo.jpg" width="#width#" height="#height#" alt="" id="" />',
                      ],
                    }),
                  ImageText: z
                    .string()
                    .nullable()
                    .meta({ description: 'General text of the image.', examples: [''] }),
                  IsMain: z
                    .boolean()
                    .meta({
                      description: 'If the image is the main image of the SKU or not.',
                      examples: [true],
                    }),
                  IsZoomSize: z
                    .boolean()
                    .meta({ description: 'If the image has zoom applied.', examples: [false] }),
                  LastModified: z
                    .string()
                    .meta({
                      description: 'Time that the image was last modified.',
                      examples: ['2021-03-24T15:37:24.877'],
                    }),
                })
                .meta({
                  description: 'General information of the main image of the SKU.',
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
              Name: z.string().meta({ description: 'SKU name.', examples: ['Llf'] }),
              NameComplete: z
                .string()
                .meta({ description: 'SKU complete name.', examples: ['Cacilds Llf'] }),
              Offers: z
                .array(
                  z
                    .object({
                      AvailableSalesChannels: z
                        .string()
                        .nullable()
                        .meta({
                          description: 'Trade policy that the SKU in contained.',
                          examples: [''],
                        }),
                      OffersPerSalesChannel: z
                        .array(
                          z
                            .object({
                              AvailableQuantity: z
                                .int()
                                .meta({ description: 'SKU available quantity.', examples: [50] }),
                              IsAvailable: z
                                .boolean()
                                .meta({
                                  description: 'If the SKU is available or not.',
                                  examples: [true],
                                }),
                              ListPrice: z
                                .number()
                                .meta({ description: 'SKU list price.', examples: [200] }),
                              Price: z
                                .number()
                                .meta({ description: 'SKU price.', examples: [200] }),
                              PriceWithoutDiscount: z
                                .number()
                                .meta({
                                  description: 'SKU precie without discount.',
                                  examples: [200],
                                }),
                              SaleChannel: z
                                .int()
                                .meta({ description: 'SKU trade policy.', examples: [1] }),
                            })
                            .meta({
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
                        )
                        .meta({
                          description: 'Offers per trade policy.',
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
                      SellerId: z.string().meta({ description: 'Seller ID.', examples: ['1'] }),
                      SellerSkuId: z
                        .string()
                        .meta({
                          description: 'ID of the association of the SKU with the seller.',
                          examples: ['5'],
                        }),
                    })
                    .meta({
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
                )
                .meta({
                  description: 'AKA Commertial Condition.',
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
              ProductId: z.string().meta({ description: 'Product ID.', examples: ['3'] }),
              RefId: z
                .string()
                .meta({
                  description: 'Unique reference code used internally for organizational purposes.',
                  examples: ['BIGHEROBML'],
                }),
              SkuId: z.string().meta({ description: 'SKU ID.', examples: ['5'] }),
            })
            .meta({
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
        )
        .meta({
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
      z.object({
        _from: z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
        _to: z
          .string()
          .meta({ examples: ['50'] })
          .exactOptional(),
        ft: z
          .string()
          .meta({ examples: ['television'] })
          .exactOptional(),
        fq: z
          .string()
          .meta({ examples: ['C:/1000041/1000049/'] })
          .exactOptional(),
        O: z
          .string()
          .meta({ examples: ['OrderByNameASC'] })
          .exactOptional(),
      }),
    )
    .output(
      z.array(
        z
          .looseObject({
            allSpecifications: z
              .array(
                z
                  .string()
                  .meta({ description: 'Product specification.', examples: ['Percentual'] }),
              )
              .meta({
                description: "Array of the product's specifications.",
                examples: [['Percentuals', 'Percentual']],
              }),
            allSpecificationsGroups: z
              .array(
                z
                  .string()
                  .meta({
                    description: 'Product specification group',
                    examples: ['Teste da Api2'],
                  }),
              )
              .meta({
                description: "Array of the product's specifications groups.",
                examples: [['Total', 'Teste da Api2']],
              }),
            brand: z.string().meta({ description: 'Brand name.', examples: ['Hoegaarden'] }),
            brandId: z.int().meta({ description: 'Product brand ID.', examples: [2000004] }),
            brandImageUrl: z
              .string()
              .meta({
                description: "Product's brand image URL.",
                examples: ['https://merch.vteximg.com.br/arquivos/ids/155532/hoegardden-logo.jpg'],
              }),
            categories: z
              .array(z.any())
              .meta({
                description: "Array of the product's categories URLs.",
                examples: [['/Beers Beers Mesmo/']],
              }),
            categoriesIds: z
              .array(z.any())
              .meta({ description: "Array of the product's categories IDs.", examples: [['/1/']] }),
            categoryId: z.string().meta({ description: 'Product category ID.', examples: ['1'] }),
            clusterHighlights: z
              .object({})
              .meta({
                description: 'Cluster highlight ID and name.',
                examples: [{ '138': 'teste2' }],
              }),
            description: z
              .string()
              .nullable()
              .meta({
                description:
                  'Description of the main information related to the product. A simple and easy to understand summary for the customer.',
                examples: ['Description example'],
              }),
            items: z
              .array(
                z
                  .object({
                    Videos: z.array(z.any()).meta({ description: 'Videos.', examples: [[]] }),
                    complementName: z
                      .string()
                      .meta({ description: 'SKU complement name.', examples: ['Complement name'] }),
                    ean: z
                      .string()
                      .meta({
                        description:
                          'SKU unique identification code (barcode), accepts up to 13 numerical characters.',
                        examples: ['12345567'],
                      }),
                    estimatedDateArrival: z
                      .string()
                      .nullable()
                      .meta({ description: 'Estimated date arrival.', examples: [''] }),
                    images: z
                      .array(
                        z
                          .object({
                            imageId: z
                              .string()
                              .meta({ description: 'Image ID.', examples: ['155489'] }),
                            imageLabel: z
                              .string()
                              .meta({ description: 'Image label.', examples: ['Label test'] }),
                            imageLastModified: z
                              .string()
                              .meta({
                                description: 'Date and time of the last update of the image.',
                                examples: ['2020-10-07T12:49:27.5800000Z'],
                              }),
                            imageTag: z
                              .string()
                              .meta({
                                description: 'Image tag.',
                                examples: [
                                  '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                                ],
                              }),
                            imageText: z
                              .string()
                              .nullable()
                              .meta({ description: 'Image text.', examples: ['hoegaarden-kit'] }),
                            imageUrl: z
                              .string()
                              .meta({
                                description: 'Image URL.',
                                examples: [
                                  'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                                ],
                              }),
                          })
                          .meta({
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
                      )
                      .meta({
                        description: 'Array of information about the SKU image.',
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
                    isKit: z
                      .boolean()
                      .meta({ description: 'If the SKU is part of a kit.', examples: [true] }),
                    itemId: z.string().meta({ description: 'SKU ID.', examples: ['310118469'] }),
                    kitItems: z
                      .array(
                        z
                          .object({
                            amount: z
                              .int()
                              .meta({
                                description: 'Amount of the SKU component in the kit.',
                                examples: [6],
                              }),
                            itemId: z
                              .string()
                              .meta({
                                description: 'SKU kit component ID.',
                                examples: ['310118466'],
                              }),
                          })
                          .meta({ examples: [{ amount: 6, itemId: '310118466' }] }),
                      )
                      .meta({
                        description: 'Array with information of SKUs components from a Kit.',
                        examples: [[{ amount: 6, itemId: '310118466' }]],
                      }),
                    measurementUnit: z
                      .string()
                      .meta({
                        description:
                          "Used only in cases when you need to convert the unit of measure for sale. In common cases, use 'un'.",
                        examples: ['un'],
                      }),
                    modalType: z
                      .string()
                      .nullable()
                      .meta({ description: 'Modal Type.', examples: ['Modal Type test'] }),
                    name: z.string().meta({ description: 'SKU name.', examples: ['Kit com 6'] }),
                    nameComplete: z
                      .string()
                      .meta({
                        description: 'SKU complete name.',
                        examples: ['Kit de Hoegaarden Kit com 6'],
                      }),
                    referenceId: z
                      .array(
                        z
                          .object({
                            Key: z
                              .string()
                              .meta({ description: 'Reference Code.', examples: ['RefId'] }),
                            Value: z
                              .string()
                              .meta({
                                description:
                                  'Unique reference code used internally for organizational purposes.',
                                examples: ['000806'],
                              }),
                          })
                          .meta({ examples: [{ Key: 'RefId', Value: '000806' }] }),
                      )
                      .meta({
                        description: 'Reference code ID.',
                        examples: [[{ Key: 'RefId', Value: '000806' }]],
                      }),
                    sellers: z
                      .array(
                        z
                          .object({
                            addToCartLink: z
                              .string()
                              .meta({
                                description: 'URL to add the product to the cart.',
                                examples: [
                                  'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                                ],
                              }),
                            commertialOffer: z
                              .object({
                                AvailableQuantity: z
                                  .int()
                                  .meta({
                                    description: 'Use the `IsAvailable` field instead.',
                                    examples: [16],
                                  }),
                                BuyTogether: z
                                  .array(z.any())
                                  .meta({
                                    description:
                                      'Array of other products that can be bought together with the product in question.',
                                    examples: [[]],
                                  }),
                                CacheVersionUsedToCallCheckout: z
                                  .string()
                                  .meta({
                                    description: 'Cache version used to call checkout.',
                                    examples: ['95EF7E5476DF276E679167A399FE3103_'],
                                  }),
                                DeliverySlaSamples: z
                                  .array(
                                    z
                                      .object({
                                        DeliverySlaPerTypes: z
                                          .array(z.any())
                                          .meta({
                                            description: 'Delivery SLA per types.',
                                            examples: [[]],
                                          }),
                                        Region: z
                                          .string()
                                          .nullable()
                                          .meta({ description: 'Region.', examples: [null] }),
                                      })
                                      .meta({
                                        examples: [{ DeliverySlaPerTypes: [], Region: null }],
                                      }),
                                  )
                                  .meta({
                                    description: 'Delivery SLA samples.',
                                    examples: [[{ DeliverySlaPerTypes: [], Region: null }]],
                                  }),
                                DeliverySlaSamplesPerRegion: z
                                  .object({
                                    '0': z
                                      .object({
                                        DeliverySlaPerTypes: z
                                          .array(z.any())
                                          .meta({
                                            description: 'Delivery SLA per types.',
                                            examples: [[]],
                                          }),
                                        Region: z
                                          .string()
                                          .nullable()
                                          .meta({ description: 'Region.', examples: [''] }),
                                      })
                                      .meta({
                                        description: 'Delivery SLA ID.',
                                        examples: [{ DeliverySlaPerTypes: [], Region: null }],
                                      })
                                      .exactOptional(),
                                  })
                                  .meta({
                                    description: 'Delivery SLA samples per region.',
                                    examples: [
                                      { '0': { DeliverySlaPerTypes: [], Region: 'null' } },
                                    ],
                                  }),
                                DiscountHighLight: z
                                  .array(z.any())
                                  .meta({ description: 'Discount hightlight.', examples: [[]] }),
                                GetInfoErrorMessage: z
                                  .string()
                                  .nullable()
                                  .meta({
                                    description: 'Get info error message.',
                                    examples: [null],
                                  }),
                                GiftSkuIds: z
                                  .array(z.any())
                                  .meta({ description: 'Array of SKU gifts IDs.', examples: [[]] }),
                                Installments: z
                                  .array(
                                    z
                                      .object({
                                        InterestRate: z
                                          .number()
                                          .meta({
                                            description: 'Interest rate of the installment.',
                                            examples: [0],
                                          }),
                                        Name: z
                                          .string()
                                          .meta({
                                            description: 'Name of the installment.',
                                            examples: ['Visa à vista'],
                                          }),
                                        NumberOfInstallments: z
                                          .int()
                                          .meta({
                                            description: 'Number of the installment.',
                                            examples: [1],
                                          }),
                                        PaymentSystemGroupName: z
                                          .string()
                                          .meta({
                                            description:
                                              'Payment system group name of the installment.',
                                            examples: ['creditCardPaymentGroup'],
                                          }),
                                        PaymentSystemName: z
                                          .string()
                                          .meta({
                                            description: 'Payment system name of the installment.',
                                            examples: ['Visa'],
                                          }),
                                        TotalValuePlusInterestRate: z
                                          .number()
                                          .meta({
                                            description:
                                              'Total value plus interest rate of the installment.',
                                            examples: [42],
                                          }),
                                        Value: z
                                          .number()
                                          .meta({
                                            description: 'Value of the installment.',
                                            examples: [42],
                                          }),
                                      })
                                      .meta({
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
                                  )
                                  .meta({
                                    description: 'Installments options.',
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
                                IsAvailable: z
                                  .boolean()
                                  .meta({
                                    description: 'If the product is available or not.',
                                    examples: [true],
                                  }),
                                ItemMetadataAttachment: z
                                  .array(z.any())
                                  .meta({
                                    description: 'Item metadata attachment.',
                                    examples: [[]],
                                  }),
                                ListPrice: z
                                  .number()
                                  .meta({
                                    description: 'List price of the product.',
                                    examples: [42],
                                  }),
                                PaymentOptions: z
                                  .object({
                                    availableAccounts: z
                                      .array(z.any())
                                      .meta({ description: 'Available accounts.', examples: [[]] }),
                                    availableTokens: z
                                      .array(z.any())
                                      .meta({ description: 'Available tokens.', examples: [[]] }),
                                    giftCardMessages: z
                                      .array(z.any())
                                      .meta({ description: 'GiftCardMessages.', examples: [[]] }),
                                    giftCards: z
                                      .array(z.any())
                                      .meta({ description: 'GiftCards.', examples: [[]] }),
                                    installmentOptions: z
                                      .array(
                                        z
                                          .object({
                                            bin: z
                                              .string()
                                              .nullable()
                                              .meta({ description: 'Bin.', examples: [null] }),
                                            installments: z
                                              .array(
                                                z
                                                  .object({
                                                    count: z
                                                      .int()
                                                      .meta({
                                                        description: 'Count.',
                                                        examples: [1],
                                                      }),
                                                    hasInterestRate: z
                                                      .boolean()
                                                      .meta({
                                                        description: 'Has interest rate.',
                                                        examples: [false],
                                                      }),
                                                    interestRate: z
                                                      .int()
                                                      .meta({
                                                        description: 'Interest rate.',
                                                        examples: [0],
                                                      }),
                                                    sellerMerchantInstallments: z
                                                      .array(
                                                        z
                                                          .object({
                                                            count: z
                                                              .int()
                                                              .meta({
                                                                description: 'Count.',
                                                                examples: [1],
                                                              }),
                                                            hasInterestRate: z
                                                              .boolean()
                                                              .meta({
                                                                description: 'Has interest rate.',
                                                                examples: [false],
                                                              }),
                                                            id: z
                                                              .string()
                                                              .meta({
                                                                description: 'ID.',
                                                                examples: ['MERCH'],
                                                              }),
                                                            interestRate: z
                                                              .int()
                                                              .meta({
                                                                description: 'Interest rate.',
                                                                examples: [0],
                                                              }),
                                                            total: z
                                                              .int()
                                                              .meta({
                                                                description: 'Total.',
                                                                examples: [4200],
                                                              }),
                                                            value: z
                                                              .int()
                                                              .meta({
                                                                description: 'Value.',
                                                                examples: [4200],
                                                              }),
                                                          })
                                                          .meta({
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
                                                      )
                                                      .meta({
                                                        description:
                                                          'Seller merchant installments.',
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
                                                    total: z
                                                      .int()
                                                      .meta({
                                                        description: 'Total.',
                                                        examples: [4200],
                                                      }),
                                                    value: z
                                                      .int()
                                                      .meta({
                                                        description: 'Value.',
                                                        examples: [4200],
                                                      }),
                                                  })
                                                  .meta({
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
                                              )
                                              .meta({
                                                description: 'Installments.',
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
                                            paymentGroupName: z
                                              .string()
                                              .meta({
                                                description: 'Payment group name.',
                                                examples: ['creditCardPaymentGroup'],
                                              }),
                                            paymentName: z
                                              .string()
                                              .meta({
                                                description: 'Payment name.',
                                                examples: ['Visa'],
                                              }),
                                            paymentSystem: z
                                              .string()
                                              .meta({
                                                description: 'Payment system.',
                                                examples: ['2'],
                                              }),
                                            value: z
                                              .int()
                                              .meta({ description: 'Value.', examples: [4200] }),
                                          })
                                          .meta({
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
                                      )
                                      .meta({
                                        description: 'installment options.',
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
                                    paymentSystems: z
                                      .array(
                                        z
                                          .object({
                                            availablePayments: z
                                              .string()
                                              .nullable()
                                              .meta({
                                                description: 'Available payments.',
                                                examples: [''],
                                              }),
                                            description: z
                                              .string()
                                              .nullable()
                                              .meta({
                                                description: 'Description.',
                                                examples: [''],
                                              }),
                                            dueDate: z
                                              .string()
                                              .meta({
                                                description: 'Due date.',
                                                examples: ['2021-07-01T18:43:00.0264384Z'],
                                              }),
                                            groupName: z
                                              .string()
                                              .meta({
                                                description: 'Group name.',
                                                examples: ['promissoryPaymentGroup'],
                                              }),
                                            id: z
                                              .int()
                                              .meta({ description: 'ID.', examples: [17] }),
                                            isCustom: z
                                              .boolean()
                                              .meta({
                                                description: 'If is custom or not.',
                                                examples: [false],
                                              }),
                                            name: z
                                              .string()
                                              .meta({
                                                description: 'Name.',
                                                examples: ['Promissory'],
                                              }),
                                            requiresAuthentication: z
                                              .boolean()
                                              .meta({
                                                description: 'If requires authentication.',
                                                examples: [false],
                                              }),
                                            requiresDocument: z
                                              .boolean()
                                              .meta({
                                                description: 'If requires document or not.',
                                                examples: [false],
                                              }),
                                            stringId: z
                                              .string()
                                              .meta({
                                                description: 'String ID.',
                                                examples: ['17'],
                                              }),
                                            template: z
                                              .string()
                                              .meta({
                                                description: 'Template.',
                                                examples: ['promissoryPaymentGroup-template'],
                                              }),
                                            validator: z
                                              .string()
                                              .nullable()
                                              .meta({ description: 'Validator.', examples: [''] }),
                                          })
                                          .meta({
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
                                      )
                                      .meta({
                                        description: 'Payment systems.',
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
                                    payments: z
                                      .array(z.any())
                                      .meta({ description: 'Payments.', examples: [[]] }),
                                  })
                                  .meta({
                                    description: 'Payment options.',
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
                                Price: z
                                  .number()
                                  .meta({ description: 'Price of the product.', examples: [42] }),
                                PriceValidUntil: z
                                  .string()
                                  .meta({
                                    description: 'Price of the product valid until a certain date.',
                                    examples: ['4000-01-01T03:00:00Z'],
                                  }),
                                PriceWithoutDiscount: z
                                  .number()
                                  .meta({
                                    description: 'Price of the product without discount.',
                                    examples: [42],
                                  }),
                                RewardValue: z
                                  .number()
                                  .meta({
                                    description: 'Reward value of the product.',
                                    examples: [0],
                                  }),
                                SaleChannel: z
                                  .int()
                                  .meta({
                                    description: 'Trade policy which the product is contained.',
                                    examples: [0],
                                  }),
                                Tax: z
                                  .number()
                                  .meta({ description: 'Tax of the product.', examples: [0] }),
                                Teasers: z
                                  .array(z.any())
                                  .meta({ description: 'Teasers.', examples: [[]] }),
                              })
                              .meta({
                                description: 'AKA Commertial Condition.',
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
                            sellerDefault: z
                              .boolean()
                              .meta({
                                description: 'If the seller is default or not.',
                                examples: [true],
                              }),
                            sellerId: z
                              .string()
                              .meta({ description: 'SKU seller ID.', examples: ['1'] }),
                            sellerName: z
                              .string()
                              .meta({
                                description: 'SKU seller name.',
                                examples: ['COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE'],
                              }),
                          })
                          .meta({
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
                      )
                      .meta({
                        description: 'Array of SKU sellers.',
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
                    unitMultiplier: z
                      .number()
                      .meta({
                        description:
                          'numerical unit that multiplies the selected quantity of the product when it is inserted in the cart.',
                        examples: [1],
                      }),
                  })
                  .meta({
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
              )
              .meta({
                description: 'Array containing the product SKU general information.',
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
            link: z
              .string()
              .meta({
                description: 'Product URL.',
                examples: ['https://merch.vtexcommercestable.com.br/kit-6-cerveja-hoegaarden/p'],
              }),
            linkText: z
              .string()
              .meta({ description: 'Product URL.', examples: ['kit-6-cerveja-hoegaarden'] }),
            metaTagDescription: z
              .string()
              .meta({
                description:
                  "Brief description of the category. It's recommended that you don't exceed 150 characters so that the search engines can display it correctly in the results page.",
                examples: ['Category for Beers'],
              }),
            productClusters: z
              .object({})
              .meta({
                description: "Product clusters' IDs and names.",
                examples: [
                  {
                    '138': 'teste2',
                    '143': 'NaoPesquisavel',
                    '146': 'colecaotestesubcategoria',
                    '161': 'merch_import_test1',
                  },
                ],
              }),
            productId: z
              .string()
              .meta({ description: 'Product unique identifier.', examples: ['35'] }),
            productName: z
              .string()
              .meta({ description: 'Product name.', examples: ['Kit de Hoegaarden'] }),
            productReference: z
              .string()
              .meta({ description: 'Product reference.', examples: ['000806'] }),
            productReferenceCode: z
              .int()
              .nullable()
              .meta({ description: 'Product reference ID.', examples: [1234] }),
            productTitle: z
              .string()
              .meta({
                description:
                  'Text that is in the browser tab and corresponds to the title of the product page. This field is important for SEO.',
                examples: ['Kit 6 cerveja Hoegaarden'],
              }),
            releaseDate: z
              .string()
              .meta({ description: 'Product release date.', examples: ['2020-10-07T00:00:00'] }),
            searchableClusters: z
              .object({})
              .meta({
                description: 'Searchable clusters IDs and names',
                examples: [{ '138': 'teste2' }],
              }),
          })
          .refine((val) =>
            [
              'Percentuals',
              'Percentual',
              'Total',
              'Teste de Api',
              'Ale',
              'Teste da Api2',
              'Alcool',
            ].every((key) => key in val),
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
    .input(z.object({ 'product-text-link': z.string().meta({ examples: ['blue-shirt'] }) }))
    .output(
      z.array(
        z
          .looseObject({
            allSpecifications: z
              .array(
                z
                  .string()
                  .meta({ description: 'Product specification.', examples: ['Percentual'] }),
              )
              .meta({
                description: "Array of the product's specifications.",
                examples: [['Percentuals', 'Percentual']],
              }),
            allSpecificationsGroups: z
              .array(
                z
                  .string()
                  .meta({
                    description: 'Product specification group',
                    examples: ['Teste da Api2'],
                  }),
              )
              .meta({
                description: "Array of the product's specifications groups.",
                examples: [['Total', 'Teste da Api2']],
              }),
            brand: z.string().meta({ description: 'Brand name.', examples: ['Hoegaarden'] }),
            brandId: z.int().meta({ description: 'Product brand ID.', examples: [2000004] }),
            brandImageUrl: z
              .string()
              .meta({
                description: "Product's brand image URL.",
                examples: ['https://merch.vteximg.com.br/arquivos/ids/155532/hoegardden-logo.jpg'],
              }),
            categories: z
              .array(z.any())
              .meta({
                description: "Array of the product's categories URLs.",
                examples: [['/Beers Beers Mesmo/']],
              }),
            categoriesIds: z
              .array(z.any())
              .meta({ description: "Array of the product's categories IDs.", examples: [['/1/']] }),
            categoryId: z.string().meta({ description: 'Product category ID.', examples: ['1'] }),
            clusterHighlights: z
              .object({})
              .meta({
                description: 'Cluster highlight ID and name.',
                examples: [{ '138': 'teste2' }],
              }),
            description: z
              .string()
              .nullable()
              .meta({
                description:
                  'Description of the main information related to the product. A simple and easy to understand summary for the customer.',
                examples: ['Description example'],
              }),
            items: z
              .array(
                z
                  .object({
                    Videos: z.array(z.any()).meta({ description: 'Videos.', examples: [[]] }),
                    complementName: z
                      .string()
                      .meta({ description: 'SKU complement name.', examples: ['Complement name'] }),
                    ean: z
                      .string()
                      .meta({
                        description:
                          'SKU unique identification code (barcode), accepts up to 13 numerical characters.',
                        examples: ['12345567'],
                      }),
                    estimatedDateArrival: z
                      .string()
                      .nullable()
                      .meta({ description: 'Estimated date arrival.', examples: [''] }),
                    images: z
                      .array(
                        z
                          .object({
                            imageId: z
                              .string()
                              .meta({ description: 'Image ID.', examples: ['155489'] }),
                            imageLabel: z
                              .string()
                              .meta({ description: 'Image label.', examples: ['Label test'] }),
                            imageLastModified: z
                              .string()
                              .meta({
                                description: 'Date and time of the last update of the image.',
                                examples: ['2020-10-07T12:49:27.5800000Z'],
                              }),
                            imageTag: z
                              .string()
                              .meta({
                                description: 'Image tag.',
                                examples: [
                                  '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                                ],
                              }),
                            imageText: z
                              .string()
                              .nullable()
                              .meta({ description: 'Image text.', examples: ['hoegaarden-kit'] }),
                            imageUrl: z
                              .string()
                              .meta({
                                description: 'Image URL.',
                                examples: [
                                  'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                                ],
                              }),
                          })
                          .meta({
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
                      )
                      .meta({
                        description: 'Array of information about the SKU image.',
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
                    isKit: z
                      .boolean()
                      .meta({ description: 'If the SKU is part of a kit.', examples: [true] }),
                    itemId: z.string().meta({ description: 'SKU ID.', examples: ['310118469'] }),
                    kitItems: z
                      .array(
                        z
                          .object({
                            amount: z
                              .int()
                              .meta({
                                description: 'Amount of the SKU component in the kit.',
                                examples: [6],
                              }),
                            itemId: z
                              .string()
                              .meta({
                                description: 'SKU kit component ID.',
                                examples: ['310118466'],
                              }),
                          })
                          .meta({ examples: [{ amount: 6, itemId: '310118466' }] }),
                      )
                      .meta({
                        description: 'Array with information of SKUs components from a Kit.',
                        examples: [[{ amount: 6, itemId: '310118466' }]],
                      }),
                    measurementUnit: z
                      .string()
                      .meta({
                        description:
                          "Used only in cases when you need to convert the unit of measure for sale. In common cases, use 'un'.",
                        examples: ['un'],
                      }),
                    modalType: z
                      .string()
                      .nullable()
                      .meta({ description: 'Modal Type.', examples: ['Modal Type test'] }),
                    name: z.string().meta({ description: 'SKU name.', examples: ['Kit com 6'] }),
                    nameComplete: z
                      .string()
                      .meta({
                        description: 'SKU complete name.',
                        examples: ['Kit de Hoegaarden Kit com 6'],
                      }),
                    referenceId: z
                      .array(
                        z
                          .object({
                            Key: z
                              .string()
                              .meta({ description: 'Reference Code.', examples: ['RefId'] }),
                            Value: z
                              .string()
                              .meta({
                                description:
                                  'Unique reference code used internally for organizational purposes.',
                                examples: ['000806'],
                              }),
                          })
                          .meta({ examples: [{ Key: 'RefId', Value: '000806' }] }),
                      )
                      .meta({
                        description: 'Reference code ID.',
                        examples: [[{ Key: 'RefId', Value: '000806' }]],
                      }),
                    sellers: z
                      .array(
                        z
                          .object({
                            addToCartLink: z
                              .string()
                              .meta({
                                description: 'URL to add the product to the cart.',
                                examples: [
                                  'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                                ],
                              }),
                            commertialOffer: z
                              .object({
                                AvailableQuantity: z
                                  .int()
                                  .meta({
                                    description: 'Use the `IsAvailable` field instead.',
                                    examples: [16],
                                  }),
                                BuyTogether: z
                                  .array(z.any())
                                  .meta({
                                    description:
                                      'Array of other products that can be bought together with the product in question.',
                                    examples: [[]],
                                  }),
                                CacheVersionUsedToCallCheckout: z
                                  .string()
                                  .meta({
                                    description: 'Cache version used to call checkout.',
                                    examples: ['95EF7E5476DF276E679167A399FE3103_'],
                                  }),
                                DeliverySlaSamples: z
                                  .array(
                                    z
                                      .object({
                                        DeliverySlaPerTypes: z
                                          .array(z.any())
                                          .meta({
                                            description: 'Delivery SLA per types.',
                                            examples: [[]],
                                          }),
                                        Region: z
                                          .string()
                                          .nullable()
                                          .meta({ description: 'Region.', examples: [null] }),
                                      })
                                      .meta({
                                        examples: [{ DeliverySlaPerTypes: [], Region: null }],
                                      }),
                                  )
                                  .meta({
                                    description: 'Delivery SLA samples.',
                                    examples: [[{ DeliverySlaPerTypes: [], Region: null }]],
                                  }),
                                DeliverySlaSamplesPerRegion: z
                                  .object({
                                    '0': z
                                      .object({
                                        DeliverySlaPerTypes: z
                                          .array(z.any())
                                          .meta({
                                            description: 'Delivery SLA per types.',
                                            examples: [[]],
                                          }),
                                        Region: z
                                          .string()
                                          .nullable()
                                          .meta({ description: 'Region.', examples: [''] }),
                                      })
                                      .meta({
                                        description: 'Delivery SLA ID.',
                                        examples: [{ DeliverySlaPerTypes: [], Region: null }],
                                      })
                                      .exactOptional(),
                                  })
                                  .meta({
                                    description: 'Delivery SLA samples per region.',
                                    examples: [
                                      { '0': { DeliverySlaPerTypes: [], Region: 'null' } },
                                    ],
                                  }),
                                DiscountHighLight: z
                                  .array(z.any())
                                  .meta({ description: 'Discount hightlight.', examples: [[]] }),
                                GetInfoErrorMessage: z
                                  .string()
                                  .nullable()
                                  .meta({
                                    description: 'Get info error message.',
                                    examples: [null],
                                  }),
                                GiftSkuIds: z
                                  .array(z.any())
                                  .meta({ description: 'Array of SKU gifts IDs.', examples: [[]] }),
                                Installments: z
                                  .array(
                                    z
                                      .object({
                                        InterestRate: z
                                          .number()
                                          .meta({
                                            description: 'Interest rate of the installment.',
                                            examples: [0],
                                          }),
                                        Name: z
                                          .string()
                                          .meta({
                                            description: 'Name of the installment.',
                                            examples: ['Visa à vista'],
                                          }),
                                        NumberOfInstallments: z
                                          .int()
                                          .meta({
                                            description: 'Number of the installment.',
                                            examples: [1],
                                          }),
                                        PaymentSystemGroupName: z
                                          .string()
                                          .meta({
                                            description:
                                              'Payment system group name of the installment.',
                                            examples: ['creditCardPaymentGroup'],
                                          }),
                                        PaymentSystemName: z
                                          .string()
                                          .meta({
                                            description: 'Payment system name of the installment.',
                                            examples: ['Visa'],
                                          }),
                                        TotalValuePlusInterestRate: z
                                          .number()
                                          .meta({
                                            description:
                                              'Total value plus interest rate of the installment.',
                                            examples: [42],
                                          }),
                                        Value: z
                                          .number()
                                          .meta({
                                            description: 'Value of the installment.',
                                            examples: [42],
                                          }),
                                      })
                                      .meta({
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
                                  )
                                  .meta({
                                    description: 'Installments options.',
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
                                IsAvailable: z
                                  .boolean()
                                  .meta({
                                    description: 'If the product is available or not.',
                                    examples: [true],
                                  }),
                                ItemMetadataAttachment: z
                                  .array(z.any())
                                  .meta({
                                    description: 'Item metadata attachment.',
                                    examples: [[]],
                                  }),
                                ListPrice: z
                                  .number()
                                  .meta({
                                    description: 'List price of the product.',
                                    examples: [42],
                                  }),
                                PaymentOptions: z
                                  .object({
                                    availableAccounts: z
                                      .array(z.any())
                                      .meta({ description: 'Available accounts.', examples: [[]] }),
                                    availableTokens: z
                                      .array(z.any())
                                      .meta({ description: 'Available tokens.', examples: [[]] }),
                                    giftCardMessages: z
                                      .array(z.any())
                                      .meta({ description: 'GiftCardMessages.', examples: [[]] }),
                                    giftCards: z
                                      .array(z.any())
                                      .meta({ description: 'GiftCards.', examples: [[]] }),
                                    installmentOptions: z
                                      .array(
                                        z
                                          .object({
                                            bin: z
                                              .string()
                                              .nullable()
                                              .meta({ description: 'Bin.', examples: [null] }),
                                            installments: z
                                              .array(
                                                z
                                                  .object({
                                                    count: z
                                                      .int()
                                                      .meta({
                                                        description: 'Count.',
                                                        examples: [1],
                                                      }),
                                                    hasInterestRate: z
                                                      .boolean()
                                                      .meta({
                                                        description: 'Has interest rate.',
                                                        examples: [false],
                                                      }),
                                                    interestRate: z
                                                      .int()
                                                      .meta({
                                                        description: 'Interest rate.',
                                                        examples: [0],
                                                      }),
                                                    sellerMerchantInstallments: z
                                                      .array(
                                                        z
                                                          .object({
                                                            count: z
                                                              .int()
                                                              .meta({
                                                                description: 'Count.',
                                                                examples: [1],
                                                              }),
                                                            hasInterestRate: z
                                                              .boolean()
                                                              .meta({
                                                                description: 'Has interest rate.',
                                                                examples: [false],
                                                              }),
                                                            id: z
                                                              .string()
                                                              .meta({
                                                                description: 'ID.',
                                                                examples: ['MERCH'],
                                                              }),
                                                            interestRate: z
                                                              .int()
                                                              .meta({
                                                                description: 'Interest rate.',
                                                                examples: [0],
                                                              }),
                                                            total: z
                                                              .int()
                                                              .meta({
                                                                description: 'Total.',
                                                                examples: [4200],
                                                              }),
                                                            value: z
                                                              .int()
                                                              .meta({
                                                                description: 'Value.',
                                                                examples: [4200],
                                                              }),
                                                          })
                                                          .meta({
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
                                                      )
                                                      .meta({
                                                        description:
                                                          'Seller merchant installments.',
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
                                                    total: z
                                                      .int()
                                                      .meta({
                                                        description: 'Total.',
                                                        examples: [4200],
                                                      }),
                                                    value: z
                                                      .int()
                                                      .meta({
                                                        description: 'Value.',
                                                        examples: [4200],
                                                      }),
                                                  })
                                                  .meta({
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
                                              )
                                              .meta({
                                                description: 'Installments.',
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
                                            paymentGroupName: z
                                              .string()
                                              .meta({
                                                description: 'Payment group name.',
                                                examples: ['creditCardPaymentGroup'],
                                              }),
                                            paymentName: z
                                              .string()
                                              .meta({
                                                description: 'Payment name.',
                                                examples: ['Visa'],
                                              }),
                                            paymentSystem: z
                                              .string()
                                              .meta({
                                                description: 'Payment system.',
                                                examples: ['2'],
                                              }),
                                            value: z
                                              .int()
                                              .meta({ description: 'Value.', examples: [4200] }),
                                          })
                                          .meta({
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
                                      )
                                      .meta({
                                        description: 'installment options.',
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
                                    paymentSystems: z
                                      .array(
                                        z
                                          .object({
                                            availablePayments: z
                                              .string()
                                              .nullable()
                                              .meta({
                                                description: 'Available payments.',
                                                examples: [''],
                                              }),
                                            description: z
                                              .string()
                                              .nullable()
                                              .meta({
                                                description: 'Description.',
                                                examples: [''],
                                              }),
                                            dueDate: z
                                              .string()
                                              .meta({
                                                description: 'Due date.',
                                                examples: ['2021-07-01T18:43:00.0264384Z'],
                                              }),
                                            groupName: z
                                              .string()
                                              .meta({
                                                description: 'Group name.',
                                                examples: ['promissoryPaymentGroup'],
                                              }),
                                            id: z
                                              .int()
                                              .meta({ description: 'ID.', examples: [17] }),
                                            isCustom: z
                                              .boolean()
                                              .meta({
                                                description: 'If is custom or not.',
                                                examples: [false],
                                              }),
                                            name: z
                                              .string()
                                              .meta({
                                                description: 'Name.',
                                                examples: ['Promissory'],
                                              }),
                                            requiresAuthentication: z
                                              .boolean()
                                              .meta({
                                                description: 'If requires authentication.',
                                                examples: [false],
                                              }),
                                            requiresDocument: z
                                              .boolean()
                                              .meta({
                                                description: 'If requires document or not.',
                                                examples: [false],
                                              }),
                                            stringId: z
                                              .string()
                                              .meta({
                                                description: 'String ID.',
                                                examples: ['17'],
                                              }),
                                            template: z
                                              .string()
                                              .meta({
                                                description: 'Template.',
                                                examples: ['promissoryPaymentGroup-template'],
                                              }),
                                            validator: z
                                              .string()
                                              .nullable()
                                              .meta({ description: 'Validator.', examples: [''] }),
                                          })
                                          .meta({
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
                                      )
                                      .meta({
                                        description: 'Payment systems.',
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
                                    payments: z
                                      .array(z.any())
                                      .meta({ description: 'Payments.', examples: [[]] }),
                                  })
                                  .meta({
                                    description: 'Payment options.',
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
                                Price: z
                                  .number()
                                  .meta({ description: 'Price of the product.', examples: [42] }),
                                PriceValidUntil: z
                                  .string()
                                  .meta({
                                    description: 'Price of the product valid until a certain date.',
                                    examples: ['4000-01-01T03:00:00Z'],
                                  }),
                                PriceWithoutDiscount: z
                                  .number()
                                  .meta({
                                    description: 'Price of the product without discount.',
                                    examples: [42],
                                  }),
                                RewardValue: z
                                  .number()
                                  .meta({
                                    description: 'Reward value of the product.',
                                    examples: [0],
                                  }),
                                SaleChannel: z
                                  .int()
                                  .meta({
                                    description: 'Trade policy which the product is contained.',
                                    examples: [0],
                                  }),
                                Tax: z
                                  .number()
                                  .meta({ description: 'Tax of the product.', examples: [0] }),
                                Teasers: z
                                  .array(z.any())
                                  .meta({ description: 'Teasers.', examples: [[]] }),
                              })
                              .meta({
                                description: 'AKA Commertial Condition.',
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
                            sellerDefault: z
                              .boolean()
                              .meta({
                                description: 'If the seller is default or not.',
                                examples: [true],
                              }),
                            sellerId: z
                              .string()
                              .meta({ description: 'SKU seller ID.', examples: ['1'] }),
                            sellerName: z
                              .string()
                              .meta({
                                description: 'SKU seller name.',
                                examples: ['COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE'],
                              }),
                          })
                          .meta({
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
                      )
                      .meta({
                        description: 'Array of SKU sellers.',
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
                    unitMultiplier: z
                      .number()
                      .meta({
                        description:
                          'numerical unit that multiplies the selected quantity of the product when it is inserted in the cart.',
                        examples: [1],
                      }),
                  })
                  .meta({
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
              )
              .meta({
                description: 'Array containing the product SKU general information.',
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
            link: z
              .string()
              .meta({
                description: 'Product URL.',
                examples: ['https://merch.vtexcommercestable.com.br/kit-6-cerveja-hoegaarden/p'],
              }),
            linkText: z
              .string()
              .meta({ description: 'Product URL.', examples: ['kit-6-cerveja-hoegaarden'] }),
            metaTagDescription: z
              .string()
              .meta({
                description:
                  "Brief description of the category. It's recommended that you don't exceed 150 characters so that the search engines can display it correctly in the results page.",
                examples: ['Category for Beers'],
              }),
            productClusters: z
              .object({})
              .meta({
                description: "Product clusters' IDs and names.",
                examples: [
                  {
                    '138': 'teste2',
                    '143': 'NaoPesquisavel',
                    '146': 'colecaotestesubcategoria',
                    '161': 'merch_import_test1',
                  },
                ],
              }),
            productId: z
              .string()
              .meta({ description: 'Product unique identifier.', examples: ['35'] }),
            productName: z
              .string()
              .meta({ description: 'Product name.', examples: ['Kit de Hoegaarden'] }),
            productReference: z
              .string()
              .meta({ description: 'Product reference.', examples: ['000806'] }),
            productReferenceCode: z
              .int()
              .nullable()
              .meta({ description: 'Product reference ID.', examples: [1234] }),
            productTitle: z
              .string()
              .meta({
                description:
                  'Text that is in the browser tab and corresponds to the title of the product page. This field is important for SEO.',
                examples: ['Kit 6 cerveja Hoegaarden'],
              }),
            releaseDate: z
              .string()
              .meta({ description: 'Product release date.', examples: ['2020-10-07T00:00:00'] }),
            searchableClusters: z
              .object({})
              .meta({
                description: 'Searchable clusters IDs and names',
                examples: [{ '138': 'teste2' }],
              }),
          })
          .refine((val) =>
            [
              'Percentuals',
              'Percentual',
              'Total',
              'Teste de Api',
              'Ale',
              'Teste da Api2',
              'Alcool',
            ].every((key) => key in val),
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
    .input(z.object({ search: z.string().meta({ examples: ['jacket'] }) }))
    .output(
      z.array(
        z
          .looseObject({
            allSpecifications: z
              .array(
                z
                  .string()
                  .meta({ description: 'Product specification.', examples: ['Percentual'] }),
              )
              .meta({
                description: "Array of the product's specifications.",
                examples: [['Percentuals', 'Percentual']],
              }),
            allSpecificationsGroups: z
              .array(
                z
                  .string()
                  .meta({
                    description: 'Product specification group',
                    examples: ['Teste da Api2'],
                  }),
              )
              .meta({
                description: "Array of the product's specifications groups.",
                examples: [['Total', 'Teste da Api2']],
              }),
            brand: z.string().meta({ description: 'Brand name.', examples: ['Hoegaarden'] }),
            brandId: z.int().meta({ description: 'Product brand ID.', examples: [2000004] }),
            brandImageUrl: z
              .string()
              .meta({
                description: "Product's brand image URL.",
                examples: ['https://merch.vteximg.com.br/arquivos/ids/155532/hoegardden-logo.jpg'],
              }),
            categories: z
              .array(z.any())
              .meta({
                description: "Array of the product's categories URLs.",
                examples: [['/Beers Beers Mesmo/']],
              }),
            categoriesIds: z
              .array(z.any())
              .meta({ description: "Array of the product's categories IDs.", examples: [['/1/']] }),
            categoryId: z.string().meta({ description: 'Product category ID.', examples: ['1'] }),
            clusterHighlights: z
              .object({})
              .meta({
                description: 'Cluster highlight ID and name.',
                examples: [{ '138': 'teste2' }],
              }),
            description: z
              .string()
              .nullable()
              .meta({
                description:
                  'Description of the main information related to the product. A simple and easy to understand summary for the customer.',
                examples: ['Description example'],
              }),
            items: z
              .array(
                z
                  .object({
                    Videos: z.array(z.any()).meta({ description: 'Videos.', examples: [[]] }),
                    complementName: z
                      .string()
                      .meta({ description: 'SKU complement name.', examples: ['Complement name'] }),
                    ean: z
                      .string()
                      .meta({
                        description:
                          'SKU unique identification code (barcode), accepts up to 13 numerical characters.',
                        examples: ['12345567'],
                      }),
                    estimatedDateArrival: z
                      .string()
                      .nullable()
                      .meta({ description: 'Estimated date arrival.', examples: [''] }),
                    images: z
                      .array(
                        z
                          .object({
                            imageId: z
                              .string()
                              .meta({ description: 'Image ID.', examples: ['155489'] }),
                            imageLabel: z
                              .string()
                              .meta({ description: 'Image label.', examples: ['Label test'] }),
                            imageLastModified: z
                              .string()
                              .meta({
                                description: 'Date and time of the last update of the image.',
                                examples: ['2020-10-07T12:49:27.5800000Z'],
                              }),
                            imageTag: z
                              .string()
                              .meta({
                                description: 'Image tag.',
                                examples: [
                                  '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                                ],
                              }),
                            imageText: z
                              .string()
                              .nullable()
                              .meta({ description: 'Image text.', examples: ['hoegaarden-kit'] }),
                            imageUrl: z
                              .string()
                              .meta({
                                description: 'Image URL.',
                                examples: [
                                  'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                                ],
                              }),
                          })
                          .meta({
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
                      )
                      .meta({
                        description: 'Array of information about the SKU image.',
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
                    isKit: z
                      .boolean()
                      .meta({ description: 'If the SKU is part of a kit.', examples: [true] }),
                    itemId: z.string().meta({ description: 'SKU ID.', examples: ['310118469'] }),
                    kitItems: z
                      .array(
                        z
                          .object({
                            amount: z
                              .int()
                              .meta({
                                description: 'Amount of the SKU component in the kit.',
                                examples: [6],
                              }),
                            itemId: z
                              .string()
                              .meta({
                                description: 'SKU kit component ID.',
                                examples: ['310118466'],
                              }),
                          })
                          .meta({ examples: [{ amount: 6, itemId: '310118466' }] }),
                      )
                      .meta({
                        description: 'Array with information of SKUs components from a Kit.',
                        examples: [[{ amount: 6, itemId: '310118466' }]],
                      }),
                    measurementUnit: z
                      .string()
                      .meta({
                        description:
                          "Used only in cases when you need to convert the unit of measure for sale. In common cases, use 'un'.",
                        examples: ['un'],
                      }),
                    modalType: z
                      .string()
                      .nullable()
                      .meta({ description: 'Modal Type.', examples: ['Modal Type test'] }),
                    name: z.string().meta({ description: 'SKU name.', examples: ['Kit com 6'] }),
                    nameComplete: z
                      .string()
                      .meta({
                        description: 'SKU complete name.',
                        examples: ['Kit de Hoegaarden Kit com 6'],
                      }),
                    referenceId: z
                      .array(
                        z
                          .object({
                            Key: z
                              .string()
                              .meta({ description: 'Reference Code.', examples: ['RefId'] }),
                            Value: z
                              .string()
                              .meta({
                                description:
                                  'Unique reference code used internally for organizational purposes.',
                                examples: ['000806'],
                              }),
                          })
                          .meta({ examples: [{ Key: 'RefId', Value: '000806' }] }),
                      )
                      .meta({
                        description: 'Reference code ID.',
                        examples: [[{ Key: 'RefId', Value: '000806' }]],
                      }),
                    sellers: z
                      .array(
                        z
                          .object({
                            addToCartLink: z
                              .string()
                              .meta({
                                description: 'URL to add the product to the cart.',
                                examples: [
                                  'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                                ],
                              }),
                            commertialOffer: z
                              .object({
                                AvailableQuantity: z
                                  .int()
                                  .meta({
                                    description: 'Use the `IsAvailable` field instead.',
                                    examples: [16],
                                  }),
                                BuyTogether: z
                                  .array(z.any())
                                  .meta({
                                    description:
                                      'Array of other products that can be bought together with the product in question.',
                                    examples: [[]],
                                  }),
                                CacheVersionUsedToCallCheckout: z
                                  .string()
                                  .meta({
                                    description: 'Cache version used to call checkout.',
                                    examples: ['95EF7E5476DF276E679167A399FE3103_'],
                                  }),
                                DeliverySlaSamples: z
                                  .array(
                                    z
                                      .object({
                                        DeliverySlaPerTypes: z
                                          .array(z.any())
                                          .meta({
                                            description: 'Delivery SLA per types.',
                                            examples: [[]],
                                          }),
                                        Region: z
                                          .string()
                                          .nullable()
                                          .meta({ description: 'Region.', examples: [null] }),
                                      })
                                      .meta({
                                        examples: [{ DeliverySlaPerTypes: [], Region: null }],
                                      }),
                                  )
                                  .meta({
                                    description: 'Delivery SLA samples.',
                                    examples: [[{ DeliverySlaPerTypes: [], Region: null }]],
                                  }),
                                DeliverySlaSamplesPerRegion: z
                                  .object({
                                    '0': z
                                      .object({
                                        DeliverySlaPerTypes: z
                                          .array(z.any())
                                          .meta({
                                            description: 'Delivery SLA per types.',
                                            examples: [[]],
                                          }),
                                        Region: z
                                          .string()
                                          .nullable()
                                          .meta({ description: 'Region.', examples: [''] }),
                                      })
                                      .meta({
                                        description: 'Delivery SLA ID.',
                                        examples: [{ DeliverySlaPerTypes: [], Region: null }],
                                      })
                                      .exactOptional(),
                                  })
                                  .meta({
                                    description: 'Delivery SLA samples per region.',
                                    examples: [
                                      { '0': { DeliverySlaPerTypes: [], Region: 'null' } },
                                    ],
                                  }),
                                DiscountHighLight: z
                                  .array(z.any())
                                  .meta({ description: 'Discount hightlight.', examples: [[]] }),
                                GetInfoErrorMessage: z
                                  .string()
                                  .nullable()
                                  .meta({
                                    description: 'Get info error message.',
                                    examples: [null],
                                  }),
                                GiftSkuIds: z
                                  .array(z.any())
                                  .meta({ description: 'Array of SKU gifts IDs.', examples: [[]] }),
                                Installments: z
                                  .array(
                                    z
                                      .object({
                                        InterestRate: z
                                          .number()
                                          .meta({
                                            description: 'Interest rate of the installment.',
                                            examples: [0],
                                          }),
                                        Name: z
                                          .string()
                                          .meta({
                                            description: 'Name of the installment.',
                                            examples: ['Visa à vista'],
                                          }),
                                        NumberOfInstallments: z
                                          .int()
                                          .meta({
                                            description: 'Number of the installment.',
                                            examples: [1],
                                          }),
                                        PaymentSystemGroupName: z
                                          .string()
                                          .meta({
                                            description:
                                              'Payment system group name of the installment.',
                                            examples: ['creditCardPaymentGroup'],
                                          }),
                                        PaymentSystemName: z
                                          .string()
                                          .meta({
                                            description: 'Payment system name of the installment.',
                                            examples: ['Visa'],
                                          }),
                                        TotalValuePlusInterestRate: z
                                          .number()
                                          .meta({
                                            description:
                                              'Total value plus interest rate of the installment.',
                                            examples: [42],
                                          }),
                                        Value: z
                                          .number()
                                          .meta({
                                            description: 'Value of the installment.',
                                            examples: [42],
                                          }),
                                      })
                                      .meta({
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
                                  )
                                  .meta({
                                    description: 'Installments options.',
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
                                IsAvailable: z
                                  .boolean()
                                  .meta({
                                    description: 'If the product is available or not.',
                                    examples: [true],
                                  }),
                                ItemMetadataAttachment: z
                                  .array(z.any())
                                  .meta({
                                    description: 'Item metadata attachment.',
                                    examples: [[]],
                                  }),
                                ListPrice: z
                                  .number()
                                  .meta({
                                    description: 'List price of the product.',
                                    examples: [42],
                                  }),
                                PaymentOptions: z
                                  .object({
                                    availableAccounts: z
                                      .array(z.any())
                                      .meta({ description: 'Available accounts.', examples: [[]] }),
                                    availableTokens: z
                                      .array(z.any())
                                      .meta({ description: 'Available tokens.', examples: [[]] }),
                                    giftCardMessages: z
                                      .array(z.any())
                                      .meta({ description: 'GiftCardMessages.', examples: [[]] }),
                                    giftCards: z
                                      .array(z.any())
                                      .meta({ description: 'GiftCards.', examples: [[]] }),
                                    installmentOptions: z
                                      .array(
                                        z
                                          .object({
                                            bin: z
                                              .string()
                                              .nullable()
                                              .meta({ description: 'Bin.', examples: [null] }),
                                            installments: z
                                              .array(
                                                z
                                                  .object({
                                                    count: z
                                                      .int()
                                                      .meta({
                                                        description: 'Count.',
                                                        examples: [1],
                                                      }),
                                                    hasInterestRate: z
                                                      .boolean()
                                                      .meta({
                                                        description: 'Has interest rate.',
                                                        examples: [false],
                                                      }),
                                                    interestRate: z
                                                      .int()
                                                      .meta({
                                                        description: 'Interest rate.',
                                                        examples: [0],
                                                      }),
                                                    sellerMerchantInstallments: z
                                                      .array(
                                                        z
                                                          .object({
                                                            count: z
                                                              .int()
                                                              .meta({
                                                                description: 'Count.',
                                                                examples: [1],
                                                              }),
                                                            hasInterestRate: z
                                                              .boolean()
                                                              .meta({
                                                                description: 'Has interest rate.',
                                                                examples: [false],
                                                              }),
                                                            id: z
                                                              .string()
                                                              .meta({
                                                                description: 'ID.',
                                                                examples: ['MERCH'],
                                                              }),
                                                            interestRate: z
                                                              .int()
                                                              .meta({
                                                                description: 'Interest rate.',
                                                                examples: [0],
                                                              }),
                                                            total: z
                                                              .int()
                                                              .meta({
                                                                description: 'Total.',
                                                                examples: [4200],
                                                              }),
                                                            value: z
                                                              .int()
                                                              .meta({
                                                                description: 'Value.',
                                                                examples: [4200],
                                                              }),
                                                          })
                                                          .meta({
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
                                                      )
                                                      .meta({
                                                        description:
                                                          'Seller merchant installments.',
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
                                                    total: z
                                                      .int()
                                                      .meta({
                                                        description: 'Total.',
                                                        examples: [4200],
                                                      }),
                                                    value: z
                                                      .int()
                                                      .meta({
                                                        description: 'Value.',
                                                        examples: [4200],
                                                      }),
                                                  })
                                                  .meta({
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
                                              )
                                              .meta({
                                                description: 'Installments.',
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
                                            paymentGroupName: z
                                              .string()
                                              .meta({
                                                description: 'Payment group name.',
                                                examples: ['creditCardPaymentGroup'],
                                              }),
                                            paymentName: z
                                              .string()
                                              .meta({
                                                description: 'Payment name.',
                                                examples: ['Visa'],
                                              }),
                                            paymentSystem: z
                                              .string()
                                              .meta({
                                                description: 'Payment system.',
                                                examples: ['2'],
                                              }),
                                            value: z
                                              .int()
                                              .meta({ description: 'Value.', examples: [4200] }),
                                          })
                                          .meta({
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
                                      )
                                      .meta({
                                        description: 'installment options.',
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
                                    paymentSystems: z
                                      .array(
                                        z
                                          .object({
                                            availablePayments: z
                                              .string()
                                              .nullable()
                                              .meta({
                                                description: 'Available payments.',
                                                examples: [''],
                                              }),
                                            description: z
                                              .string()
                                              .nullable()
                                              .meta({
                                                description: 'Description.',
                                                examples: [''],
                                              }),
                                            dueDate: z
                                              .string()
                                              .meta({
                                                description: 'Due date.',
                                                examples: ['2021-07-01T18:43:00.0264384Z'],
                                              }),
                                            groupName: z
                                              .string()
                                              .meta({
                                                description: 'Group name.',
                                                examples: ['promissoryPaymentGroup'],
                                              }),
                                            id: z
                                              .int()
                                              .meta({ description: 'ID.', examples: [17] }),
                                            isCustom: z
                                              .boolean()
                                              .meta({
                                                description: 'If is custom or not.',
                                                examples: [false],
                                              }),
                                            name: z
                                              .string()
                                              .meta({
                                                description: 'Name.',
                                                examples: ['Promissory'],
                                              }),
                                            requiresAuthentication: z
                                              .boolean()
                                              .meta({
                                                description: 'If requires authentication.',
                                                examples: [false],
                                              }),
                                            requiresDocument: z
                                              .boolean()
                                              .meta({
                                                description: 'If requires document or not.',
                                                examples: [false],
                                              }),
                                            stringId: z
                                              .string()
                                              .meta({
                                                description: 'String ID.',
                                                examples: ['17'],
                                              }),
                                            template: z
                                              .string()
                                              .meta({
                                                description: 'Template.',
                                                examples: ['promissoryPaymentGroup-template'],
                                              }),
                                            validator: z
                                              .string()
                                              .nullable()
                                              .meta({ description: 'Validator.', examples: [''] }),
                                          })
                                          .meta({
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
                                      )
                                      .meta({
                                        description: 'Payment systems.',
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
                                    payments: z
                                      .array(z.any())
                                      .meta({ description: 'Payments.', examples: [[]] }),
                                  })
                                  .meta({
                                    description: 'Payment options.',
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
                                Price: z
                                  .number()
                                  .meta({ description: 'Price of the product.', examples: [42] }),
                                PriceValidUntil: z
                                  .string()
                                  .meta({
                                    description: 'Price of the product valid until a certain date.',
                                    examples: ['4000-01-01T03:00:00Z'],
                                  }),
                                PriceWithoutDiscount: z
                                  .number()
                                  .meta({
                                    description: 'Price of the product without discount.',
                                    examples: [42],
                                  }),
                                RewardValue: z
                                  .number()
                                  .meta({
                                    description: 'Reward value of the product.',
                                    examples: [0],
                                  }),
                                SaleChannel: z
                                  .int()
                                  .meta({
                                    description: 'Trade policy which the product is contained.',
                                    examples: [0],
                                  }),
                                Tax: z
                                  .number()
                                  .meta({ description: 'Tax of the product.', examples: [0] }),
                                Teasers: z
                                  .array(z.any())
                                  .meta({ description: 'Teasers.', examples: [[]] }),
                              })
                              .meta({
                                description: 'AKA Commertial Condition.',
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
                            sellerDefault: z
                              .boolean()
                              .meta({
                                description: 'If the seller is default or not.',
                                examples: [true],
                              }),
                            sellerId: z
                              .string()
                              .meta({ description: 'SKU seller ID.', examples: ['1'] }),
                            sellerName: z
                              .string()
                              .meta({
                                description: 'SKU seller name.',
                                examples: ['COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE'],
                              }),
                          })
                          .meta({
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
                      )
                      .meta({
                        description: 'Array of SKU sellers.',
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
                    unitMultiplier: z
                      .number()
                      .meta({
                        description:
                          'numerical unit that multiplies the selected quantity of the product when it is inserted in the cart.',
                        examples: [1],
                      }),
                  })
                  .meta({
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
              )
              .meta({
                description: 'Array containing the product SKU general information.',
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
            link: z
              .string()
              .meta({
                description: 'Product URL.',
                examples: ['https://merch.vtexcommercestable.com.br/kit-6-cerveja-hoegaarden/p'],
              }),
            linkText: z
              .string()
              .meta({ description: 'Product URL.', examples: ['kit-6-cerveja-hoegaarden'] }),
            metaTagDescription: z
              .string()
              .meta({
                description:
                  "Brief description of the category. It's recommended that you don't exceed 150 characters so that the search engines can display it correctly in the results page.",
                examples: ['Category for Beers'],
              }),
            productClusters: z
              .object({})
              .meta({
                description: "Product clusters' IDs and names.",
                examples: [
                  {
                    '138': 'teste2',
                    '143': 'NaoPesquisavel',
                    '146': 'colecaotestesubcategoria',
                    '161': 'merch_import_test1',
                  },
                ],
              }),
            productId: z
              .string()
              .meta({ description: 'Product unique identifier.', examples: ['35'] }),
            productName: z
              .string()
              .meta({ description: 'Product name.', examples: ['Kit de Hoegaarden'] }),
            productReference: z
              .string()
              .meta({ description: 'Product reference.', examples: ['000806'] }),
            productReferenceCode: z
              .int()
              .nullable()
              .meta({ description: 'Product reference ID.', examples: [1234] }),
            productTitle: z
              .string()
              .meta({
                description:
                  'Text that is in the browser tab and corresponds to the title of the product page. This field is important for SEO.',
                examples: ['Kit 6 cerveja Hoegaarden'],
              }),
            releaseDate: z
              .string()
              .meta({ description: 'Product release date.', examples: ['2020-10-07T00:00:00'] }),
            searchableClusters: z
              .object({})
              .meta({
                description: 'Searchable clusters IDs and names',
                examples: [{ '138': 'teste2' }],
              }),
          })
          .refine((val) =>
            [
              'Percentuals',
              'Percentual',
              'Total',
              'Teste de Api',
              'Ale',
              'Teste da Api2',
              'Alcool',
            ].every((key) => key in val),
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
    .input(z.object({ productNameContains: z.string().meta({ examples: ['jeans'] }) }))
    .output(
      z
        .object({
          itemsReturned: z
            .array(
              z
                .object({
                  criteria: z
                    .string()
                    .nullable()
                    .meta({
                      description: 'Item criteria.',
                      examples: ['£Cacilds in Coronas¢/coronas/Cacilds'],
                    }),
                  href: z
                    .string()
                    .meta({
                      description: 'Item URL.',
                      examples: ['https://merch.vtexcommercestable.com.br/bay-max-3/p'],
                    }),
                  items: z
                    .object({
                      imageUrl: z
                        .string()
                        .meta({
                          description: 'Product image URL.',
                          examples: [
                            'https://merch.vteximg.com.br/arquivos/ids/172754-25-25/Diablo.jpg?v=637521970448770000',
                          ],
                        })
                        .exactOptional(),
                      itemId: z
                        .string()
                        .meta({ description: 'Item ID.', examples: ['3'] })
                        .exactOptional(),
                      name: z
                        .string()
                        .meta({ description: 'Product name.', examples: ['Llf'] })
                        .exactOptional(),
                      nameComplete: z
                        .string()
                        .meta({ description: 'Complete product name.', examples: ['Cacilds Llf'] })
                        .exactOptional(),
                      productId: z
                        .string()
                        .meta({ description: 'Product ID.', examples: ['1'] })
                        .exactOptional(),
                    })
                    .meta({
                      description: 'Array of products.',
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
                  name: z.string().meta({ description: 'Item name.', examples: ['cacilds - llf'] }),
                  thumb: z
                    .string()
                    .meta({
                      description: 'Item thumbnail.',
                      examples: [
                        '<img src="https://merch.vteximg.com.br/arquivos/ids/155400-25-25/image-433ec3e72d7e4b94964481e843c9dd88.jpg?v=637172099619830000" width="25" height="25" alt="image-433ec3e72d7e4b94964481e843c9dd88" id="" />',
                      ],
                    }),
                  thumbUrl: z
                    .string()
                    .nullable()
                    .meta({
                      description: 'Item thumbnail URL.',
                      examples: [
                        'https://merch.vteximg.com.br/arquivos/ids/172754-25-25/Diablo.jpg?v=637521970448770000',
                      ],
                    }),
                })
                .meta({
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
            )
            .meta({
              description: 'Autocomplete returned items.',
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
        })
        .meta({
          description: 'The root schema comprises the entire JSON document.',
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
}
