import { oc } from '@orpc/contract'
import { type } from 'arktype'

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
    .input(type({ categoryId: type('string'), '_from?': type('string'), '_to?': type('string') }))
    .output(
      type(
        type({
          Id: type('number.integer').describe("Category's facet ID."),
          Name: type('string').describe("Category's facet name."),
        }).describe("Object with name and ID of the category's facet."),
      ).array(),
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
      type({
        term: type('string'),
        map: type('string'),
        '_from?': type('string'),
        '_to?': type('string'),
      }),
    )
    .output(
      type({
        Brands: type(
          type({
            Link: type('string').describe('Link of the facet.'),
            LinkEncoded: type('string').describe('Enconded link of the facet.'),
            Map: type('string').describe('Mapping of the facet.'),
            Name: type('string').describe('Brand name.'),
            Position: type('number.integer | null').describe('Position of the facet.'),
            Quantity: type('number.integer').describe('Quantity of facets.'),
            Value: type('string').describe('Value of the facet.'),
          }),
        )
          .array()
          .describe('Array of general information about the brands.'),
        CategoriesTrees: type(
          type({
            Children: type(
              type({
                Children: type('unknown[]').describe('Category children.'),
                Id: type('number.integer').describe('Category ID.'),
                Link: type('string').describe('Link of the facet.'),
                LinkEncoded: type('string').describe('Encoded link of the facet.'),
                Map: type('string').describe('Mapping of the facet.'),
                Name: type('string').describe('Category name.'),
                Position: type('number.integer | null').describe('Position of the facet.'),
                Quantity: type('number.integer').describe('Quantity of the facets.'),
                Value: type('string').describe('Value of the facet.'),
              }),
            )
              .array()
              .describe('Category children.'),
            Id: type('number.integer').describe('Category ID.'),
            Link: type('string').describe('Link of the facet.'),
            LinkEncoded: type('string').describe('Encoded link of the facet.'),
            Map: type('string').describe('Mapping of the facet.'),
            Name: type('string').describe('Category name.'),
            Position: type('number.integer | null').describe('Position of the facet.'),
            Quantity: type('number.integer').describe('Quantity of the facets.'),
            Value: type('string').describe('Value of the facet.'),
          }),
        )
          .array()
          .describe('Array of the category tree.'),
        Departments: type(
          type({
            Link: type('string').describe('Link of the facet.'),
            LinkEncoded: type('string').describe('Encoded link of the facet.'),
            Map: type('string').describe('Mapping of the facet.'),
            Name: type('string').describe('Category name.'),
            Position: type('number.integer | null').describe('Position of the facets.'),
            Quantity: type('number.integer').describe('Quantity of facets.'),
            Value: type('string').describe('Value of the facet.'),
          }),
        )
          .array()
          .describe('Array of general information about the categories.'),
        PriceRanges: type('unknown[]').describe(
          'Array with general information of the price ranges.',
        ),
        SpecificationFilters: type({}).describe(
          'Object with general information of specifications.',
        ),
        Summary: type({
          Brands: type({
            DisplayedItems: type('number.integer').describe('Quantity of displayed items.'),
            TotalItems: type('number.integer').describe('Quantity of total items.'),
          }).describe("Brands' quantity of displayed and total items."),
          CategoriesTrees: type({
            DisplayedItems: type('number.integer').describe('Quantity of displayed items.'),
            TotalItems: type('number.integer').describe('Quantity of total items.'),
          }).describe("Category tree's quantity of displayed and total items."),
          Departments: type({
            DisplayedItems: type('number.integer').describe('Quantity of displayed items.'),
            TotalItems: type('number.integer').describe('Quantity of total items.'),
          }).describe("Departments' quantity of displayed and total items."),
          PriceRanges: type({
            DisplayedItems: type('number.integer').describe('Quantity of displayed items.'),
            TotalItems: type('number.integer').describe('Quantity of total items.'),
          }).describe("Price ranges' quantity of displayed and total items."),
          SpecificationFilters: type({}).describe(
            "Specification filters' quantity of displayed and total items.",
          ),
        }).describe('Summary of the facets.'),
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
      type({
        productId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        productId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        productId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        productId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
    .input(type({ productId: type('string') }))
    .output(
      type(
        type({
          allSpecifications: type(type('string').describe('Product specification.'))
            .array()
            .describe("Array of the product's specifications."),
          allSpecificationsGroups: type(type('string').describe('Product specification group'))
            .array()
            .describe("Array of the product's specifications groups."),
          brand: type('string').describe('Brand name.'),
          brandId: type('number.integer').describe('Product brand ID.'),
          brandImageUrl: type('string').describe("Product's brand image URL."),
          categories: type('unknown[]').describe("Array of the product's categories URLs."),
          categoriesIds: type('unknown[]').describe("Array of the product's categories IDs."),
          categoryId: type('string').describe('Product category ID.'),
          clusterHighlights: type({}).describe('Cluster highlight ID and name.'),
          description: type('string | null').describe(
            'Description of the main information related to the product. A simple and easy to understand summary for the customer.',
          ),
          items: type(
            type({
              Videos: type('unknown[]').describe('Videos.'),
              complementName: type('string').describe('SKU complement name.'),
              ean: type('string').describe(
                'SKU unique identification code (barcode), accepts up to 13 numerical characters.',
              ),
              estimatedDateArrival: type('string | null').describe('Estimated date arrival.'),
              images: type(
                type({
                  imageId: type('string').describe('Image ID.'),
                  imageLabel: type('string').describe('Image label.'),
                  imageLastModified: type('string').describe(
                    'Date and time of the last update of the image.',
                  ),
                  imageTag: type('string').describe('Image tag.'),
                  imageText: type('string | null').describe('Image text.'),
                  imageUrl: type('string').describe('Image URL.'),
                }),
              )
                .array()
                .describe('Array of information about the SKU image.'),
              isKit: type('boolean').describe('If the SKU is part of a kit.'),
              itemId: type('string').describe('SKU ID.'),
              kitItems: type(
                type({
                  amount: type('number.integer').describe(
                    'Amount of the SKU component in the kit.',
                  ),
                  itemId: type('string').describe('SKU kit component ID.'),
                }),
              )
                .array()
                .describe('Array with information of SKUs components from a Kit.'),
              measurementUnit: type('string').describe(
                "Used only in cases when you need to convert the unit of measure for sale. In common cases, use 'un'.",
              ),
              modalType: type('string | null').describe('Modal Type.'),
              name: type('string').describe('SKU name.'),
              nameComplete: type('string').describe('SKU complete name.'),
              referenceId: type(
                type({
                  Key: type('string').describe('Reference Code.'),
                  Value: type('string').describe(
                    'Unique reference code used internally for organizational purposes.',
                  ),
                }),
              )
                .array()
                .describe('Reference code ID.'),
              sellers: type(
                type({
                  addToCartLink: type('string').describe('URL to add the product to the cart.'),
                  commertialOffer: type({
                    AvailableQuantity: type('number.integer').describe(
                      'Use the `IsAvailable` field instead.',
                    ),
                    BuyTogether: type('unknown[]').describe(
                      'Array of other products that can be bought together with the product in question.',
                    ),
                    CacheVersionUsedToCallCheckout: type('string').describe(
                      'Cache version used to call checkout.',
                    ),
                    DeliverySlaSamples: type(
                      type({
                        DeliverySlaPerTypes: type('unknown[]').describe('Delivery SLA per types.'),
                        Region: type('string | null').describe('Region.'),
                      }),
                    )
                      .array()
                      .describe('Delivery SLA samples.'),
                    DeliverySlaSamplesPerRegion: type({
                      '0?': type({
                        DeliverySlaPerTypes: type('unknown[]').describe('Delivery SLA per types.'),
                        Region: type('string | null').describe('Region.'),
                      }).describe('Delivery SLA ID.'),
                    }).describe('Delivery SLA samples per region.'),
                    DiscountHighLight: type('unknown[]').describe('Discount hightlight.'),
                    GetInfoErrorMessage: type('string | null').describe('Get info error message.'),
                    GiftSkuIds: type('unknown[]').describe('Array of SKU gifts IDs.'),
                    Installments: type(
                      type({
                        InterestRate: type('number').describe('Interest rate of the installment.'),
                        Name: type('string').describe('Name of the installment.'),
                        NumberOfInstallments: type('number.integer').describe(
                          'Number of the installment.',
                        ),
                        PaymentSystemGroupName: type('string').describe(
                          'Payment system group name of the installment.',
                        ),
                        PaymentSystemName: type('string').describe(
                          'Payment system name of the installment.',
                        ),
                        TotalValuePlusInterestRate: type('number').describe(
                          'Total value plus interest rate of the installment.',
                        ),
                        Value: type('number').describe('Value of the installment.'),
                      }),
                    )
                      .array()
                      .describe('Installments options.'),
                    IsAvailable: type('boolean').describe('If the product is available or not.'),
                    ItemMetadataAttachment: type('unknown[]').describe('Item metadata attachment.'),
                    ListPrice: type('number').describe('List price of the product.'),
                    PaymentOptions: type({
                      availableAccounts: type('unknown[]').describe('Available accounts.'),
                      availableTokens: type('unknown[]').describe('Available tokens.'),
                      giftCardMessages: type('unknown[]').describe('GiftCardMessages.'),
                      giftCards: type('unknown[]').describe('GiftCards.'),
                      installmentOptions: type(
                        type({
                          bin: type('string | null').describe('Bin.'),
                          installments: type(
                            type({
                              count: type('number.integer').describe('Count.'),
                              hasInterestRate: type('boolean').describe('Has interest rate.'),
                              interestRate: type('number.integer').describe('Interest rate.'),
                              sellerMerchantInstallments: type(
                                type({
                                  count: type('number.integer').describe('Count.'),
                                  hasInterestRate: type('boolean').describe('Has interest rate.'),
                                  id: type('string').describe('ID.'),
                                  interestRate: type('number.integer').describe('Interest rate.'),
                                  total: type('number.integer').describe('Total.'),
                                  value: type('number.integer').describe('Value.'),
                                }),
                              )
                                .array()
                                .describe('Seller merchant installments.'),
                              total: type('number.integer').describe('Total.'),
                              value: type('number.integer').describe('Value.'),
                            }),
                          )
                            .array()
                            .describe('Installments.'),
                          paymentGroupName: type('string').describe('Payment group name.'),
                          paymentName: type('string').describe('Payment name.'),
                          paymentSystem: type('string').describe('Payment system.'),
                          value: type('number.integer').describe('Value.'),
                        }),
                      )
                        .array()
                        .describe('installment options.'),
                      paymentSystems: type(
                        type({
                          availablePayments: type('string | null').describe('Available payments.'),
                          description: type('string | null').describe('Description.'),
                          dueDate: type('string').describe('Due date.'),
                          groupName: type('string').describe('Group name.'),
                          id: type('number.integer').describe('ID.'),
                          isCustom: type('boolean').describe('If is custom or not.'),
                          name: type('string').describe('Name.'),
                          requiresAuthentication: type('boolean').describe(
                            'If requires authentication.',
                          ),
                          requiresDocument: type('boolean').describe(
                            'If requires document or not.',
                          ),
                          stringId: type('string').describe('String ID.'),
                          template: type('string').describe('Template.'),
                          validator: type('string | null').describe('Validator.'),
                        }),
                      )
                        .array()
                        .describe('Payment systems.'),
                      payments: type('unknown[]').describe('Payments.'),
                    }).describe('Payment options.'),
                    Price: type('number').describe('Price of the product.'),
                    PriceValidUntil: type('string').describe(
                      'Price of the product valid until a certain date.',
                    ),
                    PriceWithoutDiscount: type('number').describe(
                      'Price of the product without discount.',
                    ),
                    RewardValue: type('number').describe('Reward value of the product.'),
                    SaleChannel: type('number.integer').describe(
                      'Trade policy which the product is contained.',
                    ),
                    Tax: type('number').describe('Tax of the product.'),
                    Teasers: type('unknown[]').describe('Teasers.'),
                  }).describe('AKA Commertial Condition.'),
                  sellerDefault: type('boolean').describe('If the seller is default or not.'),
                  sellerId: type('string').describe('SKU seller ID.'),
                  sellerName: type('string').describe('SKU seller name.'),
                }),
              )
                .array()
                .describe('Array of SKU sellers.'),
              unitMultiplier: type('number').describe(
                'numerical unit that multiplies the selected quantity of the product when it is inserted in the cart.',
              ),
            }),
          )
            .array()
            .describe('Array containing the product SKU general information.'),
          link: type('string').describe('Product URL.'),
          linkText: type('string').describe('Product URL.'),
          metaTagDescription: type('string').describe(
            "Brief description of the category. It's recommended that you don't exceed 150 characters so that the search engines can display it correctly in the results page.",
          ),
          productClusters: type({}).describe("Product clusters' IDs and names."),
          productId: type('string').describe('Product unique identifier.'),
          productName: type('string').describe('Product name.'),
          productReference: type('string').describe('Product reference.'),
          productReferenceCode: type('number.integer | null').describe('Product reference ID.'),
          productTitle: type('string').describe(
            'Text that is in the browser tab and corresponds to the title of the product page. This field is important for SEO.',
          ),
          releaseDate: type('string').describe('Product release date.'),
          searchableClusters: type({}).describe('Searchable clusters IDs and names'),
          Percentuals: 'unknown',
          Percentual: 'unknown',
          Total: 'unknown',
          'Teste de Api': 'unknown',
          Ale: 'unknown',
          'Teste da Api2': 'unknown',
          Alcool: 'unknown',
        }),
      ).array(),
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
    .input(type({ productId: type('string') }))
    .output(
      type(
        type({
          allSpecifications: type(type('string').describe('Product specification.'))
            .array()
            .describe("Array of the product's specifications."),
          allSpecificationsGroups: type(type('string').describe('Product specification group'))
            .array()
            .describe("Array of the product's specifications groups."),
          brand: type('string').describe('Brand name.'),
          brandId: type('number.integer').describe('Product brand ID.'),
          brandImageUrl: type('string').describe("Product's brand image URL."),
          categories: type('unknown[]').describe("Array of the product's categories URLs."),
          categoriesIds: type('unknown[]').describe("Array of the product's categories IDs."),
          categoryId: type('string').describe('Product category ID.'),
          clusterHighlights: type({}).describe('Cluster highlight ID and name.'),
          description: type('string | null').describe(
            'Description of the main information related to the product. A simple and easy to understand summary for the customer.',
          ),
          items: type(
            type({
              Videos: type('unknown[]').describe('Videos.'),
              complementName: type('string').describe('SKU complement name.'),
              ean: type('string').describe(
                'SKU unique identification code (barcode), accepts up to 13 numerical characters.',
              ),
              estimatedDateArrival: type('string | null').describe('Estimated date arrival.'),
              images: type(
                type({
                  imageId: type('string').describe('Image ID.'),
                  imageLabel: type('string').describe('Image label.'),
                  imageLastModified: type('string').describe(
                    'Date and time of the last update of the image.',
                  ),
                  imageTag: type('string').describe('Image tag.'),
                  imageText: type('string | null').describe('Image text.'),
                  imageUrl: type('string').describe('Image URL.'),
                }),
              )
                .array()
                .describe('Array of information about the SKU image.'),
              isKit: type('boolean').describe('If the SKU is part of a kit.'),
              itemId: type('string').describe('SKU ID.'),
              kitItems: type(
                type({
                  amount: type('number.integer').describe(
                    'Amount of the SKU component in the kit.',
                  ),
                  itemId: type('string').describe('SKU kit component ID.'),
                }),
              )
                .array()
                .describe('Array with information of SKUs components from a Kit.'),
              measurementUnit: type('string').describe(
                "Used only in cases when you need to convert the unit of measure for sale. In common cases, use 'un'.",
              ),
              modalType: type('string | null').describe('Modal Type.'),
              name: type('string').describe('SKU name.'),
              nameComplete: type('string').describe('SKU complete name.'),
              referenceId: type(
                type({
                  Key: type('string').describe('Reference Code.'),
                  Value: type('string').describe(
                    'Unique reference code used internally for organizational purposes.',
                  ),
                }),
              )
                .array()
                .describe('Reference code ID.'),
              sellers: type(
                type({
                  addToCartLink: type('string').describe('URL to add the product to the cart.'),
                  commertialOffer: type({
                    AvailableQuantity: type('number.integer').describe(
                      'Use the `IsAvailable` field instead.',
                    ),
                    BuyTogether: type('unknown[]').describe(
                      'Array of other products that can be bought together with the product in question.',
                    ),
                    CacheVersionUsedToCallCheckout: type('string').describe(
                      'Cache version used to call checkout.',
                    ),
                    DeliverySlaSamples: type(
                      type({
                        DeliverySlaPerTypes: type('unknown[]').describe('Delivery SLA per types.'),
                        Region: type('string | null').describe('Region.'),
                      }),
                    )
                      .array()
                      .describe('Delivery SLA samples.'),
                    DeliverySlaSamplesPerRegion: type({
                      '0?': type({
                        DeliverySlaPerTypes: type('unknown[]').describe('Delivery SLA per types.'),
                        Region: type('string | null').describe('Region.'),
                      }).describe('Delivery SLA ID.'),
                    }).describe('Delivery SLA samples per region.'),
                    DiscountHighLight: type('unknown[]').describe('Discount hightlight.'),
                    GetInfoErrorMessage: type('string | null').describe('Get info error message.'),
                    GiftSkuIds: type('unknown[]').describe('Array of SKU gifts IDs.'),
                    Installments: type(
                      type({
                        InterestRate: type('number').describe('Interest rate of the installment.'),
                        Name: type('string').describe('Name of the installment.'),
                        NumberOfInstallments: type('number.integer').describe(
                          'Number of the installment.',
                        ),
                        PaymentSystemGroupName: type('string').describe(
                          'Payment system group name of the installment.',
                        ),
                        PaymentSystemName: type('string').describe(
                          'Payment system name of the installment.',
                        ),
                        TotalValuePlusInterestRate: type('number').describe(
                          'Total value plus interest rate of the installment.',
                        ),
                        Value: type('number').describe('Value of the installment.'),
                      }),
                    )
                      .array()
                      .describe('Installments options.'),
                    IsAvailable: type('boolean').describe('If the product is available or not.'),
                    ItemMetadataAttachment: type('unknown[]').describe('Item metadata attachment.'),
                    ListPrice: type('number').describe('List price of the product.'),
                    PaymentOptions: type({
                      availableAccounts: type('unknown[]').describe('Available accounts.'),
                      availableTokens: type('unknown[]').describe('Available tokens.'),
                      giftCardMessages: type('unknown[]').describe('GiftCardMessages.'),
                      giftCards: type('unknown[]').describe('GiftCards.'),
                      installmentOptions: type(
                        type({
                          bin: type('string | null').describe('Bin.'),
                          installments: type(
                            type({
                              count: type('number.integer').describe('Count.'),
                              hasInterestRate: type('boolean').describe('Has interest rate.'),
                              interestRate: type('number.integer').describe('Interest rate.'),
                              sellerMerchantInstallments: type(
                                type({
                                  count: type('number.integer').describe('Count.'),
                                  hasInterestRate: type('boolean').describe('Has interest rate.'),
                                  id: type('string').describe('ID.'),
                                  interestRate: type('number.integer').describe('Interest rate.'),
                                  total: type('number.integer').describe('Total.'),
                                  value: type('number.integer').describe('Value.'),
                                }),
                              )
                                .array()
                                .describe('Seller merchant installments.'),
                              total: type('number.integer').describe('Total.'),
                              value: type('number.integer').describe('Value.'),
                            }),
                          )
                            .array()
                            .describe('Installments.'),
                          paymentGroupName: type('string').describe('Payment group name.'),
                          paymentName: type('string').describe('Payment name.'),
                          paymentSystem: type('string').describe('Payment system.'),
                          value: type('number.integer').describe('Value.'),
                        }),
                      )
                        .array()
                        .describe('installment options.'),
                      paymentSystems: type(
                        type({
                          availablePayments: type('string | null').describe('Available payments.'),
                          description: type('string | null').describe('Description.'),
                          dueDate: type('string').describe('Due date.'),
                          groupName: type('string').describe('Group name.'),
                          id: type('number.integer').describe('ID.'),
                          isCustom: type('boolean').describe('If is custom or not.'),
                          name: type('string').describe('Name.'),
                          requiresAuthentication: type('boolean').describe(
                            'If requires authentication.',
                          ),
                          requiresDocument: type('boolean').describe(
                            'If requires document or not.',
                          ),
                          stringId: type('string').describe('String ID.'),
                          template: type('string').describe('Template.'),
                          validator: type('string | null').describe('Validator.'),
                        }),
                      )
                        .array()
                        .describe('Payment systems.'),
                      payments: type('unknown[]').describe('Payments.'),
                    }).describe('Payment options.'),
                    Price: type('number').describe('Price of the product.'),
                    PriceValidUntil: type('string').describe(
                      'Price of the product valid until a certain date.',
                    ),
                    PriceWithoutDiscount: type('number').describe(
                      'Price of the product without discount.',
                    ),
                    RewardValue: type('number').describe('Reward value of the product.'),
                    SaleChannel: type('number.integer').describe(
                      'Trade policy which the product is contained.',
                    ),
                    Tax: type('number').describe('Tax of the product.'),
                    Teasers: type('unknown[]').describe('Teasers.'),
                  }).describe('AKA Commertial Condition.'),
                  sellerDefault: type('boolean').describe('If the seller is default or not.'),
                  sellerId: type('string').describe('SKU seller ID.'),
                  sellerName: type('string').describe('SKU seller name.'),
                }),
              )
                .array()
                .describe('Array of SKU sellers.'),
              unitMultiplier: type('number').describe(
                'numerical unit that multiplies the selected quantity of the product when it is inserted in the cart.',
              ),
            }),
          )
            .array()
            .describe('Array containing the product SKU general information.'),
          link: type('string').describe('Product URL.'),
          linkText: type('string').describe('Product URL.'),
          metaTagDescription: type('string').describe(
            "Brief description of the category. It's recommended that you don't exceed 150 characters so that the search engines can display it correctly in the results page.",
          ),
          productClusters: type({}).describe("Product clusters' IDs and names."),
          productId: type('string').describe('Product unique identifier.'),
          productName: type('string').describe('Product name.'),
          productReference: type('string').describe('Product reference.'),
          productReferenceCode: type('number.integer | null').describe('Product reference ID.'),
          productTitle: type('string').describe(
            'Text that is in the browser tab and corresponds to the title of the product page. This field is important for SEO.',
          ),
          releaseDate: type('string').describe('Product release date.'),
          searchableClusters: type({}).describe('Searchable clusters IDs and names'),
          Percentuals: 'unknown',
          Percentual: 'unknown',
          Total: 'unknown',
          'Teste de Api': 'unknown',
          Ale: 'unknown',
          'Teste da Api2': 'unknown',
          Alcool: 'unknown',
        }),
      ).array(),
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
      type({
        productId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type(
        type({
          allSpecifications: type(type('string').describe('Product specification.'))
            .array()
            .describe("Array of the product's specifications."),
          allSpecificationsGroups: type(type('string').describe('Product specification group'))
            .array()
            .describe("Array of the product's specifications groups."),
          brand: type('string').describe('Brand name.'),
          brandId: type('number.integer').describe('Product brand ID.'),
          brandImageUrl: type('string').describe("Product's brand image URL."),
          categories: type('unknown[]').describe("Array of the product's categories URLs."),
          categoriesIds: type('unknown[]').describe("Array of the product's categories IDs."),
          categoryId: type('string').describe('Product category ID.'),
          clusterHighlights: type({}).describe('Cluster highlight ID and name.'),
          description: type('string | null').describe(
            'Description of the main information related to the product. A simple and easy to understand summary for the customer.',
          ),
          items: type(
            type({
              Videos: type('unknown[]').describe('Videos.'),
              complementName: type('string').describe('SKU complement name.'),
              ean: type('string').describe(
                'SKU unique identification code (barcode), accepts up to 13 numerical characters.',
              ),
              estimatedDateArrival: type('string | null').describe('Estimated date arrival.'),
              images: type(
                type({
                  imageId: type('string').describe('Image ID.'),
                  imageLabel: type('string').describe('Image label.'),
                  imageLastModified: type('string').describe(
                    'Date and time of the last update of the image.',
                  ),
                  imageTag: type('string').describe('Image tag.'),
                  imageText: type('string | null').describe('Image text.'),
                  imageUrl: type('string').describe('Image URL.'),
                }),
              )
                .array()
                .describe('Array of information about the SKU image.'),
              isKit: type('boolean').describe('If the SKU is part of a kit.'),
              itemId: type('string').describe('SKU ID.'),
              kitItems: type(
                type({
                  amount: type('number.integer').describe(
                    'Amount of the SKU component in the kit.',
                  ),
                  itemId: type('string').describe('SKU kit component ID.'),
                }),
              )
                .array()
                .describe('Array with information of SKUs components from a Kit.'),
              measurementUnit: type('string').describe(
                "Used only in cases when you need to convert the unit of measure for sale. In common cases, use 'un'.",
              ),
              modalType: type('string | null').describe('Modal Type.'),
              name: type('string').describe('SKU name.'),
              nameComplete: type('string').describe('SKU complete name.'),
              referenceId: type(
                type({
                  Key: type('string').describe('Reference Code.'),
                  Value: type('string').describe(
                    'Unique reference code used internally for organizational purposes.',
                  ),
                }),
              )
                .array()
                .describe('Reference code ID.'),
              sellers: type(
                type({
                  addToCartLink: type('string').describe('URL to add the product to the cart.'),
                  commertialOffer: type({
                    AvailableQuantity: type('number.integer').describe(
                      'Use the `IsAvailable` field instead.',
                    ),
                    BuyTogether: type('unknown[]').describe(
                      'Array of other products that can be bought together with the product in question.',
                    ),
                    CacheVersionUsedToCallCheckout: type('string').describe(
                      'Cache version used to call checkout.',
                    ),
                    DeliverySlaSamples: type(
                      type({
                        DeliverySlaPerTypes: type('unknown[]').describe('Delivery SLA per types.'),
                        Region: type('string | null').describe('Region.'),
                      }),
                    )
                      .array()
                      .describe('Delivery SLA samples.'),
                    DeliverySlaSamplesPerRegion: type({
                      '0?': type({
                        DeliverySlaPerTypes: type('unknown[]').describe('Delivery SLA per types.'),
                        Region: type('string | null').describe('Region.'),
                      }).describe('Delivery SLA ID.'),
                    }).describe('Delivery SLA samples per region.'),
                    DiscountHighLight: type('unknown[]').describe('Discount hightlight.'),
                    GetInfoErrorMessage: type('string | null').describe('Get info error message.'),
                    GiftSkuIds: type('unknown[]').describe('Array of SKU gifts IDs.'),
                    Installments: type(
                      type({
                        InterestRate: type('number').describe('Interest rate of the installment.'),
                        Name: type('string').describe('Name of the installment.'),
                        NumberOfInstallments: type('number.integer').describe(
                          'Number of the installment.',
                        ),
                        PaymentSystemGroupName: type('string').describe(
                          'Payment system group name of the installment.',
                        ),
                        PaymentSystemName: type('string').describe(
                          'Payment system name of the installment.',
                        ),
                        TotalValuePlusInterestRate: type('number').describe(
                          'Total value plus interest rate of the installment.',
                        ),
                        Value: type('number').describe('Value of the installment.'),
                      }),
                    )
                      .array()
                      .describe('Installments options.'),
                    IsAvailable: type('boolean').describe('If the product is available or not.'),
                    ItemMetadataAttachment: type('unknown[]').describe('Item metadata attachment.'),
                    ListPrice: type('number').describe('List price of the product.'),
                    PaymentOptions: type({
                      availableAccounts: type('unknown[]').describe('Available accounts.'),
                      availableTokens: type('unknown[]').describe('Available tokens.'),
                      giftCardMessages: type('unknown[]').describe('GiftCardMessages.'),
                      giftCards: type('unknown[]').describe('GiftCards.'),
                      installmentOptions: type(
                        type({
                          bin: type('string | null').describe('Bin.'),
                          installments: type(
                            type({
                              count: type('number.integer').describe('Count.'),
                              hasInterestRate: type('boolean').describe('Has interest rate.'),
                              interestRate: type('number.integer').describe('Interest rate.'),
                              sellerMerchantInstallments: type(
                                type({
                                  count: type('number.integer').describe('Count.'),
                                  hasInterestRate: type('boolean').describe('Has interest rate.'),
                                  id: type('string').describe('ID.'),
                                  interestRate: type('number.integer').describe('Interest rate.'),
                                  total: type('number.integer').describe('Total.'),
                                  value: type('number.integer').describe('Value.'),
                                }),
                              )
                                .array()
                                .describe('Seller merchant installments.'),
                              total: type('number.integer').describe('Total.'),
                              value: type('number.integer').describe('Value.'),
                            }),
                          )
                            .array()
                            .describe('Installments.'),
                          paymentGroupName: type('string').describe('Payment group name.'),
                          paymentName: type('string').describe('Payment name.'),
                          paymentSystem: type('string').describe('Payment system.'),
                          value: type('number.integer').describe('Value.'),
                        }),
                      )
                        .array()
                        .describe('installment options.'),
                      paymentSystems: type(
                        type({
                          availablePayments: type('string | null').describe('Available payments.'),
                          description: type('string | null').describe('Description.'),
                          dueDate: type('string').describe('Due date.'),
                          groupName: type('string').describe('Group name.'),
                          id: type('number.integer').describe('ID.'),
                          isCustom: type('boolean').describe('If is custom or not.'),
                          name: type('string').describe('Name.'),
                          requiresAuthentication: type('boolean').describe(
                            'If requires authentication.',
                          ),
                          requiresDocument: type('boolean').describe(
                            'If requires document or not.',
                          ),
                          stringId: type('string').describe('String ID.'),
                          template: type('string').describe('Template.'),
                          validator: type('string | null').describe('Validator.'),
                        }),
                      )
                        .array()
                        .describe('Payment systems.'),
                      payments: type('unknown[]').describe('Payments.'),
                    }).describe('Payment options.'),
                    Price: type('number').describe('Price of the product.'),
                    PriceValidUntil: type('string').describe(
                      'Price of the product valid until a certain date.',
                    ),
                    PriceWithoutDiscount: type('number').describe(
                      'Price of the product without discount.',
                    ),
                    RewardValue: type('number').describe('Reward value of the product.'),
                    SaleChannel: type('number.integer').describe(
                      'Trade policy which the product is contained.',
                    ),
                    Tax: type('number').describe('Tax of the product.'),
                    Teasers: type('unknown[]').describe('Teasers.'),
                  }).describe('AKA Commertial Condition.'),
                  sellerDefault: type('boolean').describe('If the seller is default or not.'),
                  sellerId: type('string').describe('SKU seller ID.'),
                  sellerName: type('string').describe('SKU seller name.'),
                }),
              )
                .array()
                .describe('Array of SKU sellers.'),
              unitMultiplier: type('number').describe(
                'numerical unit that multiplies the selected quantity of the product when it is inserted in the cart.',
              ),
            }),
          )
            .array()
            .describe('Array containing the product SKU general information.'),
          link: type('string').describe('Product URL.'),
          linkText: type('string').describe('Product URL.'),
          metaTagDescription: type('string').describe(
            "Brief description of the category. It's recommended that you don't exceed 150 characters so that the search engines can display it correctly in the results page.",
          ),
          productClusters: type({}).describe("Product clusters' IDs and names."),
          productId: type('string').describe('Product unique identifier.'),
          productName: type('string').describe('Product name.'),
          productReference: type('string').describe('Product reference.'),
          productReferenceCode: type('number.integer | null').describe('Product reference ID.'),
          productTitle: type('string').describe(
            'Text that is in the browser tab and corresponds to the title of the product page. This field is important for SEO.',
          ),
          releaseDate: type('string').describe('Product release date.'),
          searchableClusters: type({}).describe('Searchable clusters IDs and names'),
          Percentuals: 'unknown',
          Percentual: 'unknown',
          Total: 'unknown',
          'Teste de Api': 'unknown',
          Ale: 'unknown',
          'Teste da Api2': 'unknown',
          Alcool: 'unknown',
        }),
      ).array(),
    ),
  getApiCatalogSystemPubProductsOffersProductId: oc
    .route({
      method: 'GET',
      path: '/api/catalog_system/pub/products/offers/{productId}',
      tags: ['Offers'],
      summary: 'Search Product offers',
      description: 'Retrieves existing offers of a specific product.',
    })
    .input(type({ productId: type('string') }))
    .output(
      type(
        type({
          EanId: type('string').describe(
            'SKU unique identification code (barcode), accepts up to 13 numerical characters.',
          ),
          IsActive: type('boolean').describe('If the SKU is active or not.'),
          LastModified: type('string').describe('Time that the offer was last modified.'),
          MainImage: type({
            ImageId: type('string').describe(
              'Unique identifier of the association of the Image to the SKU.',
            ),
            ImageLabel: type('string | null').describe('Image Label.'),
            ImagePath: type('string').describe('Image file path.'),
            ImageTag: type('string').describe('Image HTML tag.'),
            ImageText: type('string | null').describe('General text of the image.'),
            IsMain: type('boolean').describe('If the image is the main image of the SKU or not.'),
            IsZoomSize: type('boolean').describe('If the image has zoom applied.'),
            LastModified: type('string').describe('Time that the image was last modified.'),
          }).describe('General information of the main image of the SKU.'),
          Name: type('string').describe('SKU name.'),
          NameComplete: type('string').describe('SKU complete name.'),
          Offers: type(
            type({
              AvailableSalesChannels: type('string | null').describe(
                'Trade policy that the SKU in contained.',
              ),
              OffersPerSalesChannel: type(
                type({
                  AvailableQuantity: type('number.integer').describe('SKU available quantity.'),
                  IsAvailable: type('boolean').describe('If the SKU is available or not.'),
                  ListPrice: type('number').describe('SKU list price.'),
                  Price: type('number').describe('SKU price.'),
                  PriceWithoutDiscount: type('number').describe('SKU precie without discount.'),
                  SaleChannel: type('number.integer').describe('SKU trade policy.'),
                }),
              )
                .array()
                .describe('Offers per trade policy.'),
              SellerId: type('string').describe('Seller ID.'),
              SellerSkuId: type('string').describe(
                'ID of the association of the SKU with the seller.',
              ),
            }),
          )
            .array()
            .describe('AKA Commertial Condition.'),
          ProductId: type('string').describe('Product ID.'),
          RefId: type('string').describe(
            'Unique reference code used internally for organizational purposes.',
          ),
          SkuId: type('string').describe('SKU ID.'),
        }),
      ).array(),
    ),
  getApiCatalogSystemPubProductsOffersProductIdSkuSkuId: oc
    .route({
      method: 'GET',
      path: '/api/catalog_system/pub/products/offers/{productId}/sku/{skuId}',
      tags: ['Offers'],
      summary: 'Search SKU offers',
      description: 'Retrieves existing offers of a specific SKU.',
    })
    .input(type({ productId: type('string'), skuId: type('string') }))
    .output(
      type(
        type({
          EanId: type('string').describe(
            'SKU unique identification code (barcode), accepts up to 13 numerical characters.',
          ),
          IsActive: type('boolean').describe('If the SKU is active or not.'),
          LastModified: type('string').describe('Time that the offer was last modified.'),
          MainImage: type({
            ImageId: type('string').describe(
              'Unique identifier of the association of the Image to the SKU.',
            ),
            ImageLabel: type('string | null').describe('Image Label.'),
            ImagePath: type('string').describe('Image file path.'),
            ImageTag: type('string').describe('Image HTML tag.'),
            ImageText: type('string | null').describe('General text of the image.'),
            IsMain: type('boolean').describe('If the image is the main image of the SKU or not.'),
            IsZoomSize: type('boolean').describe('If the image has zoom applied.'),
            LastModified: type('string').describe('Time that the image was last modified.'),
          }).describe('General information of the main image of the SKU.'),
          Name: type('string').describe('SKU name.'),
          NameComplete: type('string').describe('SKU complete name.'),
          Offers: type(
            type({
              AvailableSalesChannels: type('string | null').describe(
                'Trade policy that the SKU in contained.',
              ),
              OffersPerSalesChannel: type(
                type({
                  AvailableQuantity: type('number.integer').describe('SKU available quantity.'),
                  IsAvailable: type('boolean').describe('If the SKU is available or not.'),
                  ListPrice: type('number').describe('SKU list price.'),
                  Price: type('number').describe('SKU price.'),
                  PriceWithoutDiscount: type('number').describe('SKU precie without discount.'),
                  SaleChannel: type('number.integer').describe('SKU trade policy.'),
                }),
              )
                .array()
                .describe('Offers per trade policy.'),
              SellerId: type('string').describe('Seller ID.'),
              SellerSkuId: type('string').describe(
                'ID of the association of the SKU with the seller.',
              ),
            }),
          )
            .array()
            .describe('AKA Commertial Condition.'),
          ProductId: type('string').describe('Product ID.'),
          RefId: type('string').describe(
            'Unique reference code used internally for organizational purposes.',
          ),
          SkuId: type('string').describe('SKU ID.'),
        }),
      ).array(),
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
      type({
        '_from?': type('string'),
        '_to?': type('string'),
        'ft?': type('string'),
        'fq?': type('string'),
        'O?': type('string'),
      }),
    )
    .output(
      type(
        type({
          allSpecifications: type(type('string').describe('Product specification.'))
            .array()
            .describe("Array of the product's specifications."),
          allSpecificationsGroups: type(type('string').describe('Product specification group'))
            .array()
            .describe("Array of the product's specifications groups."),
          brand: type('string').describe('Brand name.'),
          brandId: type('number.integer').describe('Product brand ID.'),
          brandImageUrl: type('string').describe("Product's brand image URL."),
          categories: type('unknown[]').describe("Array of the product's categories URLs."),
          categoriesIds: type('unknown[]').describe("Array of the product's categories IDs."),
          categoryId: type('string').describe('Product category ID.'),
          clusterHighlights: type({}).describe('Cluster highlight ID and name.'),
          description: type('string | null').describe(
            'Description of the main information related to the product. A simple and easy to understand summary for the customer.',
          ),
          items: type(
            type({
              Videos: type('unknown[]').describe('Videos.'),
              complementName: type('string').describe('SKU complement name.'),
              ean: type('string').describe(
                'SKU unique identification code (barcode), accepts up to 13 numerical characters.',
              ),
              estimatedDateArrival: type('string | null').describe('Estimated date arrival.'),
              images: type(
                type({
                  imageId: type('string').describe('Image ID.'),
                  imageLabel: type('string').describe('Image label.'),
                  imageLastModified: type('string').describe(
                    'Date and time of the last update of the image.',
                  ),
                  imageTag: type('string').describe('Image tag.'),
                  imageText: type('string | null').describe('Image text.'),
                  imageUrl: type('string').describe('Image URL.'),
                }),
              )
                .array()
                .describe('Array of information about the SKU image.'),
              isKit: type('boolean').describe('If the SKU is part of a kit.'),
              itemId: type('string').describe('SKU ID.'),
              kitItems: type(
                type({
                  amount: type('number.integer').describe(
                    'Amount of the SKU component in the kit.',
                  ),
                  itemId: type('string').describe('SKU kit component ID.'),
                }),
              )
                .array()
                .describe('Array with information of SKUs components from a Kit.'),
              measurementUnit: type('string').describe(
                "Used only in cases when you need to convert the unit of measure for sale. In common cases, use 'un'.",
              ),
              modalType: type('string | null').describe('Modal Type.'),
              name: type('string').describe('SKU name.'),
              nameComplete: type('string').describe('SKU complete name.'),
              referenceId: type(
                type({
                  Key: type('string').describe('Reference Code.'),
                  Value: type('string').describe(
                    'Unique reference code used internally for organizational purposes.',
                  ),
                }),
              )
                .array()
                .describe('Reference code ID.'),
              sellers: type(
                type({
                  addToCartLink: type('string').describe('URL to add the product to the cart.'),
                  commertialOffer: type({
                    AvailableQuantity: type('number.integer').describe(
                      'Use the `IsAvailable` field instead.',
                    ),
                    BuyTogether: type('unknown[]').describe(
                      'Array of other products that can be bought together with the product in question.',
                    ),
                    CacheVersionUsedToCallCheckout: type('string').describe(
                      'Cache version used to call checkout.',
                    ),
                    DeliverySlaSamples: type(
                      type({
                        DeliverySlaPerTypes: type('unknown[]').describe('Delivery SLA per types.'),
                        Region: type('string | null').describe('Region.'),
                      }),
                    )
                      .array()
                      .describe('Delivery SLA samples.'),
                    DeliverySlaSamplesPerRegion: type({
                      '0?': type({
                        DeliverySlaPerTypes: type('unknown[]').describe('Delivery SLA per types.'),
                        Region: type('string | null').describe('Region.'),
                      }).describe('Delivery SLA ID.'),
                    }).describe('Delivery SLA samples per region.'),
                    DiscountHighLight: type('unknown[]').describe('Discount hightlight.'),
                    GetInfoErrorMessage: type('string | null').describe('Get info error message.'),
                    GiftSkuIds: type('unknown[]').describe('Array of SKU gifts IDs.'),
                    Installments: type(
                      type({
                        InterestRate: type('number').describe('Interest rate of the installment.'),
                        Name: type('string').describe('Name of the installment.'),
                        NumberOfInstallments: type('number.integer').describe(
                          'Number of the installment.',
                        ),
                        PaymentSystemGroupName: type('string').describe(
                          'Payment system group name of the installment.',
                        ),
                        PaymentSystemName: type('string').describe(
                          'Payment system name of the installment.',
                        ),
                        TotalValuePlusInterestRate: type('number').describe(
                          'Total value plus interest rate of the installment.',
                        ),
                        Value: type('number').describe('Value of the installment.'),
                      }),
                    )
                      .array()
                      .describe('Installments options.'),
                    IsAvailable: type('boolean').describe('If the product is available or not.'),
                    ItemMetadataAttachment: type('unknown[]').describe('Item metadata attachment.'),
                    ListPrice: type('number').describe('List price of the product.'),
                    PaymentOptions: type({
                      availableAccounts: type('unknown[]').describe('Available accounts.'),
                      availableTokens: type('unknown[]').describe('Available tokens.'),
                      giftCardMessages: type('unknown[]').describe('GiftCardMessages.'),
                      giftCards: type('unknown[]').describe('GiftCards.'),
                      installmentOptions: type(
                        type({
                          bin: type('string | null').describe('Bin.'),
                          installments: type(
                            type({
                              count: type('number.integer').describe('Count.'),
                              hasInterestRate: type('boolean').describe('Has interest rate.'),
                              interestRate: type('number.integer').describe('Interest rate.'),
                              sellerMerchantInstallments: type(
                                type({
                                  count: type('number.integer').describe('Count.'),
                                  hasInterestRate: type('boolean').describe('Has interest rate.'),
                                  id: type('string').describe('ID.'),
                                  interestRate: type('number.integer').describe('Interest rate.'),
                                  total: type('number.integer').describe('Total.'),
                                  value: type('number.integer').describe('Value.'),
                                }),
                              )
                                .array()
                                .describe('Seller merchant installments.'),
                              total: type('number.integer').describe('Total.'),
                              value: type('number.integer').describe('Value.'),
                            }),
                          )
                            .array()
                            .describe('Installments.'),
                          paymentGroupName: type('string').describe('Payment group name.'),
                          paymentName: type('string').describe('Payment name.'),
                          paymentSystem: type('string').describe('Payment system.'),
                          value: type('number.integer').describe('Value.'),
                        }),
                      )
                        .array()
                        .describe('installment options.'),
                      paymentSystems: type(
                        type({
                          availablePayments: type('string | null').describe('Available payments.'),
                          description: type('string | null').describe('Description.'),
                          dueDate: type('string').describe('Due date.'),
                          groupName: type('string').describe('Group name.'),
                          id: type('number.integer').describe('ID.'),
                          isCustom: type('boolean').describe('If is custom or not.'),
                          name: type('string').describe('Name.'),
                          requiresAuthentication: type('boolean').describe(
                            'If requires authentication.',
                          ),
                          requiresDocument: type('boolean').describe(
                            'If requires document or not.',
                          ),
                          stringId: type('string').describe('String ID.'),
                          template: type('string').describe('Template.'),
                          validator: type('string | null').describe('Validator.'),
                        }),
                      )
                        .array()
                        .describe('Payment systems.'),
                      payments: type('unknown[]').describe('Payments.'),
                    }).describe('Payment options.'),
                    Price: type('number').describe('Price of the product.'),
                    PriceValidUntil: type('string').describe(
                      'Price of the product valid until a certain date.',
                    ),
                    PriceWithoutDiscount: type('number').describe(
                      'Price of the product without discount.',
                    ),
                    RewardValue: type('number').describe('Reward value of the product.'),
                    SaleChannel: type('number.integer').describe(
                      'Trade policy which the product is contained.',
                    ),
                    Tax: type('number').describe('Tax of the product.'),
                    Teasers: type('unknown[]').describe('Teasers.'),
                  }).describe('AKA Commertial Condition.'),
                  sellerDefault: type('boolean').describe('If the seller is default or not.'),
                  sellerId: type('string').describe('SKU seller ID.'),
                  sellerName: type('string').describe('SKU seller name.'),
                }),
              )
                .array()
                .describe('Array of SKU sellers.'),
              unitMultiplier: type('number').describe(
                'numerical unit that multiplies the selected quantity of the product when it is inserted in the cart.',
              ),
            }),
          )
            .array()
            .describe('Array containing the product SKU general information.'),
          link: type('string').describe('Product URL.'),
          linkText: type('string').describe('Product URL.'),
          metaTagDescription: type('string').describe(
            "Brief description of the category. It's recommended that you don't exceed 150 characters so that the search engines can display it correctly in the results page.",
          ),
          productClusters: type({}).describe("Product clusters' IDs and names."),
          productId: type('string').describe('Product unique identifier.'),
          productName: type('string').describe('Product name.'),
          productReference: type('string').describe('Product reference.'),
          productReferenceCode: type('number.integer | null').describe('Product reference ID.'),
          productTitle: type('string').describe(
            'Text that is in the browser tab and corresponds to the title of the product page. This field is important for SEO.',
          ),
          releaseDate: type('string').describe('Product release date.'),
          searchableClusters: type({}).describe('Searchable clusters IDs and names'),
          Percentuals: 'unknown',
          Percentual: 'unknown',
          Total: 'unknown',
          'Teste de Api': 'unknown',
          Ale: 'unknown',
          'Teste da Api2': 'unknown',
          Alcool: 'unknown',
        }),
      ).array(),
    ),
  getApiCatalogSystemPubProductsSearchProductTextLinkP: oc
    .route({
      method: 'GET',
      path: '/api/catalog_system/pub/products/search/{product-text-link}/p',
      tags: ['Search'],
      summary: 'Search Product by Product URL',
      description: 'Retrieves general information about the product of the URL you searched for.',
    })
    .input(type({ 'product-text-link': type('string') }))
    .output(
      type(
        type({
          allSpecifications: type(type('string').describe('Product specification.'))
            .array()
            .describe("Array of the product's specifications."),
          allSpecificationsGroups: type(type('string').describe('Product specification group'))
            .array()
            .describe("Array of the product's specifications groups."),
          brand: type('string').describe('Brand name.'),
          brandId: type('number.integer').describe('Product brand ID.'),
          brandImageUrl: type('string').describe("Product's brand image URL."),
          categories: type('unknown[]').describe("Array of the product's categories URLs."),
          categoriesIds: type('unknown[]').describe("Array of the product's categories IDs."),
          categoryId: type('string').describe('Product category ID.'),
          clusterHighlights: type({}).describe('Cluster highlight ID and name.'),
          description: type('string | null').describe(
            'Description of the main information related to the product. A simple and easy to understand summary for the customer.',
          ),
          items: type(
            type({
              Videos: type('unknown[]').describe('Videos.'),
              complementName: type('string').describe('SKU complement name.'),
              ean: type('string').describe(
                'SKU unique identification code (barcode), accepts up to 13 numerical characters.',
              ),
              estimatedDateArrival: type('string | null').describe('Estimated date arrival.'),
              images: type(
                type({
                  imageId: type('string').describe('Image ID.'),
                  imageLabel: type('string').describe('Image label.'),
                  imageLastModified: type('string').describe(
                    'Date and time of the last update of the image.',
                  ),
                  imageTag: type('string').describe('Image tag.'),
                  imageText: type('string | null').describe('Image text.'),
                  imageUrl: type('string').describe('Image URL.'),
                }),
              )
                .array()
                .describe('Array of information about the SKU image.'),
              isKit: type('boolean').describe('If the SKU is part of a kit.'),
              itemId: type('string').describe('SKU ID.'),
              kitItems: type(
                type({
                  amount: type('number.integer').describe(
                    'Amount of the SKU component in the kit.',
                  ),
                  itemId: type('string').describe('SKU kit component ID.'),
                }),
              )
                .array()
                .describe('Array with information of SKUs components from a Kit.'),
              measurementUnit: type('string').describe(
                "Used only in cases when you need to convert the unit of measure for sale. In common cases, use 'un'.",
              ),
              modalType: type('string | null').describe('Modal Type.'),
              name: type('string').describe('SKU name.'),
              nameComplete: type('string').describe('SKU complete name.'),
              referenceId: type(
                type({
                  Key: type('string').describe('Reference Code.'),
                  Value: type('string').describe(
                    'Unique reference code used internally for organizational purposes.',
                  ),
                }),
              )
                .array()
                .describe('Reference code ID.'),
              sellers: type(
                type({
                  addToCartLink: type('string').describe('URL to add the product to the cart.'),
                  commertialOffer: type({
                    AvailableQuantity: type('number.integer').describe(
                      'Use the `IsAvailable` field instead.',
                    ),
                    BuyTogether: type('unknown[]').describe(
                      'Array of other products that can be bought together with the product in question.',
                    ),
                    CacheVersionUsedToCallCheckout: type('string').describe(
                      'Cache version used to call checkout.',
                    ),
                    DeliverySlaSamples: type(
                      type({
                        DeliverySlaPerTypes: type('unknown[]').describe('Delivery SLA per types.'),
                        Region: type('string | null').describe('Region.'),
                      }),
                    )
                      .array()
                      .describe('Delivery SLA samples.'),
                    DeliverySlaSamplesPerRegion: type({
                      '0?': type({
                        DeliverySlaPerTypes: type('unknown[]').describe('Delivery SLA per types.'),
                        Region: type('string | null').describe('Region.'),
                      }).describe('Delivery SLA ID.'),
                    }).describe('Delivery SLA samples per region.'),
                    DiscountHighLight: type('unknown[]').describe('Discount hightlight.'),
                    GetInfoErrorMessage: type('string | null').describe('Get info error message.'),
                    GiftSkuIds: type('unknown[]').describe('Array of SKU gifts IDs.'),
                    Installments: type(
                      type({
                        InterestRate: type('number').describe('Interest rate of the installment.'),
                        Name: type('string').describe('Name of the installment.'),
                        NumberOfInstallments: type('number.integer').describe(
                          'Number of the installment.',
                        ),
                        PaymentSystemGroupName: type('string').describe(
                          'Payment system group name of the installment.',
                        ),
                        PaymentSystemName: type('string').describe(
                          'Payment system name of the installment.',
                        ),
                        TotalValuePlusInterestRate: type('number').describe(
                          'Total value plus interest rate of the installment.',
                        ),
                        Value: type('number').describe('Value of the installment.'),
                      }),
                    )
                      .array()
                      .describe('Installments options.'),
                    IsAvailable: type('boolean').describe('If the product is available or not.'),
                    ItemMetadataAttachment: type('unknown[]').describe('Item metadata attachment.'),
                    ListPrice: type('number').describe('List price of the product.'),
                    PaymentOptions: type({
                      availableAccounts: type('unknown[]').describe('Available accounts.'),
                      availableTokens: type('unknown[]').describe('Available tokens.'),
                      giftCardMessages: type('unknown[]').describe('GiftCardMessages.'),
                      giftCards: type('unknown[]').describe('GiftCards.'),
                      installmentOptions: type(
                        type({
                          bin: type('string | null').describe('Bin.'),
                          installments: type(
                            type({
                              count: type('number.integer').describe('Count.'),
                              hasInterestRate: type('boolean').describe('Has interest rate.'),
                              interestRate: type('number.integer').describe('Interest rate.'),
                              sellerMerchantInstallments: type(
                                type({
                                  count: type('number.integer').describe('Count.'),
                                  hasInterestRate: type('boolean').describe('Has interest rate.'),
                                  id: type('string').describe('ID.'),
                                  interestRate: type('number.integer').describe('Interest rate.'),
                                  total: type('number.integer').describe('Total.'),
                                  value: type('number.integer').describe('Value.'),
                                }),
                              )
                                .array()
                                .describe('Seller merchant installments.'),
                              total: type('number.integer').describe('Total.'),
                              value: type('number.integer').describe('Value.'),
                            }),
                          )
                            .array()
                            .describe('Installments.'),
                          paymentGroupName: type('string').describe('Payment group name.'),
                          paymentName: type('string').describe('Payment name.'),
                          paymentSystem: type('string').describe('Payment system.'),
                          value: type('number.integer').describe('Value.'),
                        }),
                      )
                        .array()
                        .describe('installment options.'),
                      paymentSystems: type(
                        type({
                          availablePayments: type('string | null').describe('Available payments.'),
                          description: type('string | null').describe('Description.'),
                          dueDate: type('string').describe('Due date.'),
                          groupName: type('string').describe('Group name.'),
                          id: type('number.integer').describe('ID.'),
                          isCustom: type('boolean').describe('If is custom or not.'),
                          name: type('string').describe('Name.'),
                          requiresAuthentication: type('boolean').describe(
                            'If requires authentication.',
                          ),
                          requiresDocument: type('boolean').describe(
                            'If requires document or not.',
                          ),
                          stringId: type('string').describe('String ID.'),
                          template: type('string').describe('Template.'),
                          validator: type('string | null').describe('Validator.'),
                        }),
                      )
                        .array()
                        .describe('Payment systems.'),
                      payments: type('unknown[]').describe('Payments.'),
                    }).describe('Payment options.'),
                    Price: type('number').describe('Price of the product.'),
                    PriceValidUntil: type('string').describe(
                      'Price of the product valid until a certain date.',
                    ),
                    PriceWithoutDiscount: type('number').describe(
                      'Price of the product without discount.',
                    ),
                    RewardValue: type('number').describe('Reward value of the product.'),
                    SaleChannel: type('number.integer').describe(
                      'Trade policy which the product is contained.',
                    ),
                    Tax: type('number').describe('Tax of the product.'),
                    Teasers: type('unknown[]').describe('Teasers.'),
                  }).describe('AKA Commertial Condition.'),
                  sellerDefault: type('boolean').describe('If the seller is default or not.'),
                  sellerId: type('string').describe('SKU seller ID.'),
                  sellerName: type('string').describe('SKU seller name.'),
                }),
              )
                .array()
                .describe('Array of SKU sellers.'),
              unitMultiplier: type('number').describe(
                'numerical unit that multiplies the selected quantity of the product when it is inserted in the cart.',
              ),
            }),
          )
            .array()
            .describe('Array containing the product SKU general information.'),
          link: type('string').describe('Product URL.'),
          linkText: type('string').describe('Product URL.'),
          metaTagDescription: type('string').describe(
            "Brief description of the category. It's recommended that you don't exceed 150 characters so that the search engines can display it correctly in the results page.",
          ),
          productClusters: type({}).describe("Product clusters' IDs and names."),
          productId: type('string').describe('Product unique identifier.'),
          productName: type('string').describe('Product name.'),
          productReference: type('string').describe('Product reference.'),
          productReferenceCode: type('number.integer | null').describe('Product reference ID.'),
          productTitle: type('string').describe(
            'Text that is in the browser tab and corresponds to the title of the product page. This field is important for SEO.',
          ),
          releaseDate: type('string').describe('Product release date.'),
          searchableClusters: type({}).describe('Searchable clusters IDs and names'),
          Percentuals: 'unknown',
          Percentual: 'unknown',
          Total: 'unknown',
          'Teste de Api': 'unknown',
          Ale: 'unknown',
          'Teste da Api2': 'unknown',
          Alcool: 'unknown',
        }),
      ).array(),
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
    .input(type({ search: type('string') }))
    .output(
      type(
        type({
          allSpecifications: type(type('string').describe('Product specification.'))
            .array()
            .describe("Array of the product's specifications."),
          allSpecificationsGroups: type(type('string').describe('Product specification group'))
            .array()
            .describe("Array of the product's specifications groups."),
          brand: type('string').describe('Brand name.'),
          brandId: type('number.integer').describe('Product brand ID.'),
          brandImageUrl: type('string').describe("Product's brand image URL."),
          categories: type('unknown[]').describe("Array of the product's categories URLs."),
          categoriesIds: type('unknown[]').describe("Array of the product's categories IDs."),
          categoryId: type('string').describe('Product category ID.'),
          clusterHighlights: type({}).describe('Cluster highlight ID and name.'),
          description: type('string | null').describe(
            'Description of the main information related to the product. A simple and easy to understand summary for the customer.',
          ),
          items: type(
            type({
              Videos: type('unknown[]').describe('Videos.'),
              complementName: type('string').describe('SKU complement name.'),
              ean: type('string').describe(
                'SKU unique identification code (barcode), accepts up to 13 numerical characters.',
              ),
              estimatedDateArrival: type('string | null').describe('Estimated date arrival.'),
              images: type(
                type({
                  imageId: type('string').describe('Image ID.'),
                  imageLabel: type('string').describe('Image label.'),
                  imageLastModified: type('string').describe(
                    'Date and time of the last update of the image.',
                  ),
                  imageTag: type('string').describe('Image tag.'),
                  imageText: type('string | null').describe('Image text.'),
                  imageUrl: type('string').describe('Image URL.'),
                }),
              )
                .array()
                .describe('Array of information about the SKU image.'),
              isKit: type('boolean').describe('If the SKU is part of a kit.'),
              itemId: type('string').describe('SKU ID.'),
              kitItems: type(
                type({
                  amount: type('number.integer').describe(
                    'Amount of the SKU component in the kit.',
                  ),
                  itemId: type('string').describe('SKU kit component ID.'),
                }),
              )
                .array()
                .describe('Array with information of SKUs components from a Kit.'),
              measurementUnit: type('string').describe(
                "Used only in cases when you need to convert the unit of measure for sale. In common cases, use 'un'.",
              ),
              modalType: type('string | null').describe('Modal Type.'),
              name: type('string').describe('SKU name.'),
              nameComplete: type('string').describe('SKU complete name.'),
              referenceId: type(
                type({
                  Key: type('string').describe('Reference Code.'),
                  Value: type('string').describe(
                    'Unique reference code used internally for organizational purposes.',
                  ),
                }),
              )
                .array()
                .describe('Reference code ID.'),
              sellers: type(
                type({
                  addToCartLink: type('string').describe('URL to add the product to the cart.'),
                  commertialOffer: type({
                    AvailableQuantity: type('number.integer').describe(
                      'Use the `IsAvailable` field instead.',
                    ),
                    BuyTogether: type('unknown[]').describe(
                      'Array of other products that can be bought together with the product in question.',
                    ),
                    CacheVersionUsedToCallCheckout: type('string').describe(
                      'Cache version used to call checkout.',
                    ),
                    DeliverySlaSamples: type(
                      type({
                        DeliverySlaPerTypes: type('unknown[]').describe('Delivery SLA per types.'),
                        Region: type('string | null').describe('Region.'),
                      }),
                    )
                      .array()
                      .describe('Delivery SLA samples.'),
                    DeliverySlaSamplesPerRegion: type({
                      '0?': type({
                        DeliverySlaPerTypes: type('unknown[]').describe('Delivery SLA per types.'),
                        Region: type('string | null').describe('Region.'),
                      }).describe('Delivery SLA ID.'),
                    }).describe('Delivery SLA samples per region.'),
                    DiscountHighLight: type('unknown[]').describe('Discount hightlight.'),
                    GetInfoErrorMessage: type('string | null').describe('Get info error message.'),
                    GiftSkuIds: type('unknown[]').describe('Array of SKU gifts IDs.'),
                    Installments: type(
                      type({
                        InterestRate: type('number').describe('Interest rate of the installment.'),
                        Name: type('string').describe('Name of the installment.'),
                        NumberOfInstallments: type('number.integer').describe(
                          'Number of the installment.',
                        ),
                        PaymentSystemGroupName: type('string').describe(
                          'Payment system group name of the installment.',
                        ),
                        PaymentSystemName: type('string').describe(
                          'Payment system name of the installment.',
                        ),
                        TotalValuePlusInterestRate: type('number').describe(
                          'Total value plus interest rate of the installment.',
                        ),
                        Value: type('number').describe('Value of the installment.'),
                      }),
                    )
                      .array()
                      .describe('Installments options.'),
                    IsAvailable: type('boolean').describe('If the product is available or not.'),
                    ItemMetadataAttachment: type('unknown[]').describe('Item metadata attachment.'),
                    ListPrice: type('number').describe('List price of the product.'),
                    PaymentOptions: type({
                      availableAccounts: type('unknown[]').describe('Available accounts.'),
                      availableTokens: type('unknown[]').describe('Available tokens.'),
                      giftCardMessages: type('unknown[]').describe('GiftCardMessages.'),
                      giftCards: type('unknown[]').describe('GiftCards.'),
                      installmentOptions: type(
                        type({
                          bin: type('string | null').describe('Bin.'),
                          installments: type(
                            type({
                              count: type('number.integer').describe('Count.'),
                              hasInterestRate: type('boolean').describe('Has interest rate.'),
                              interestRate: type('number.integer').describe('Interest rate.'),
                              sellerMerchantInstallments: type(
                                type({
                                  count: type('number.integer').describe('Count.'),
                                  hasInterestRate: type('boolean').describe('Has interest rate.'),
                                  id: type('string').describe('ID.'),
                                  interestRate: type('number.integer').describe('Interest rate.'),
                                  total: type('number.integer').describe('Total.'),
                                  value: type('number.integer').describe('Value.'),
                                }),
                              )
                                .array()
                                .describe('Seller merchant installments.'),
                              total: type('number.integer').describe('Total.'),
                              value: type('number.integer').describe('Value.'),
                            }),
                          )
                            .array()
                            .describe('Installments.'),
                          paymentGroupName: type('string').describe('Payment group name.'),
                          paymentName: type('string').describe('Payment name.'),
                          paymentSystem: type('string').describe('Payment system.'),
                          value: type('number.integer').describe('Value.'),
                        }),
                      )
                        .array()
                        .describe('installment options.'),
                      paymentSystems: type(
                        type({
                          availablePayments: type('string | null').describe('Available payments.'),
                          description: type('string | null').describe('Description.'),
                          dueDate: type('string').describe('Due date.'),
                          groupName: type('string').describe('Group name.'),
                          id: type('number.integer').describe('ID.'),
                          isCustom: type('boolean').describe('If is custom or not.'),
                          name: type('string').describe('Name.'),
                          requiresAuthentication: type('boolean').describe(
                            'If requires authentication.',
                          ),
                          requiresDocument: type('boolean').describe(
                            'If requires document or not.',
                          ),
                          stringId: type('string').describe('String ID.'),
                          template: type('string').describe('Template.'),
                          validator: type('string | null').describe('Validator.'),
                        }),
                      )
                        .array()
                        .describe('Payment systems.'),
                      payments: type('unknown[]').describe('Payments.'),
                    }).describe('Payment options.'),
                    Price: type('number').describe('Price of the product.'),
                    PriceValidUntil: type('string').describe(
                      'Price of the product valid until a certain date.',
                    ),
                    PriceWithoutDiscount: type('number').describe(
                      'Price of the product without discount.',
                    ),
                    RewardValue: type('number').describe('Reward value of the product.'),
                    SaleChannel: type('number.integer').describe(
                      'Trade policy which the product is contained.',
                    ),
                    Tax: type('number').describe('Tax of the product.'),
                    Teasers: type('unknown[]').describe('Teasers.'),
                  }).describe('AKA Commertial Condition.'),
                  sellerDefault: type('boolean').describe('If the seller is default or not.'),
                  sellerId: type('string').describe('SKU seller ID.'),
                  sellerName: type('string').describe('SKU seller name.'),
                }),
              )
                .array()
                .describe('Array of SKU sellers.'),
              unitMultiplier: type('number').describe(
                'numerical unit that multiplies the selected quantity of the product when it is inserted in the cart.',
              ),
            }),
          )
            .array()
            .describe('Array containing the product SKU general information.'),
          link: type('string').describe('Product URL.'),
          linkText: type('string').describe('Product URL.'),
          metaTagDescription: type('string').describe(
            "Brief description of the category. It's recommended that you don't exceed 150 characters so that the search engines can display it correctly in the results page.",
          ),
          productClusters: type({}).describe("Product clusters' IDs and names."),
          productId: type('string').describe('Product unique identifier.'),
          productName: type('string').describe('Product name.'),
          productReference: type('string').describe('Product reference.'),
          productReferenceCode: type('number.integer | null').describe('Product reference ID.'),
          productTitle: type('string').describe(
            'Text that is in the browser tab and corresponds to the title of the product page. This field is important for SEO.',
          ),
          releaseDate: type('string').describe('Product release date.'),
          searchableClusters: type({}).describe('Searchable clusters IDs and names'),
          Percentuals: 'unknown',
          Percentual: 'unknown',
          Total: 'unknown',
          'Teste de Api': 'unknown',
          Ale: 'unknown',
          'Teste da Api2': 'unknown',
          Alcool: 'unknown',
        }),
      ).array(),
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
    .input(type({ productNameContains: type('string') }))
    .output(
      type({
        itemsReturned: type(
          type({
            criteria: type('string | null').describe('Item criteria.'),
            href: type('string').describe('Item URL.'),
            items: type({
              'imageUrl?': type('string').describe('Product image URL.'),
              'itemId?': type('string').describe('Item ID.'),
              'name?': type('string').describe('Product name.'),
              'nameComplete?': type('string').describe('Complete product name.'),
              'productId?': type('string').describe('Product ID.'),
            }).describe('Array of products.'),
            name: type('string').describe('Item name.'),
            thumb: type('string').describe('Item thumbnail.'),
            thumbUrl: type('string | null').describe('Item thumbnail URL.'),
          }),
        )
          .array()
          .describe('Autocomplete returned items.'),
      }).describe('The root schema comprises the entire JSON document.'),
    ),
}
