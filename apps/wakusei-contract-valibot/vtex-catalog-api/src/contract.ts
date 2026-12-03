import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AttachmentRequestSchema,
  AttachmentResponseSchema,
  BrandCreateUpdateSchema,
  BrandGetSchema,
  CategorySchema,
  CategorySpecificationSchema,
  CreateCategoryRequestSchema,
  CreateSellerRequestSchema,
  GetCategoryTreeSchema,
  GetSKUAltIDSchema,
  GetSKUandContextSchema,
  GetSpecFieldValueSchema,
  GetorUpdateProductSpecificationSchema,
  SKUServiceSchema,
  SKUServiceTypeRequestSchema,
  SKUServiceTypeResponseSchema,
  SKUServiceValueRequestSchema,
  SKUServiceValueResponseSchema,
  SKUSpecificationResponseSchema,
  SkuComplementSchema,
  SkuKitSchema,
  SkulistbyProductIdSchema,
  SpecificationGroupInsertRequestSchema,
  SpecificationsGroupSchema,
  SpecificationsInsertFieldRequestSchema,
  SpecificationsInsertFieldUpdateRequestSchema,
  SpecificationsInsertFieldValueRequestSchema,
  SpecificationsUpdateFieldValueRequestSchema,
  SupplierRequestSchema,
  SupplierResponseSchema,
  UpdateSellerRequestSchema,
} from './components'

export const contract = {
  getApiAddonPvtGiftlistGetListId: oc
    .route({
      method: 'GET',
      path: '/api/addon/pvt/giftlist/get/{listId}',
      tags: ['Gift List'],
      summary: 'Get Gift List',
      description: 'Retrieves information about a Gift List by its ID.',
    })
    .input(
      v.object({
        listId: v.pipe(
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
      v.pipe(
        v.partial(
          v.object({
            IsPublic: v.pipe(
              v.boolean(),
              v.description('Defines if the gift list is public.'),
              v.metadata({ examples: [true] }),
            ),
            address: v.pipe(
              v.nullable(v.string()),
              v.description('Address of the gift list.'),
              v.metadata({ examples: ['Botafogo'] }),
            ),
            dateCreated: v.pipe(
              v.string(),
              v.description('Date when the gift list was created.'),
              v.metadata({ examples: ['2013-10-31T19:03:00'] }),
            ),
            eventCity: v.pipe(
              v.string(),
              v.description('City of the event associated with the Gift List.'),
              v.metadata({ examples: ['Rio de Janeiro'] }),
            ),
            eventDate: v.pipe(
              v.string(),
              v.description('Date of the event associated with the Gift List.'),
              v.metadata({ examples: ['2014-07-20T00:00:00'] }),
            ),
            eventLocation: v.pipe(
              v.string(),
              v.description('Location of the event associated with the Gift List.'),
              v.metadata({ examples: ['Botafogo'] }),
            ),
            eventState: v.pipe(
              v.string(),
              v.description('State of the event associated with the Gift List.'),
              v.metadata({ examples: ['RJ'] }),
            ),
            fileId: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description('File ID.'),
              v.metadata({ examples: [155233] }),
            ),
            fileUrl: v.pipe(
              v.nullable(v.string()),
              v.description('File URL.'),
              v.metadata({
                examples: ['/arquivos/ids/155233-800-800/gl-0_635266293044683588.jpg'],
              }),
            ),
            giftCardId: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Gift Card ID.'),
              v.metadata({ examples: [2] }),
            ),
            giftCardRechargeSkuId: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description('ID of the SKU that recharges the gift card.'),
              v.metadata({ examples: [1] }),
            ),
            giftListId: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Gift List ID.'),
              v.metadata({ examples: [1] }),
            ),
            giftListMembers: v.pipe(
              v.array(
                v.pipe(
                  v.partial(
                    v.object({
                      clientId: v.pipe(v.nullable(v.string()), v.description('Client ID.')),
                      giftListId: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Gift List ID.'),
                      ),
                      giftListMemberId: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Gift List member ID.'),
                      ),
                      isActive: v.pipe(
                        v.boolean(),
                        v.description('Defines if the Gift List user is active or not.'),
                      ),
                      isAdmin: v.pipe(
                        v.boolean(),
                        v.description(
                          'Defines if the Gift List member is an administrator of the Gift List or not.',
                        ),
                      ),
                      name: v.pipe(v.string(), v.description('Name of the Gift List member.')),
                      surname: v.pipe(
                        v.string(),
                        v.description('Surname of the Gift List member.'),
                      ),
                      text1: v.pipe(v.nullable(v.string()), v.description('Complementary text.')),
                      text2: v.pipe(v.nullable(v.string()), v.description('Complementary text.')),
                      title: v.pipe(
                        v.nullable(v.string()),
                        v.description('Title of the Gift List member.'),
                      ),
                      userId: v.pipe(v.string(), v.description('User ID.')),
                    }),
                  ),
                  v.description('Object with information about each gift list member.'),
                  v.metadata({
                    examples: [
                      {
                        clientId: null,
                        giftListId: 2,
                        giftListMemberId: 1,
                        isActive: true,
                        isAdmin: true,
                        name: 'Rafael',
                        surname: 'Villa-Verde',
                        text1: null,
                        text2: null,
                        title: null,
                        userId: '010956A4-A74A-4375-8B7B-3B3B7B89B483',
                      },
                    ],
                  }),
                ),
              ),
              v.description('Array of members of the gift list.'),
            ),
            giftListSkuIds: v.pipe(
              v.array(v.pipe(v.string(), v.description('SKU ID.'))),
              v.description('Array with the IDs of SKUs that are part of the gift list.'),
            ),
            giftListTypeId: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Gift List Type ID.'),
              v.metadata({ examples: [1] }),
            ),
            giftListTypeName: v.pipe(
              v.string(),
              v.description('Gift List Type name.'),
              v.metadata({ examples: ['Wedding list'] }),
            ),
            isActive: v.pipe(
              v.boolean(),
              v.description('Defines if the gift list is active.'),
              v.metadata({ examples: [true] }),
            ),
            isAddressOk: v.pipe(
              v.boolean(),
              v.description('Validates the address of the gift list.'),
              v.metadata({ examples: [false] }),
            ),
            memberNames: v.pipe(
              v.string(),
              v.description('Name of the members of the gift list.'),
              v.metadata({ examples: ['Rafael Villa-Verde'] }),
            ),
            message: v.pipe(
              v.string(),
              v.description('Gift List message.'),
              v.metadata({ examples: ['This is a gift list for my wedding.'] }),
            ),
            name: v.pipe(
              v.string(),
              v.description('Gift List name.'),
              v.metadata({ examples: ['My list'] }),
            ),
            profileSystemUserAddressName: v.pipe(
              v.string(),
              v.description("Name of the user's address."),
              v.metadata({ examples: ['CASA'] }),
            ),
            profileSystemUserId: v.pipe(
              v.string(),
              v.description('User ID on Profile System.'),
              v.metadata({ examples: ['a6e7d995-e884-409d-911f-36b25c40169a'] }),
            ),
            shipsToOwner: v.pipe(
              v.boolean(),
              v.description(
                'Defines if items purchased from the gift list will be shipped to the owner of the gift list.',
              ),
              v.metadata({ examples: [false] }),
            ),
            telemarketingId: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description('Telemarketing ID.'),
              v.metadata({ examples: [1] }),
            ),
            telemarketingObservation: v.pipe(
              v.string(),
              v.description('Telemarketing observation.'),
              v.metadata({ examples: [''] }),
            ),
            urlFolder: v.pipe(
              v.string(),
              v.description('Slug of the gift list that will be part of its URL.'),
              v.metadata({ examples: ['myweddinglist'] }),
            ),
            userId: v.pipe(
              v.string(),
              v.description('User ID.'),
              v.metadata({ examples: ['a6e7d995-e884-409d-911f-36b25c40169a'] }),
            ),
            version: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Version of the gift list.'),
              v.metadata({ examples: [1] }),
            ),
          }),
        ),
        v.description('Object with information about the Gift List.'),
        v.metadata({
          examples: [
            {
              IsPublic: false,
              address: null,
              clientId: 3,
              dateCreated: '2011-05-04T13:23:00',
              eventCity: '',
              eventDate: '2012-12-21T00:00:00',
              eventLocation: '',
              eventState: '',
              fileId: null,
              fileUrl: null,
              giftCardId: 2,
              giftCardRechargeSkuId: null,
              giftListId: 1,
              giftListMembers: [],
              giftListSkuIds: [],
              giftListTypeId: 1,
              giftListTypeName: 'Lista de Casamento',
              isActive: false,
              isAddressOk: true,
              memberNames: 'sei lá',
              message: 'mensageeeem',
              name: 'My list',
              profileSystemUserAddressName: 'CASA',
              profileSystemUserId: '010956A4-A74A-4375-8B7B-3B3B7B89B483',
              shipsToOwner: false,
              telemarketingId: null,
              telemarketingObservation: '',
              urlFolder: 'lili',
              userId: '010956A4-A74A-4375-8B7B-3B3B7B89B483',
              version: 1,
            },
          ],
        }),
      ),
    ),
  getApiAddonPvtReviewGetProductRateProductId: oc
    .route({
      method: 'GET',
      path: '/api/addon/pvt/review/GetProductRate/{productId}',
      tags: ['Product'],
      summary: 'Get Product Review Rate by Product ID',
      description: "Retrieves the review rate of a product by this product's ID.",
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
      v.pipe(v.number(), v.description('Review rate numeber.'), v.metadata({ examples: [3] })),
    ),
  postApiCatalogPvtAttachment: oc
    .route({
      method: 'POST',
      path: '/api/catalog/pvt/attachment',
      tags: ['Attachment'],
      summary: 'Create attachment',
      description:
        'Creates a new SKU attachment.\r\n >⚠️ To understand the specific syntax for Assembly Options attachments, read the [Assembly Options](https://help.vtex.com/en/tutorial/assembly-options--5x5FhNr4f5RUGDEGWzV1nH#assembly-options-syntax) documentation. \r\n## Request body example\r\n\r\n```json\r\n{\r\n  "Name": "Test",\r\n  "IsRequired": true,\r\n  "IsActive": true,\r\n  "Domains": [\r\n    {\r\n      "FieldName": "Basic test",\r\n      "MaxCaracters": "",\r\n      "DomainValues": "[1-2]#9[1-1][1]basic;#11[0-1][1]basic"\r\n    },\r\n    {\r\n      "FieldName": "teste",\r\n      "MaxCaracters": "",\r\n      "DomainValues": "[0-10]#8[0-3][0]medium;#9[0-3][0]medium;#10[0-3][0]medium;#11[0-3][0]medium;#36[0-3][0]medium;#37[0-3][0]medium;#38[0-3][0]medium"\r\n    }\r\n  ]\r\n}\r\n```\r\n## Response body example\r\n\r\n```json\r\n{\r\n  "Id": 8,\r\n  "Name": "Test",\r\n  "IsRequired": true,\r\n  "IsActive": true,\r\n  "Domains": [\r\n    {\r\n      "FieldName": "Basic test",\r\n      "MaxCaracters": "",\r\n      "DomainValues": "[1-2]#9[1-1][1]basic;#11[0-1][1]basic"\r\n    },\r\n    {\r\n      "FieldName": "teste",\r\n      "MaxCaracters": "",\r\n      "DomainValues": "[0-10]#8[0-3][0]medium;#9[0-3][0]medium;#10[0-3][0]medium;#11[0-3][0]medium;#36[0-3][0]medium;#37[0-3][0]medium;#38[0-3][0]medium"\r\n    }\r\n  ]\r\n}\r\n```',
    })
    .input(AttachmentRequestSchema)
    .output(AttachmentResponseSchema),
  getApiCatalogPvtAttachmentAttachmentid: oc
    .route({
      method: 'GET',
      path: '/api/catalog/pvt/attachment/{attachmentid}',
      tags: ['Attachment'],
      summary: 'Get attachment',
      description:
        'Gets information about a registered attachment. \r\n >⚠️ To understand the specific syntax for Assembly Options attachments, read the [Assembly Options](https://help.vtex.com/en/tutorial/assembly-options--5x5FhNr4f5RUGDEGWzV1nH#assembly-options-syntax) documentation.\r\n## Response body example\r\n\r\n```json\r\n{\r\n  "Id": 8,\r\n  "Name": "Test",\r\n  "IsRequired": true,\r\n  "IsActive": true,\r\n  "Domains": [\r\n    {\r\n      "FieldName": "Basic test",\r\n      "MaxCaracters": "",\r\n      "DomainValues": "[1-2]#9[1-1][1]basic;#11[0-1][1]basic"\r\n    },\r\n    {\r\n      "FieldName": "teste",\r\n      "MaxCaracters": "",\r\n      "DomainValues": "[0-10]#8[0-3][0]medium;#9[0-3][0]medium;#10[0-3][0]medium;#11[0-3][0]medium;#36[0-3][0]medium;#37[0-3][0]medium;#38[0-3][0]medium"\r\n    }\r\n  ]\r\n}\r\n```',
    })
    .input(v.object({ attachmentid: v.pipe(v.string(), v.metadata({ examples: ['8'] })) }))
    .output(AttachmentResponseSchema),
  putApiCatalogPvtAttachmentAttachmentid: oc
    .route({
      method: 'PUT',
      path: '/api/catalog/pvt/attachment/{attachmentid}',
      tags: ['Attachment'],
      summary: 'Update attachment',
      description:
        'Updates a previously existing SKU attachment with new information. \r\n >⚠️ To understand the specific syntax for Assembly Options attachments, read the [Assembly Options](https://help.vtex.com/en/tutorial/assembly-options--5x5FhNr4f5RUGDEGWzV1nH#assembly-options-syntax) documentation. \r\n## Request body example\r\n\r\n```json\r\n{\r\n  "Name": "Test",\r\n  "IsRequired": true,\r\n  "IsActive": true,\r\n  "Domains": [\r\n    {\r\n      "FieldName": "Basic test",\r\n      "MaxCaracters": "",\r\n      "DomainValues": "[1-2]#9[1-1][1]basic;#11[0-1][1]basic"\r\n    },\r\n    {\r\n      "FieldName": "teste",\r\n      "MaxCaracters": "",\r\n      "DomainValues": "[0-10]#8[0-3][0]medium;#9[0-3][0]medium;#10[0-3][0]medium;#11[0-3][0]medium;#36[0-3][0]medium;#37[0-3][0]medium;#38[0-3][0]medium"\r\n    }\r\n  ]\r\n}\r\n```\r\n## Response body example\r\n\r\n```json\r\n{\r\n  "Id": 8,\r\n  "Name": "Test",\r\n  "IsRequired": true,\r\n  "IsActive": true,\r\n  "Domains": [\r\n    {\r\n      "FieldName": "Basic test",\r\n      "MaxCaracters": "",\r\n      "DomainValues": "[1-2]#9[1-1][1]basic;#11[0-1][1]basic"\r\n    },\r\n    {\r\n      "FieldName": "teste",\r\n      "MaxCaracters": "",\r\n      "DomainValues": "[0-10]#8[0-3][0]medium;#9[0-3][0]medium;#10[0-3][0]medium;#11[0-3][0]medium;#36[0-3][0]medium;#37[0-3][0]medium;#38[0-3][0]medium"\r\n    }\r\n  ]\r\n}\r\n```',
    })
    .input(
      v.object({
        attachmentid: v.pipe(v.string(), v.metadata({ examples: ['vtexcommercestable'] })),
        Domains: v.pipe(
          v.array(
            v.partial(
              v.object({
                DomainValues: v.pipe(
                  v.string(),
                  v.description('Allowed key values.'),
                  v.metadata({ examples: ['7,9,10'] }),
                ),
                FieldName: v.pipe(
                  v.string(),
                  v.description('Attachment key name.'),
                  v.metadata({ examples: ['Number'] }),
                ),
                MaxCaracters: v.pipe(
                  v.string(),
                  v.description('Maximum number of characters in the attachment key.'),
                  v.metadata({ examples: ['1'] }),
                ),
              }),
            ),
          ),
          v.description('List of characteristics related to the attachment.'),
        ),
        IsActive: v.pipe(
          v.boolean(),
          v.description('Defines if the attachment is active or not.'),
          v.metadata({ examples: [false] }),
        ),
        IsRequired: v.pipe(
          v.boolean(),
          v.description('Defines if the attachment is required or not.'),
          v.metadata({ examples: [false] }),
        ),
        Name: v.pipe(
          v.string(),
          v.description('Attachment Name.'),
          v.metadata({ examples: ['Shirt customization'] }),
        ),
      }),
    )
    .output(AttachmentResponseSchema),
  deleteApiCatalogPvtAttachmentAttachmentid: oc
    .route({
      method: 'DELETE',
      path: '/api/catalog/pvt/attachment/{attachmentid}',
      tags: ['Attachment'],
      summary: 'Delete attachment',
      description: 'Deletes a previously existing SKU attachment.',
    })
    .input(
      v.object({
        attachmentid: v.pipe(v.string(), v.metadata({ examples: ['vtexcommercestable'] })),
      }),
    ),
  getApiCatalogPvtAttachments: oc
    .route({
      method: 'GET',
      path: '/api/catalog/pvt/attachments',
      tags: ['Attachment'],
      summary: 'Get all attachments',
      description:
        'Retrieves information about all registered attachments. \r\n >⚠️ To understand the specific syntax for Assembly Options attachments, read the [Assembly Options](https://help.vtex.com/en/tutorial/assembly-options--5x5FhNr4f5RUGDEGWzV1nH#assembly-options-syntax) documentation. \r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Page": 1,\r\n    "Size": 11,\r\n    "TotalRows": 11,\r\n    "TotalPage": 1,\r\n    "Data": [\r\n        {\r\n            "Id": 1,\r\n            "Name": "Acessórios do bicho",\r\n            "IsRequired": true,\r\n            "IsActive": true,\r\n            "Domains": [\r\n                {\r\n                    "FieldName": "extra",\r\n                    "MaxCaracters": "",\r\n                    "DomainValues": "[0-3]#1[1-2][1]pricetable1;#3[0-2][0]pricetable2;#5[0-2][0]pricetable3"\r\n                }\r\n            ]\r\n        },\r\n        {\r\n            "Id": 2,\r\n            "Name": "Sobrenome",\r\n            "IsRequired": false,\r\n            "IsActive": true,\r\n            "Domains": []\r\n        },\r\n        {\r\n            "Id": 3,\r\n            "Name": "Assinatura Teste",\r\n            "IsRequired": false,\r\n            "IsActive": true,\r\n            "Domains": [\r\n                {\r\n                    "FieldName": " vtex.subscription.key.frequency",\r\n                    "MaxCaracters": "",\r\n                    "DomainValues": "1 day, 7 day, 1 month, 6 month"\r\n                },\r\n                {\r\n                    "FieldName": "vtex.subscription.key.validity.begin",\r\n                    "MaxCaracters": "",\r\n                    "DomainValues": "1"\r\n                },\r\n                {\r\n                    "FieldName": "vtex.subscription.key.validity.end",\r\n                    "MaxCaracters": "",\r\n                    "DomainValues": "31"\r\n                },\r\n                {\r\n                    "FieldName": "vtex.subscription.key.purchaseday",\r\n                    "MaxCaracters": "",\r\n                    "DomainValues": "1, 2, 20, 31"\r\n                }\r\n            ]\r\n        },\r\n        {\r\n            "Id": 5,\r\n            "Name": "teste",\r\n            "IsRequired": false,\r\n            "IsActive": true,\r\n            "Domains": []\r\n        },\r\n        {\r\n            "Id": 6,\r\n            "Name": "teste2",\r\n            "IsRequired": false,\r\n            "IsActive": true,\r\n            "Domains": []\r\n        },\r\n        {\r\n            "Id": 7,\r\n            "Name": "vtex.subscription.teste3",\r\n            "IsRequired": false,\r\n            "IsActive": true,\r\n            "Domains": []\r\n        },\r\n        {\r\n            "Id": 8,\r\n            "Name": "teste api nova",\r\n            "IsRequired": true,\r\n            "IsActive": true,\r\n            "Domains": [\r\n                {\r\n                    "FieldName": "Basic teste",\r\n                    "MaxCaracters": "",\r\n                    "DomainValues": "[1-2]#9[1-1][1]basic;#11[0-1][1]basic"\r\n                },\r\n                {\r\n                    "FieldName": "teste",\r\n                    "MaxCaracters": "",\r\n                    "DomainValues": "[0-10]#8[0-3][0]medium;#9[0-3][0]medium;#10[0-3][0]medium;#11[0-3][0]medium;#36[0-3][0]medium;#37[0-3][0]medium;#38[0-3][0]medium"\r\n                }\r\n            ]\r\n        },\r\n        {\r\n            "Id": 9,\r\n            "Name": "vtex.subscription.teste",\r\n            "IsRequired": false,\r\n            "IsActive": true,\r\n            "Domains": []\r\n        },\r\n        {\r\n            "Id": 10,\r\n            "Name": "Montagens",\r\n            "IsRequired": false,\r\n            "IsActive": true,\r\n            "Domains": []\r\n        },\r\n        {\r\n            "Id": 11,\r\n            "Name": "vtex.subscription.subscription",\r\n            "IsRequired": false,\r\n            "IsActive": true,\r\n            "Domains": [\r\n                {\r\n                    "FieldName": "vtex.subscription.key.frequency",\r\n                    "MaxCaracters": "15",\r\n                    "DomainValues": "1 month"\r\n                },\r\n                {\r\n                    "FieldName": "vtex.subscription.key.purchaseday",\r\n                    "MaxCaracters": "15",\r\n                    "DomainValues": "1,15,28"\r\n                }\r\n            ]\r\n        },\r\n        {\r\n            "Id": 12,\r\n            "Name": "T-Shirt Customization",\r\n            "IsRequired": false,\r\n            "IsActive": true,\r\n            "Domains": [\r\n                {\r\n                    "FieldName": "T-Shirt Name",\r\n                    "MaxCaracters": "15",\r\n                    "DomainValues": "[]"\r\n                }\r\n            ]\r\n        }\r\n    ]\r\n}\r\n```',
    })
    .output(
      v.partial(
        v.object({
          Data: v.pipe(
            v.array(AttachmentResponseSchema),
            v.description('Array containing attachments data.'),
          ),
          Page: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Current page of results.'),
            v.metadata({ examples: [1] }),
          ),
          Size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Total number of results in the current page.'),
            v.metadata({ examples: [11] }),
          ),
          TotalPage: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Total number of pages with results.'),
            v.metadata({ examples: [1] }),
          ),
          TotalRows: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Total number of rows with results.'),
            v.metadata({ examples: [11] }),
          ),
        }),
      ),
    ),
  postApiCatalogPvtBrand: oc
    .route({
      method: 'POST',
      path: '/api/catalog/pvt/brand',
      tags: ['Brand'],
      summary: 'Create Brand',
      description:
        'Creates a new Brand.\r\n## Request and response body example\r\n\r\n```json\r\n{\r\n  "Id": 2000013,\r\n  "Name": "Orma Carbon",\r\n  "Text": "Orma Carbon",\r\n  "Keywords": "orma",\r\n  "SiteTitle": "Orma Carbon",\r\n  "Active": true,\r\n  "MenuHome": true,\r\n  "AdWordsRemarketingCode": "",\r\n  "LomadeeCampaignCode": "",\r\n  "Score": null,\r\n  "LinkId": "orma-carbon"\r\n}\r\n```',
    })
    .input(BrandCreateUpdateSchema)
    .output(BrandCreateUpdateSchema),
  getApiCatalogPvtBrandBrandId: oc
    .route({
      method: 'GET',
      path: '/api/catalog/pvt/brand/{brandId}',
      tags: ['Brand'],
      summary: 'Get Brand and context',
      description:
        'Retrieves information about a specific Brand and its context.\r\n## Response body example\r\n\r\n```json\r\n{\r\n  "Id": 2000013,\r\n  "Name": "Orma Carbon",\r\n  "Text": "Orma Carbon",\r\n  "Keywords": "orma",\r\n  "SiteTitle": "Orma Carbon",\r\n  "Active": true,\r\n  "MenuHome": true,\r\n  "AdWordsRemarketingCode": "",\r\n  "LomadeeCampaignCode": "",\r\n  "Score": null,\r\n  "LinkId": "orma-carbon"\r\n}\r\n```',
    })
    .input(v.object({ brandId: v.pipe(v.string(), v.metadata({ examples: ['123'] })) }))
    .output(BrandCreateUpdateSchema),
  putApiCatalogPvtBrandBrandId: oc
    .route({
      method: 'PUT',
      path: '/api/catalog/pvt/brand/{brandId}',
      tags: ['Brand'],
      summary: 'Update Brand',
      description:
        'Updates a previously existing Brand.\r\n## Request and response body example\r\n\r\n```json\r\n{\r\n  "Id": 2000013,\r\n  "Name": "Orma Carbon",\r\n  "Text": "Orma Carbon",\r\n  "Keywords": "orma",\r\n  "SiteTitle": "Orma Carbon",\r\n  "Active": true,\r\n  "MenuHome": true,\r\n  "AdWordsRemarketingCode": "",\r\n  "LomadeeCampaignCode": "",\r\n  "Score": null,\r\n  "LinkId": "orma-carbon"\r\n}\r\n```',
    })
    .input(
      v.object({
        brandId: v.pipe(v.string(), v.metadata({ examples: ['123'] })),
        Active: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Defines if the brand is active (`true`) or not (`false`).'),
            v.metadata({ examples: [true] }),
          ),
        ),
        AdWordsRemarketingCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This is a legacy field. Do not take this information into consideration.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        Id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description("Brand's unique numerical identifier."),
          v.metadata({ examples: [2000003] }),
        ),
        Keywords: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Store Framework - Deprecated.\r\nLegacy CMS Portal - Alternative search terms that will lead to the specific brand. The user can find the desired brand even when misspelling it. Used especially when words are of foreign origin and have a distinct spelling that is transcribed into a generic one, or when small spelling mistakes occur.\r\n',
            ),
            v.metadata({ examples: ['adidas'] }),
          ),
        ),
        LinkId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Brand page slug. Only lowercase letters and hyphens (`-`) are allowed.'),
            v.metadata({ examples: ['adidas-sports'] }),
          ),
        ),
        LomadeeCampaignCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This is a legacy field. Do not take this information into consideration.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        MenuHome: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Store Framework - Deprecated.\r\nLegacy CMS Portal - Defines if the Brand appears in the Department Menu control (`<vtex.cmc:departmentNavigator/>`).\r\n',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        Name: v.pipe(
          v.string(),
          v.description('Brand name.'),
          v.metadata({ examples: ['Adidas'] }),
        ),
        Score: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'Store Framework - Deprecated\r\nLegacy CMS Portal - Value used to set the priority on the search result page.\r\n',
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        SiteTitle: v.optional(
          v.pipe(
            v.string(),
            v.description('Meta Title for the Brand page.'),
            v.metadata({ examples: ['Adidas'] }),
          ),
        ),
        Text: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Meta Description for the Brand page. A brief description of the brand, displayed by search engines. Since search engines can only display less than 150 characters, we recommend not exceeding this character limit when creating the description.',
            ),
            v.metadata({ examples: ['Adidas'] }),
          ),
        ),
      }),
    )
    .output(BrandCreateUpdateSchema),
  deleteApiCatalogPvtBrandBrandId: oc
    .route({
      method: 'DELETE',
      path: '/api/catalog/pvt/brand/{brandId}',
      tags: ['Brand'],
      summary: 'Delete Brand',
      description: 'Deletes an existing Brand.',
    })
    .input(v.object({ brandId: v.pipe(v.string(), v.metadata({ examples: ['123'] })) })),
  postApiCatalogPvtCategory: oc
    .route({
      method: 'POST',
      path: '/api/catalog/pvt/category',
      tags: ['Category'],
      summary: 'Create Category',
      description:
        'Creates a new Category.\r\n\r\nIf there is a need to create a new category with a specific custom ID, specify the `Id` (integer) in the request. Otherwise, VTEX will generate the ID automatically.\r\n\r\n## Request body example (automatically generated ID)\r\n\r\n```json\r\n{\r\n    "Name": "Home Appliances",\r\n    "FatherCategoryId": null,\r\n    "Title": "Home Appliances",\r\n    "Description": "Discover our range of home appliances. Find smart vacuums, kitchen and laundry appliances to suit your needs. Order online now.",\r\n    "Keywords": "Kitchen, Laundry, Appliances",\r\n    "IsActive": true,\r\n    "LomadeeCampaignCode": null,\r\n    "AdWordsRemarketingCode": null,\r\n    "ShowInStoreFront": true,\r\n    "ShowBrandFilter": true,\r\n    "ActiveStoreFrontLink": true,\r\n    "GlobalCategoryId": 604,\r\n    "StockKeepingUnitSelectionMode": "SPECIFICATION",\r\n    "Score": null\r\n}\r\n```\r\n\r\n## Request body example (custom ID)\r\n\r\n```json\r\n{\r\n    "Id": 1,\r\n    "Name": "Home Appliances",\r\n    "FatherCategoryId": null,\r\n    "Title": "Home Appliances",\r\n    "Description": "Discover our range of home appliances. Find smart vacuums, kitchen and laundry appliances to suit your needs. Order online now.",\r\n    "Keywords": "Kitchen, Laundry, Appliances",\r\n    "IsActive": true,\r\n    "LomadeeCampaignCode": null,\r\n    "AdWordsRemarketingCode": null,\r\n    "ShowInStoreFront": true,\r\n    "ShowBrandFilter": true,\r\n    "ActiveStoreFrontLink": true,\r\n    "GlobalCategoryId": 604,\r\n    "StockKeepingUnitSelectionMode": "SPECIFICATION",\r\n    "Score": null\r\n}\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 1,\r\n    "Name": "Home Appliances",\r\n    "FatherCategoryId": null,\r\n    "Title": "Home Appliances",\r\n    "Description": "Discover our range of home appliances. Find smart vacuums, kitchen and laundry appliances to suit your needs. Order online now.",\r\n    "Keywords": "Kitchen, Laundry, Appliances",\r\n    "IsActive": true,\r\n    "LomadeeCampaignCode": "",\r\n    "AdWordsRemarketingCode": "",\r\n    "ShowInStoreFront": true,\r\n    "ShowBrandFilter": true,\r\n    "ActiveStoreFrontLink": true,\r\n    "GlobalCategoryId": 604,\r\n    "StockKeepingUnitSelectionMode": "LIST",\r\n    "Score": null,\r\n    "LinkId": "Alimentacao",\r\n    "HasChildren": true\r\n}\r\n```',
    })
    .input(CreateCategoryRequestSchema)
    .output(CategorySchema),
  getApiCatalogPvtCategoryCategoryId: oc
    .route({
      method: 'GET',
      path: '/api/catalog/pvt/category/{categoryId}',
      tags: ['Category'],
      summary: 'Get Category by ID',
      description:
        'Retrieves general information about a Category. \r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 1,\r\n    "Name": "Home Appliances",\r\n    "FatherCategoryId": null,\r\n    "Title": "Home Appliances",\r\n    "Description": "Discover our range of home appliances. Find smart vacuums, kitchen and laundry appliances to suit your needs. Order online now.",\r\n    "Keywords": "Kitchen, Laundry, Appliances",\r\n    "IsActive": true,\r\n    "LomadeeCampaignCode": "",\r\n    "AdWordsRemarketingCode": "",\r\n    "ShowInStoreFront": true,\r\n    "ShowBrandFilter": true,\r\n    "ActiveStoreFrontLink": true,\r\n    "GlobalCategoryId": 3367,\r\n    "StockKeepingUnitSelectionMode": "LIST",\r\n    "Score": null,\r\n    "LinkId": "Alimentacao",\r\n    "HasChildren": true\r\n}\r\n```',
    })
    .input(
      v.object({
        categoryId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [9289] }),
        ),
      }),
    )
    .output(CategorySchema),
  putApiCatalogPvtCategoryCategoryId: oc
    .route({
      method: 'PUT',
      path: '/api/catalog/pvt/category/{categoryId}',
      tags: ['Category'],
      summary: 'Update Category',
      description:
        'Updates a previously existing Category.\r\n\r\n## Request body example\r\n\r\n```json\r\n{\r\n    "Name": "Home Appliances",\r\n    "FatherCategoryId": null,\r\n    "Title": "Home Appliances",\r\n    "Description": "Discover our range of home appliances. Find smart vacuums, kitchen and laundry appliances to suit your needs. Order online now.",\r\n    "Keywords": "Kitchen, Laundry, Appliances",\r\n    "IsActive": true,\r\n    "LomadeeCampaignCode": null,\r\n    "AdWordsRemarketingCode": null,\r\n    "ShowInStoreFront": true,\r\n    "ShowBrandFilter": true,\r\n    "ActiveStoreFrontLink": true,\r\n    "GlobalCategoryId": 604,\r\n    "StockKeepingUnitSelectionMode": "SPECIFICATION",\r\n    "Score": null\r\n}\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 1,\r\n    "Name": "Home Appliances",\r\n    "FatherCategoryId": null,\r\n    "Title": "Home Appliances",\r\n    "Description": "Discover our range of home appliances. Find smart vacuums, kitchen and laundry appliances to suit your needs. Order online now.",\r\n    "Keywords": "Kitchen, Laundry, Appliances",\r\n    "IsActive": true,\r\n    "LomadeeCampaignCode": "",\r\n    "AdWordsRemarketingCode": "",\r\n    "ShowInStoreFront": true,\r\n    "ShowBrandFilter": true,\r\n    "ActiveStoreFrontLink": true,\r\n    "GlobalCategoryId": 604,\r\n    "StockKeepingUnitSelectionMode": "LIST",\r\n    "Score": null,\r\n    "LinkId": "Alimentacao",\r\n    "HasChildren": true\r\n}\r\n```',
    })
    .input(
      v.object({
        categoryId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [9289] }),
        ),
        ActiveStoreFrontLink: v.pipe(
          v.boolean(),
          v.description('If true, the Category link becomes active in store.'),
          v.metadata({ examples: [true] }),
        ),
        AdWordsRemarketingCode: v.pipe(
          v.string(),
          v.description('This is a legacy field. Do not take this information into consideration.'),
          v.metadata({ examples: ['Sale'], deprecated: true }),
        ),
        Description: v.pipe(
          v.string(),
          v.description('Text used in meta description tag for Category page.'),
          v.metadata({
            examples: [
              'Discover our range of home appliances. Find smart vacuums, kitchen and laundry appliances to suit your needs. Order online now.',
            ],
          }),
        ),
        FatherCategoryId: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('ID of the parent category, apply in case of category and subcategory.'),
          v.metadata({ examples: [2] }),
        ),
        GlobalCategoryId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Google Global Category ID.'),
          v.metadata({ examples: [222] }),
        ),
        IsActive: v.pipe(
          v.boolean(),
          v.description('If true, the Category page becomes available in store.'),
          v.metadata({ examples: [true] }),
        ),
        Keywords: v.pipe(
          v.string(),
          v.description('Substitute words for the Category.'),
          v.metadata({ examples: ['Kitchen, Laundry, Appliances'] }),
        ),
        LomadeeCampaignCode: v.pipe(
          v.string(),
          v.description('This is a legacy field. Do not take this information into consideration.'),
          v.metadata({ examples: ['Sale'], deprecated: true }),
        ),
        Name: v.pipe(
          v.string(),
          v.description('Category name.'),
          v.metadata({ examples: ['Home Appliances'] }),
        ),
        Score: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Score for search sorting order.'),
          v.metadata({ examples: [3] }),
        ),
        ShowBrandFilter: v.pipe(
          v.boolean(),
          v.description('If true, the Category page displays a Brand filter.'),
          v.metadata({ examples: [true] }),
        ),
        ShowInStoreFront: v.pipe(
          v.boolean(),
          v.description('If true, the Category is shown in the top and side menu.'),
          v.metadata({ examples: [true] }),
        ),
        StockKeepingUnitSelectionMode: v.pipe(
          v.string(),
          v.description('Defines how the SKU will be exhibited'),
          v.metadata({ examples: ['SPECIFICATION'] }),
        ),
        Title: v.pipe(
          v.string(),
          v.description('Text used in title tag for Category page.'),
          v.metadata({ examples: ['Home Appliances'] }),
        ),
      }),
    )
    .output(CategorySchema),
  postApiCatalogPvtCollection: oc
    .route({
      method: 'POST',
      path: '/api/catalog/pvt/collection',
      tags: ['Legacy Collection'],
      summary: 'Create Collection',
      description:
        ' >⚠️ There are two ways to configure collections, through Legacy CMS Portal or using the Beta Collection module. This endpoint is compatible with [collections configured through the Legacy CMS Portal](https://help.vtex.com/en/tutorial/adding-collections-cms--2YBy6P6X0NFRpkD2ZBxF6L).\n\nCreates a new Collection.\r\n## Request body example\r\n\r\n```json\r\n{\r\n    "Name": "Winter",\r\n    "Searchable": false,\r\n    "Highlight": false,\r\n    "DateFrom": "2021-09-27T10:47:00",\r\n    "DateTo": "2027-09-27T10:47:00"\r\n}\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 159,\r\n    "Name": "Winter",\r\n    "Description": null,\r\n    "Searchable": false,\r\n    "Highlight": false,\r\n    "DateFrom": "2021-09-27T10:47:00",\r\n    "DateTo": "2027-09-27T10:47:00",\r\n    "TotalProducts": 0,\r\n    "Type": "Manual"\r\n}\r\n```',
    })
    .input(
      v.object({
        DateFrom: v.pipe(
          v.string(),
          v.description('Initial value date for the Collection.'),
          v.metadata({ examples: ['2017-09-27T10:47:00'] }),
        ),
        DateTo: v.pipe(
          v.string(),
          v.description('Final value date for the Collection.'),
          v.metadata({ examples: ['2017-09-27T10:47:00'] }),
        ),
        Highlight: v.pipe(
          v.boolean(),
          v.description('Defines if the Collection is highlighted or not.'),
          v.metadata({ examples: [false] }),
        ),
        Name: v.pipe(
          v.string(),
          v.description('Collection Name.'),
          v.metadata({ examples: ['Test'] }),
        ),
        Searchable: v.pipe(
          v.boolean(),
          v.description('Defines if the Collection is searchable or not.'),
          v.metadata({ examples: [true] }),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          DateFrom: v.pipe(
            v.string(),
            v.description('Initial value date for the Collection.'),
            v.metadata({ examples: ['2017-09-27T10:47:00'] }),
          ),
          DateTo: v.pipe(
            v.string(),
            v.description('Final value date for the Collection.'),
            v.metadata({ examples: ['2017-09-27T10:47:00'] }),
          ),
          Description: v.pipe(
            v.nullable(v.string()),
            v.description('Collection description.'),
            v.metadata({ examples: ['Winter outfits.'] }),
          ),
          Highlight: v.pipe(
            v.boolean(),
            v.description('Defines if the Collection is highlighted or not.'),
            v.metadata({ examples: [false] }),
          ),
          Id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Collection ID.'),
            v.metadata({ examples: [150] }),
          ),
          Name: v.pipe(
            v.string(),
            v.description('Collection Name.'),
            v.metadata({ examples: ['Test'] }),
          ),
          Searchable: v.pipe(
            v.boolean(),
            v.description('Defines if the Collection is searchable or not.'),
            v.metadata({ examples: [true] }),
          ),
          TotalProducts: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Total quantity of products in the collection.'),
            v.metadata({ examples: [150] }),
          ),
          Type: v.pipe(
            v.string(),
            v.description('Type of collection.'),
            v.metadata({ examples: ['Manual'] }),
          ),
        }),
      ),
    ),
  postApiCatalogPvtCollection: oc
    .route({
      method: 'POST',
      path: '/api/catalog/pvt/collection/',
      tags: ['Collection Beta'],
      summary: 'Create Collection',
      description: 'Creates a new collection.',
    })
    .input(
      v.pipe(
        v.pipe(
          v.looseObject({
            DateFrom: v.pipe(
              v.string(),
              v.description(
                'Collection start date and time. If a future date and time are set, the collection will have a scheduled status.',
              ),
              v.metadata({ examples: ['2020-11-26T15:23:00'] }),
            ),
            DateTo: v.pipe(
              v.string(),
              v.description('Collection end date and time.'),
              v.metadata({ examples: ['2069-11-26T15:23:00'] }),
            ),
            Description: v.pipe(
              v.string(),
              v.description(
                "Collection's description for internal use, with the collection's details. It will not be used for search engines.",
              ),
              v.metadata({ examples: ['HomeHalloween'] }),
            ),
            Highlight: v.pipe(
              v.boolean(),
              v.description(
                'Option if you want the collection to highlight specific products using a tag.',
              ),
              v.metadata({ examples: [false] }),
            ),
            Name: v.pipe(
              v.string(),
              v.description("Collection's Name."),
              v.metadata({ examples: ['Halloween costumes'] }),
            ),
            Searchable: v.pipe(
              v.boolean(),
              v.description('Option making the collection searchable in the store.'),
              v.metadata({ examples: [false] }),
            ),
          }),
          v.check((input) => ['TotalProducts', 'Type'].every((key) => key in input)),
        ),
        v.description(''),
      ),
    ),
  getApiCatalogPvtCollectionInactive: oc.route({
    method: 'GET',
    path: '/api/catalog/pvt/collection/inactive',
    tags: ['Collection Beta'],
    summary: 'Get All Inactive Collections',
    description: 'Retrieves a list of Collection IDs of the inactive Collections.',
  }),
  getApiCatalogPvtCollectionStockkeepingunitImportfileexample: oc.route({
    method: 'GET',
    path: '/api/catalog/pvt/collection/stockkeepingunit/importfileexample',
    tags: ['Collection Beta'],
    summary: 'Import Collection file example',
    description:
      'Imports a sample of the imported XLS file. You need to save the response file to your device.',
  }),
  getApiCatalogPvtCollectionCollectionId: oc
    .route({
      method: 'GET',
      path: '/api/catalog/pvt/collection/{collectionId}',
      tags: ['Legacy Collection'],
      summary: 'Get Collection',
      description:
        ' >⚠️ There are two ways to configure collections, through Legacy CMS Portal or using the Beta Collection module. This endpoint is compatible with [collections configured through the Legacy CMS Portal](https://help.vtex.com/en/tutorial/adding-collections-cms--2YBy6P6X0NFRpkD2ZBxF6L).\n\nRetrieves general information of a Collection.\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 159,\r\n    "Name": "Winter",\r\n    "Description": null,\r\n    "Searchable": false,\r\n    "Highlight": false,\r\n    "DateFrom": "2021-09-27T10:47:00",\r\n    "DateTo": "2027-09-27T10:47:00",\r\n    "TotalProducts": 0,\r\n    "Type": "Manual"\r\n}\r\n```',
    })
    .input(
      v.object({
        collectionId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [151] }),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          DateFrom: v.pipe(
            v.string(),
            v.description('Initial value date for the Collection.'),
            v.metadata({ examples: ['2017-09-27T10:47:00'] }),
          ),
          DateTo: v.pipe(
            v.string(),
            v.description('Final value date for the Collection.'),
            v.metadata({ examples: ['2017-09-27T10:47:00'] }),
          ),
          Description: v.pipe(
            v.nullable(v.string()),
            v.description('Collection description.'),
            v.metadata({ examples: ['Winter outfits.'] }),
          ),
          Highlight: v.pipe(
            v.boolean(),
            v.description('Defines if the Collection is highlighted or not.'),
            v.metadata({ examples: [false] }),
          ),
          Id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Collection ID.'),
            v.metadata({ examples: [150] }),
          ),
          Name: v.pipe(
            v.string(),
            v.description('Collection Name.'),
            v.metadata({ examples: ['Test'] }),
          ),
          Searchable: v.pipe(
            v.boolean(),
            v.description('Defines if the Collection is searchable or not.'),
            v.metadata({ examples: [true] }),
          ),
          TotalProducts: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Total quantity of products in the collection.'),
            v.metadata({ examples: [150] }),
          ),
          Type: v.pipe(
            v.string(),
            v.description('Type of collection.'),
            v.metadata({ examples: ['Manual'] }),
          ),
        }),
      ),
    ),
  putApiCatalogPvtCollectionCollectionId: oc
    .route({
      method: 'PUT',
      path: '/api/catalog/pvt/collection/{collectionId}',
      tags: ['Legacy Collection'],
      summary: 'Update Collection',
      description:
        ' >⚠️ There are two ways to configure collections, through Legacy CMS Portal or using the Beta Collection module. This endpoint is compatible with [collections configured through the Legacy CMS Portal](https://help.vtex.com/en/tutorial/adding-collections-cms--2YBy6P6X0NFRpkD2ZBxF6L).\n\nUpdates a previously created Collection.\r\n## Request body example\r\n\r\n```json\r\n{\r\n    "Name": "Winter",\r\n    "Searchable": false,\r\n    "Highlight": false,\r\n    "DateFrom": "2021-09-27T10:47:00",\r\n    "DateTo": "2027-09-27T10:47:00"\r\n}\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 159,\r\n    "Name": "Winter",\r\n    "Description": null,\r\n    "Searchable": false,\r\n    "Highlight": false,\r\n    "DateFrom": "2021-09-27T10:47:00",\r\n    "DateTo": "2027-09-27T10:47:00",\r\n    "TotalProducts": 0,\r\n    "Type": "Manual"\r\n}\r\n```',
    })
    .input(
      v.object({
        collectionId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [151] }),
        ),
        DateFrom: v.pipe(
          v.string(),
          v.description('Initial value date for the Collection.'),
          v.metadata({ examples: ['2017-09-27T10:47:00'] }),
        ),
        DateTo: v.pipe(
          v.string(),
          v.description('Final value date for the Collection.'),
          v.metadata({ examples: ['2017-09-27T10:47:00'] }),
        ),
        Highlight: v.pipe(
          v.boolean(),
          v.description('Defines if the Collection is highlighted or not'),
          v.metadata({ examples: [false] }),
        ),
        Name: v.pipe(
          v.string(),
          v.description('Collection Name.'),
          v.metadata({ examples: ['Test'] }),
        ),
        Searchable: v.pipe(
          v.boolean(),
          v.description('Defines if the Collection is searchable or not.'),
          v.metadata({ examples: [true] }),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          DateFrom: v.pipe(
            v.string(),
            v.description('Initial value date for the Collection.'),
            v.metadata({ examples: ['2017-09-27T10:47:00'] }),
          ),
          DateTo: v.pipe(
            v.string(),
            v.description('Final value date for the Collection.'),
            v.metadata({ examples: ['2017-09-27T10:47:00'] }),
          ),
          Description: v.pipe(
            v.nullable(v.string()),
            v.description('Collection description.'),
            v.metadata({ examples: ['Winter outfits.'] }),
          ),
          Highlight: v.pipe(
            v.boolean(),
            v.description('Defines if the Collection is highlighted or not.'),
            v.metadata({ examples: [false] }),
          ),
          Id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Collection ID.'),
            v.metadata({ examples: [150] }),
          ),
          Name: v.pipe(
            v.string(),
            v.description('Collection Name.'),
            v.metadata({ examples: ['Test'] }),
          ),
          Searchable: v.pipe(
            v.boolean(),
            v.description('Defines if the Collection is searchable or not.'),
            v.metadata({ examples: [true] }),
          ),
          TotalProducts: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Total quantity of products in the collection.'),
            v.metadata({ examples: [150] }),
          ),
          Type: v.pipe(
            v.string(),
            v.description('Type of collection.'),
            v.metadata({ examples: ['Manual'] }),
          ),
        }),
      ),
    ),
  deleteApiCatalogPvtCollectionCollectionId: oc
    .route({
      method: 'DELETE',
      path: '/api/catalog/pvt/collection/{collectionId}',
      tags: ['Legacy Collection'],
      summary: 'Delete Collection',
      description:
        ' >⚠️ There are two ways to configure collections, through Legacy CMS Portal or using the Beta Collection module. This endpoint is compatible with [collections configured through the Legacy CMS Portal](https://help.vtex.com/en/tutorial/adding-collections-cms--2YBy6P6X0NFRpkD2ZBxF6L).\n\nDeletes a previously existing Collection.',
    })
    .input(
      v.object({
        collectionId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [151] }),
        ),
      }),
    ),
  postApiCatalogPvtCollectionCollectionIdPosition: oc
    .route({
      method: 'POST',
      path: '/api/catalog/pvt/collection/{collectionId}/position',
      tags: ['Legacy Subcollection'],
      summary: 'Reposition SKU on the Subcollection',
      description:
        ' >⚠️ There are two ways to configure collections, through Legacy CMS Portal or using the Beta Collection module. This endpoint is compatible with [collections configured through the Legacy CMS Portal](https://help.vtex.com/en/tutorial/adding-collections-cms--2YBy6P6X0NFRpkD2ZBxF6L).\n\nEdits the position of an SKU that already exists in the Subcollection,  which is a [Group](https://help.vtex.com/en/tutorial/adding-collections-cms--2YBy6P6X0NFRpkD2ZBxF6L#group-types) within a  Collection.\r\n## Request body example\r\n\r\n```json\r\n{\r\n     "skuId": 1,\r\n     "position": 1,\r\n     "subCollectionId": 17\r\n}\r\n```',
    })
    .input(
      v.object({
        collectionId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [151] }),
        ),
        position: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('SKU position.'),
          v.metadata({ examples: [1] }),
        ),
        skuId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('SKU ID.'),
          v.metadata({ examples: [1] }),
        ),
        subCollectionId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Subcollection ID.'),
          v.metadata({ examples: [17] }),
        ),
      }),
    ),
  getApiCatalogPvtCollectionCollectionIdProducts: oc
    .route({
      method: 'GET',
      path: '/api/catalog/pvt/collection/{collectionId}/products',
      tags: ['Collection Beta'],
      summary: 'Get products from a collection',
      description: 'Retrieves information about the products from a collection.',
    })
    .input(
      v.object({
        collectionId: v.pipe(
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
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [2] }),
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [15] }),
          ),
        ),
        Filter: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Pre launch'] }))),
        Active: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        Visible: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        CategoryId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [12] }),
          ),
        ),
        BrandId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [3] }),
          ),
        ),
        SupplierId: v.optional(
          v.pipe(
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
        ),
        SalesChannelId: v.optional(
          v.pipe(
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
        ),
        ReleaseFrom: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2069-11-26T15:23:00'] })),
        ),
        ReleaseTo: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2069-11-26T15:23:00'] })),
        ),
        SpecificationProduct: v.optional(v.pipe(v.string(), v.metadata({ examples: ['M'] }))),
        SpecificationFieldId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [40] }),
          ),
        ),
      }),
    ),
  postApiCatalogPvtCollectionCollectionIdStockkeepingunitImportexclude: oc
    .route({
      method: 'POST',
      path: '/api/catalog/pvt/collection/{collectionId}/stockkeepingunit/importexclude',
      tags: ['Collection Beta'],
      summary: 'Remove products from Collection by imported file',
      description:
        'Removes products from a collection from the request body file. The file must be an imported template.',
    })
    .input(
      v.object({
        collectionId: v.pipe(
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
  postApiCatalogPvtCollectionCollectionIdStockkeepingunitImportinsert: oc
    .route({
      method: 'POST',
      path: '/api/catalog/pvt/collection/{collectionId}/stockkeepingunit/importinsert',
      tags: ['Collection Beta'],
      summary: 'Add products to Collection by imported file',
      description:
        'Adds products to a collection from the request body file. The file must be an imported template.',
    })
    .input(
      v.object({
        collectionId: v.pipe(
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
  getApiCatalogPvtCollectionCollectionIdSubcollection: oc
    .route({
      method: 'GET',
      path: '/api/catalog/pvt/collection/{collectionId}/subcollection',
      tags: ['Legacy Subcollection'],
      summary: 'Get Subcollection by Collection ID',
      description:
        ' >⚠️ There are two ways to configure collections, through Legacy CMS Portal or using the Beta Collection module. This endpoint is compatible with [collections configured through the Legacy CMS Portal](https://help.vtex.com/en/tutorial/adding-collections-cms--2YBy6P6X0NFRpkD2ZBxF6L).\n\nRetrieves all Subcollections given a Collection ID. A Subcollection is a [Group](https://help.vtex.com/en/tutorial/adding-collections-cms--2YBy6P6X0NFRpkD2ZBxF6L#group-types) within a  Collection.\r\n## Response body example\r\n\r\n```json\r\n[\r\n    {\r\n        "Id": 12,\r\n        "CollectionId": 149,\r\n        "Name": "Subcollection",\r\n        "Type": "Inclusive",\r\n        "PreSale": false,\r\n        "Release": true\r\n    },\r\n    {\r\n        "Id": 13,\r\n        "CollectionId": 149,\r\n        "Name": "Test",\r\n        "Type": "Exclusive",\r\n        "PreSale": true,\r\n        "Release": false\r\n    },\r\n    {\r\n        "Id": 14,\r\n        "CollectionId": 149,\r\n        "Name": "asdfghj",\r\n        "Type": "Inclusive",\r\n        "PreSale": false,\r\n        "Release": false\r\n    }\r\n]\r\n```',
    })
    .input(
      v.object({
        collectionId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [151] }),
        ),
      }),
    )
    .output(
      v.array(
        v.partial(
          v.object({
            CollectionId: v.pipe(v.pipe(v.number(), v.integer()), v.description('Collection ID.')),
            Id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Subcollection ID.')),
            Name: v.pipe(v.string(), v.description('Subcollection Name.')),
            PreSale: v.pipe(v.boolean(), v.description('Defines if the collection is on PreSale.')),
            Release: v.pipe(
              v.boolean(),
              v.description('Defines if the collection is a new released one.'),
            ),
            Type: v.pipe(
              v.string(),
              v.description(
                'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
              ),
            ),
          }),
        ),
      ),
    ),
  postApiCatalogPvtProduct: oc
    .route({
      method: 'POST',
      path: '/api/catalog/pvt/product',
      tags: ['Product'],
      summary: 'Create Product with Category and Brand',
      description:
        'This endpoint allows two types of request:\r\n\r\n**Type 1:** Creating a new Product as well as a new Category path (including subcategories) and a new Brand by using `CategoryPath` and `BrandName` parameters.\r\n\r\n**Type 2:** Creating a new Product given an existing `BrandId` and an existing `CategoryId`.\r\n\r\nWhen creating a product, regardless of the type of request, if there is a need to create a new product with a specific custom product ID, specify the `Id` (integer) in the request body. Otherwise, VTEX will generate the ID automatically.\r\n\r\n ## Request body examples\r\n\r\n ### Type 1\r\n\r\n Request to create a product, associating it to a new Category and a new Brand by using `CategoryPath` and `BrandName`:\r\n\r\n```json\r\n{\r\n    "Name": "Black T-Shirt",\r\n    "CategoryPath": "Mens/Clothing/T-Shirts",\r\n    "BrandName": "Nike",\r\n    "RefId": "31011706925",\r\n    "Title": "Black T-Shirt",\r\n    "LinkId": "tshirt-black",\r\n    "Description": "This is a cool Tshirt",\r\n    "ReleaseDate": "2022-01-01T00:00:00",\r\n    "IsVisible": true,\r\n    "IsActive": true,\r\n    "TaxCode": "",\r\n    "MetaTagDescription": "tshirt black",\r\n    "ShowWithoutStock": true,\r\n    "Score": 1\r\n}\r\n```\r\n\r\n ### Type 2\r\n\r\nRequest to create a product, associating it to an existing `CategoryId` and `BrandId`:\r\n\r\n```json\r\n{\r\n   "Name": "insert product test",\r\n   "DepartmentId": 1,\r\n   "CategoryId": 2,\r\n   "BrandId": 2000000,\r\n   "LinkId": "insert-product-test",\r\n   "RefId": "310117869",\r\n   "IsVisible": true,\r\n   "Description": "texto de descrição",\r\n   "DescriptionShort": "Utilize o CEP 04548-005 para frete grátis",\r\n   "ReleaseDate": "2019-01-01T00:00:00",\r\n   "KeyWords": "teste,teste2",\r\n   "Title": "product de teste",\r\n   "IsActive": true,\r\n   "TaxCode": "",\r\n   "MetaTagDescription": "tag test",\r\n   "SupplierId": 1,\r\n   "ShowWithoutStock": true,\r\n   "AdWordsRemarketingCode": null,\r\n   "LomadeeCampaignCode": null,\r\n   "Score": 1\r\n}\r\n```\r\n\r\n ## Response body example\r\n\r\n```json\r\n{\r\n   "Id": 52,\r\n   "Name": "insert product test",\r\n   "DepartmentId": 1,\r\n   "CategoryId": 2,\r\n   "BrandId": 2000000,\r\n   "LinkId": "insert-product-test",\r\n   "RefId": "310117869",\r\n   "IsVisible": true,\r\n   "Description": "texto de descrição",\r\n   "DescriptionShort": "Utilize o CEP 04548-005 para frete grátis",\r\n   "ReleaseDate": "2019-01-01T00:00:00",\r\n   "KeyWords": "teste,teste2",\r\n   "Title": "product de teste",\r\n   "IsActive": true,\r\n   "TaxCode": "",\r\n   "MetaTagDescription": "tag test",\r\n   "SupplierId": 1,\r\n   "ShowWithoutStock": true,\r\n   "AdWordsRemarketingCode": null,\r\n   "LomadeeCampaignCode": null,\r\n   "Score": 1\r\n}\r\n```\r\n  \r\n> 📘 Onboarding guide \r\n>\r\n> Check the new [Catalog onboarding guide](https://developers.vtex.com/vtex-rest-api/docs/catalog-overview). We created this guide to improve the onboarding experience for developers at VTEX. It assembles all documentation on our Developer Portal about Catalog and is organized by focusing on the developer\'s journey.',
    })
    .input(
      v.object({
        AdWordsRemarketingCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This is a legacy field. Do not take this information into consideration.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        BrandId: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'ID of an existing Brand that will be associated with this product. It is mandatory to use either this field or the `BrandName` field.',
            ),
            v.metadata({ examples: [12121219] }),
          ),
        ),
        BrandName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name of the brand that will be associated with this product. It is mandatory to use either this field or the `BrandId` field. If you wish to create a new brand, that is, in case the brand does not exist yet, use this field instead of `BrandId`.',
            ),
            v.metadata({ examples: ['Sample Brand'] }),
          ),
        ),
        CategoryId: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'ID of an existing Category that will be associated with this product. It is mandatory to use either this field or the `CategoryPath` field.',
            ),
            v.metadata({ examples: [2000090] }),
          ),
        ),
        CategoryPath: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Path of categories associated with this product, from the highest level of category to the lowest level, separated by `/`. It is mandatory to use either this field or the `CategoryId` field.',
            ),
            v.metadata({ examples: ['Mens/Clothing/T-Shirts'] }),
          ),
        ),
        Description: v.optional(
          v.pipe(
            v.string(),
            v.description('Product description.'),
            v.metadata({
              examples: [
                "The Nike Zoom Stefan Janoski Men's Shoe is made with a premium leather upper for superior durability and a flexible midsole for all-day comfort. A tacky gum rubber outsole delivers outstanding traction.",
              ],
            }),
          ),
        ),
        DescriptionShort: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Short product description. This information can be displayed on both the product page and the shelf, using the following controls:\r\n Store Framework:  `$product.DescriptionShort`.\r\n Legacy CMS Portal: `<vtex.cmc:productDescriptionShort/>`.\r\n',
            ),
            v.metadata({
              examples: ['The Nike Zoom Stefan Janoski is made with a premium leather.'],
            }),
          ),
        ),
        Id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Product’s unique numerical identifier. If not informed, it will be automatically generated by VTEX.',
            ),
            v.metadata({ examples: [42] }),
          ),
        ),
        IsActive: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Activate (`true`) or inactivate (`false`) product.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        IsVisible: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Shows (`true`) or hides (`false`) the product in search result and product pages, but the product can still be added to the shopping cart. Usually applicable for gifts.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        KeyWords: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Store Framework: Deprecated. \r\nLegacy CMS Portal: Keywords or synonyms related to the product, separated by comma (`,`). "Television", for example, can have a substitute word like "TV". This field is important to make your searches more comprehensive.\r\n',
            ),
            v.metadata({ examples: ['Zoom,Stefan,Janoski'] }),
          ),
        ),
        LinkId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Slug that will be used to build the product page URL. If it not informed, it will be generated according to the product's name replacing spaces and special characters by hyphens (`-`).",
            ),
            v.metadata({ examples: ['stefan-janoski-canvas-varsity-red'] }),
          ),
        ),
        LomadeeCampaignCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This is a legacy field. Do not take this information into consideration.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        MetaTagDescription: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Brief description of the product for SEO. It is recommended not to exceed 150 characters.',
            ),
            v.metadata({
              examples: [
                "The Nike Zoom Stefan Janoski Men's Shoe is made with a premium leather upper for superior durability and a flexible midsole for all-day comfort. A tacky gum rubber outsole delivers outstanding traction.",
              ],
            }),
          ),
        ),
        Name: v.pipe(
          v.string(),
          v.description("Product's name. Limited to 150 characters."),
          v.metadata({ examples: ['Zoom Stefan Janoski Canvas RM SB Varsity Red'] }),
        ),
        RefId: v.optional(
          v.pipe(
            v.string(),
            v.description('Product Reference Code.'),
            v.metadata({ examples: ['sr_1_90'] }),
          ),
        ),
        ReleaseDate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Used to assist in the ordering of the search result of the site. Using the `O=OrderByReleaseDateDESC` query string, you can pull this value and show the display order by release date. This attribute is also used as a condition for dynamic collections.',
            ),
            v.metadata({ examples: ['2019-01-01T00:00:00'] }),
          ),
        ),
        Score: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Value used to set the priority on the search result page.'),
            v.metadata({ examples: [1] }),
          ),
        ),
        ShowWithoutStock: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If `true`, activates the [Notify Me](https://help.vtex.com/en/tutorial/setting-up-the-notify-me-option--2VqVifQuf6Co2KG048Yu6e) option when the product is out of stock.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        SupplierId: v.optional(
          v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ deprecated: true })),
        ),
        TaxCode: v.optional(
          v.pipe(
            v.string(),
            v.description('Product tax code, used for tax calculation.'),
            v.metadata({ examples: ['12345'] }),
          ),
        ),
        Title: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
            ),
            v.metadata({ examples: ['Zoom Stefan Janoski Canvas RM SB Varsity Red'] }),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            AdWordsRemarketingCode: v.pipe(
              v.string(),
              v.description(
                'This is a legacy field. Do not take this information into consideration.',
              ),
              v.metadata({ deprecated: true }),
            ),
            BrandId: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Brand ID associated with this product.'),
            ),
            CategoryId: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Category ID associated with this product.'),
            ),
            DepartmentId: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description("Department ID according to the product's category."),
            ),
            Description: v.pipe(v.string(), v.description('Product description.')),
            DescriptionShort: v.pipe(
              v.string(),
              v.description(
                'Short product description. This information can be displayed on both the product page and the shelf, using the following controls:\r\n Store Framework:  `$product.DescriptionShort`.\r\n Legacy CMS Portal: `<vtex.cmc:productDescriptionShort/>`.\r\n',
              ),
            ),
            Id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Product’s unique numerical identifier.'),
            ),
            IsActive: v.pipe(
              v.boolean(),
              v.description('Activate (`true`) or inactivate (`false`) product.'),
            ),
            IsVisible: v.pipe(
              v.boolean(),
              v.description(
                'Shows (`true`) or hides (`false`) the product in search result and product pages, but the product can still be added to the shopping cart. Usually applicable for gifts.',
              ),
            ),
            KeyWords: v.pipe(
              v.string(),
              v.description(
                'Store Framework: Deprecated. \r\nLegacy CMS Portal:  Keywords or synonyms related to the product, separated by comma (`,`). "Television", for example, can have a substitute word like "TV". This field is important to make your searches more comprehensive.\r\n',
              ),
            ),
            LinkId: v.pipe(
              v.string(),
              v.description(
                "Slug that will be used to build the product page URL. If it not informed, it will be generated according to the product's name replacing spaces and special characters by hyphens (`-`).",
              ),
            ),
            LomadeeCampaignCode: v.pipe(
              v.string(),
              v.description(
                'This is a legacy field. Do not take this information into consideration.',
              ),
              v.metadata({ deprecated: true }),
            ),
            MetaTagDescription: v.pipe(
              v.string(),
              v.description(
                "Brief description of the product for SEO. It's recommended that you don't exceed 150 characters.",
              ),
            ),
            Name: v.pipe(v.string(), v.description("Product's name. Limited to 150 characters.")),
            RefId: v.pipe(v.string(), v.description('Product Reference Code.')),
            ReleaseDate: v.pipe(
              v.string(),
              v.description(
                'Used to assist in the ordering of the search result of the site. Using the `O=OrderByReleaseDateDESC` query string, you can pull this value and show the display order by release date. This attribute is also used as a condition for dynamic collections.',
              ),
            ),
            Score: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Value used to set the priority on the search result page.'),
            ),
            ShowWithoutStock: v.pipe(
              v.boolean(),
              v.description(
                'If `true`, activates the [Notify Me](https://help.vtex.com/en/tutorial/setting-up-the-notify-me-option--2VqVifQuf6Co2KG048Yu6e) option when the product is out of stock.',
              ),
            ),
            SupplierId: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.metadata({ deprecated: true }),
            ),
            TaxCode: v.pipe(
              v.string(),
              v.description('Product tax  code, used for tax calculation.'),
            ),
            Title: v.pipe(
              v.string(),
              v.description(
                "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
              ),
            ),
          }),
        ),
        v.metadata({
          examples: [
            {
              AdWordsRemarketingCode: '',
              BrandId: 12121219,
              CategoryId: 2000090,
              DepartmentId: 2000089,
              Description:
                "The Nike Zoom Stefan Janoski Men's Shoe is made with a premium leather upper for superior durability and a flexible midsole for all-day comfort. A tacky gum rubber outsole delivers outstanding traction.",
              DescriptionShort: 'The Nike Zoom Stefan Janoski is made with a premium leather.',
              Id: 42,
              IsActive: true,
              IsVisible: true,
              KeyWords: 'Zoom,Stefan,Janoski',
              LinkId: 'stefan-janoski-canvas-varsity-red',
              LomadeeCampaignCode: '',
              MetaTagDescription:
                "The Nike Zoom Stefan Janoski Men's Shoe is made with a premium leather upper for superior durability and a flexible midsole for all-day comfort. A tacky gum rubber outsole delivers outstanding traction.",
              Name: 'Zoom Stefan Janoski Canvas RM SB Varsity Red',
              RefId: 'sr_1_90',
              ReleaseDate: '2020-01-01T00:00:00',
              Score: 1,
              ShowWithoutStock: true,
              SupplierId: 1,
              TaxCode: '',
              Title: 'Zoom Stefan Janoski Canvas RM SB Varsity Re',
            },
          ],
        }),
      ),
    ),
  getApiCatalogPvtProductProductId: oc
    .route({
      method: 'GET',
      path: '/api/catalog/pvt/product/{productId}',
      tags: ['Product'],
      summary: 'Get Product by ID',
      description:
        "Retrieves a specific Product by its ID. This information is exactly what is needed to create a new Product. \r\n> 📘 Onboarding guide \r\n>\r\n> Check the new [Catalog onboarding guide](https://developers.vtex.com/vtex-rest-api/docs/catalog-overview). We created this guide to improve the onboarding experience for developers at VTEX. It assembles all documentation on our Developer Portal about Catalog and is organized by focusing on the developer's journey.",
    })
    .input(v.object({ productId: v.string() }))
    .output(
      v.pipe(
        v.partial(
          v.object({
            AdWordsRemarketingCode: v.pipe(
              v.string(),
              v.description(
                'This is a legacy field. Do not take this information into consideration.',
              ),
              v.metadata({ deprecated: true }),
            ),
            BrandId: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Brand ID associated with this product.'),
            ),
            CategoryId: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Category ID associated with this product.'),
            ),
            DepartmentId: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description("Department ID according to the product's category."),
            ),
            Description: v.pipe(v.string(), v.description('Product description.')),
            DescriptionShort: v.pipe(
              v.string(),
              v.description(
                'Short product description. This information can be displayed on both the product page and the shelf, using the following controls:\r\n Store Framework:  `$product.DescriptionShort`.\r\n Legacy CMS Portal: `<vtex.cmc:productDescriptionShort/>`.\r\n',
              ),
            ),
            Id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Product’s unique numerical identifier.'),
            ),
            IsActive: v.pipe(
              v.boolean(),
              v.description('Activate (`true`) or inactivate (`false`) product.'),
            ),
            IsVisible: v.pipe(
              v.boolean(),
              v.description(
                'Shows (`true`) or hides (`false`) the product in search result and product pages, but the product can still be added to the shopping cart. Usually applicable for gifts.',
              ),
            ),
            KeyWords: v.pipe(
              v.string(),
              v.description(
                'Store Framework: Deprecated. \r\nLegacy CMS Portal: Keywords or synonyms related to the product, separated by comma (`,`). "Television", for example, can have a substitute word like "TV". This field is important to make your searches more comprehensive.\r\n',
              ),
            ),
            LinkId: v.pipe(
              v.string(),
              v.description(
                "Slug that will be used to build the product page URL. If it not informed, it will be generated according to the product's name replacing spaces and special characters by hyphens (`-`).",
              ),
            ),
            LomadeeCampaignCode: v.pipe(
              v.string(),
              v.description(
                'This is a legacy field. Do not take this information into consideration.',
              ),
              v.metadata({ deprecated: true }),
            ),
            MetaTagDescription: v.pipe(
              v.string(),
              v.description(
                'Brief description of the product for SEO. It is recommended not to exceed 150 characters.',
              ),
            ),
            Name: v.pipe(v.string(), v.description("Product's name. Limited to 150 characters.")),
            RefId: v.pipe(v.string(), v.description('Product Reference Code.')),
            ReleaseDate: v.pipe(
              v.string(),
              v.description(
                'Used to assist in the ordering of the search result of the site. Using the `O=OrderByReleaseDateDESC` query string, you can pull this value and show the display order by release date. This attribute is also used as a condition for dynamic collections.',
              ),
            ),
            Score: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Value used to set the priority on the search result page.'),
              v.metadata({ examples: [1] }),
            ),
            ShowWithoutStock: v.pipe(
              v.boolean(),
              v.description(
                'If `true`, activates the [Notify Me](https://help.vtex.com/en/tutorial/setting-up-the-notify-me-option--2VqVifQuf6Co2KG048Yu6e) option when the product is out of stock.',
              ),
            ),
            SupplierId: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.metadata({ deprecated: true }),
            ),
            TaxCode: v.pipe(
              v.string(),
              v.description('Product tax code, used for tax calculation.'),
            ),
            Title: v.pipe(
              v.string(),
              v.description(
                "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
              ),
            ),
          }),
        ),
        v.metadata({
          examples: [
            {
              AdWordsRemarketingCode: '',
              BrandId: 12121219,
              CategoryId: 2000090,
              DepartmentId: 2000089,
              Description:
                "The Nike Zoom Stefan Janoski Men's Shoe is made with a premium leather upper for superior durability and a flexible midsole for all-day comfort. A tacky gum rubber outsole delivers outstanding traction.",
              DescriptionShort: 'The Nike Zoom Stefan Janoski is made with a premium leather.',
              Id: 42,
              IsActive: true,
              IsVisible: true,
              KeyWords: 'Zoom,Stefan,Janoski',
              LinkId: 'stefan-janoski-canvas-varsity-red',
              LomadeeCampaignCode: '',
              MetaTagDescription:
                "The Nike Zoom Stefan Janoski Men's Shoe is made with a premium leather upper for superior durability and a flexible midsole for all-day comfort. A tacky gum rubber outsole delivers outstanding traction.",
              Name: 'Zoom Stefan Janoski Canvas RM SB Varsity Red',
              RefId: 'sr_1_90',
              ReleaseDate: '2020-01-01T00:00:00',
              Score: 1,
              ShowWithoutStock: true,
              SupplierId: 1,
              TaxCode: '',
              Title: 'Zoom Stefan Janoski Canvas RM SB Varsity Re',
            },
          ],
        }),
      ),
    ),
  putApiCatalogPvtProductProductId: oc
    .route({
      method: 'PUT',
      path: '/api/catalog/pvt/product/{productId}',
      tags: ['Product'],
      summary: 'Update Product',
      description: 'Updates an existing Product.',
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
        AdWordsRemarketingCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This is a legacy field. Do not take this information into consideration.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        BrandId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Brand ID associated with this product.'),
          v.metadata({ examples: [12121219] }),
        ),
        CategoryId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Category ID associated with this product.'),
          v.metadata({ examples: [2000090] }),
        ),
        DepartmentId: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description("Department ID according to the product's category."),
            v.metadata({ examples: [2000089] }),
          ),
        ),
        Description: v.optional(
          v.pipe(
            v.string(),
            v.description('Product description.'),
            v.metadata({
              examples: [
                "The Nike Zoom Stefan Janoski Men's Shoe is made with a premium leather upper for superior durability and a flexible midsole for all-day comfort. A tacky gum rubber outsole delivers outstanding traction.",
              ],
            }),
          ),
        ),
        DescriptionShort: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Short product description. This information can be displayed on both the product page and the shelf, using the following controls:\r\n Store Framework:  `$product.DescriptionShort`.\r\n Legacy CMS Portal: `<vtex.cmc:productDescriptionShort/>`.\r\n',
            ),
            v.metadata({
              examples: ['The Nike Zoom Stefan Janoski is made with a premium leather.'],
            }),
          ),
        ),
        IsActive: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Activate (`true`) or inactivate (`false`) product.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        IsVisible: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Shows (`true`) or hides (`false`) the product in search result and product pages, but the product can still be added to the shopping cart. Usually applicable for gifts.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        KeyWords: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Store Framework: Deprecated. \r\nLegacy CMS Portal: Keywords or synonyms related to the product, separated by comma (`,`). "Television", for example, can have a substitute word like "TV". This field is important to make your searches more comprehensive.\r\n',
            ),
            v.metadata({ examples: ['Zoom,Stefan,Janoski'] }),
          ),
        ),
        LinkId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Slug that will be used to build the product page URL. If it not informed, it will be generated according to the product's name replacing spaces and special characters by hyphens (`-`).",
            ),
            v.metadata({ examples: ['stefan-janoski-canvas-varsity-red'] }),
          ),
        ),
        LomadeeCampaignCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This is a legacy field. Do not take this information into consideration.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        MetaTagDescription: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Brief description of the product for SEO. It is recommended not to exceed 150 characters.',
            ),
            v.metadata({
              examples: [
                "The Nike Zoom Stefan Janoski Men's Shoe is made with a premium leather upper for superior durability and a flexible midsole for all-day comfort. A tacky gum rubber outsole delivers outstanding traction.",
              ],
            }),
          ),
        ),
        Name: v.pipe(
          v.string(),
          v.description("Product's name. Limited to 150 characters."),
          v.metadata({ examples: ['Zoom Stefan Janoski Canvas RM SB Varsity Red'] }),
        ),
        RefId: v.optional(
          v.pipe(
            v.string(),
            v.description('Product Reference Code.'),
            v.metadata({ examples: ['sr_1_90'] }),
          ),
        ),
        ReleaseDate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Used to assist in the ordering of the search result of the site. Using the `O=OrderByReleaseDateDESC` query string, you can pull this value and show the display order by release date. This attribute is also used as a condition for dynamic collections.',
            ),
            v.metadata({ examples: ['2019-01-01T00:00:00'] }),
          ),
        ),
        Score: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Value used to set the priority on the search result page.'),
            v.metadata({ examples: [1] }),
          ),
        ),
        ShowWithoutStock: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If `true`, activates the [Notify Me](https://help.vtex.com/en/tutorial/setting-up-the-notify-me-option--2VqVifQuf6Co2KG048Yu6e) option when the product is out of stock.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        SupplierId: v.optional(
          v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ deprecated: true })),
        ),
        TaxCode: v.optional(
          v.pipe(
            v.string(),
            v.description('Product tax code, used for tax calculation.'),
            v.metadata({ examples: ['12345'] }),
          ),
        ),
        Title: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
            ),
            v.metadata({ examples: ['Zoom Stefan Janoski Canvas RM SB Varsity Red'] }),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            AdWordsRemarketingCode: v.pipe(
              v.string(),
              v.description(
                'This is a legacy field. Do not take this information into consideration.',
              ),
              v.metadata({ deprecated: true }),
            ),
            BrandId: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Brand ID associated with this product.'),
            ),
            CategoryId: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Category ID associated with this product.'),
            ),
            DepartmentId: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description("Department ID according to the product's category."),
            ),
            Description: v.pipe(v.string(), v.description('Product description.')),
            DescriptionShort: v.pipe(
              v.string(),
              v.description(
                'Short product description. This information can be displayed on both the product page and the shelf, using the following controls:\r\n Store Framework:  `$product.DescriptionShort`.\r\n Legacy CMS Portal: `<vtex.cmc:productDescriptionShort/>`.\r\n',
              ),
            ),
            Id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Product’s unique numerical identifier.'),
            ),
            IsActive: v.pipe(
              v.boolean(),
              v.description('Activate (`true`) or inactivate (`false`) product.'),
            ),
            IsVisible: v.pipe(
              v.boolean(),
              v.description(
                'Shows (`true`) or hides (`false`) the product in search result and product pages, but the product can still be added to the shopping cart. Usually applicable for gifts.',
              ),
            ),
            KeyWords: v.pipe(
              v.string(),
              v.description(
                'Store Framework: Deprecated. \r\nLegacy CMS Portal:  Keywords or synonyms related to the product, separated by comma (`,`). "Television", for example, can have a substitute word like "TV". This field is important to make your searches more comprehensive.\r\n',
              ),
            ),
            LinkId: v.pipe(
              v.string(),
              v.description(
                "Slug that will be used to build the product page URL. If it not informed, it will be generated according to the product's name replacing spaces and special characters by hyphens (`-`).",
              ),
            ),
            LomadeeCampaignCode: v.pipe(
              v.string(),
              v.description(
                'This is a legacy field. Do not take this information into consideration.',
              ),
              v.metadata({ deprecated: true }),
            ),
            MetaTagDescription: v.pipe(
              v.string(),
              v.description(
                "Brief description of the product for SEO. It's recommended that you don't exceed 150 characters.",
              ),
            ),
            Name: v.pipe(v.string(), v.description("Product's name. Limited to 150 characters.")),
            RefId: v.pipe(v.string(), v.description('Product Reference Code.')),
            ReleaseDate: v.pipe(
              v.string(),
              v.description(
                'Used to assist in the ordering of the search result of the site. Using the `O=OrderByReleaseDateDESC` query string, you can pull this value and show the display order by release date. This attribute is also used as a condition for dynamic collections.',
              ),
            ),
            Score: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Value used to set the priority on the search result page.'),
            ),
            ShowWithoutStock: v.pipe(
              v.boolean(),
              v.description(
                'If `true`, activates the [Notify Me](https://help.vtex.com/en/tutorial/setting-up-the-notify-me-option--2VqVifQuf6Co2KG048Yu6e) option when the product is out of stock.',
              ),
            ),
            SupplierId: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.metadata({ deprecated: true }),
            ),
            TaxCode: v.pipe(
              v.string(),
              v.description('Product tax  code, used for tax calculation.'),
            ),
            Title: v.pipe(
              v.string(),
              v.description(
                "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
              ),
            ),
          }),
        ),
        v.metadata({
          examples: [
            {
              AdWordsRemarketingCode: '',
              BrandId: 12121219,
              CategoryId: 2000090,
              DepartmentId: 2000089,
              Description:
                "The Nike Zoom Stefan Janoski Men's Shoe is made with a premium leather upper for superior durability and a flexible midsole for all-day comfort. A tacky gum rubber outsole delivers outstanding traction.",
              DescriptionShort: 'The Nike Zoom Stefan Janoski is made with a premium leather.',
              Id: 42,
              IsActive: true,
              IsVisible: true,
              KeyWords: 'Zoom,Stefan,Janoski',
              LinkId: 'stefan-janoski-canvas-varsity-red',
              LomadeeCampaignCode: '',
              MetaTagDescription:
                "The Nike Zoom Stefan Janoski Men's Shoe is made with a premium leather upper for superior durability and a flexible midsole for all-day comfort. A tacky gum rubber outsole delivers outstanding traction.",
              Name: 'Zoom Stefan Janoski Canvas RM SB Varsity Red',
              RefId: 'sr_1_90',
              ReleaseDate: '2020-01-01T00:00:00',
              Score: 1,
              ShowWithoutStock: true,
              SupplierId: 1,
              TaxCode: '',
              Title: 'Zoom Stefan Janoski Canvas RM SB Varsity Re',
            },
          ],
        }),
      ),
    ),
  getApiCatalogPvtProductProductIdSalespolicy: oc
    .route({
      method: 'GET',
      path: '/api/catalog/pvt/product/{productId}/salespolicy',
      tags: ['Trade Policy'],
      summary: 'Get Trade Policies by Product ID',
      description:
        'Retrieves a list of Trade Policies associated to a Product based on the Product\'s ID. \r\n## Response body example\r\n\r\n```json\r\n[\r\n    {\r\n        "ProductId": 1,\r\n        "StoreId": 1\r\n    },\r\n    {\r\n        "ProductId": 1,\r\n        "StoreId": 2\r\n    },\r\n    {\r\n        "ProductId": 1,\r\n        "StoreId": 3\r\n    },\r\n    {\r\n        "ProductId": 1,\r\n        "StoreId": 4\r\n    }\r\n]\r\n```',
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
          v.partial(
            v.object({
              ProductId: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Product’s unique numerical identifier.'),
                v.metadata({ examples: [1] }),
              ),
              StoreId: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description("Trade policy's unique numerical identifier."),
                v.metadata({ examples: [1] }),
              ),
            }),
          ),
          v.description('Object containing the Product ID and the Trade Policy ID.'),
        ),
      ),
    ),
  postApiCatalogPvtProductProductIdSalespolicyTradepolicyId: oc
    .route({
      method: 'POST',
      path: '/api/catalog/pvt/product/{productId}/salespolicy/{tradepolicyId}',
      tags: ['Trade Policy'],
      summary: 'Associate Product with Trade Policy',
      description: 'Associates an existing Trade Policy with a Product.',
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
        tradepolicyId: v.pipe(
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
  deleteApiCatalogPvtProductProductIdSalespolicyTradepolicyId: oc
    .route({
      method: 'DELETE',
      path: '/api/catalog/pvt/product/{productId}/salespolicy/{tradepolicyId}',
      tags: ['Trade Policy'],
      summary: 'Remove Product from Trade Policy',
      description: 'Disassociates a Trade Policy of a Product.',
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
        tradepolicyId: v.pipe(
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
  getApiCatalogPvtProductProductIdSimilarcategory: oc
    .route({
      method: 'GET',
      path: '/api/catalog/pvt/product/{productId}/similarcategory/',
      tags: ['Similar Category'],
      summary: 'Get Similar Categories',
      description:
        'Retrieves Similar Categories from a Product.\r\n\r\n## Response body example\r\n\r\n```json\r\n[\r\n    {\r\n        "ProductId": 1,\r\n        "CategoryId": 1\r\n    },\r\n    {\r\n        "ProductId": 1,\r\n        "CategoryId": 20\r\n    }\r\n]\r\n```',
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
      v.pipe(
        v.array(
          v.pipe(
            v.partial(
              v.object({
                CategoryId: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Similar Category ID.'),
                  v.metadata({ examples: [20] }),
                ),
                ProductId: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Product ID.'),
                  v.metadata({ examples: [1] }),
                ),
              }),
            ),
            v.description('Object containing Product ID and Similar Category ID.'),
          ),
        ),
        v.description('Array of objects with similar category information.'),
      ),
    ),
  postApiCatalogPvtProductProductIdSimilarcategoryCategoryId: oc
    .route({
      method: 'POST',
      path: '/api/catalog/pvt/product/{productId}/similarcategory/{categoryId}',
      tags: ['Similar Category'],
      summary: 'Add Similar Category',
      description:
        'Adds a Similar Category to a Product.\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "ProductId": 1,\r\n    "StoreId": 1\r\n}\r\n```',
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
        categoryId: v.pipe(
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
      v.pipe(
        v.partial(
          v.object({
            ProductId: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Product ID.'),
              v.metadata({ examples: [1] }),
            ),
            StoreId: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Trade Policy ID.'),
              v.metadata({ examples: [1] }),
            ),
          }),
        ),
        v.description('Object containing information related to the similar category.'),
      ),
    ),
  deleteApiCatalogPvtProductProductIdSimilarcategoryCategoryId: oc
    .route({
      method: 'DELETE',
      path: '/api/catalog/pvt/product/{productId}/similarcategory/{categoryId}',
      tags: ['Similar Category'],
      summary: 'Delete Similar Category',
      description: 'Deletes a Similar Category from a Product.',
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
        categoryId: v.pipe(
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
  getApiCatalogPvtProductProductIdSpecification: oc
    .route({
      method: 'GET',
      path: '/api/catalog/pvt/product/{productId}/specification',
      tags: ['Product Specification'],
      summary: 'Get Product Specification and its information by Product ID',
      description:
        'Retrieves information of all specifications of a product by the product\'s ID.\r\n\r\n ### Response body example\r\n\r\n```json\r\n[\r\n    {\r\n        "Id": 227,\r\n        "ProductId": 1,\r\n        "FieldId": 33,\r\n        "FieldValueId": 135,\r\n        "Text": "ValueA"\r\n    },\r\n    {\r\n        "Id": 228,\r\n        "ProductId": 1,\r\n        "FieldId": 34,\r\n        "FieldValueId": 1,\r\n        "Text": "Giant"\r\n    }\r\n]\r\n```',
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
      v.pipe(
        v.array(
          v.pipe(
            v.partial(
              v.object({
                FieldId: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Specification ID.'),
                ),
                FieldValueId: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Current specification value ID.'),
                ),
                Id: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'ID of the association of the specification and the product. This ID is used to update or delete the specification.',
                  ),
                ),
                ProductId: v.pipe(v.pipe(v.number(), v.integer()), v.description('Product ID.')),
                Text: v.pipe(v.string(), v.description('Current specification value text.')),
              }),
            ),
            v.description('Object with the product specification information.'),
          ),
        ),
        v.metadata({
          examples: [
            [
              { FieldId: 33, FieldValueId: 135, Id: 227, ProductId: 1, Text: 'ValueA' },
              { FieldId: 34, FieldValueId: 1, Id: 228, ProductId: 1, Text: 'Giant' },
            ],
          ],
        }),
      ),
    ),
  postApiCatalogPvtProductProductIdSpecification: oc
    .route({
      method: 'POST',
      path: '/api/catalog/pvt/product/{productId}/specification',
      tags: ['Product Specification'],
      summary: 'Associate Product Specification',
      description:
        'Associates a previously defined Specification to a Product.\r\n\r\n### Request body example\r\n\r\n```json\r\n{\r\n    "FieldId": 19,\r\n    "FieldValueId": 1,\r\n    "Text": "test"\r\n}\r\n```\r\n\r\n### Response body example\r\n\r\n```json\r\n{\r\n    "Id": 41,\r\n    "FieldId": 19,\r\n    "FieldValueId": 1,\r\n    "Text": "test"\r\n}\r\n```',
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
        FieldId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Specification ID.'),
          v.metadata({ examples: [19] }),
        ),
        FieldValueId: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Specification Value ID. Mandatory for `FieldTypeId` `5`, `6` and `7`. Must not be used for any other field types',
            ),
            v.metadata({ examples: [12] }),
          ),
        ),
        Text: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Value of specification. Only for `FieldTypeId` different from `5`, `6` and `7`.',
            ),
            v.metadata({ examples: ['Metal'] }),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            FieldId: v.pipe(v.pipe(v.number(), v.integer()), v.description('Specification ID.')),
            FieldValueId: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Specification Value ID. Mandatory for `FieldTypeId` `5`, `6` and `7`. Must not be used for any other field types',
              ),
            ),
            Id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'ID of the association of the specification and the product. This ID is used to update or delete the specification.',
              ),
            ),
            ProductId: v.pipe(v.pipe(v.number(), v.integer()), v.description('Product ID.')),
            Text: v.pipe(
              v.string(),
              v.description(
                'Value of specification. Only for `FieldTypeId` different from `5`, `6` and `7`.',
              ),
            ),
          }),
        ),
        v.metadata({ examples: [{ FieldId: 19, FieldValueId: 1, Id: 41, Text: 'test' }] }),
      ),
    ),
  deleteApiCatalogPvtProductProductIdSpecification: oc
    .route({
      method: 'DELETE',
      path: '/api/catalog/pvt/product/{productId}/specification',
      tags: ['Product Specification'],
      summary: 'Delete all Product Specifications by Product ID',
      description: 'Deletes all Product Specifications given a specific Product ID.',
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
  deleteApiCatalogPvtProductProductIdSpecificationSpecificationId: oc
    .route({
      method: 'DELETE',
      path: '/api/catalog/pvt/product/{productId}/specification/{specificationId}',
      tags: ['Product Specification'],
      summary: 'Delete a specific Product Specification',
      description:
        'Deletes a specific Product Specification given a Product ID and a Specification ID.',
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
        specificationId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [7] }),
        ),
      }),
    ),
  putApiCatalogPvtProductProductIdSpecificationvalue: oc
    .route({
      method: 'PUT',
      path: '/api/catalog/pvt/product/{productId}/specificationvalue',
      tags: ['Product Specification'],
      summary: 'Associate product specification using specification name and group name',
      description:
        'Associates a specification to a product using specification name and group name. Automatically creates the informed group, specification and values if they had not been created before.\r\n\r\n ## Request body example\r\n\r\n```json\r\n{\r\n    "FieldName": "Material",\r\n    "GroupName": "Additional Information",\r\n    "RootLevelSpecification": false,\r\n    "FieldValues": [\r\n        "Cotton",\r\n       "Polyester"\r\n        ]\r\n}\r\n```\r\n \r\n \r\n## Response body example\r\n\r\n```json\r\n[\r\n    {\r\n        "Id": 53,\r\n        "ProductId": 3,\r\n        "FieldId": 21,\r\n        "FieldValueId": 60,\r\n        "Text": "Cotton"\r\n    },\r\n    {\r\n        "Id": 54,\r\n        "ProductId": 3,\r\n        "FieldId": 21,\r\n        "FieldValueId": 61,\r\n        "Text": "Polyester"\r\n    }\r\n]\r\n```\r\n',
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
        FieldName: v.pipe(
          v.string(),
          v.description('Specification name.'),
          v.metadata({ examples: ['Material'] }),
        ),
        FieldValues: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.description('Specification value.'),
              v.metadata({ examples: ['Cotton'] }),
            ),
          ),
          v.description('Array of specification values.'),
          v.metadata({ examples: [['Cotton', 'Polyester']] }),
        ),
        GroupName: v.pipe(
          v.string(),
          v.description('Group name.'),
          v.metadata({ examples: ['Composition'] }),
        ),
        RootLevelSpecification: v.pipe(
          v.boolean(),
          v.description('Root level specification.'),
          v.metadata({ examples: [true] }),
        ),
      }),
    )
    .output(
      v.pipe(
        v.array(
          v.pipe(
            v.partial(
              v.object({
                FieldId: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Specification ID.'),
                ),
                FieldValueId: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Current specification value ID.'),
                ),
                Id: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('ID of the association of the Product and the specification.'),
                ),
                ProductId: v.pipe(v.pipe(v.number(), v.integer()), v.description('Product ID.')),
                Text: v.pipe(v.string(), v.description('Current specification value text.')),
              }),
            ),
            v.description('Object with information of the specification.'),
          ),
        ),
        v.description('Array with information of all product specifications.'),
        v.metadata({
          examples: [[{ FieldId: 85, FieldValueId: 193, Id: 239, ProductId: 1, Text: 'Value123' }]],
        }),
      ),
    ),
  postApiCatalogPvtSkuattachment: oc
    .route({
      method: 'POST',
      path: '/api/catalog/pvt/skuattachment',
      tags: ['SKU Attachment'],
      summary: 'Associate SKU Attachment',
      description:
        'Associates an existing SKU to an existing Attachment. \r\n## Request body example\r\n\r\n```json\r\n{\r\n    "AttachmentId": 1,\r\n    "SkuId": 7\r\n}\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 31,\r\n    "AttachmentId": 1,\r\n    "SkuId": 7\r\n}\r\n```',
    })
    .input(
      v.object({
        AttachmentId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Attachment ID.'),
          v.metadata({ examples: [1] }),
        ),
        SkuId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Unique identifier of an SKU.'),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            AttachmentId: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Attachment ID.'),
              v.metadata({ examples: [1] }),
            ),
            Id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description("Identifier of the SKU's association to the attachment."),
              v.metadata({ examples: [31] }),
            ),
            SkuId: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Unique identifier of the SKU.'),
              v.metadata({ examples: [7] }),
            ),
          }),
        ),
        v.description(
          'Object containing information about the association between the SKU and the attachment.',
        ),
      ),
    ),
  deleteApiCatalogPvtSkuattachment: oc
    .route({
      method: 'DELETE',
      path: '/api/catalog/pvt/skuattachment',
      tags: ['SKU Attachment'],
      summary: 'Dissociate attachments and SKUs',
      description: 'Dissociates attachments and SKUs based on an SKU ID or an attachment ID.',
    })
    .input(
      v.object({
        skuId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        attachmentId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
      }),
    ),
  deleteApiCatalogPvtSkuattachmentSkuAttachmentAssociationId: oc
    .route({
      method: 'DELETE',
      path: '/api/catalog/pvt/skuattachment/{skuAttachmentAssociationId}',
      tags: ['SKU Attachment'],
      summary: 'Delete SKU Attachment by Attachment Association ID',
      description: 'Deletes the association of an SKU to an Attachment.',
    })
    .input(
      v.object({
        skuAttachmentAssociationId: v.pipe(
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
  postApiCatalogPvtSkucomplement: oc
    .route({
      method: 'POST',
      path: '/api/catalog/pvt/skucomplement',
      tags: ['SKU Complement'],
      summary: 'Create SKU Complement',
      description:
        'Creates a new SKU Complement on a Parent SKU. \r\n\r\n## Request body example\r\n\r\n```json\r\n{\r\n    "SkuId": 2,\r\n    "ParentSkuId": 1,\r\n    "ComplementTypeId": 2\r\n}\r\n```\r\n \r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 62,\r\n    "SkuId": 2,\r\n    "ParentSkuId": 1,\r\n    "ComplementTypeId": 2\r\n}\r\n```',
    })
    .input(
      v.pipe(
        v.object({
          ComplementTypeId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Complement Type ID. This represents the type of the complement. The possible values are: `1` for Accessory; `2` for Suggestion; `3` for Similar Product; `5` for Show Together.',
            ),
            v.metadata({ examples: [1] }),
          ),
          ParentSkuId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('ID of the Parent SKU, where the Complement is inserted.'),
            v.metadata({ examples: [1] }),
          ),
          SkuId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'ID of the SKU which will be inserted as a Complement in the Parent SKU.',
            ),
            v.metadata({ examples: [1] }),
          ),
        }),
        v.metadata({ examples: [{ ComplementTypeId: 2, ParentSkuId: 1, SkuId: 2 }] }),
      ),
    )
    .output(SkuComplementSchema),
  getApiCatalogPvtSkucomplementSkuComplementId: oc
    .route({
      method: 'GET',
      path: '/api/catalog/pvt/skucomplement/{skuComplementId}',
      tags: ['SKU Complement'],
      summary: 'Get SKU Complement by SKU Complement ID',
      description:
        'Retrieves an existing SKU Complement by its SKU Complement ID. \r\n \r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 62,\r\n    "SkuId": 2,\r\n    "ParentSkuId": 1,\r\n    "ComplementTypeId": 2\r\n}\r\n```',
    })
    .input(
      v.object({
        skuComplementId: v.pipe(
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
    .output(SkuComplementSchema),
  deleteApiCatalogPvtSkucomplementSkuComplementId: oc
    .route({
      method: 'DELETE',
      path: '/api/catalog/pvt/skucomplement/{skuComplementId}',
      tags: ['SKU Complement'],
      summary: 'Delete SKU Complement by SKU Complement ID',
      description: 'Deletes a previously existing SKU Complement by SKU Complement ID.',
    })
    .input(
      v.object({
        skuComplementId: v.pipe(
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
  postApiCatalogPvtSkuservice: oc
    .route({
      method: 'POST',
      path: '/api/catalog/pvt/skuservice',
      tags: ['SKU Service'],
      summary: 'Associate SKU Service',
      description: 'Associates an SKU Service to an SKU.',
    })
    .input(
      v.object({
        IsActive: v.pipe(
          v.boolean(),
          v.description('Defines if the SKU Service is active or not.'),
          v.metadata({ examples: [true] }),
        ),
        Name: v.pipe(
          v.string(),
          v.description('SKU Service Name. Maximum of 50 characters.'),
          v.metadata({ examples: ['Engraving'] }),
        ),
        SkuId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('SKU ID.'),
          v.metadata({ examples: [1] }),
        ),
        SkuServiceTypeId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('SKU Service Type ID.'),
          v.metadata({ examples: [1] }),
        ),
        SkuServiceValueId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('SKU Service Value ID.'),
          v.metadata({ examples: [1] }),
        ),
        Text: v.pipe(
          v.string(),
          v.description('Internal description of the SKU Service. Maximum of 100 characters.'),
          v.metadata({ examples: ['Name engraving additional service.'] }),
        ),
      }),
    )
    .output(SKUServiceSchema),
  getApiCatalogPvtSkuserviceSkuServiceId: oc
    .route({
      method: 'GET',
      path: '/api/catalog/pvt/skuservice/{skuServiceId}',
      tags: ['SKU Service'],
      summary: 'Get SKU Service',
      description:
        'Retrieves an SKU Service. \r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 1,\r\n    "SkuServiceTypeId": 1,\r\n    "SkuServiceValueId": 1,\r\n    "SkuId": 1,\r\n    "Name": "name",\r\n    "Text": "text",\r\n    "IsActive": false\r\n}\r\n```',
    })
    .input(
      v.object({
        skuServiceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [5] }),
        ),
      }),
    )
    .output(SKUServiceSchema),
  putApiCatalogPvtSkuserviceSkuServiceId: oc
    .route({
      method: 'PUT',
      path: '/api/catalog/pvt/skuservice/{skuServiceId}',
      tags: ['SKU Service'],
      summary: 'Update SKU Service',
      description:
        'Updates an SKU Service. \r\n## Request body example\r\n\r\n```json\r\n{\r\n    "Name": "name",\r\n    "Text": "text",\r\n    "IsActive": false\r\n}\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 1,\r\n    "SkuServiceTypeId": 1,\r\n    "SkuServiceValueId": 1,\r\n    "SkuId": 1,\r\n    "Name": "name",\r\n    "Text": "text",\r\n    "IsActive": false\r\n}\r\n```',
    })
    .input(
      v.object({
        skuServiceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [5] }),
        ),
        IsActive: v.pipe(
          v.boolean(),
          v.description('Defines if the SKU Service is active or not.'),
          v.metadata({ examples: [true] }),
        ),
        Name: v.pipe(
          v.string(),
          v.description('SKU Service Name. Maximum of 50 characters.'),
          v.metadata({ examples: ['Test name'] }),
        ),
        SkuId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('SKU ID.'),
          v.metadata({ examples: [1] }),
        ),
        SkuServiceTypeId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('SKU Service Type ID.'),
          v.metadata({ examples: [2] }),
        ),
        SkuServiceValueId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('SKU Service Value ID.'),
          v.metadata({ examples: [1] }),
        ),
        Text: v.pipe(
          v.string(),
          v.description('Internal description for the SKU Service. Maximum of 100 characters.'),
          v.metadata({ examples: ['Text'] }),
        ),
      }),
    )
    .output(SKUServiceSchema),
  deleteApiCatalogPvtSkuserviceSkuServiceId: oc
    .route({
      method: 'DELETE',
      path: '/api/catalog/pvt/skuservice/{skuServiceId}',
      tags: ['SKU Service'],
      summary: 'Dissociate SKU Service',
      description: 'Dissociates an SKU Service from an SKU.',
    })
    .input(
      v.object({
        skuServiceId: v.pipe(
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
  postApiCatalogPvtSkuservicetype: oc
    .route({
      method: 'POST',
      path: '/api/catalog/pvt/skuservicetype',
      tags: ['SKU Service Type'],
      summary: 'Create SKU Service Type',
      description:
        'Creates a new SKU Service Type. \r\n## Request body example\r\n\r\n```json\r\n{\r\n    "Name": "Test API Sku Services",\r\n    "IsActive": true,\r\n    "ShowOnProductFront": true,\r\n    "ShowOnCartFront": true,\r\n    "ShowOnAttachmentFront": true,\r\n    "ShowOnFileUpload": true,\r\n    "IsGiftCard": true,\r\n    "IsRequired": true\r\n}\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 2,\r\n    "Name": "Teste API Sku Services",\r\n    "IsActive": true,\r\n    "ShowOnProductFront": true,\r\n    "ShowOnCartFront": true,\r\n    "ShowOnAttachmentFront": true,\r\n    "ShowOnFileUpload": true,\r\n    "IsGiftCard": true,\r\n    "IsRequired": true\r\n}\r\n```',
    })
    .input(SKUServiceTypeRequestSchema)
    .output(SKUServiceTypeResponseSchema),
  getApiCatalogPvtSkuservicetypeSkuServiceTypeId: oc
    .route({
      method: 'GET',
      path: '/api/catalog/pvt/skuservicetype/{skuServiceTypeId}',
      tags: ['SKU Service Type'],
      summary: 'Get SKU Service Type',
      description:
        'Retrieves information about an existing SKU Service Type. \r\n## Response body example:\r\n\r\n```json\r\n{\r\n    "Id": 2,\r\n    "Name": "Test API SKU Services",\r\n    "IsActive": true,\r\n    "ShowOnProductFront": true,\r\n    "ShowOnCartFront": true,\r\n    "ShowOnAttachmentFront": true,\r\n    "ShowOnFileUpload": true,\r\n    "IsGiftCard": true,\r\n    "IsRequired": true\r\n}\r\n```',
    })
    .input(
      v.object({
        skuServiceTypeId: v.pipe(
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
    .output(SKUServiceTypeResponseSchema),
  putApiCatalogPvtSkuservicetypeSkuServiceTypeId: oc
    .route({
      method: 'PUT',
      path: '/api/catalog/pvt/skuservicetype/{skuServiceTypeId}',
      tags: ['SKU Service Type'],
      summary: 'Update SKU Service Type',
      description:
        'Updates an existing SKU Service Type.  \r\n## Request body example\r\n\r\n```json\r\n{\r\n    "Name": "Test API Sku Services",\r\n    "IsActive": true,\r\n    "ShowOnProductFront": true,\r\n    "ShowOnCartFront": true,\r\n    "ShowOnAttachmentFront": true,\r\n    "ShowOnFileUpload": true,\r\n    "IsGiftCard": true,\r\n    "IsRequired": true\r\n}\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 2,\r\n    "Name": "Teste API Sku Services",\r\n    "IsActive": true,\r\n    "ShowOnProductFront": true,\r\n    "ShowOnCartFront": true,\r\n    "ShowOnAttachmentFront": true,\r\n    "ShowOnFileUpload": true,\r\n    "IsGiftCard": true,\r\n    "IsRequired": true\r\n}\r\n```',
    })
    .input(
      v.object({
        skuServiceTypeId: v.pipe(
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
        IsActive: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Defines if the SKU Service Type is active or not.'),
        ),
        IsGiftCard: v.pipe(
          v.boolean(),
          v.description('Defines if the SKU Service Type is displayed as a Gift Card.'),
          v.metadata({ examples: [false] }),
        ),
        IsRequired: v.pipe(
          v.boolean(),
          v.description('Defines if the SKU Service type is mandatory.'),
          v.metadata({ examples: [false] }),
        ),
        Name: v.pipe(
          v.optional(v.string(), 'Test API Sku Services'),
          v.description('SKU Service Type Name. Maximum of 100 characters.'),
        ),
        ShowOnAttachmentFront: v.pipe(
          v.boolean(),
          v.description('Defines if the SKU Service Type has an attachment.'),
          v.metadata({ examples: [false] }),
        ),
        ShowOnCartFront: v.pipe(
          v.boolean(),
          v.description('Defines if the SKU Service Type is displayed on the cart screen.'),
          v.metadata({ examples: [false] }),
        ),
        ShowOnFileUpload: v.pipe(
          v.boolean(),
          v.description(
            'Defines if the SKU Service Type can be associated with an attachment or not.',
          ),
          v.metadata({ examples: [false] }),
        ),
        ShowOnProductFront: v.pipe(
          v.boolean(),
          v.description('Deprecated'),
          v.metadata({ examples: [false], deprecated: true }),
        ),
      }),
    )
    .output(SKUServiceTypeResponseSchema),
  deleteApiCatalogPvtSkuservicetypeSkuServiceTypeId: oc
    .route({
      method: 'DELETE',
      path: '/api/catalog/pvt/skuservicetype/{skuServiceTypeId}',
      tags: ['SKU Service Type'],
      summary: 'Delete SKU Service Type',
      description: 'Deletes an existing SKU Service Type.',
    })
    .input(
      v.object({
        skuServiceTypeId: v.pipe(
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
  postApiCatalogPvtSkuservicetypeattachment: oc
    .route({
      method: 'POST',
      path: '/api/catalog/pvt/skuservicetypeattachment',
      tags: ['SKU Service Attachment'],
      summary: 'Associate SKU Service Attachment',
      description:
        'Associates an Attachment for an existing SKU Service Type. \r\n## Request body example\r\n\r\n```json\r\n{\r\n    "AttachmentId": 1,\r\n    "SkuServiceTypeId": 1\r\n}\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 1,\r\n    "AttachmentId": 1,\r\n    "SkuServiceTypeId": 1\r\n}\r\n```',
    })
    .input(
      v.object({
        AttachmentId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Attachment ID.'),
          v.metadata({ examples: [1] }),
        ),
        SkuServiceTypeId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('An explanation about the purpose of this instance.'),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          AttachmentId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Attachment ID.'),
            v.metadata({ examples: [1] }),
          ),
          Id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('SKU Service Type Attachment association ID.'),
            v.metadata({ examples: [1] }),
          ),
          SkuServiceTypeId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('SKU Service Type ID.'),
            v.metadata({ examples: [1] }),
          ),
        }),
      ),
    ),
  deleteApiCatalogPvtSkuservicetypeattachment: oc
    .route({
      method: 'DELETE',
      path: '/api/catalog/pvt/skuservicetypeattachment',
      tags: ['SKU Service Attachment'],
      summary: 'Dissociate Attachment by Attachment ID or SKU Service Type ID',
      description:
        'Dissociates an Attachment by its Attachment ID or SKU Service Type ID from an SKU Service Type.',
    })
    .input(
      v.object({
        attachmentId: v.optional(
          v.pipe(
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
        ),
        skuServiceTypeId: v.optional(
          v.pipe(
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
        ),
      }),
    ),
  deleteApiCatalogPvtSkuservicetypeattachmentSkuServiceTypeAttachmentId: oc
    .route({
      method: 'DELETE',
      path: '/api/catalog/pvt/skuservicetypeattachment/{skuServiceTypeAttachmentId}',
      tags: ['SKU Service Attachment'],
      summary: 'Dissociate Attachment from SKU Service Type',
      description: 'Dissociates an Attachment from an SKU Service Type',
    })
    .input(
      v.object({
        skuServiceTypeAttachmentId: v.pipe(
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
  postApiCatalogPvtSkuservicevalue: oc
    .route({
      method: 'POST',
      path: '/api/catalog/pvt/skuservicevalue',
      tags: ['SKU Service Value'],
      summary: 'Create SKU Service Value',
      description:
        'Creates an SKU Service Value for an existing SKU Service Type. \r\n## Request body example\r\n\r\n```json\r\n{\r\n    "SkuServiceTypeId": 2,\r\n    "Name": "Test ServiceValue API",\r\n    "Value": 10.5,\r\n    "Cost": 10.5\r\n}\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 2,\r\n    "SkuServiceTypeId": 2,\r\n    "Name": "Test ServiceValue API",\r\n    "Value": 10.5,\r\n    "Cost": 10.5\r\n}\r\n```',
    })
    .input(SKUServiceValueRequestSchema)
    .output(SKUServiceValueResponseSchema),
  getApiCatalogPvtSkuservicevalueSkuServiceValueId: oc
    .route({
      method: 'GET',
      path: '/api/catalog/pvt/skuservicevalue/{skuServiceValueId}',
      tags: ['SKU Service Value'],
      summary: 'Get SKU Service Value',
      description:
        'Retrieves an existing SKU Service Value. \r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 2,\r\n    "SkuServiceTypeId": 2,\r\n    "Name": "Test ServiceValue API",\r\n    "Value": 10.5,\r\n    "Cost": 10.5\r\n}\r\n```',
    })
    .input(
      v.object({
        skuServiceValueId: v.pipe(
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
    .output(SKUServiceValueResponseSchema),
  putApiCatalogPvtSkuservicevalueSkuServiceValueId: oc
    .route({
      method: 'PUT',
      path: '/api/catalog/pvt/skuservicevalue/{skuServiceValueId}',
      tags: ['SKU Service Value'],
      summary: 'Update SKU Service Value',
      description:
        'Updates an existing SKU Service Value. \r\n## Request body example\r\n\r\n```json\r\n{\r\n    "SkuServiceTypeId": 2,\r\n    "Name": "Test ServiceValue API",\r\n    "Value": 10.5,\r\n    "Cost": 10.5\r\n}\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 2,\r\n    "SkuServiceTypeId": 2,\r\n    "Name": "Test ServiceValue API",\r\n    "Value": 10.5,\r\n    "Cost": 10.5\r\n}\r\n```',
    })
    .input(
      v.object({
        skuServiceValueId: v.pipe(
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
        Cost: v.pipe(
          v.number(),
          v.description('SKU Service Value cost.'),
          v.metadata({ examples: [10.5] }),
        ),
        Name: v.pipe(
          v.string(),
          v.description('SKU Service Value name. Maximum of 100 characters.'),
          v.metadata({ examples: ['Test ServiceValue API'] }),
        ),
        SkuServiceTypeId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('SKU Service Type ID.'),
          v.metadata({ examples: [2] }),
        ),
        Value: v.pipe(
          v.number(),
          v.description('SKU Service Value value.'),
          v.metadata({ examples: [10.5] }),
        ),
      }),
    )
    .output(SKUServiceValueResponseSchema),
  deleteApiCatalogPvtSkuservicevalueSkuServiceValueId: oc
    .route({
      method: 'DELETE',
      path: '/api/catalog/pvt/skuservicevalue/{skuServiceValueId}',
      tags: ['SKU Service Value'],
      summary: 'Delete SKU Service Value',
      description: 'Deletes an existing SKU Service Value.',
    })
    .input(
      v.object({
        skuServiceValueId: v.pipe(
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
  postApiCatalogPvtSpecification: oc
    .route({
      method: 'POST',
      path: '/api/catalog/pvt/specification',
      tags: ['Specification'],
      summary: 'Create Specification',
      description:
        'Creates a new Product or SKU Specification. \r\n## Request body example\r\n\r\n```json\r\n{\r\n    "FieldTypeId": 1,\r\n    "CategoryId": 4,\r\n    "FieldGroupId": 20,\r\n    "Name": "Material",\r\n    "Description": "Composition of the product.",\r\n    "Position": 1,\r\n    "IsFilter": true,\r\n    "IsRequired": true,\r\n    "IsOnProductDetails": false,\r\n    "IsStockKeepingUnit": false,\r\n    "IsActive": true,\r\n    "IsTopMenuLinkActive": false,\r\n    "IsSideMenuLinkActive": true,\r\n    "DefaultValue": "Cotton"\r\n}\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 88,\r\n    "FieldTypeId": 1,\r\n    "CategoryId": 4,\r\n    "FieldGroupId": 20,\r\n    "Name": "Material",\r\n    "Description": "Composition of the product.",\r\n    "Position": 1,\r\n    "IsFilter": true,\r\n    "IsRequired": true,\r\n    "IsOnProductDetails": false,\r\n    "IsStockKeepingUnit": false,\r\n    "IsWizard": false,\r\n    "IsActive": true,\r\n    "IsTopMenuLinkActive": false,\r\n    "IsSideMenuLinkActive": true,\r\n    "DefaultValue": "Cotton"\r\n}\r\n```\r\n',
    })
    .input(
      v.object({
        CategoryId: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Category ID associated with this specification.'),
            v.metadata({ examples: [1] }),
          ),
        ),
        DefaultValue: v.optional(
          v.pipe(
            v.string(),
            v.description('Specification default value.'),
            v.metadata({ examples: ['Cotton'] }),
          ),
        ),
        Description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['Composition of the product.'], deprecated: true }),
          ),
        ),
        FieldGroupId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('ID of the group of specifications that contains the new specification.'),
          v.metadata({ examples: [22] }),
        ),
        FieldTypeId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Field Type ID can be `1 - Text`, `2 - Multi-Line Text`, `4 - Number`, `5 - Combo`, `6 - Radio`, `7 - Checkbox`, `8 - Indexed Text`, `9 - Indexed Multi-Line Text`.',
          ),
          v.metadata({ examples: [1] }),
        ),
        IsActive: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Enable (`true`) or disable (`false`) specification.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        IsFilter: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Store Framework - Deprecated.\r\nLegacy CMS Portal - To allow the specification to be used as a facet (filter) on the search navigation bar.\r\n',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        IsOnProductDetails: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Store Framework - Deprecated.\r\nLegacy CMS Portal -If specification is visible on the product page.\r\n',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        IsRequired: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Makes the specification mandatory (`true`) or optional (`false`).'),
            v.metadata({ examples: [false] }),
          ),
        ),
        IsSideMenuLinkActive: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification field clickable in the search navigation bar.\r\n',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        IsStockKeepingUnit: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If `true`, it will be added as a SKU specification. If `false`, it will be added as a product specification field.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        IsTopMenuLinkActive: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification visible in the store's upper menu.\r\n",
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        IsWizard: v.optional(v.pipe(v.nullable(v.boolean()), v.metadata({ deprecated: true }))),
        Name: v.pipe(
          v.string(),
          v.description('Specification name.'),
          v.metadata({ examples: ['Material'] }),
        ),
        Position: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Store Framework - Deprecated.\r\nLegacy CMS Portal - This position number is used in ordering the specifications both in the navigation menu and in the specification listing on the product page.\r\n',
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          CategoryId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Category ID associated with this specification.'),
          ),
          DefaultValue: v.pipe(v.string(), v.description('Specification default value.')),
          Description: v.pipe(v.nullable(v.string()), v.metadata({ deprecated: true })),
          FieldGroupId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('ID of the group of specifications that contains the new specification.'),
          ),
          FieldTypeId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Field Type ID can be `1 - Text`, `2 - Multi-Line Text`, `4 - Number`, `5 - Combo`, `6 - Radio`, `7 - Checkbox`, `8 - Indexed Text`, `9 - Indexed Multi-Line Text`.',
            ),
          ),
          Id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Specification ID.')),
          IsActive: v.pipe(
            v.boolean(),
            v.description('Enable (`true`) or disable (`false`) specification.'),
          ),
          IsFilter: v.pipe(
            v.boolean(),
            v.description(
              'Store Framework - Deprecated.\r\nLegacy CMS Portal - To allow the specification to be used as a facet (filter) on the search navigation bar.\r\n',
            ),
          ),
          IsOnProductDetails: v.pipe(
            v.boolean(),
            v.description(
              'Store Framework - Deprecated.\r\nLegacy CMS Portal -If specification is visible on the product page.\r\n',
            ),
          ),
          IsRequired: v.pipe(
            v.boolean(),
            v.description('Makes the specification mandatory (`true`) or optional (`false`).'),
          ),
          IsSideMenuLinkActive: v.pipe(
            v.boolean(),
            v.description(
              'Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification field clickable in the search navigation bar.\r\n',
            ),
          ),
          IsStockKeepingUnit: v.pipe(
            v.boolean(),
            v.description(
              'If `true`, it will be added as a SKU specification. If `false`, it will be added as a product specification field.',
            ),
          ),
          IsTopMenuLinkActive: v.pipe(
            v.boolean(),
            v.description(
              "Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification visible in the store's upper menu.\r\n",
            ),
          ),
          IsWizard: v.pipe(v.nullable(v.boolean()), v.metadata({ deprecated: true })),
          Name: v.pipe(v.string(), v.description('Specification name.')),
          Position: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Store Framework - Deprecated.\r\nLegacy CMS Portal - This position number is used in ordering the specifications both in the navigation menu and in the specification listing on the product page.\r\n',
            ),
          ),
        }),
      ),
    ),
  getApiCatalogPvtSpecificationNonstructured: oc
    .route({
      method: 'GET',
      path: '/api/catalog/pvt/specification/nonstructured',
      tags: ['Non Structured Specification'],
      summary: 'Get Non Structured Specification by SKU ID',
      description:
        'Gets general information about unmapped Specifications of a Seller\'s SKU in a Marketplace by SKU ID. \r\n## Response body example\r\n\r\n```json\r\n[\r\n{\r\n    "Id": 1010,\r\n    "SkuId": 310119072,\r\n    "SpecificationName": "size",\r\n    "SpecificationValue": "Small"\r\n}\r\n]\r\n```',
    })
    .input(
      v.object({
        skuId: v.pipe(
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
        v.partial(
          v.object({
            Id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Non Structured Specification’s unique numerical identifier.'),
              v.metadata({ examples: [1010] }),
            ),
            SkuId: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description("SKU's unique numerical identifier."),
              v.metadata({ examples: [310119072] }),
            ),
            SpecificationName: v.pipe(
              v.string(),
              v.description('Name of the Non Structured Specification.'),
              v.metadata({ examples: ['size'] }),
            ),
            SpecificationValue: v.pipe(
              v.string(),
              v.description('Value of the Non Structured Specification.'),
              v.metadata({ examples: ['Small'] }),
            ),
          }),
        ),
      ),
    ),
  deleteApiCatalogPvtSpecificationNonstructured: oc
    .route({
      method: 'DELETE',
      path: '/api/catalog/pvt/specification/nonstructured',
      tags: ['Non Structured Specification'],
      summary: 'Delete Non Structured Specification by SKU ID',
      description: "Deletes unmapped Specifications of a Seller'S SKU in a Marketplace by SKU ID.",
    })
    .input(
      v.object({
        skuId: v.pipe(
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
  getApiCatalogPvtSpecificationNonstructuredId: oc
    .route({
      method: 'GET',
      path: '/api/catalog/pvt/specification/nonstructured/{Id}',
      tags: ['Non Structured Specification'],
      summary: 'Get Non Structured Specification by ID',
      description:
        'Retrieves general information about unmapped Specifications of a Seller\'s SKU in a Marketplace. \r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 1010,\r\n    "SkuId": 310119072,\r\n    "SpecificationName": "size",\r\n    "SpecificationValue": "Small"\r\n}\r\n```',
    })
    .input(
      v.object({
        Id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1010] }),
        ),
      }),
    )
    .output(
      v.array(
        v.partial(
          v.object({
            Id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Non Structured Specification’s unique numerical identifier.'),
              v.metadata({ examples: [1010] }),
            ),
            SkuId: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description("SKU's unique numerical identifier."),
              v.metadata({ examples: [310119072] }),
            ),
            SpecificationName: v.pipe(
              v.string(),
              v.description('Name of the Non Structured Specification.'),
              v.metadata({ examples: ['size'] }),
            ),
            SpecificationValue: v.pipe(
              v.string(),
              v.description('Value of the Non Structured Specification.'),
              v.metadata({ examples: ['Small'] }),
            ),
          }),
        ),
      ),
    ),
  deleteApiCatalogPvtSpecificationNonstructuredId: oc
    .route({
      method: 'DELETE',
      path: '/api/catalog/pvt/specification/nonstructured/{Id}',
      tags: ['Non Structured Specification'],
      summary: 'Delete Non Structured Specification',
      description:
        "Deletes unmapped Specifications of a Seller'S SKU in a Marketplace by its unique ID.",
    })
    .input(
      v.object({
        Id: v.pipe(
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
  getApiCatalogPvtSpecificationSpecificationId: oc
    .route({
      method: 'GET',
      path: '/api/catalog/pvt/specification/{specificationId}',
      tags: ['Specification'],
      summary: 'Get Specification',
      description:
        'Retrieves information of a Product or SKU Specification. \r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 88,\r\n    "FieldTypeId": 1,\r\n    "CategoryId": 4,\r\n    "FieldGroupId": 20,\r\n    "Name": "Material",\r\n    "Description": "Composition of the product.",\r\n    "Position": 1,\r\n    "IsFilter": true,\r\n    "IsRequired": true,\r\n    "IsOnProductDetails": false,\r\n    "IsStockKeepingUnit": false,\r\n    "IsWizard": false,\r\n    "IsActive": true,\r\n    "IsTopMenuLinkActive": false,\r\n    "IsSideMenuLinkActive": true,\r\n    "DefaultValue": "Cotton"\r\n}\r\n```\r\n',
    })
    .input(
      v.object({
        specificationId: v.pipe(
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
      v.object({
        CategoryId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Specification Category ID.'),
          v.metadata({ examples: [0] }),
        ),
        DefaultValue: v.pipe(
          v.nullable(v.string()),
          v.description('Specification Default Value.'),
          v.metadata({ examples: [''] }),
        ),
        Description: v.pipe(
          v.string(),
          v.description('Specification Description.'),
          v.metadata({ examples: [''] }),
        ),
        FieldGroupId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Numerical ID of the Group of Specifications that contains the new Specification.',
          ),
          v.metadata({ examples: [0] }),
        ),
        FieldTypeId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Field Type can be `1 - Text`, `2 - Multi-Line Text`, `4 - Number`, `5 - Combo`, `6 - Radio`, `7 - Checkbox`, `8 - Indexed Text`, `9 - Indexed Multi-Line Text`.',
          ),
          v.metadata({ examples: [1] }),
        ),
        Id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Created Specification’s ID.'),
          v.metadata({ examples: [32] }),
        ),
        IsActive: v.pipe(
          v.boolean(),
          v.description('Defines if the Specification is active or not.'),
          v.metadata({ examples: [false] }),
        ),
        IsFilter: v.pipe(
          v.boolean(),
          v.description('Defines if the Specification can be used as a Filter.'),
          v.metadata({ examples: [false] }),
        ),
        IsOnProductDetails: v.pipe(
          v.boolean(),
          v.description(
            'Defines if the Specification will be shown on the Product screen in the specification area.',
          ),
          v.metadata({ examples: [false] }),
        ),
        IsRequired: v.pipe(
          v.boolean(),
          v.description('Defines if the Specification is required or not.'),
          v.metadata({ examples: [false] }),
        ),
        IsSideMenuLinkActive: v.pipe(
          v.boolean(),
          v.description('Defines if the Specification is shown in the side menu.'),
          v.metadata({ examples: [false] }),
        ),
        IsStockKeepingUnit: v.pipe(
          v.boolean(),
          v.description('Defines if the Specification is applied to a specific SKU.'),
          v.metadata({ examples: [false] }),
        ),
        IsTopMenuLinkActive: v.pipe(
          v.boolean(),
          v.description('Defines if the Specification is shown in the main menu of the site.'),
          v.metadata({ examples: [false] }),
        ),
        IsWizard: v.pipe(
          v.boolean(),
          v.description('Deprecated'),
          v.metadata({ examples: [false], deprecated: true }),
        ),
        Name: v.pipe(
          v.string(),
          v.description('Specification Name.'),
          v.metadata({ examples: [''] }),
        ),
        Position: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "The current Specification's position in comparison to the other Specifications.",
          ),
          v.metadata({ examples: [0] }),
        ),
      }),
    ),
  putApiCatalogPvtSpecificationSpecificationId: oc
    .route({
      method: 'PUT',
      path: '/api/catalog/pvt/specification/{specificationId}',
      tags: ['Specification'],
      summary: 'Update Specification',
      description:
        'Updates a Product or SKU Specification. \r\n## Request body example\r\n\r\n```json\r\n{\r\n    "FieldTypeId": 1,\r\n    "CategoryId": 4,\r\n    "FieldGroupId": 20,\r\n    "Name": "Material",\r\n    "Description": "Composition of the product.",\r\n    "Position": 1,\r\n    "IsFilter": true,\r\n    "IsRequired": true,\r\n    "IsOnProductDetails": false,\r\n    "IsStockKeepingUnit": false,\r\n    "IsActive": true,\r\n    "IsTopMenuLinkActive": false,\r\n    "IsSideMenuLinkActive": true,\r\n    "DefaultValue": "Leather"\r\n}\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 88,\r\n    "FieldTypeId": 1,\r\n    "CategoryId": 4,\r\n    "FieldGroupId": 20,\r\n    "Name": "Material",\r\n    "Description": "Composition of the product.",\r\n    "Position": 1,\r\n    "IsFilter": true,\r\n    "IsRequired": true,\r\n    "IsOnProductDetails": false,\r\n    "IsStockKeepingUnit": false,\r\n    "IsWizard": false,\r\n    "IsActive": true,\r\n    "IsTopMenuLinkActive": false,\r\n    "IsSideMenuLinkActive": true,\r\n    "DefaultValue": "Leather"\r\n}\r\n```\r\n',
    })
    .input(
      v.object({
        specificationId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [88] }),
        ),
        CategoryId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Specification Category ID.'),
          v.metadata({ examples: [0] }),
        ),
        DefaultValue: v.pipe(
          v.string(),
          v.description('Specification Default Value.'),
          v.metadata({ examples: ['Leather'] }),
        ),
        Description: v.pipe(
          v.string(),
          v.description('Specification Description.'),
          v.metadata({ examples: ['Composition of the product.'] }),
        ),
        FieldGroupId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Numerical ID of the Group of Specifications that contains the new Specification.',
          ),
          v.metadata({ examples: [0] }),
        ),
        FieldTypeId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Field Type can be `1 - Text`, `2 - Multi-Line Text`, `4 - Number`, `5 - Combo`, `6 - Radio`, `7 - Checkbox`, `8 - Indexed Text`, `9 - Indexed Multi-Line Text`.',
          ),
          v.metadata({ examples: [1] }),
        ),
        IsActive: v.pipe(
          v.boolean(),
          v.description('Defines if the Specification is active or not.'),
          v.metadata({ examples: [false] }),
        ),
        IsFilter: v.pipe(
          v.boolean(),
          v.description('Defines if the Specification can be used as a Filter.'),
          v.metadata({ examples: [false] }),
        ),
        IsOnProductDetails: v.pipe(
          v.boolean(),
          v.description(
            'Defines if the Specification will be  shown on the Product screen in the specification area.',
          ),
          v.metadata({ examples: [false] }),
        ),
        IsRequired: v.pipe(
          v.boolean(),
          v.description('Defines if the Specification is required or not.'),
          v.metadata({ examples: [false] }),
        ),
        IsSideMenuLinkActive: v.pipe(
          v.boolean(),
          v.description('Defines if the Specification is shown in the side menu.'),
          v.metadata({ examples: [false] }),
        ),
        IsStockKeepingUnit: v.pipe(
          v.boolean(),
          v.description('Defines if the Specification is applied to a specific SKU.'),
          v.metadata({ examples: [false] }),
        ),
        IsTopMenuLinkActive: v.pipe(
          v.boolean(),
          v.description('Defines if the Specification is shown in the main menu of the site.'),
          v.metadata({ examples: [false] }),
        ),
        IsWizard: v.pipe(
          v.boolean(),
          v.description('Deprecated'),
          v.metadata({ examples: [false], deprecated: true }),
        ),
        Name: v.pipe(
          v.string(),
          v.description('Specification Name.'),
          v.metadata({ examples: ['Material'] }),
        ),
        Position: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "The current Specification's position in comparison to the other Specifications.",
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          CategoryId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Category ID associated with this specification.'),
          ),
          DefaultValue: v.pipe(v.string(), v.description('Specification default value.')),
          Description: v.pipe(v.nullable(v.string()), v.metadata({ deprecated: true })),
          FieldGroupId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('ID of the group of specifications that contains the new specification.'),
          ),
          FieldTypeId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Field Type ID can be `1 - Text`, `2 - Multi-Line Text`, `4 - Number`, `5 - Combo`, `6 - Radio`, `7 - Checkbox`, `8 - Indexed Text`, `9 - Indexed Multi-Line Text`.',
            ),
          ),
          Id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Specification ID.')),
          IsActive: v.pipe(
            v.boolean(),
            v.description('Enable (`true`) or disable (`false`) specification.'),
          ),
          IsFilter: v.pipe(
            v.boolean(),
            v.description(
              'Store Framework - Deprecated.\r\nLegacy CMS Portal - To allow the specification to be used as a facet (filter) on the search navigation bar.\r\n',
            ),
          ),
          IsOnProductDetails: v.pipe(
            v.boolean(),
            v.description(
              'Store Framework - Deprecated.\r\nLegacy CMS Portal -If specification is visible on the product page.\r\n',
            ),
          ),
          IsRequired: v.pipe(
            v.boolean(),
            v.description('Makes the specification mandatory (`true`) or optional (`false`).'),
          ),
          IsSideMenuLinkActive: v.pipe(
            v.boolean(),
            v.description(
              'Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification field clickable in the search navigation bar.\r\n',
            ),
          ),
          IsStockKeepingUnit: v.pipe(
            v.boolean(),
            v.description(
              'If `true`, it will be added as a SKU specification. If `false`, it will be added as a product specification field.',
            ),
          ),
          IsTopMenuLinkActive: v.pipe(
            v.boolean(),
            v.description(
              "Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification visible in the store's upper menu.\r\n",
            ),
          ),
          IsWizard: v.pipe(v.nullable(v.boolean()), v.metadata({ deprecated: true })),
          Name: v.pipe(v.string(), v.description('Specification name.')),
          Position: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Store Framework - Deprecated.\r\nLegacy CMS Portal - This position number is used in ordering the specifications both in the navigation menu and in the specification listing on the product page.\r\n',
            ),
          ),
        }),
      ),
    ),
  postApiCatalogPvtSpecificationgroup: oc
    .route({
      method: 'POST',
      path: '/api/catalog/pvt/specificationgroup',
      tags: ['Specification Group'],
      summary: 'Create Specification Group',
      description:
        'Create a specification group. \r\n>⚠️ It is also possible to create a Specification Group by using an alternative legacy route: `/api/catalog_system/pvt/specification/group`. \r\n## Request body example\r\n\r\n```json\r\n{\r\n    "CategoryId": 1,\r\n    "Name": "Sizes"\r\n}\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n  "Id": 6,\r\n  "CategoryId": 1,\r\n  "Name": "Sizes",\r\n  "Position": 3\r\n}\r\n```',
    })
    .input(SpecificationGroupInsertRequestSchema)
    .output(
      v.partial(
        v.object({
          CategoryId: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Category ID.'),
          ),
          Id: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Specification Group ID.'),
          ),
          Name: v.pipe(v.string(), v.description('Specification Group Name.')),
          Position: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Store Framework - Deprecated.\r\nLegacy CMS Portal - Specification Group Position.',
            ),
          ),
        }),
      ),
    ),
  putApiCatalogPvtSpecificationgroupGroupId: oc
    .route({
      method: 'PUT',
      path: '/api/catalog/pvt/specificationgroup/{groupId}',
      tags: ['Specification Group'],
      summary: 'Update Specification Group',
      description:
        'Update a specification group. \r\n>⚠️ It is also possible to update a Specification Group by using an alternative legacy route: `/api/catalog_system/pvt/specification/group`.\r\n\r\n## Request and response body example\r\n\r\n```json\r\n{\r\n    "CategoryId": 1,\r\n    "Id": 17,\r\n    "Name": "NewGroupName",\r\n    "Position": 1\r\n}\r\n```',
    })
    .input(
      v.object({
        groupId: v.pipe(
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
        CategoryId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Category ID where the Specification Group is contained.'),
          v.metadata({ examples: [1] }),
        ),
        Id: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Specification Group ID.'),
          v.metadata({ examples: [24] }),
        ),
        Name: v.pipe(
          v.string(),
          v.description('Specification Group Name.'),
          v.metadata({ examples: ['Sizes'] }),
        ),
        Position: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Specification Group Position.'),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          CategoryId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Category ID where the Specification Group is contained.'),
            v.metadata({ examples: [1] }),
          ),
          Id: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Specification Group ID.'),
            v.metadata({ examples: [24] }),
          ),
          Name: v.pipe(
            v.string(),
            v.description('Specification Group Name.'),
            v.metadata({ examples: ['Sizes'] }),
          ),
          Position: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Specification Group Position.'),
            v.metadata({ examples: [1] }),
          ),
        }),
      ),
    ),
  postApiCatalogPvtSpecificationvalue: oc
    .route({
      method: 'POST',
      path: '/api/catalog/pvt/specificationvalue',
      tags: ['Specification Value'],
      summary: 'Create Specification Value',
      description:
        'Creates a new Specification Value for a Category. \r\n## Request body example\r\n\r\n```json\r\n{\r\n    "FieldId": 193,\r\n    "Name": "Metal",\r\n    "IsActive": true,\r\n    "Position": 1\r\n  }\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n  "FieldValueId": 360,\r\n  "FieldId": 193,\r\n  "Name": "Metal",\r\n  "Text": null,\r\n  "IsActive": true,\r\n  "Position": 1\r\n}\r\n```',
    })
    .input(
      v.object({
        FieldId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Specification ID associated with this specification value.'),
          v.metadata({ examples: [193] }),
        ),
        IsActive: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Enable (`true`) or disable (`false`) specification value.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        Name: v.pipe(
          v.string(),
          v.description('Specification Value name.'),
          v.metadata({ examples: ['Metal'] }),
        ),
        Position: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The position of the value to be shown on product registration page (`/admin/Site/Produto.aspx`).',
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        Text: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Specification Value Text.'),
            v.metadata({ deprecated: true }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          FieldId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Specification ID associated with this specification value.'),
          ),
          FieldValueId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Specification value ID.'),
          ),
          IsActive: v.pipe(
            v.boolean(),
            v.description('Enable (`true`) or disable (`false`) specification value.'),
          ),
          Name: v.pipe(v.string(), v.description('Specification Value name.')),
          Position: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The position of the value to be shown on product registration page (`/admin/Site/Produto.aspx`).',
            ),
          ),
          Text: v.pipe(
            v.nullable(v.string()),
            v.description('Specification Value Text.'),
            v.metadata({ deprecated: true }),
          ),
        }),
      ),
    ),
  getApiCatalogPvtSpecificationvalueSpecificationValueId: oc
    .route({
      method: 'GET',
      path: '/api/catalog/pvt/specificationvalue/{specificationValueId}',
      tags: ['Specification Value'],
      summary: 'Get Specification Value',
      description:
        'Retrieves general information about a Specification Value. \r\n## Response body example\r\n\r\n```json\r\n{\r\n    "FieldValueId": 143,\r\n    "FieldId": 34,\r\n    "Name": "Cotton",\r\n    "Text": "Cotton fibers",\r\n    "IsActive": true,\r\n    "Position": 100\r\n}\r\n```',
    })
    .input(
      v.object({
        specificationValueId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [143] }),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          FieldId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Specification Field ID.'),
          ),
          FieldValueId: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Specification Field Value ID.'),
          ),
          IsActive: v.pipe(
            v.boolean(),
            v.description(
              'Defines if the Specification Field Value is active (`true`) or inactive (`false`).',
            ),
          ),
          Name: v.pipe(v.string(), v.description('Specification Field Value Name.')),
          Position: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Specification Field Value Position.'),
          ),
          Text: v.pipe(v.string(), v.description('Specification Field Value Description.')),
        }),
      ),
    ),
  putApiCatalogPvtSpecificationvalueSpecificationValueId: oc
    .route({
      method: 'PUT',
      path: '/api/catalog/pvt/specificationvalue/{specificationValueId}',
      tags: ['Specification Value'],
      summary: 'Update Specification Value',
      description:
        'Updates a new Specification Value for a Category. \r\n## Request body example\r\n\r\n```json\r\n{\r\n    "FieldId": 193,\r\n    "Name": "Metal",\r\n    "Text": null,\r\n    "IsActive": true,\r\n    "Position": 1\r\n  }\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n  "FieldValueId": 360,\r\n  "FieldId": 193,\r\n  "Name": "Metal",\r\n  "Text": null,\r\n  "IsActive": true,\r\n  "Position": 1\r\n}\r\n```',
    })
    .input(
      v.object({
        specificationValueId: v.pipe(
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
        FieldId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Specification ID associated with this specification value.'),
          v.metadata({ examples: [193] }),
        ),
        IsActive: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Enable (`true`) or disable (`false`) specification value.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        Name: v.pipe(
          v.string(),
          v.description('Specification Value name.'),
          v.metadata({ examples: ['Metal'] }),
        ),
        Position: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The position of the value to be shown on product registration page (`/admin/Site/Produto.aspx`).',
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        Text: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Specification Value Text.'),
            v.metadata({ deprecated: true }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          FieldId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Specification ID associated with this specification value.'),
          ),
          FieldValueId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Specification value ID.'),
          ),
          IsActive: v.pipe(
            v.boolean(),
            v.description('Enable (`true`) or disable (`false`) specification value.'),
          ),
          Name: v.pipe(v.string(), v.description('Specification Value name.')),
          Position: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The position of the value to be shown on product registration page (`/admin/Site/Produto.aspx`).',
            ),
          ),
          Text: v.pipe(
            v.nullable(v.string()),
            v.description('Specification Value Text.'),
            v.metadata({ deprecated: true }),
          ),
        }),
      ),
    ),
  getApiCatalogPvtStockkeepingunit: oc
    .route({
      method: 'GET',
      path: '/api/catalog/pvt/stockkeepingunit',
      tags: ['SKU'],
      summary: 'Get SKU by RefId',
      description:
        'Retrieves information about a specific SKU by its `RefId`. \r\n\r\n### Response body example\r\n\r\n```json\r\n{\r\n    "Id": 1,\r\n    "ProductId": 1,\r\n    "IsActive": true,\r\n    "Name": "Royal Canin Feline Urinary 500g",\r\n    "RefId": "0001",\r\n    "PackagedHeight": 6.0000,\r\n    "PackagedLength": 24.0000,\r\n    "PackagedWidth": 14.0000,\r\n    "PackagedWeightKg": 550.0000,\r\n    "Height": null,\r\n    "Length": null,\r\n    "Width": null,\r\n    "WeightKg": null,\r\n    "CubicWeight": 1.0000,\r\n    "IsKit": false,\r\n    "CreationDate": "2020-03-12T15:42:00",\r\n    "RewardValue": null,\r\n    "EstimatedDateArrival": null,\r\n    "ManufacturerCode": "",\r\n    "CommercialConditionId": 1,\r\n    "MeasurementUnit": "un",\r\n    "UnitMultiplier": 1.0000,\r\n    "ModalType": null,\r\n    "KitItensSellApart": false,\r\n    "Videos": null\r\n}\r\n```',
    })
    .input(v.object({ refId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }))
    .output(
      v.partial(
        v.object({
          ActivateIfPossible: v.pipe(
            v.boolean(),
            v.description(
              'When set to `true`, this attribute will automatically update the SKU as active once associated with an image or an active component.',
            ),
          ),
          CommercialConditionId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Commercial Condition ID.'),
          ),
          CreationDate: v.pipe(v.string(), v.description('SKU Creation Date.')),
          CubicWeight: v.pipe(
            v.number(),
            v.description(
              '[Cubic Weight](https://help.vtex.com/en/tutorial/understanding-the-cubic-weight-factor--tutorials_128).',
            ),
          ),
          EstimatedDateArrival: v.pipe(
            v.nullable(v.string()),
            v.description(
              'SKU estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format, when the product is on pre-sale. You must take into consideration both the launch date and the freight calculation for the arrival date.',
            ),
          ),
          Height: v.pipe(v.number(), v.description('SKU Height.')),
          Id: v.pipe(v.pipe(v.number(), v.integer()), v.description('SKU ID.')),
          IsActive: v.pipe(
            v.boolean(),
            v.description('Defines if the SKU is active (`true`) or not (`false`).'),
          ),
          IsKit: v.pipe(
            v.boolean(),
            v.description('Shows if the SKU is a Kit (`true`) or not (`false`).'),
          ),
          KitItensSellApart: v.pipe(
            v.boolean(),
            v.description('Defines if Kit components can be sold apart.'),
          ),
          Length: v.pipe(v.number(), v.description('SKU Length.')),
          ManufacturerCode: v.pipe(v.string(), v.description('Manufacturer Code.')),
          MeasurementUnit: v.pipe(v.string(), v.description('Measurement Unit.')),
          ModalType: v.pipe(
            v.nullable(v.string()),
            v.description(
              'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
            ),
          ),
          Name: v.pipe(v.string(), v.description('SKU Name.')),
          PackagedHeight: v.pipe(v.number(), v.description('Packaged Height.')),
          PackagedLength: v.pipe(v.number(), v.description('Packaged Length.')),
          PackagedWeightKg: v.pipe(
            v.number(),
            v.description(
              'Packaged Weight, in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
            ),
          ),
          PackagedWidth: v.pipe(v.number(), v.description('Packaged Width.')),
          ProductId: v.pipe(v.pipe(v.number(), v.integer()), v.description('Product ID.')),
          RefId: v.pipe(v.string(), v.description('SKU RefId.')),
          RewardValue: v.pipe(
            v.number(),
            v.description('Defines the value of the reward for clients who purchase the SKU.'),
          ),
          UnitMultiplier: v.pipe(
            v.number(),
            v.description(
              'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
            ),
          ),
          Videos: v.pipe(v.nullable(v.string()), v.description('Video URLs.')),
          WeightKg: v.pipe(
            v.number(),
            v.description(
              'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
            ),
          ),
          Width: v.pipe(v.number(), v.description('SKU Width.')),
        }),
      ),
    ),
  postApiCatalogPvtStockkeepingunit: oc
    .route({
      method: 'POST',
      path: '/api/catalog/pvt/stockkeepingunit',
      tags: ['SKU'],
      summary: 'Create SKU',
      description:
        '\r\n\r\nCreates a new SKU.\r\n\r\nIf there is a need to create a new SKU with a specific custom ID, specify the `Id` (integer) in the request. Otherwise, VTEX will generate the ID automatically.\r\n\r\n### Request body example (custom ID)\r\n\r\n```json\r\n{\r\n   "Id": 1, \r\n   "ProductId": 310117069,\r\n   "IsActive": true,\r\n   "ActivateIfPossible": true,\r\n   "Name": "sku test",\r\n   "RefId": "125478",\r\n   "Ean": "8949461894984",\r\n   "PackagedHeight": 10,\r\n   "PackagedLength": 10,\r\n   "PackagedWidth": 10,\r\n   "PackagedWeightKg": 10,\r\n   "Height": null,\r\n   "Length": null,\r\n   "Width": null,\r\n   "WeightKg": null,\r\n   "CubicWeight": 0.1667,\r\n   "IsKit": false,\r\n   "CreationDate": null,\r\n   "RewardValue": null,\r\n   "EstimatedDateArrival": null,\r\n   "ManufacturerCode": "123",\r\n   "CommercialConditionId": 1,\r\n   "MeasurementUnit": "un",\r\n   "UnitMultiplier": 2.0000,\r\n   "ModalType": null,\r\n   "KitItensSellApart": false,\r\n   "Videos": [ "https://www.youtube.com/" ]\r\n}\r\n``` \r\n\r\n### Request body example (automatically generated ID)\r\n\r\n```json\r\n{\r\n   "ProductId": 310117069,\r\n   "IsActive": true,\r\n   "ActivateIfPossible": true,\r\n   "Name": "sku test",\r\n   "RefId": "125478",\r\n   "Ean": "8949461894984",\r\n   "PackagedHeight": 10,\r\n   "PackagedLength": 10,\r\n   "PackagedWidth": 10,\r\n   "PackagedWeightKg": 10,\r\n   "Height": null,\r\n   "Length": null,\r\n   "Width": null,\r\n   "WeightKg": null,\r\n   "CubicWeight": 0.1667,\r\n   "IsKit": false,\r\n   "CreationDate": null,\r\n   "RewardValue": null,\r\n   "EstimatedDateArrival": null,\r\n   "ManufacturerCode": "123",\r\n   "CommercialConditionId": 1,\r\n   "MeasurementUnit": "un",\r\n   "UnitMultiplier": 2.0000,\r\n   "ModalType": null,\r\n   "KitItensSellApart": false,\r\n   "Videos": [ "https://www.youtube.com/" ]\r\n}\r\n``` \r\n\r\n### Response body example\r\n\r\n```json\r\n{\r\n   "Id":1,\r\n   "ProductId": 310117069,\r\n   "IsActive": true,\r\n   "ActivateIfPossible": true,\r\n   "Name": "sku test",\r\n   "RefId": "125478",\r\n   "Ean": "8949461894984",\r\n   "PackagedHeight": 10,\r\n   "PackagedLength": 10,\r\n   "PackagedWidth": 10,\r\n   "PackagedWeightKg": 10,\r\n   "Height": null,\r\n   "Length": null,\r\n   "Width": null,\r\n   "WeightKg": null,\r\n   "CubicWeight": 0.1667,\r\n   "IsKit": false,\r\n   "CreationDate": null,\r\n   "RewardValue": null,\r\n   "EstimatedDateArrival": null,\r\n   "ManufacturerCode": "123",\r\n   "CommercialConditionId": 1,\r\n   "MeasurementUnit": "un",\r\n   "UnitMultiplier": 2.0000,\r\n   "ModalType": null,\r\n   "KitItensSellApart": false,\r\n   "Videos": [ "https://www.youtube.com/" ]\r\n}\r\n```',
    })
    .input(
      v.object({
        ActivateIfPossible: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When set to `true`, this attribute will automatically update the SKU as active once associated with an image or an active component.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        CommercialConditionId: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Used to define SKU specific promotions or installment rules. In case of no specific condition, use `1` (default value). This field does not accept `0`. Find out more by reading [Registering a commercial condition](https://help.vtex.com/tutorial/registering-a-commercial-condition--tutorials_445).',
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        CreationDate: v.optional(
          v.pipe(
            v.string(),
            v.description("Date and time of the SKU's creation."),
            v.metadata({ examples: ['2020-01-25T15:51:29.2614605'] }),
          ),
        ),
        CubicWeight: v.optional(
          v.pipe(
            v.number(),
            v.description(
              '[Cubic weight](https://help.vtex.com/en/tutorial/understanding-the-cubic-weight-factor--tutorials_128).',
            ),
            v.metadata({ examples: [0.1667] }),
          ),
        ),
        Ean: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'EAN code. Required only if `RefId` is not informed, but can be used alongside `RefId` as well.',
            ),
            v.metadata({ examples: ['8949461894984'] }),
          ),
        ),
        EstimatedDateArrival: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'To add the product as pre-sale, enter the product estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format. You must take into consideration both the launch date and the freight calculation for the arrival date.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        Height: v.optional(
          v.pipe(v.number(), v.description('SKU real height.'), v.metadata({ examples: [1] })),
        ),
        Id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'SKU unique identifier. If not informed, it will be automatically generated by VTEX.',
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        IsActive: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Shows if the SKU is active (`true`) or not (`false`).'),
            v.metadata({ examples: [false] }),
          ),
        ),
        IsKit: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Flag to set whether the product SKU is made up of one or more SKUs, thereby becoming a bundle. Must be enabled if you are adding a bundle. Once activated, the flag cannot be reverted.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        KitItensSellApart: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Defines if Kit components can be sold apart.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        Length: v.optional(
          v.pipe(v.number(), v.description('SKU real length.'), v.metadata({ examples: [1] })),
        ),
        ManufacturerCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Provided by the manufacturers to identify their product. This field should be filled in if the product has a specific manufacturer’s code.',
            ),
            v.metadata({ examples: ['123'] }),
          ),
        ),
        MeasurementUnit: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Used only in cases when you need to convert the unit of measure for sale. If a product is sold in boxes for example, but customers want to buy per square meter (m²). In common cases, use `'un'`.",
            ),
            v.metadata({ examples: ['un'] }),
          ),
        ),
        ModalType: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        Name: v.pipe(
          v.string(),
          v.description(
            'SKU name, meaning the variation of the previously added product. For example: **Product** - _Fridge_, **SKU** - _110V_.',
          ),
          v.metadata({ examples: ['Size 10'] }),
        ),
        PackagedHeight: v.pipe(
          v.number(),
          v.description('Height used for shipping calculation.'),
          v.metadata({ examples: [10] }),
        ),
        PackagedLength: v.pipe(
          v.number(),
          v.description('Length used for shipping calculation.'),
          v.metadata({ examples: [10] }),
        ),
        PackagedWeightKg: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Weight used for shipping calculation, in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
          ),
          v.metadata({ examples: [10] }),
        ),
        PackagedWidth: v.pipe(
          v.number(),
          v.description('Width used for shipping calculation.'),
          v.metadata({ examples: [10] }),
        ),
        ProductId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('ID of the Product associated with this SKU.'),
          v.metadata({ examples: [42] }),
        ),
        RefId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Reference code used internally for organizational purposes. Must be unique. Required only if `Ean` is not informed, but can be used alongside `Ean` as well.',
            ),
            v.metadata({ examples: ['B096QW8Y8Z'] }),
          ),
        ),
        RewardValue: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Credit that the customer receives when finalizing an order of one specific SKU unit. By filling this field out with `1`, the customer gets U$ 1 credit on the site.',
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        UnitMultiplier: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
            ),
            v.metadata({ examples: [2] }),
          ),
        ),
        Videos: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.description('URL'),
                v.metadata({ examples: ['https://www.youtube.com/'] }),
              ),
            ),
            v.description('Videos URLs'),
            v.metadata({ examples: [['https://www.youtube.com/']] }),
          ),
        ),
        WeightKg: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        Width: v.optional(
          v.pipe(v.number(), v.description('SKU real width.'), v.metadata({ examples: [1] })),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          ActivateIfPossible: v.pipe(
            v.boolean(),
            v.description(
              'When set to `true`, this attribute will automatically update the SKU as active once associated with an image or an active component.',
            ),
          ),
          CommercialConditionId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Used to define SKU specific promotions or installment rules. In case of no specific condition, use `1` (default value). This field does not accept `0`. Find out more by reading [Registering a commercial condition](https://help.vtex.com/tutorial/registering-a-commercial-condition--tutorials_445).',
            ),
          ),
          CreationDate: v.pipe(v.string(), v.description("Date and time of the SKU's creation.")),
          CubicWeight: v.pipe(
            v.number(),
            v.description(
              '[Cubic weight](https://help.vtex.com/en/tutorial/understanding-the-cubic-weight-factor--tutorials_128).',
            ),
          ),
          Ean: v.pipe(
            v.string(),
            v.description(
              'EAN code. Required only if `RefId` is not informed, but can be used alongside `RefId` as well.',
            ),
          ),
          EstimatedDateArrival: v.pipe(
            v.nullable(v.string()),
            v.description(
              'SKU estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format, when the product is on pre-sale. You must take into consideration both the launch date and the freight calculation for the arrival date.',
            ),
          ),
          Height: v.pipe(v.number(), v.description('SKU real height.')),
          Id: v.pipe(v.pipe(v.number(), v.integer()), v.description('SKU unique identifier.')),
          IsActive: v.pipe(
            v.boolean(),
            v.description('Shows if the SKU is active (`true`) or not (`false`).'),
          ),
          IsKit: v.pipe(
            v.boolean(),
            v.description(
              'Flag to set whether the product SKU is made up of one or more SKUs, thereby becoming a bundle. Must be enabled if you are adding a bundle. Once activated, the flag cannot be reverted.',
            ),
          ),
          KitItensSellApart: v.pipe(
            v.boolean(),
            v.description('Defines if Kit components can be sold apart.'),
          ),
          Length: v.pipe(v.number(), v.description('SKU real length.')),
          ManufacturerCode: v.pipe(
            v.string(),
            v.description(
              'Provided by the manufacturers to identify their product. This field should be filled in if the product has a specific manufacturer’s code.',
            ),
          ),
          MeasurementUnit: v.pipe(
            v.string(),
            v.description(
              "Used only in cases when you need to convert the unit of measure for sale. If a product is sold in boxes for example, but customers want to buy per square meter (m²). In common cases, use `'un'`.",
            ),
            v.metadata({ examples: ['un'] }),
          ),
          ModalType: v.pipe(
            v.nullable(v.string()),
            v.description(
              'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
            ),
          ),
          Name: v.pipe(
            v.string(),
            v.description(
              'SKU name, meaning the variation of the previously added product. For example: **Product** - _Fridge_, **SKU** - _110V_.',
            ),
          ),
          PackagedHeight: v.pipe(
            v.number(),
            v.description('Height used for shipping calculation.'),
          ),
          PackagedLength: v.pipe(
            v.number(),
            v.description('Length used for shipping calculation.'),
          ),
          PackagedWeightKg: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Weight used for shipping calculation, in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
            ),
          ),
          PackagedWidth: v.pipe(v.number(), v.description('Width used for shipping calculation.')),
          ProductId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('ID of the Product associated with this SKU.'),
          ),
          RefId: v.pipe(
            v.string(),
            v.description(
              'Reference code used internally for organizational purposes. Must be unique. Required only if `Ean` is not informed, but can be used alongside `Ean` as well.',
            ),
          ),
          RewardValue: v.pipe(
            v.number(),
            v.description(
              'Credit that the customer receives when finalizing an order of one specific SKU unit. By filling this field out with `1`, the customer gets U$ 1 credit on the site.',
            ),
          ),
          UnitMultiplier: v.pipe(
            v.number(),
            v.description(
              'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
            ),
          ),
          Videos: v.pipe(
            v.array(v.pipe(v.string(), v.description('Video URL.'))),
            v.description('Videos URLs.'),
          ),
          WeightKg: v.pipe(
            v.number(),
            v.description(
              'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
            ),
          ),
          Width: v.pipe(v.number(), v.description('SKU real width.')),
        }),
      ),
    ),
  putApiCatalogPvtStockkeepingunitCopySkuIdfromSkuIdtoFile: oc
    .route({
      method: 'PUT',
      path: '/api/catalog/pvt/stockkeepingunit/copy/{skuIdfrom}/{skuIdto}/file/',
      tags: ['SKU File'],
      summary: 'Copy Files from an SKU to another SKU',
      description:
        'Copy all existing files from an SKU to another SKU. \r\n## Response body example\r\n\r\n```json\r\n[\r\n    {\r\n        "Id": 1964,\r\n        "ArchiveId": 155404,\r\n        "SkuId": 1,\r\n        "IsMain": true,\r\n        "Label": ""\r\n    },\r\n    {\r\n        "Id": 1965,\r\n        "ArchiveId": 155429,\r\n        "SkuId": 1,\r\n        "IsMain": false,\r\n        "Label": ""\r\n    }\r\n]\r\n```',
    })
    .input(
      v.object({
        skuIdfrom: v.pipe(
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
        skuIdto: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [2] }),
        ),
      }),
    )
    .output(
      v.pipe(
        v.array(
          v.pipe(
            v.partial(
              v.object({
                ArchiveId: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Unique identifier of the image file.'),
                  v.metadata({ examples: [155404] }),
                ),
                Id: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Unique identifier of the association of the Image to the SKU.'),
                  v.metadata({ examples: [1] }),
                ),
                IsMain: v.pipe(
                  v.boolean(),
                  v.description('Defines if the Image is the Main Image of the SKU.'),
                  v.metadata({ examples: [true] }),
                ),
                Label: v.pipe(
                  v.nullable(v.string()),
                  v.description('Image label.'),
                  v.metadata({ examples: ['cat'] }),
                ),
                SkuId: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Unique identifier of the SKU.'),
                  v.metadata({ examples: [1] }),
                ),
              }),
            ),
            v.description("Object containing each SKU File's information."),
          ),
        ),
        v.description(
          "Array with objects containing information about each of the target SKU's Files.",
        ),
        v.metadata({
          examples: [
            [
              { ArchiveId: 155404, Id: 1964, IsMain: true, Label: '', SkuId: 1 },
              { ArchiveId: 155429, Id: 1965, IsMain: false, Label: '', SkuId: 1 },
            ],
          ],
        }),
      ),
    ),
  deleteApiCatalogPvtStockkeepingunitDisassociateSkuIdFileSkuFileId: oc
    .route({
      method: 'DELETE',
      path: '/api/catalog/pvt/stockkeepingunit/disassociate/{skuId}/file/{skuFileId}',
      tags: ['SKU File'],
      summary: 'Disassociate SKU File',
      description: 'Disassociates an SKU File from an SKU.',
    })
    .input(
      v.object({
        skuId: v.pipe(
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
        skuFileId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [32] }),
        ),
      }),
    ),
  getApiCatalogPvtStockkeepingunitSkuId: oc
    .route({
      method: 'GET',
      path: '/api/catalog/pvt/stockkeepingunit/{skuId}',
      tags: ['SKU'],
      summary: 'Get SKU',
      description:
        'Retrieves a specific SKU by its ID.\r\n\r\n### Response body example\r\n\r\n```json\r\n{\r\n    "Id": 1,\r\n    "ProductId": 1,\r\n    "IsActive": true,\r\n    "ActivateIfPossible": true,\r\n    "Name": "Ração Royal Canin Feline Urinary 500g",\r\n    "RefId": "0001",\r\n    "PackagedHeight": 6.5000,\r\n    "PackagedLength": 24.0000,\r\n    "PackagedWidth": 14.0000,\r\n    "PackagedWeightKg": 550.0000,\r\n    "Height": 2.2000,\r\n    "Length": 4.4000,\r\n    "Width": 3.3000,\r\n    "WeightKg": 1.1000,\r\n    "CubicWeight": 0.4550,\r\n    "IsKit": false,\r\n    "CreationDate": "2021-06-08T15:25:00",\r\n    "RewardValue": null,\r\n    "EstimatedDateArrival": null,\r\n    "ManufacturerCode": "",\r\n    "CommercialConditionId": 1,\r\n    "MeasurementUnit": "un",\r\n    "UnitMultiplier": 300.0000,\r\n    "ModalType": null,\r\n    "KitItensSellApart": false,\r\n    "Videos": [\r\n        "www.google.com"\r\n    ]\r\n}\r\n```  \r\n> 📘 Onboarding guide \r\n>\r\n> Check the new [Catalog onboarding guide](https://developers.vtex.com/vtex-rest-api/docs/catalog-overview). We created this guide to improve the onboarding experience for developers at VTEX. It assembles all documentation on our Developer Portal about Catalog and is organized by focusing on the developer\'s journey.',
    })
    .input(
      v.object({
        skuId: v.pipe(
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
      v.partial(
        v.object({
          ActivateIfPossible: v.pipe(
            v.boolean(),
            v.description(
              'When set to `true`, this attribute will automatically update the SKU as active once associated with an image or an active component.',
            ),
          ),
          CommercialConditionId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Used to define SKU specific promotions or installment rules. In case of no specific condition, use `1` (default value). This field does not accept `0`. Find out more by reading [Registering a commercial condition](https://help.vtex.com/tutorial/registering-a-commercial-condition--tutorials_445).',
            ),
          ),
          CreationDate: v.pipe(v.string(), v.description("Date and time of the SKU's creation.")),
          CubicWeight: v.pipe(
            v.number(),
            v.description(
              '[Cubic weight](https://help.vtex.com/en/tutorial/understanding-the-cubic-weight-factor--tutorials_128).',
            ),
          ),
          EstimatedDateArrival: v.pipe(
            v.nullable(v.string()),
            v.description(
              'SKU estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format, when the product is on pre-sale. You must take into consideration both the launch date and the freight calculation for the arrival date.',
            ),
          ),
          Height: v.pipe(v.number(), v.description('SKU real height.')),
          Id: v.pipe(v.pipe(v.number(), v.integer()), v.description('SKU unique identifier.')),
          IsActive: v.pipe(
            v.boolean(),
            v.description('Shows if the SKU is active (`true`) or not (`false`).'),
          ),
          IsKit: v.pipe(
            v.boolean(),
            v.description(
              'Flag to set whether the product SKU is made up of one or more SKUs, thereby becoming a bundle. Must be enabled if you are adding a bundle. Once activated, the flag cannot be reverted.',
            ),
          ),
          KitItensSellApart: v.pipe(
            v.boolean(),
            v.description('Defines if Kit components can be sold apart.'),
          ),
          Length: v.pipe(v.number(), v.description('SKU real length.')),
          ManufacturerCode: v.pipe(
            v.string(),
            v.description(
              'Provided by the manufacturers to identify their product. This field should be filled in if the product has a specific manufacturer’s code.',
            ),
          ),
          MeasurementUnit: v.pipe(
            v.string(),
            v.description(
              "Used only in cases when you need to convert the unit of measure for sale. If a product is sold in boxes for example, but customers want to buy per square meter (m²). In common cases, use `'un'`.",
            ),
            v.metadata({ examples: ['un'] }),
          ),
          ModalType: v.pipe(
            v.nullable(v.string()),
            v.description(
              'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
            ),
          ),
          Name: v.pipe(
            v.string(),
            v.description(
              'SKU name, meaning the variation of the previously added product. For example: **Product** - _Fridge_, **SKU** - _110V_.',
            ),
          ),
          PackagedHeight: v.pipe(
            v.number(),
            v.description('Height used for shipping calculation.'),
          ),
          PackagedLength: v.pipe(
            v.number(),
            v.description('Length used for shipping calculation.'),
          ),
          PackagedWeightKg: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Weight used for shipping calculation.'),
          ),
          PackagedWidth: v.pipe(v.number(), v.description('Width used for shipping calculation.')),
          ProductId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('ID of the Product associated with this SKU.'),
          ),
          RefId: v.pipe(
            v.string(),
            v.description(
              'Reference code used internally for organizational purposes. Must be unique. It is not required only if EAN code already exists. If not, this field must be provided.',
            ),
          ),
          RewardValue: v.pipe(
            v.number(),
            v.description(
              'Credit that the customer receives when finalizing an order of one specific SKU unit. By filling this field out with `1`, the customer gets U$ 1 credit on the site.',
            ),
          ),
          UnitMultiplier: v.pipe(
            v.number(),
            v.description(
              'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
            ),
          ),
          Videos: v.pipe(
            v.array(v.pipe(v.string(), v.description('Video URL.'))),
            v.description('Videos URLs.'),
          ),
          WeightKg: v.pipe(
            v.number(),
            v.description(
              'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
            ),
          ),
          Width: v.pipe(v.number(), v.description('SKU real width.')),
        }),
      ),
    ),
  putApiCatalogPvtStockkeepingunitSkuId: oc
    .route({
      method: 'PUT',
      path: '/api/catalog/pvt/stockkeepingunit/{skuId}',
      tags: ['SKU'],
      summary: 'Update SKU',
      description:
        'Updates an existing SKU. \r\n\r\n### Request body example\r\n\r\n```json\r\n{\r\n   "Id": 310118448,\r\n   "ProductId": 310117069,\r\n   "IsActive": true,\r\n   "ActivateIfPossible": true,\r\n   "Name": "sku test",\r\n   "RefId": "125478",\r\n   "PackagedHeight": 10,\r\n   "PackagedLength": 10,\r\n   "PackagedWidth": 10,\r\n   "PackagedWeightKg": 10,\r\n   "Height": null,\r\n   "Length": null,\r\n   "Width": null,\r\n   "WeightKg": null,\r\n   "CubicWeight": 0.1667,\r\n   "IsKit": false,\r\n   "CreationDate": null,\r\n   "RewardValue": null,\r\n   "EstimatedDateArrival": null,\r\n   "ManufacturerCode": "123",\r\n   "CommercialConditionId": 1,\r\n   "MeasurementUnit": "un",\r\n   "UnitMultiplier": 2.0000,\r\n   "ModalType": null,\r\n   "KitItensSellApart": false,\r\n   "Videos": [ "https://www.youtube.com/" ]\r\n}\r\n```\r\n\r\n### Response body example\r\n\r\n```json\r\n{\r\n    "Id": 310118449,\r\n    "ProductId": 1,\r\n    "IsActive": true,\r\n    "ActivateIfPossible": true,\r\n    "Name": "sku test",\r\n    "RefId": "1254789",\r\n    "PackagedHeight": 10.0,\r\n    "PackagedLength": 10.0,\r\n    "PackagedWidth": 10.0,\r\n    "PackagedWeightKg": 10.0,\r\n    "Height": null,\r\n    "Length": null,\r\n    "Width": null,\r\n    "WeightKg": null,\r\n    "CubicWeight": 0.1667,\r\n    "IsKit": false,\r\n    "CreationDate": "2020-04-22T12:12:47.5219561",\r\n    "RewardValue": null,\r\n    "EstimatedDateArrival": null,\r\n    "ManufacturerCode": "123",\r\n    "CommercialConditionId": 1,\r\n    "MeasurementUnit": "un",\r\n    "UnitMultiplier": 2.0000,\r\n    "ModalType": null,\r\n    "KitItensSellApart": false,\r\n    "Videos": [ "https://www.youtube.com/" ]\r\n}\r\n```',
    })
    .input(
      v.object({
        skuId: v.pipe(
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
        ActivateIfPossible: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When set to `true`, this attribute will automatically update the SKU as active once associated with an image or an active component.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        CommercialConditionId: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Used to define SKU specific promotions or installment rules. In case of no specific condition, use `1` (default value). This field does not accept `0`. Find out more by reading [Registering a commercial condition](https://help.vtex.com/tutorial/registering-a-commercial-condition--tutorials_445).',
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        CreationDate: v.optional(
          v.pipe(
            v.string(),
            v.description("Date and time of the SKU's creation."),
            v.metadata({ examples: ['2020-01-25T15:51:00'] }),
          ),
        ),
        CubicWeight: v.optional(
          v.pipe(
            v.number(),
            v.description(
              '[Cubic weight](https://help.vtex.com/en/tutorial/understanding-the-cubic-weight-factor--tutorials_128).',
            ),
            v.metadata({ examples: [0.1667] }),
          ),
        ),
        EstimatedDateArrival: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'To add the product as pre-sale, enter the product estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format. You must take into consideration both the launch date and the freight calculation for the arrival date.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        Height: v.optional(
          v.pipe(v.number(), v.description('SKU real height.'), v.metadata({ examples: [1] })),
        ),
        IsActive: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Shows if the SKU is active (`true`) or not (`false`).'),
            v.metadata({ examples: [false] }),
          ),
        ),
        IsKit: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Flag to set whether the product SKU is made up of one or more SKUs, thereby becoming a bundle. Must be enabled if you are adding a bundle. Once activated, the flag cannot be reverted.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        KitItensSellApart: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Defines if Kit components can be sold apart.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        Length: v.optional(
          v.pipe(v.number(), v.description('SKU real length.'), v.metadata({ examples: [1] })),
        ),
        ManufacturerCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Provided by the manufacturers to identify their product. This field should be filled in if the product has a specific manufacturer’s code.',
            ),
            v.metadata({ examples: ['123'] }),
          ),
        ),
        MeasurementUnit: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Used only in cases when you need to convert the unit of measure for sale. If a product is sold in boxes for example, but customers want to buy per square meter (m²). In common cases, use `'un'`.",
            ),
            v.metadata({ examples: ['un'] }),
          ),
        ),
        ModalType: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        Name: v.pipe(
          v.string(),
          v.description(
            'SKU name, meaning the variation of the previously added product. For example: **Product** - _Fridge_, **SKU** - _110V_.',
          ),
          v.metadata({ examples: ['Size 10'] }),
        ),
        PackagedHeight: v.pipe(
          v.number(),
          v.description('Height used for shipping calculation.'),
          v.metadata({ examples: [10] }),
        ),
        PackagedLength: v.pipe(
          v.number(),
          v.description('Length used for shipping calculation.'),
          v.metadata({ examples: [10] }),
        ),
        PackagedWeightKg: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Weight used for shipping calculation, in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
          ),
          v.metadata({ examples: [10] }),
        ),
        PackagedWidth: v.pipe(
          v.number(),
          v.description('Width used for shipping calculation.'),
          v.metadata({ examples: [10] }),
        ),
        ProductId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('ID of the Product associated with this SKU.'),
          v.metadata({ examples: [42] }),
        ),
        RefId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Reference code used internally for organizational purposes. Must be unique. It is not required only if EAN code already exists. If not, this field must be provided.',
            ),
            v.metadata({ examples: ['B096QW8Y8Z'] }),
          ),
        ),
        RewardValue: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Credit that the customer receives when finalizing an order of one specific SKU unit. By filling this field out with `1`, the customer gets U$ 1 credit on the site.',
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        UnitMultiplier: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
            ),
            v.metadata({ examples: [2] }),
          ),
        ),
        Videos: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.description('URL'),
                v.metadata({ examples: ['https://www.youtube.com/'] }),
              ),
            ),
            v.description('Videos URLs'),
            v.metadata({ examples: [['https://www.youtube.com/']] }),
          ),
        ),
        WeightKg: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        Width: v.optional(
          v.pipe(v.number(), v.description('SKU real width.'), v.metadata({ examples: [1] })),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          ActivateIfPossible: v.pipe(
            v.boolean(),
            v.description(
              'When set to `true`, this attribute will automatically update the SKU as active once associated with an image or an active component.',
            ),
          ),
          CommercialConditionId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Used to define SKU specific promotions or installment rules. In case of no specific condition, use `1` (default value). This field does not accept `0`. Find out more by reading [Registering a commercial condition](https://help.vtex.com/tutorial/registering-a-commercial-condition--tutorials_445).',
            ),
          ),
          CreationDate: v.pipe(v.string(), v.description("Date and time of the SKU's creation.")),
          CubicWeight: v.pipe(
            v.number(),
            v.description(
              '[Cubic weight](https://help.vtex.com/en/tutorial/understanding-the-cubic-weight-factor--tutorials_128).',
            ),
          ),
          EstimatedDateArrival: v.pipe(
            v.nullable(v.string()),
            v.description(
              'SKU estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format, when the product is on pre-sale. You must take into consideration both the launch date and the freight calculation for the arrival date.',
            ),
          ),
          Height: v.pipe(v.number(), v.description('SKU real height.')),
          Id: v.pipe(v.pipe(v.number(), v.integer()), v.description('SKU unique identifier.')),
          IsActive: v.pipe(
            v.boolean(),
            v.description('Shows if the SKU is active (`true`) or not (`false`).'),
          ),
          IsKit: v.pipe(
            v.boolean(),
            v.description(
              'Flag to set whether the product SKU is made up of one or more SKUs, thereby becoming a bundle. Must be enabled if you are adding a bundle. Once activated, the flag cannot be reverted.',
            ),
          ),
          KitItensSellApart: v.pipe(
            v.boolean(),
            v.description('Defines if Kit components can be sold apart.'),
          ),
          Length: v.pipe(v.number(), v.description('SKU real length.')),
          ManufacturerCode: v.pipe(
            v.string(),
            v.description(
              'Provided by the manufacturers to identify their product. This field should be filled in if the product has a specific manufacturer’s code.',
            ),
          ),
          MeasurementUnit: v.pipe(
            v.string(),
            v.description(
              "Used only in cases when you need to convert the unit of measure for sale. If a product is sold in boxes for example, but customers want to buy per square meter (m²). In common cases, use `'un'`.",
            ),
            v.metadata({ examples: ['un'] }),
          ),
          ModalType: v.pipe(
            v.nullable(v.string()),
            v.description(
              'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
            ),
          ),
          Name: v.pipe(
            v.string(),
            v.description(
              'SKU name, meaning the variation of the previously added product. For example: **Product** - _Fridge_, **SKU** - _110V_.',
            ),
          ),
          PackagedHeight: v.pipe(
            v.number(),
            v.description('Height used for shipping calculation.'),
          ),
          PackagedLength: v.pipe(
            v.number(),
            v.description('Length used for shipping calculation.'),
          ),
          PackagedWeightKg: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Weight used for shipping calculation, in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
            ),
          ),
          PackagedWidth: v.pipe(v.number(), v.description('Width used for shipping calculation.')),
          ProductId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('ID of the Product associated with this SKU.'),
          ),
          RefId: v.pipe(
            v.string(),
            v.description(
              'Reference code used internally for organizational purposes. Must be unique. It is not required only if EAN code already exists. If not, this field must be provided.',
            ),
          ),
          RewardValue: v.pipe(
            v.number(),
            v.description(
              'Credit that the customer receives when finalizing an order of one specific SKU unit. By filling this field out with `1`, the customer gets U$ 1 credit on the site.',
            ),
          ),
          UnitMultiplier: v.pipe(
            v.number(),
            v.description(
              'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
            ),
          ),
          Videos: v.pipe(
            v.array(v.pipe(v.string(), v.description('Video URL.'))),
            v.description('Videos URLs.'),
          ),
          WeightKg: v.pipe(
            v.number(),
            v.description(
              'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
            ),
          ),
          Width: v.pipe(v.number(), v.description('SKU real width.')),
        }),
      ),
    ),
  getApiCatalogPvtStockkeepingunitSkuIdAttachment: oc
    .route({
      method: 'GET',
      path: '/api/catalog/pvt/stockkeepingunit/{skuId}/attachment',
      tags: ['SKU Attachment'],
      summary: 'Get SKU Attachments by SKU ID',
      description:
        'Retrieves existing SKU Attachments by SKU ID. \r\n## Response body example\r\n\r\n```json\r\n[\r\n    {\r\n        "Id": 97,\r\n        "AttachmentId": 1,\r\n        "SkuId": 1\r\n    }\r\n]\r\n```',
    })
    .input(
      v.object({
        skuId: v.pipe(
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
      v.pipe(
        v.array(
          v.pipe(
            v.partial(
              v.object({
                AttachmentId: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Attachment ID.'),
                  v.metadata({ examples: [1] }),
                ),
                Id: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description("Identifier of the SKU's association to the attachment."),
                  v.metadata({ examples: [31] }),
                ),
                SkuId: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Unique identifier of the SKU.'),
                  v.metadata({ examples: [7] }),
                ),
              }),
            ),
            v.description(
              'Object containing information about the association between the SKU and the attachment.',
            ),
          ),
        ),
        v.description(
          'Array of objects with information about the association between the attachments and the SKU.',
        ),
      ),
    ),
  getApiCatalogPvtStockkeepingunitSkuIdComplement: oc
    .route({
      method: 'GET',
      path: '/api/catalog/pvt/stockkeepingunit/{skuId}/complement',
      tags: ['SKU Complement'],
      summary: 'Get SKU Complement by SKU ID',
      description:
        'Retrieves an existing SKU Complement by its SKU ID. \r\n\r\n## Response body example\r\n\r\n```json\r\n[\r\n    {\r\n        "Id": 61,\r\n        "SkuId": 7,\r\n        "ParentSkuId": 1,\r\n        "ComplementTypeId": 1\r\n    }\r\n]\r\n```',
    })
    .input(
      v.object({
        skuId: v.pipe(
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
    .output(SkuComplementSchema),
  getApiCatalogPvtStockkeepingunitSkuIdComplementComplementTypeId: oc
    .route({
      method: 'GET',
      path: '/api/catalog/pvt/stockkeepingunit/{skuId}/complement/{complementTypeId}',
      tags: ['SKU Complement'],
      summary: 'Get SKU Complements by Complement Type ID',
      description:
        'Retrieves all the existing SKU Complements with the same Complement Type ID of a specific SKU. \r\n\r\n## Response body example\r\n\r\n```json\r\n[\r\n    {\r\n        "Id": 61,\r\n        "SkuId": 7,\r\n        "ParentSkuId": 1,\r\n        "ComplementTypeId": 1\r\n    }\r\n]\r\n```',
    })
    .input(
      v.object({
        skuId: v.pipe(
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
        complementTypeId: v.pipe(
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
    .output(SkuComplementSchema),
  getApiCatalogPvtStockkeepingunitSkuIdEan: oc
    .route({
      method: 'GET',
      path: '/api/catalog/pvt/stockkeepingunit/{skuId}/ean',
      tags: ['SKU EAN'],
      summary: 'Get EAN by SKU ID',
      description:
        'Retrieves the EAN of the SKU. \r\n## Response body example\r\n\r\n```json\r\n[\r\n    "1234567890123"\r\n]\r\n```',
    })
    .input(
      v.object({
        skuId: v.pipe(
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
      v.pipe(
        v.array(
          v.pipe(v.string(), v.description('EAN.'), v.metadata({ examples: ['1234567890123'] })),
        ),
        v.description('Array with EANs associated with the SKU.'),
      ),
    ),
  deleteApiCatalogPvtStockkeepingunitSkuIdEan: oc
    .route({
      method: 'DELETE',
      path: '/api/catalog/pvt/stockkeepingunit/{skuId}/ean',
      tags: ['SKU EAN'],
      summary: 'Delete all SKU EAN values',
      description: 'Deletes all EAN values of an SKU.',
    })
    .input(
      v.object({
        skuId: v.pipe(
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
  postApiCatalogPvtStockkeepingunitSkuIdEanEan: oc
    .route({
      method: 'POST',
      path: '/api/catalog/pvt/stockkeepingunit/{skuId}/ean/{ean}',
      tags: ['SKU EAN'],
      summary: 'Create SKU EAN',
      description: 'Creates or updates the EAN value of an SKU.',
    })
    .input(
      v.object({
        skuId: v.pipe(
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
        ean: v.pipe(v.string(), v.metadata({ examples: ['1234567'] })),
      }),
    ),
  deleteApiCatalogPvtStockkeepingunitSkuIdEanEan: oc
    .route({
      method: 'DELETE',
      path: '/api/catalog/pvt/stockkeepingunit/{skuId}/ean/{ean}',
      tags: ['SKU EAN'],
      summary: 'Delete SKU EAN',
      description: 'Deletes the EAN value of an SKU.',
    })
    .input(
      v.object({
        skuId: v.pipe(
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
        ean: v.pipe(v.string(), v.metadata({ examples: ['ABC123'] })),
      }),
    ),
  getApiCatalogPvtStockkeepingunitSkuIdFile: oc
    .route({
      method: 'GET',
      path: '/api/catalog/pvt/stockkeepingunit/{skuId}/file',
      tags: ['SKU File'],
      summary: 'Get SKU Files',
      description:
        'Gets general information about all Files in the SKU. \r\n## Response body example\r\n\r\n```json\r\n[\r\n    {\r\n        "Id": 549,\r\n        "ArchiveId": 155485,\r\n        "SkuId": 310118490,\r\n        "Name": "chimera-cat-quimera-5",\r\n        "IsMain": true,\r\n        "Label": "miau"\r\n    },\r\n    {\r\n        "Id": 550,\r\n        "ArchiveId": 155486,\r\n        "SkuId": 310118490,\r\n        "Name": "Gato-siames",\r\n        "IsMain": false,\r\n        "Label": "Gato siames"\r\n    },\r\n    {\r\n        "Id": 555,\r\n        "ArchiveId": 155491,\r\n        "SkuId": 310118490,\r\n        "Name": "Cat-Sleeping-Pics",\r\n        "IsMain": false,\r\n        "Label": null\r\n    }\r\n]\r\n```',
    })
    .input(
      v.object({
        skuId: v.pipe(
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
      v.pipe(
        v.array(
          v.pipe(
            v.partial(
              v.object({
                ArchiveId: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Unique identifier of the Image.'),
                  v.metadata({ examples: [1] }),
                ),
                Id: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Unique identifier of the association of the Image to the SKU.'),
                  v.metadata({ examples: [1] }),
                ),
                IsMain: v.pipe(
                  v.boolean(),
                  v.description('Defines if the Image is the Main Image of the SKU.'),
                  v.metadata({ examples: [true] }),
                ),
                Label: v.pipe(
                  v.nullable(v.string()),
                  v.description('Image label.'),
                  v.metadata({ examples: ['cat'] }),
                ),
                Name: v.pipe(
                  v.string(),
                  v.description('Image name.'),
                  v.metadata({ examples: ['cat-picture'] }),
                ),
                SkuId: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Unique identifier of the SKU.'),
                  v.metadata({ examples: [1] }),
                ),
              }),
            ),
            v.description("Object containing each SKU File's information."),
          ),
        ),
        v.description('Array with objects containing SKU Files information.'),
        v.metadata({
          examples: [
            [
              {
                ArchiveId: 155485,
                Id: 549,
                IsMain: true,
                Label: 'miau',
                Name: 'chimera-cat-quimera-5',
                SkuId: 310118490,
              },
              {
                ArchiveId: 155486,
                Id: 550,
                IsMain: false,
                Label: 'Gato siames',
                Name: 'Gato-siames',
                SkuId: 310118490,
              },
              {
                ArchiveId: 155491,
                Id: 555,
                IsMain: false,
                Label: null,
                Name: 'Cat-Sleeping-Pics',
                SkuId: 310118490,
              },
            ],
          ],
        }),
      ),
    ),
  postApiCatalogPvtStockkeepingunitSkuIdFile: oc
    .route({
      method: 'POST',
      path: '/api/catalog/pvt/stockkeepingunit/{skuId}/file',
      tags: ['SKU File'],
      summary: 'Create SKU File',
      description:
        'Creates a new Image for an SKU based on its URL or on a form-data request body. \r\n## Request body example\r\n\r\n```json\r\n{\r\n      "IsMain": true,\r\n      "Label": "",\r\n      "Name": "Royal-Canin-Feline-Urinary-SO",\r\n      "Text": null,\r\n      "Url": "https://1.bp.blogspot.com/_SLQk9aAv9-o/S7NNbJPv7NI/AAAAAAAAAN8/V1LcO0ViDc4/s1600/waterbottle.jpg"\r\n      \r\n}\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n      "Id": 503,\r\n      "ArchiveId": 155491,\r\n      "SkuId": 1,\r\n      "Name": "Royal-Canin-Feline-Urinary-SO",\r\n      "IsMain": true,\r\n      "Label": ""\r\n}\r\n```',
    })
    .input(
      v.object({
        skuId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [123456] }),
        ),
        IsMain: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Defines if the Image is the main image of the SKU.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        Label: v.optional(
          v.pipe(v.string(), v.description('SKU image label.'), v.metadata({ examples: ['Main'] })),
        ),
        Name: v.pipe(
          v.string(),
          v.description('SKU image name.'),
          v.metadata({ examples: ['Nike-Red-Janoski-1'] }),
        ),
        Text: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('General text of the image.'),
            v.metadata({ examples: ['Nike-Red-Janoski'] }),
          ),
        ),
        Url: v.pipe(
          v.string(),
          v.description(
            "External Image's URL.  The URL must start with the protocol identifier (`http://` or `https://`) and end with the file extension (`.jpg`, `.png` or `.gif`).",
          ),
          v.metadata({
            examples: ['https://m.media-amazon.com/images/I/610G2-sJx5L._AC_UX695_.jpg'],
          }),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          ArchiveId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Unique identifier of the image file.'),
          ),
          Id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'ID of the association of the SKU and the image (`SkuFileId`). This is the ID that is used to update or delete it.',
            ),
          ),
          IsMain: v.pipe(
            v.boolean(),
            v.description('Set the image as the main image for the product.'),
          ),
          Label: v.pipe(v.string(), v.description('Image label.')),
          SkuId: v.pipe(v.pipe(v.number(), v.integer()), v.description('SKU ID.')),
        }),
      ),
    ),
  deleteApiCatalogPvtStockkeepingunitSkuIdFile: oc
    .route({
      method: 'DELETE',
      path: '/api/catalog/pvt/stockkeepingunit/{skuId}/file',
      tags: ['SKU File'],
      summary: 'Delete All SKU Files',
      description: 'Deletes all SKU Image Files.',
    })
    .input(
      v.object({
        skuId: v.pipe(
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
  putApiCatalogPvtStockkeepingunitSkuIdFileSkuFileId: oc
    .route({
      method: 'PUT',
      path: '/api/catalog/pvt/stockkeepingunit/{skuId}/file/{skuFileId}',
      tags: ['SKU File'],
      summary: 'Update SKU File',
      description:
        'Updates a new Image on an SKU based on its URL or on a form-data request body. \r\n## Request body example\r\n\r\n```json\r\n{\r\n    "IsMain": true,\r\n    "Label": null,\r\n    "Name": "toilet-paper",\r\n    "Text": null,\r\n    "Url": "https://images-na.ssl-images-amazon.com/images/I/81DLLXaGI7L._SL1500_.jpg"\r\n}\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 508,\r\n    "ArchiveId": 155491,\r\n    "SkuId": 7,\r\n    "IsMain": true,\r\n    "Label": null\r\n}\r\n```',
    })
    .input(
      v.object({
        skuId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [123456] }),
        ),
        skuFileId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [517] }),
        ),
        IsMain: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Defines if the Image is the main image of the SKU.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        Label: v.optional(
          v.pipe(v.string(), v.description('SKU image label.'), v.metadata({ examples: ['Main'] })),
        ),
        Name: v.pipe(
          v.string(),
          v.description('SKU image name.'),
          v.metadata({ examples: ['Nike-Red-Janoski-1'] }),
        ),
        Text: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('General text of the image.'),
            v.metadata({ examples: ['Nike-Red-Janoski'] }),
          ),
        ),
        Url: v.pipe(
          v.string(),
          v.description(
            "External Image's URL.  The URL must start with the protocol identifier (`http://` or `https://`) and end with the file extension (`.jpg`, `.png` or `.gif`).",
          ),
          v.metadata({
            examples: ['https://m.media-amazon.com/images/I/610G2-sJx5L._AC_UX695_.jpg'],
          }),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          ArchiveId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Unique identifier of the image file.'),
          ),
          Id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'ID of the association of the SKU and the image (`SkuFileId`). This is the ID that is used to update or delete it.',
            ),
          ),
          IsMain: v.pipe(
            v.boolean(),
            v.description('Set the image as the main image for the product.'),
          ),
          Label: v.pipe(v.string(), v.description('Image label.')),
          SkuId: v.pipe(v.pipe(v.number(), v.integer()), v.description('SKU ID.')),
        }),
      ),
    ),
  deleteApiCatalogPvtStockkeepingunitSkuIdFileSkuFileId: oc
    .route({
      method: 'DELETE',
      path: '/api/catalog/pvt/stockkeepingunit/{skuId}/file/{skuFileId}',
      tags: ['SKU File'],
      summary: 'Delete SKU Image File',
      description: 'Deletes a specific SKU Image File.',
    })
    .input(
      v.object({
        skuId: v.pipe(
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
        skuFileId: v.pipe(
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
  getApiCatalogPvtStockkeepingunitSkuIdSpecification: oc
    .route({
      method: 'GET',
      path: '/api/catalog/pvt/stockkeepingunit/{skuId}/specification',
      tags: ['SKU Specification'],
      summary: 'Get SKU Specifications',
      description:
        'Retrieves information about an SKU\'s Specifications. \r\n## Response body example\r\n\r\n```json\r\n[\r\n    {\r\n        "Id": 427,\r\n        "SkuId": 7,\r\n        "FieldId": 32,\r\n        "FieldValueId": 131,\r\n        "Text": "500g"\r\n    },\r\n    {\r\n        "Id": 428,\r\n        "SkuId": 7,\r\n        "FieldId": 40,\r\n        "FieldValueId": 133,\r\n        "Text": "A"\r\n    }\r\n]\r\n```',
    })
    .input(
      v.object({
        skuId: v.pipe(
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
    .output(v.array(SKUSpecificationResponseSchema)),
  postApiCatalogPvtStockkeepingunitSkuIdSpecification: oc
    .route({
      method: 'POST',
      path: '/api/catalog/pvt/stockkeepingunit/{skuId}/specification',
      tags: ['SKU Specification'],
      summary: 'Associate SKU Specification',
      description:
        'Associates a previously created Specification to an SKU. \r\n## Request body example\r\n\r\n```json\r\n{\r\n    "FieldId": 65,\r\n    "FieldValueId": 138\r\n}\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 730,\r\n    "SkuId": 31,\r\n    "FieldId": 65,\r\n    "FieldValueId": 138,\r\n    "Text": "Size"\r\n}\r\n```',
    })
    .input(
      v.object({
        skuId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1234568387] }),
        ),
        FieldId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Specification ID.'),
          v.metadata({ examples: [13] }),
        ),
        FieldValueId: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Specification Value ID. Required only for `FieldTypeId` as `5`, `6` and `7`.',
            ),
            v.metadata({ examples: [101] }),
          ),
        ),
      }),
    )
    .output(SKUSpecificationResponseSchema),
  putApiCatalogPvtStockkeepingunitSkuIdSpecification: oc
    .route({
      method: 'PUT',
      path: '/api/catalog/pvt/stockkeepingunit/{skuId}/specification',
      tags: ['SKU Specification'],
      summary: 'Update SKU Specification',
      description:
        'Updates an existing Specification on an existing SKU. This endpoint only updates the `FieldValueId`. \r\n## Request body example\r\n\r\n```json\r\n{\r\n  "Id": 65,\r\n  "SkuId": 21,\r\n  "FieldId": 32,\r\n  "FieldValueId": 131,\r\n  "Text": "Red"\r\n}\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n  "Id": 65,\r\n  "SkuId": 21,\r\n  "FieldId": 32,\r\n  "FieldValueId": 131,\r\n  "Text": "Red"\r\n}\r\n```',
    })
    .input(
      v.object({
        skuId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [21] }),
        ),
        FieldId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Specification unique identifier. This field cannot be updated.'),
          v.metadata({ examples: [32] }),
        ),
        FieldValueId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Specification value unique identifier. This field can only be updated with other values of the same `FieldId`.',
          ),
          v.metadata({ examples: [131] }),
        ),
        Id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Specification and SKU association unique identifier. This field cannot be updated.',
          ),
          v.metadata({ examples: [65] }),
        ),
        SkuId: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('SKU unique identifier. This field cannot be updated.'),
            v.metadata({ examples: [21] }),
          ),
        ),
        Text: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specification Value Name. This field is automatically updated if the `FieldValue` is updated. Otherwise, the value cannot be modified.',
            ),
            v.metadata({ examples: ['Red'] }),
          ),
        ),
      }),
    )
    .output(v.array(SKUSpecificationResponseSchema)),
  deleteApiCatalogPvtStockkeepingunitSkuIdSpecification: oc
    .route({
      method: 'DELETE',
      path: '/api/catalog/pvt/stockkeepingunit/{skuId}/specification',
      tags: ['SKU Specification'],
      summary: 'Delete all SKU Specifications',
      description: 'Deletes all SKU Specifications.',
    })
    .input(
      v.object({
        skuId: v.pipe(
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
  deleteApiCatalogPvtStockkeepingunitSkuIdSpecificationSpecificationId: oc
    .route({
      method: 'DELETE',
      path: '/api/catalog/pvt/stockkeepingunit/{skuId}/specification/{specificationId}',
      tags: ['SKU Specification'],
      summary: 'Delete SKU Specification',
      description: 'Deletes a specific SKU Specification.',
    })
    .input(
      v.object({
        skuId: v.pipe(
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
        specificationId: v.pipe(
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
  putApiCatalogPvtStockkeepingunitSkuIdSpecificationvalue: oc
    .route({
      method: 'PUT',
      path: '/api/catalog/pvt/stockkeepingunit/{skuId}/specificationvalue',
      tags: ['SKU Specification'],
      summary: 'Associate SKU specification using specification name and group name',
      description:
        'Associates a specification to an SKU using specification name and group name. Automatically creates the informed group, specification and values if they had not been created before.\r\n\r\n ## Request body example\r\n\r\n```json\r\n{\r\n    "FieldName": "Size",\r\n    "GroupName": "Sizes",\r\n    "RootLevelSpecification": false,\r\n    "FieldValues": [\r\n        "M"\r\n        ]\r\n}\r\n```\r\n \r\n \r\n## Response body example\r\n\r\n```json\r\n[\r\n    {\r\n        "Id": 419,\r\n        "SkuId": 5,\r\n        "FieldId": 22,\r\n        "FieldValueId": 62,\r\n        "Text": "M"\r\n    }\r\n]\r\n```\r\n',
    })
    .input(
      v.object({
        skuId: v.pipe(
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
        FieldName: v.pipe(
          v.string(),
          v.description('Specification name.'),
          v.metadata({ examples: ['Material'] }),
        ),
        FieldValues: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.description('Specification value.'),
              v.metadata({ examples: ['M'] }),
            ),
          ),
          v.description(
            'Array of specification values. SKU Specifications must contain only one value.',
          ),
          v.metadata({ examples: [['M']] }),
        ),
        GroupName: v.pipe(
          v.string(),
          v.description('Group name.'),
          v.metadata({ examples: ['Composition'] }),
        ),
        RootLevelSpecification: v.pipe(
          v.boolean(),
          v.description('Root level specification.'),
          v.metadata({ examples: [true] }),
        ),
      }),
    )
    .output(
      v.pipe(
        v.array(
          v.pipe(
            v.partial(
              v.object({
                FieldId: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Specification ID.'),
                ),
                FieldValueId: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Current specification value ID.'),
                ),
                Id: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('ID of the association of the SKU and the specification.'),
                ),
                SkuId: v.pipe(v.pipe(v.number(), v.integer()), v.description('SKU ID.')),
                Text: v.pipe(v.string(), v.description('Current specification value text.')),
              }),
            ),
            v.description('Object with information of the specification.'),
          ),
        ),
        v.description('Array with information of all SKU specifications.'),
        v.metadata({
          examples: [[{ FieldId: 29, FieldValueId: 76, Id: 418, SkuId: 5, Text: 'M' }]],
        }),
      ),
    ),
  getApiCatalogPvtStockkeepingunitkit: oc
    .route({
      method: 'GET',
      path: '/api/catalog/pvt/stockkeepingunitkit',
      tags: ['SKU Kit'],
      summary: 'Get SKU Kit by SKU ID or Parent SKU ID',
      description:
        'Retrieves general information about the components of an SKU Kit by SKU ID or Parent SKU ID. \r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 7,\r\n    "StockKeepingUnitParent": 7,\r\n    "StockKeepingUnitId": 1,\r\n    "Quantity": 1,\r\n    "UnitPrice": 50.0000\r\n}\r\n```',
    })
    .input(
      v.object({
        skuId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        parentSkuId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
      }),
    )
    .output(SkuKitSchema),
  postApiCatalogPvtStockkeepingunitkit: oc
    .route({
      method: 'POST',
      path: '/api/catalog/pvt/stockkeepingunitkit',
      tags: ['SKU Kit'],
      summary: 'Create SKU Kit',
      description:
        'Adds a component to a specific Kit. \r\n## Request body example\r\n\r\n```json\r\n{\r\n    "StockKeepingUnitParent": 7,\r\n    "StockKeepingUnitId": 1,\r\n    "Quantity": 1,\r\n    "UnitPrice": 50.0000\r\n}\r\n``` \r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 7,\r\n    "StockKeepingUnitParent": 7,\r\n    "StockKeepingUnitId": 1,\r\n    "Quantity": 1,\r\n    "UnitPrice": 50.0000\r\n}\r\n```',
    })
    .input(
      v.object({
        Quantity: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Component quantity.'),
          v.metadata({ examples: [3] }),
        ),
        StockKeepingUnitId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Component SKU ID.'),
          v.metadata({ examples: [31018374] }),
        ),
        StockKeepingUnitParent: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('SKU ID of the SKU Kit.'),
          v.metadata({ examples: [31018373] }),
        ),
        UnitPrice: v.pipe(
          v.number(),
          v.description('Component price per unit.'),
          v.metadata({ examples: [15.5] }),
        ),
      }),
    )
    .output(SkuKitSchema),
  deleteApiCatalogPvtStockkeepingunitkit: oc
    .route({
      method: 'DELETE',
      path: '/api/catalog/pvt/stockkeepingunitkit',
      tags: ['SKU Kit'],
      summary: 'Delete SKU Kit by SKU ID or Parent SKU ID',
      description:
        'Deletes all Kit’s components based on the Parent SKU ID or deletes a specific Kit’s component based on the SKU ID.',
    })
    .input(
      v.object({
        skuId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        parentSkuId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
      }),
    ),
  getApiCatalogPvtStockkeepingunitkitKitId: oc
    .route({
      method: 'GET',
      path: '/api/catalog/pvt/stockkeepingunitkit/{kitId}',
      tags: ['SKU Kit'],
      summary: 'Get SKU Kit',
      description: 'Retrieves general information about a component of a Kit.',
    })
    .input(
      v.object({
        kitId: v.pipe(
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
    .output(SkuKitSchema),
  deleteApiCatalogPvtStockkeepingunitkitKitId: oc
    .route({
      method: 'DELETE',
      path: '/api/catalog/pvt/stockkeepingunitkit/{kitId}',
      tags: ['SKU Kit'],
      summary: 'Delete SKU Kit by KitId',
      description: 'Deletes a specific Kit’s component based on its Kit ID.',
    })
    .input(
      v.object({
        kitId: v.pipe(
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
  postApiCatalogPvtSubcollection: oc
    .route({
      method: 'POST',
      path: '/api/catalog/pvt/subcollection',
      tags: ['Legacy Subcollection'],
      summary: 'Create Subcollection',
      description:
        ' >⚠️ There are two ways to configure collections, through Legacy CMS Portal or using the Beta Collection module. This endpoint is compatible with [collections configured through the Legacy CMS Portal](https://help.vtex.com/en/tutorial/adding-collections-cms--2YBy6P6X0NFRpkD2ZBxF6L).\n\nCreates a new Subcollection, which is a [Group](https://help.vtex.com/en/tutorial/adding-collections-cms--2YBy6P6X0NFRpkD2ZBxF6L#group-types) within a  Collection. A Subcollection can be either “Exclusive” (all the products contained in it will not be used) or “Inclusive” (all the products contained in it will be used).\r\n## Request body example\r\n\r\n```json\r\n{\r\n    "CollectionId": 149,\r\n    "Name": "Test",\r\n    "Type": "Exclusive",\r\n    "PreSale": true,\r\n    "Release": false\r\n}\r\n```\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 13,\r\n    "CollectionId": 149,\r\n    "Name": "Test",\r\n    "Type": "Exclusive",\r\n    "PreSale": true,\r\n    "Release": false\r\n}\r\n```',
    })
    .input(
      v.object({
        CollectionId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('SubCollection ID.'),
          v.metadata({ examples: [17] }),
        ),
        Name: v.pipe(
          v.string(),
          v.description('SubCollection Name.'),
          v.metadata({ examples: ['group 1'] }),
        ),
        PreSale: v.pipe(
          v.boolean(),
          v.description('Defines PreSale date.'),
          v.metadata({ examples: [false] }),
        ),
        Release: v.pipe(
          v.boolean(),
          v.description('Defines Release date.'),
          v.metadata({ examples: [false] }),
        ),
        Type: v.pipe(
          v.string(),
          v.description(
            'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
          ),
          v.metadata({ examples: ['Inclusive'] }),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          CollectionId: v.pipe(v.pipe(v.number(), v.integer()), v.description('Collection ID.')),
          Id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Subcollection ID.')),
          Name: v.pipe(v.string(), v.description('Subcollection Name.')),
          PreSale: v.pipe(v.boolean(), v.description('Defines if the collection is on PreSale.')),
          Release: v.pipe(
            v.boolean(),
            v.description('Defines if the collection is a new released one.'),
          ),
          Type: v.pipe(
            v.string(),
            v.description(
              'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
            ),
          ),
        }),
      ),
    ),
  getApiCatalogPvtSubcollectionSubCollectionId: oc
    .route({
      method: 'GET',
      path: '/api/catalog/pvt/subcollection/{subCollectionId}',
      tags: ['Legacy Subcollection'],
      summary: 'Get Subcollection',
      description:
        ' >⚠️ There are two ways to configure collections, through Legacy CMS Portal or using the Beta Collection module. This endpoint is compatible with [collections configured through the Legacy CMS Portal](https://help.vtex.com/en/tutorial/adding-collections-cms--2YBy6P6X0NFRpkD2ZBxF6L).\n\nRetrieves information about a Subcollection, which is a [Group](https://help.vtex.com/en/tutorial/adding-collections-cms--2YBy6P6X0NFRpkD2ZBxF6L#group-types) within a  Collection.\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 13,\r\n    "CollectionId": 149,\r\n    "Name": "Test",\r\n    "Type": "Exclusive",\r\n    "PreSale": true,\r\n    "Release": false\r\n}\r\n```',
    })
    .input(
      v.object({
        subCollectionId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [17] }),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          CollectionId: v.pipe(v.pipe(v.number(), v.integer()), v.description('Collection ID.')),
          Id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Subcollection ID.')),
          Name: v.pipe(v.string(), v.description('Subcollection Name.')),
          PreSale: v.pipe(v.boolean(), v.description('Defines if the collection is on PreSale.')),
          Release: v.pipe(
            v.boolean(),
            v.description('Defines if the collection is a new released one.'),
          ),
          Type: v.pipe(
            v.string(),
            v.description(
              'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
            ),
          ),
        }),
      ),
    ),
  putApiCatalogPvtSubcollectionSubCollectionId: oc
    .route({
      method: 'PUT',
      path: '/api/catalog/pvt/subcollection/{subCollectionId}',
      tags: ['Legacy Subcollection'],
      summary: 'Update Subcollection',
      description:
        ' >⚠️ There are two ways to configure collections, through Legacy CMS Portal or using the Beta Collection module. This endpoint is compatible with [collections configured through the Legacy CMS Portal](https://help.vtex.com/en/tutorial/adding-collections-cms--2YBy6P6X0NFRpkD2ZBxF6L).\n\nUpdates a previously created Subcollection, which is a [Group](https://help.vtex.com/en/tutorial/adding-collections-cms--2YBy6P6X0NFRpkD2ZBxF6L#group-types) within a  Collection.\r\n\r\n## Request or response body example\r\n\r\n```json\r\n{\r\n    "CollectionId": 149,\r\n    "Name": "Test",\r\n    "Type": "Exclusive",\r\n    "PreSale": true,\r\n    "Release": false\r\n}\r\n```',
    })
    .input(
      v.object({
        subCollectionId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [17] }),
        ),
        CollectionId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Collection ID.'),
          v.metadata({ examples: [17] }),
        ),
        Name: v.pipe(
          v.string(),
          v.description('Subcollection Name.'),
          v.metadata({ examples: ['group 1'] }),
        ),
        PreSale: v.pipe(
          v.boolean(),
          v.description('Defines PreSale date.'),
          v.metadata({ examples: [false] }),
        ),
        Release: v.pipe(
          v.boolean(),
          v.description('Defines Release date.'),
          v.metadata({ examples: [false] }),
        ),
        Type: v.pipe(
          v.string(),
          v.description(
            'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
          ),
          v.metadata({ examples: ['Inclusive'] }),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          CollectionId: v.pipe(v.pipe(v.number(), v.integer()), v.description('Collection ID.')),
          Id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Subcollection ID.')),
          Name: v.pipe(v.string(), v.description('Subcollection Name.')),
          PreSale: v.pipe(v.boolean(), v.description('Defines if the collection is on PreSale.')),
          Release: v.pipe(
            v.boolean(),
            v.description('Defines if the collection is a new released one.'),
          ),
          Type: v.pipe(
            v.string(),
            v.description(
              'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
            ),
          ),
        }),
      ),
    ),
  deleteApiCatalogPvtSubcollectionSubCollectionId: oc
    .route({
      method: 'DELETE',
      path: '/api/catalog/pvt/subcollection/{subCollectionId}',
      tags: ['Legacy Subcollection'],
      summary: 'Delete Subcollection',
      description:
        ' >⚠️ There are two ways to configure collections, through Legacy CMS Portal or using the Beta Collection module. This endpoint is compatible with [collections configured through the Legacy CMS Portal](https://help.vtex.com/en/tutorial/adding-collections-cms--2YBy6P6X0NFRpkD2ZBxF6L).\n\nDeletes a previously created Subcollection, which is a [Group](https://help.vtex.com/en/tutorial/adding-collections-cms--2YBy6P6X0NFRpkD2ZBxF6L#group-types) within a  Collection.',
    })
    .input(
      v.object({
        subCollectionId: v.pipe(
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
  postApiCatalogPvtSubcollectionSubCollectionIdBrand: oc
    .route({
      method: 'POST',
      path: '/api/catalog/pvt/subcollection/{subCollectionId}/brand',
      tags: ['Legacy Subcollection'],
      summary: 'Associate Brand to Subcollection',
      description:
        ' >⚠️ There are two ways to configure collections, through Legacy CMS Portal or using the Beta Collection module. This endpoint is compatible with [collections configured through the Legacy CMS Portal](https://help.vtex.com/en/tutorial/adding-collections-cms--2YBy6P6X0NFRpkD2ZBxF6L).\n\nAssociates a single Brand to a Subcollection, which is a [Group](https://help.vtex.com/en/tutorial/adding-collections-cms--2YBy6P6X0NFRpkD2ZBxF6L#group-types) within a  Collection.\r\n## Request body example\r\n\r\n```json\r\n{\r\n    "BrandId": 2000000\r\n}\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "SubCollectionId": 17,\r\n    "BrandId": 2000000\r\n}\r\n```',
    })
    .input(
      v.object({
        subCollectionId: v.pipe(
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
        BrandId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Unique identifier of a Brand.'),
          v.metadata({ examples: [2000000] }),
        ),
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            BrandId: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Unique identifier of the Brand.'),
              v.metadata({ examples: [2000000] }),
            ),
            SubCollectionId: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Subcollection’s unique numerical identifier.'),
              v.metadata({ examples: [17] }),
            ),
          }),
        ),
        v.metadata({ examples: [{ BrandId: 2000000, SubCollectionId: 17 }] }),
      ),
    ),
  deleteApiCatalogPvtSubcollectionSubCollectionIdBrandBrandId: oc
    .route({
      method: 'DELETE',
      path: '/api/catalog/pvt/subcollection/{subCollectionId}/brand/{brandId}',
      tags: ['Legacy Subcollection'],
      summary: 'Delete Brand from Subcollection',
      description:
        ' >⚠️ There are two ways to configure collections, through Legacy CMS Portal or using the Beta Collection module. This endpoint is compatible with [collections configured through the Legacy CMS Portal](https://help.vtex.com/en/tutorial/adding-collections-cms--2YBy6P6X0NFRpkD2ZBxF6L).\n\nDeletes a Brand from a Subcollection, which is a [Group](https://help.vtex.com/en/tutorial/adding-collections-cms--2YBy6P6X0NFRpkD2ZBxF6L#group-types) within a  Collection.',
    })
    .input(
      v.object({
        subCollectionId: v.pipe(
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
        brandId: v.pipe(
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
  deleteApiCatalogPvtSubcollectionSubCollectionIdBrandCategoryId: oc
    .route({
      method: 'DELETE',
      path: '/api/catalog/pvt/subcollection/{subCollectionId}/brand/{categoryId}',
      tags: ['Legacy Subcollection'],
      summary: 'Delete Category from Subcollection',
      description:
        ' >⚠️ There are two ways to configure collections, through Legacy CMS Portal or using the Beta Collection module. This endpoint is compatible with [collections configured through the Legacy CMS Portal](https://help.vtex.com/en/tutorial/adding-collections-cms--2YBy6P6X0NFRpkD2ZBxF6L).\n\nDeletes a Category from a Subcollection, which is a [Group](https://help.vtex.com/en/tutorial/adding-collections-cms--2YBy6P6X0NFRpkD2ZBxF6L#group-types) within a  Collection.',
    })
    .input(
      v.object({
        subCollectionId: v.pipe(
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
        categoryId: v.pipe(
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
  postApiCatalogPvtSubcollectionSubCollectionIdCategory: oc
    .route({
      method: 'POST',
      path: '/api/catalog/pvt/subcollection/{subCollectionId}/category',
      tags: ['Legacy Subcollection'],
      summary: 'Associate Category to Subcollection',
      description:
        ' >⚠️ There are two ways to configure collections, through Legacy CMS Portal or using the Beta Collection module. This endpoint is compatible with [collections configured through the Legacy CMS Portal](https://help.vtex.com/en/tutorial/adding-collections-cms--2YBy6P6X0NFRpkD2ZBxF6L).\n\nAssociates a single Category to a Subcollection, which is a [Group](https://help.vtex.com/en/tutorial/adding-collections-cms--2YBy6P6X0NFRpkD2ZBxF6L#group-types) within a  Collection.\r\n## Request body example\r\n\r\n```json\r\n{\r\n    "CategoryId": 1\r\n}\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "SubCollectionId": 17,\r\n    "CategoryId": 1\r\n}\r\n```',
    })
    .input(
      v.object({
        subCollectionId: v.pipe(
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
        CategoryId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Unique identifier of a Category.'),
          v.metadata({ examples: [0] }),
        ),
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            CategoryId: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Unique identifier of the Category.'),
              v.metadata({ examples: [1] }),
            ),
            SubCollectionId: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Subcollection’s unique numerical identifier.'),
              v.metadata({ examples: [17] }),
            ),
          }),
        ),
        v.metadata({ examples: [{ CategoryId: 1, SubCollectionId: 17 }] }),
      ),
    ),
  postApiCatalogPvtSubcollectionSubCollectionIdStockkeepingunit: oc
    .route({
      method: 'POST',
      path: '/api/catalog/pvt/subcollection/{subCollectionId}/stockkeepingunit',
      tags: ['Legacy Subcollection'],
      summary: 'Add SKU to Subcollection',
      description:
        ' >⚠️ There are two ways to configure collections, through Legacy CMS Portal or using the Beta Collection module. This endpoint is compatible with [collections configured through the Legacy CMS Portal](https://help.vtex.com/en/tutorial/adding-collections-cms--2YBy6P6X0NFRpkD2ZBxF6L).\n\nAssociates a single SKU to a Subcollection, which is a [Group](https://help.vtex.com/en/tutorial/adding-collections-cms--2YBy6P6X0NFRpkD2ZBxF6L#group-types) within a  Collection.\r\n## Request body example\r\n\r\n```json\r\n{\r\n    "SkuId": 1\r\n}\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "SubCollectionId": 17,\r\n    "SkuId": 1\r\n}\r\n```',
    })
    .input(
      v.object({
        subCollectionId: v.pipe(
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
        SkuId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Unique identifier of an SKU.'),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            SkuId: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Unique identifier of the SKU.'),
              v.metadata({ examples: [1] }),
            ),
            SubCollectionId: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Subcollection’s unique numerical identifier.'),
              v.metadata({ examples: [17] }),
            ),
          }),
        ),
        v.metadata({ examples: [{ SkuId: 1, SubCollectionId: 17 }] }),
      ),
    ),
  deleteApiCatalogPvtSubcollectionSubCollectionIdStockkeepingunitSkuId: oc
    .route({
      method: 'DELETE',
      path: '/api/catalog/pvt/subcollection/{subCollectionId}/stockkeepingunit/{skuId}',
      tags: ['Legacy Subcollection'],
      summary: 'Delete SKU from Subcollection',
      description:
        ' >⚠️ There are two ways to configure collections, through Legacy CMS Portal or using the Beta Collection module. This endpoint is compatible with [collections configured through the Legacy CMS Portal](https://help.vtex.com/en/tutorial/adding-collections-cms--2YBy6P6X0NFRpkD2ZBxF6L).\n\nDeletes an SKU from a Subcollection, which is a [Group](https://help.vtex.com/en/tutorial/adding-collections-cms--2YBy6P6X0NFRpkD2ZBxF6L#group-types) within a  Collection.',
    })
    .input(
      v.object({
        subCollectionId: v.pipe(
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
        skuId: v.pipe(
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
  postApiCatalogPvtSupplier: oc
    .route({
      method: 'POST',
      path: '/api/catalog/pvt/supplier',
      tags: ['Supplier'],
      summary: 'Create Supplier',
      description:
        'Creates a new Supplier. \r\n## Request body example\r\n\r\n```json\r\n{\r\n    "Name": "Supplier",\r\n    "CorporateName": "TopStore",\r\n    "StateInscription": "",\r\n    "Cnpj": "33304981001272",\r\n    "Phone": "3333333333",\r\n    "CellPhone": "4444444444",\r\n    "CorportePhone": "5555555555",\r\n    "Email": "email@email.com",\r\n    "IsActive": true\r\n}\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 1,\r\n    "Name": "Supplier",\r\n    "CorporateName": "TopStore",\r\n    "StateInscription": "",\r\n    "Cnpj": "33304981001272",\r\n    "Phone": "3333333333",\r\n    "CellPhone": "4444444444",\r\n    "CorportePhone": "5555555555",\r\n    "Email": "email@email.com",\r\n    "IsActive": true\r\n}\r\n```',
    })
    .input(SupplierRequestSchema)
    .output(SupplierResponseSchema),
  putApiCatalogPvtSupplierSupplierId: oc
    .route({
      method: 'PUT',
      path: '/api/catalog/pvt/supplier/{supplierId}',
      tags: ['Supplier'],
      summary: 'Update Supplier',
      description:
        'Updates general information of an existing Supplier. \r\n## Request body example\r\n\r\n```json\r\n{\r\n    "Name": "Supplier",\r\n    "CorporateName": "TopStore",\r\n    "StateInscription": "",\r\n    "Cnpj": "33304981001272",\r\n    "Phone": "3333333333",\r\n    "CellPhone": "4444444444",\r\n    "CorportePhone": "5555555555",\r\n    "Email": "email@email.com",\r\n    "IsActive": true\r\n}\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 1,\r\n    "Name": "Supplier",\r\n    "CorporateName": "TopStore",\r\n    "StateInscription": "",\r\n    "Cnpj": "33304981001272",\r\n    "Phone": "3333333333",\r\n    "CellPhone": "4444444444",\r\n    "CorportePhone": "5555555555",\r\n    "Email": "email@email.com",\r\n    "IsActive": true\r\n}\r\n```',
    })
    .input(
      v.object({
        supplierId: v.pipe(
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
        CellPhone: v.pipe(
          v.string(),
          v.description('Supplier Cellphone.'),
          v.metadata({ examples: ['4444444444'] }),
        ),
        Cnpj: v.pipe(
          v.string(),
          v.description('Corporate legal ID.'),
          v.metadata({ examples: ['33304981001272'] }),
        ),
        CorporateName: v.pipe(
          v.string(),
          v.description('Supplier Corporate Name.'),
          v.metadata({ examples: ['TopStore'] }),
        ),
        CorportePhone: v.pipe(
          v.string(),
          v.description('Supplier Corporate Phone.'),
          v.metadata({ examples: ['5555555555'] }),
        ),
        Email: v.pipe(
          v.string(),
          v.description('Supplier email.'),
          v.metadata({ examples: ['email@email.com'] }),
        ),
        IsActive: v.pipe(
          v.boolean(),
          v.description('Defines if the Supplier is active (`true`) or not (`false`).'),
          v.metadata({ examples: [false] }),
        ),
        Name: v.pipe(
          v.string(),
          v.description('Supplier Name.'),
          v.metadata({ examples: ['Supplier'] }),
        ),
        Phone: v.pipe(
          v.string(),
          v.description('Supplier Phone.'),
          v.metadata({ examples: ['3333333333'] }),
        ),
        StateInscription: v.pipe(
          v.string(),
          v.description('State Inscription.'),
          v.metadata({ examples: ['123456'] }),
        ),
      }),
    )
    .output(SupplierResponseSchema),
  deleteApiCatalogPvtSupplierSupplierId: oc
    .route({
      method: 'DELETE',
      path: '/api/catalog/pvt/supplier/{supplierId}',
      tags: ['Supplier'],
      summary: 'Delete Supplier',
      description: 'Deletes an existing Supplier.',
    })
    .input(
      v.object({
        supplierId: v.pipe(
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
  getApiCatalogSystemPubCategoryTreeCategoryLevels: oc
    .route({
      method: 'GET',
      path: '/api/catalog_system/pub/category/tree/{categoryLevels}',
      tags: ['Category'],
      summary: 'Get Category Tree',
      description:
        'Retrieves the Category Tree of your store. Get all the category levels registered in the Catalog or define the level up to which you want to get.  \r\n> 📘 Onboarding guide \r\n>\r\n> Check the new [Catalog onboarding guide](https://developers.vtex.com/vtex-rest-api/docs/catalog-overview). We created this guide to improve the onboarding experience for developers at VTEX. It assembles all documentation on our Developer Portal about Catalog and is organized by focusing on the developer\'s journey. \r\n## Response body example\r\n\r\n```json\r\n[\r\n    {\r\n        "id": 1,\r\n        "name": "Alimentação",\r\n        "hasChildren": true,\r\n        "url": "https://lojadobreno.vtexcommercestable.com.br/alimentacao",\r\n        "children": [\r\n            {\r\n                "id": 6,\r\n                "name": "Bebedouro",\r\n                "hasChildren": false,\r\n                "url": "https://lojadobreno.vtexcommercestable.com.br/alimentacao/bebedouro",\r\n                "children": [],\r\n                "Title": "Bebedouro para Gatos",\r\n                "MetaTagDescription": ""\r\n            },\r\n            {\r\n                "id": 7,\r\n                "name": "Comedouro",\r\n                "hasChildren": false,\r\n                "url": "https://lojadobreno.vtexcommercestable.com.br/alimentacao/comedouro",\r\n                "children": [],\r\n                "Title": "Comedouro para Gatos",\r\n                "MetaTagDescription": ""\r\n            },\r\n            {\r\n                "id": 8,\r\n                "name": "Biscoitos",\r\n                "hasChildren": false,\r\n                "url": "https://lojadobreno.vtexcommercestable.com.br/alimentacao/biscoitos",\r\n                "children": [],\r\n                "Title": "Biscoitos para Gatos",\r\n                "MetaTagDescription": ""\r\n            },\r\n            {\r\n                "id": 9,\r\n                "name": "Petiscos",\r\n                "hasChildren": false,\r\n                "url": "https://lojadobreno.vtexcommercestable.com.br/alimentacao/petiscos",\r\n                "children": [],\r\n                "Title": "Petiscos para Gatos",\r\n                "MetaTagDescription": ""\r\n            },\r\n            {\r\n                "id": 10,\r\n                "name": "Ração Seca",\r\n                "hasChildren": false,\r\n                "url": "https://lojadobreno.vtexcommercestable.com.br/alimentacao/racao-seca",\r\n                "children": [],\r\n                "Title": "Ração Seca para Gatos",\r\n                "MetaTagDescription": ""\r\n            },\r\n            {\r\n                "id": 11,\r\n                "name": "Ração Úmida",\r\n                "hasChildren": false,\r\n                "url": "https://lojadobreno.vtexcommercestable.com.br/alimentacao/racao-umida",\r\n                "children": [],\r\n                "Title": "Ração Úmida para Gatos",\r\n                "MetaTagDescription": ""\r\n            }\r\n        ],\r\n        "Title": "Alimentação para Gatos",\r\n        "MetaTagDescription": ""\r\n    },\r\n    {\r\n        "id": 2,\r\n        "name": "Brinquedos",\r\n        "hasChildren": true,\r\n        "url": "https://lojadobreno.vtexcommercestable.com.br/brinquedos",\r\n        "children": [\r\n            {\r\n                "id": 12,\r\n                "name": "Bolinhas",\r\n                "hasChildren": false,\r\n                "url": "https://lojadobreno.vtexcommercestable.com.br/brinquedos/bolinhas",\r\n                "children": [],\r\n                "Title": "Bolinhas para Gatos",\r\n                "MetaTagDescription": ""\r\n            },\r\n            {\r\n                "id": 13,\r\n                "name": "Ratinhos",\r\n                "hasChildren": false,\r\n                "url": "https://lojadobreno.vtexcommercestable.com.br/brinquedos/ratinhos",\r\n                "children": [],\r\n                "Title": "Ratinhos",\r\n                "MetaTagDescription": ""\r\n            },\r\n            {\r\n                "id": 19,\r\n                "name": "Arranhador para gato",\r\n                "hasChildren": false,\r\n                "url": "https://lojadobreno.vtexcommercestable.com.br/brinquedos/arranhador-para-gato",\r\n                "children": [],\r\n                "Title": "Brinquedo Arranhador para gatos",\r\n                "MetaTagDescription": "Arranhador gatos é indispensável no lar com felinos. Ideais para afiar as unhas e garantir a diversão"\r\n            }\r\n        ],\r\n        "Title": "Brinquedos para Gatos",\r\n        "MetaTagDescription": ""\r\n    }\r\n]\r\n```',
    })
    .input(v.object({ categoryLevels: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }))
    .output(v.array(GetCategoryTreeSchema)),
  getApiCatalogSystemPubProductsVariationsProductId: oc
    .route({
      method: 'GET',
      path: '/api/catalog_system/pub/products/variations/{productId}',
      tags: ['Product'],
      summary: "Get Product's SKUs by Product ID",
      description:
        'Retrieves data about the product and all SKUs related to it by the product\'s ID.\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "productId": 9,\r\n    "name": "Camisa Masculina",\r\n    "salesChannel": "2",\r\n    "available": true,\r\n    "displayMode": "lista",\r\n    "dimensions": [\r\n        "Cores",\r\n        "Tamanho",\r\n        "País de origem",\r\n        "Gênero"\r\n    ],\r\n    "dimensionsInputType": {\r\n        "Cores": "Combo",\r\n        "Tamanho": "Combo",\r\n        "País de origem": "Combo",\r\n        "Gênero": "Combo"\r\n    },\r\n    "dimensionsMap": {\r\n        "Cores": [\r\n            "Amarelo",\r\n            "Azul",\r\n            "Vermelho"\r\n        ],\r\n        "Tamanho": [\r\n            "P",\r\n            "M",\r\n            "G"\r\n        ],\r\n        "País de origem": [\r\n            "Brasil"\r\n        ],\r\n        "Gênero": [\r\n            "Masculino"\r\n        ]\r\n    },\r\n    "skus": [\r\n        {\r\n            "sku": 310118454,\r\n            "skuname": "Amarela - G",\r\n            "dimensions": {\r\n                "Cores": "Amarelo",\r\n                "Tamanho": "G",\r\n                "País de origem": "Brasil",\r\n                "Gênero": "Masculino"\r\n            },\r\n            "available": false,\r\n            "availablequantity": 0,\r\n            "cacheVersionUsedToCallCheckout": null,\r\n            "listPriceFormated": "R$ 0,00",\r\n            "listPrice": 0,\r\n            "taxFormated": "R$ 0,00",\r\n            "taxAsInt": 0,\r\n            "bestPriceFormated": "R$ 9.999.876,00",\r\n            "bestPrice": 999987600,\r\n            "spotPrice": 999987600,\r\n            "installments": 0,\r\n            "installmentsValue": 0,\r\n            "installmentsInsterestRate": null,\r\n            "image": "https://lojadobreno.vteximg.com.br/arquivos/ids/155467-292-292/image-5d7ad76ad1954c53adecab4138319034.jpg?v=637321899584500000",\r\n            "sellerId": "1",\r\n            "seller": "lojadobreno",\r\n            "measures": {\r\n                "cubicweight": 1.0000,\r\n                "height": 5.0000,\r\n                "length": 20.0000,\r\n                "weight": 200.0000,\r\n                "width": 20.0000\r\n            },\r\n            "unitMultiplier": 1.0000,\r\n            "rewardValue": 0\r\n        },\r\n        {\r\n            "sku": 310118455,\r\n            "skuname": "Vermelha - M",\r\n            "dimensions": {\r\n                "Cores": "Vermelho",\r\n                "Tamanho": "M",\r\n                "País de origem": "Brasil",\r\n                "Gênero": "Masculino"\r\n            },\r\n            "available": true,\r\n            "availablequantity": 99999,\r\n            "cacheVersionUsedToCallCheckout": "38395F1AEF59DF5CEAEDE472328145CD_",\r\n            "listPriceFormated": "R$ 0,00",\r\n            "listPrice": 0,\r\n            "taxFormated": "R$ 0,00",\r\n            "taxAsInt": 0,\r\n            "bestPriceFormated": "R$ 20,00",\r\n            "bestPrice": 2000,\r\n            "spotPrice": 2000,\r\n            "installments": 1,\r\n            "installmentsValue": 2000,\r\n            "installmentsInsterestRate": 0,\r\n            "image": "https://lojadobreno.vteximg.com.br/arquivos/ids/155468-292-292/image-601a6099aace48b89d26fc9f22e8e611.jpg?v=637321906602470000",\r\n            "sellerId": "pedrostore",\r\n            "seller": "pedrostore",\r\n            "measures": {\r\n                "cubicweight": 0.4167,\r\n                "height": 5.0000,\r\n                "length": 20.0000,\r\n                "weight": 200.0000,\r\n                "width": 20.0000\r\n            },\r\n            "unitMultiplier": 1.0000,\r\n            "rewardValue": 0\r\n        }\r\n    ]\r\n}\r\n```',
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
      v.pipe(
        v.partial(
          v.object({
            available: v.pipe(
              v.boolean(),
              v.description('Defines if the product is available (`true`) or not (`false`).'),
            ),
            dimensions: v.pipe(
              v.array(v.pipe(v.string(), v.description('Name of the SKU specification.'))),
              v.description('Lists SKU specifications.'),
            ),
            dimensionsInputType: v.pipe(
              v.record(v.string(), v.string()),
              v.description(
                'Lists SKU specifications and their field type, in the following format: `"{specificationName}":"{fieldType}"`.',
              ),
            ),
            dimensionsMap: v.pipe(
              v.record(v.string(), v.array(v.any())),
              v.description('Lists SKU specifications and their possible values inside arrays.'),
            ),
            displayMode: v.pipe(
              v.string(),
              v.description('Defines the mannner SKUs are displayed.'),
            ),
            name: v.pipe(v.string(), v.description('Product name.')),
            productId: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Product’s unique numerical identifier.'),
            ),
            salesChannel: v.pipe(v.string(), v.description('Trade policy ID.')),
            skus: v.pipe(
              v.array(
                v.pipe(
                  v.partial(
                    v.object({
                      available: v.pipe(
                        v.boolean(),
                        v.description('Defines if the SKU is available (`true`) or not (`false`).'),
                      ),
                      availablequantity: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Available quantity of the SKU in stock.'),
                      ),
                      bestPrice: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Best price.'),
                      ),
                      bestPriceFormated: v.pipe(
                        v.string(),
                        v.description('Best price formatted according to the valid currency.'),
                      ),
                      cacheVersionUsedToCallCheckout: v.pipe(
                        v.nullable(v.string()),
                        v.description('Cache version used to call Checkout.'),
                      ),
                      dimensions: v.pipe(
                        v.record(v.string(), v.string()),
                        v.description('Lists SKU specifications and their respective values.'),
                      ),
                      image: v.pipe(v.string(), v.description('SKU image URL.')),
                      installments: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Number of installments.'),
                      ),
                      installmentsInsterestRate: v.pipe(
                        v.nullable(v.pipe(v.number(), v.integer())),
                        v.description('Interest rate of installments.'),
                      ),
                      installmentsValue: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Value of installments.'),
                      ),
                      listPrice: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('List price.'),
                      ),
                      listPriceFormated: v.pipe(
                        v.string(),
                        v.description('List price formatted according to the valid currency.'),
                      ),
                      measures: v.pipe(
                        v.partial(
                          v.object({
                            cubicweight: v.pipe(v.number(), v.description('Cubic weight.')),
                            height: v.pipe(v.number(), v.description('Height.')),
                            length: v.pipe(v.number(), v.description('Length.')),
                            weight: v.pipe(v.number(), v.description('Weight.')),
                            width: v.pipe(v.number(), v.description('Width.')),
                          }),
                        ),
                        v.description('SKU measures.'),
                      ),
                      rewardValue: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('SKU reward value for rewards program.'),
                      ),
                      sellerId: v.pipe(v.string(), v.description('Seller ID.')),
                      sku: v.pipe(v.pipe(v.number(), v.integer()), v.description('SKU ID.')),
                      skuname: v.pipe(v.string(), v.description('SKU Name.')),
                      spotPrice: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Spot price.'),
                      ),
                      taxAsInt: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Tax value.'),
                      ),
                      taxFormated: v.pipe(
                        v.string(),
                        v.description('Tax value formatted according to the valid currency.'),
                      ),
                      unitMultiplier: v.pipe(v.number(), v.description('SKU Unit Multiplier.')),
                    }),
                  ),
                  v.description('Object containing information about a specific SKU.'),
                ),
              ),
              v.description("Array containing information about the product's SKUs."),
            ),
          }),
        ),
        v.description('Response body.'),
        v.metadata({
          examples: [
            {
              available: true,
              dimensions: ['Cores', 'Tamanho', 'País de origem', 'Gênero'],
              dimensionsInputType: {
                Cores: 'Combo',
                Gênero: 'Combo',
                'País de origem': 'Combo',
                Tamanho: 'Combo',
              },
              dimensionsMap: {
                Cores: ['Amarelo', 'Azul', 'Vermelho'],
                Gênero: ['Masculino'],
                'País de origem': ['Brasil'],
                Tamanho: ['P', 'M', 'G'],
              },
              displayMode: 'lista',
              name: 'Camisa Masculina',
              productId: 9,
              salesChannel: '2',
              skus: [
                {
                  available: false,
                  availablequantity: 0,
                  bestPrice: 999987600,
                  bestPriceFormated: 'R$ 9.999.876,00',
                  cacheVersionUsedToCallCheckout: null,
                  dimensions: {
                    Cores: 'Amarelo',
                    Gênero: 'Masculino',
                    'País de origem': 'Brasil',
                    Tamanho: 'G',
                  },
                  image:
                    'https://lojadobreno.vteximg.com.br/arquivos/ids/155467-292-292/image-5d7ad76ad1954c53adecab4138319034.jpg?v=637321899584500000',
                  installments: 0,
                  installmentsInsterestRate: null,
                  installmentsValue: 0,
                  listPrice: 0,
                  listPriceFormated: 'R$ 0,00',
                  measures: { cubicweight: 1, height: 5, length: 20, weight: 200, width: 20 },
                  rewardValue: 0,
                  seller: 'lojadobreno',
                  sellerId: '1',
                  sku: 310118454,
                  skuname: 'Amarela - G',
                  spotPrice: 999987600,
                  taxAsInt: 0,
                  taxFormated: 'R$ 0,00',
                  unitMultiplier: 1,
                },
                {
                  available: true,
                  availablequantity: 99999,
                  bestPrice: 2000,
                  bestPriceFormated: 'R$ 20,00',
                  cacheVersionUsedToCallCheckout: '38395F1AEF59DF5CEAEDE472328145CD_',
                  dimensions: {
                    Cores: 'Vermelho',
                    Gênero: 'Masculino',
                    'País de origem': 'Brasil',
                    Tamanho: 'M',
                  },
                  image:
                    'https://lojadobreno.vteximg.com.br/arquivos/ids/155468-292-292/image-601a6099aace48b89d26fc9f22e8e611.jpg?v=637321906602470000',
                  installments: 1,
                  installmentsInsterestRate: 0,
                  installmentsValue: 2000,
                  listPrice: 0,
                  listPriceFormated: 'R$ 0,00',
                  measures: { cubicweight: 0.4167, height: 5, length: 20, weight: 200, width: 20 },
                  rewardValue: 0,
                  seller: 'pedrostore',
                  sellerId: 'pedrostore',
                  sku: 310118455,
                  skuname: 'Vermelha - M',
                  spotPrice: 2000,
                  taxAsInt: 0,
                  taxFormated: 'R$ 0,00',
                  unitMultiplier: 1,
                },
              ],
            },
          ],
        }),
      ),
    ),
  getApiCatalogSystemPubSaleschannelSalesChannelId: oc
    .route({
      method: 'GET',
      path: '/api/catalog_system/pub/saleschannel/{salesChannelId}',
      tags: ['Sales Channel'],
      summary: 'Get Sales Channel by ID',
      description:
        'Retrieves a specific sales channel by its ID. \r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 1,\r\n    "Name": "Loja Principal",\r\n    "IsActive": true,\r\n    "ProductClusterId": null,\r\n    "CountryCode": "BRA",\r\n    "CultureInfo": "pt-BR",\r\n    "TimeZone": "E. South America Standard Time",\r\n    "CurrencyCode": "BRL",\r\n    "CurrencySymbol": "R$",\r\n    "CurrencyLocale": 1046,\r\n    "CurrencyFormatInfo": {\r\n        "CurrencyDecimalDigits": 1,\r\n        "CurrencyDecimalSeparator": ",",\r\n        "CurrencyGroupSeparator": ".",\r\n        "CurrencyGroupSize": 3,\r\n        "StartsWithCurrencySymbol": true\r\n    },\r\n    "Origin": null,\r\n    "Position": 2,\r\n    "ConditionRule": null,\r\n    "CurrencyDecimalDigits": 1\r\n}\r\n```',
    })
    .input(v.object({ salesChannelId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }))
    .output(
      v.partial(
        v.object({
          ConditionRule: v.pipe(
            v.nullable(v.string()),
            v.description('Defines what is the conditional rule to activate de Sales Channel.'),
            v.metadata({ examples: ['approved=true'] }),
          ),
          CountryCode: v.pipe(
            v.string(),
            v.description('Country Code in ISO 3166-1 alfa-3 Standard.'),
            v.metadata({ examples: ['BRA'] }),
          ),
          CultureInfo: v.pipe(
            v.string(),
            v.description('Language Country code in LCIDstring Standard.'),
            v.metadata({ examples: ['pt-BR'] }),
          ),
          CurrencyCode: v.pipe(
            v.string(),
            v.description('Currency Code in ISO 4217 standard.'),
            v.metadata({ examples: ['BRL'] }),
          ),
          CurrencyDecimalDigits: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Quantity of Currency Decimal Digits.'),
            v.metadata({ examples: [1] }),
          ),
          CurrencyFormatInfo: v.pipe(
            v.partial(
              v.object({
                CurrencyDecimalDigits: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Quantity of Currency Decimal Digits.'),
                  v.metadata({ examples: [1] }),
                ),
                CurrencyDecimalSeparator: v.pipe(
                  v.string(),
                  v.description('Defines which Currency Decimal Separator will be applied.'),
                  v.metadata({ examples: [','] }),
                ),
                CurrencyGroupSeparator: v.pipe(
                  v.string(),
                  v.description('Defines which Currency Group Separator will be applied.'),
                  v.metadata({ examples: ['.'] }),
                ),
                CurrencyGroupSize: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Define how many characters will be grouped.'),
                  v.metadata({ examples: [3] }),
                ),
                StartsWithCurrencySymbol: v.pipe(
                  v.boolean(),
                  v.description(
                    'Defines if all prices will be initiated with Currency Symbol (`true`) or not (`false`).',
                  ),
                  v.metadata({ examples: [true] }),
                ),
              }),
            ),
            v.description('Object with currency format.'),
          ),
          CurrencyLocale: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Currency Locale Code in LCID standard.'),
            v.metadata({ examples: [1046] }),
          ),
          CurrencySymbol: v.pipe(
            v.string(),
            v.description('Currency symbol.'),
            v.metadata({ examples: ['R$'] }),
          ),
          Id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Sales Channel unique identifier.'),
            v.metadata({ examples: [1] }),
          ),
          IsActive: v.pipe(
            v.boolean(),
            v.description('Defines if the Sales Channel is active (`true`) or not (`false`).'),
          ),
          Name: v.pipe(
            v.string(),
            v.description('Sales Channel name.'),
            v.metadata({ examples: ['Loja Principal'] }),
          ),
          Origin: v.pipe(
            v.nullable(v.string()),
            v.description('Origin of products in the Sales Channel.'),
            v.metadata({ examples: [null] }),
          ),
          Position: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('Defines the position on index.'),
            v.metadata({ examples: [1] }),
          ),
          ProductClusterId: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('Product Cluster ID, if the Sales Channel has releated Product Cluster.'),
            v.metadata({ examples: [null] }),
          ),
          TimeZone: v.pipe(
            v.string(),
            v.description('Name of Time Zone.'),
            v.metadata({ examples: ['E. South America Standard Time'] }),
          ),
        }),
      ),
    ),
  postApiCatalogSystemPubSkuStockkeepingunitidsbyrefids: oc
    .route({
      method: 'POST',
      path: '/api/catalog_system/pub/sku/stockkeepingunitidsbyrefids',
      tags: ['SKU'],
      summary: 'Retrieve SKU ID list by Reference ID list',
      description:
        'Receives a list of Reference IDs and returns a list with the corresponding SKU IDs.\r\n\r\n>⚠️ The list of Reference IDs in the request body cannot have repeated Reference IDs, or the API will return an error 500. \r\n\r\n## Request body example\r\n\r\n```json\r\n[\r\n    "123",\r\n    "D25133K-B2",\r\n    "14-556",\r\n    "DCF880L2-BR"\r\n]\r\n```\r\n\r\n### Response body example\r\n\r\n```json\r\n{\r\n    "123": "435",\r\n    "D25133K-B2": "4351",\r\n    "14-556": "3155",\r\n    "DCF880L2-BR": "4500"\r\n}\r\n```',
    })
    .input(
      v.pipe(
        v.array(
          v.pipe(v.string(), v.description('SKU Reference ID.'), v.metadata({ examples: ['799'] })),
        ),
        v.description(
          "Array with SKU reference IDs from which you need to retrieve the related SKU IDs. Don't repeat values in the array, or the API will return an error 500.",
        ),
      ),
    )
    .output(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.description('Reference ID.'))),
        v.description(
          'Object composed by a list of SKU IDs related to each Reference ID list searched. Structure: "{RefId}": "{SkuId}".',
        ),
      ),
    ),
  getApiCatalogSystemPubSpecificationFieldListByCategoryIdCategoryId: oc
    .route({
      method: 'GET',
      path: '/api/catalog_system/pub/specification/field/listByCategoryId/{categoryId}',
      tags: ['Category Specification'],
      summary: 'Get Specifications By Category ID',
      description:
        'Retrieves all specifications from a category by its ID.\r\n\r\n## Response body example\r\n\r\n```json\r\n[\r\n    {\r\n        "Name": "Specification A",\r\n        "CategoryId": 1,\r\n        "FieldId": 33,\r\n        "IsActive": true,\r\n        "IsStockKeepingUnit": false\r\n    },\r\n    {\r\n        "Name": "Specification B",\r\n        "CategoryId": 1,\r\n        "FieldId": 34,\r\n        "IsActive": true,\r\n        "IsStockKeepingUnit": false\r\n    },\r\n    {\r\n        "Name": "Specification C",\r\n        "CategoryId": 1,\r\n        "FieldId": 35,\r\n        "IsActive": false,\r\n        "IsStockKeepingUnit": false\r\n    }\r\n]\r\n```',
    })
    .input(
      v.object({
        categoryId: v.pipe(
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
    .output(CategorySpecificationSchema),
  getApiCatalogSystemPubSpecificationFieldListTreeByCategoryIdCategoryId: oc
    .route({
      method: 'GET',
      path: '/api/catalog_system/pub/specification/field/listTreeByCategoryId/{categoryId}',
      tags: ['Category Specification'],
      summary: 'Get Specifications Tree By Category ID',
      description:
        'Lists all specifications including the current category and the level zero specifications from a category by its ID. \r\n\r\n## Response body example\r\n\r\n```json\r\n[\r\n    {\r\n        "Name": "Specification A",\r\n        "CategoryId": 1,\r\n        "FieldId": 33,\r\n        "IsActive": true,\r\n        "IsStockKeepingUnit": false\r\n    },\r\n    {\r\n        "Name": "Specification B",\r\n        "CategoryId": 1,\r\n        "FieldId": 34,\r\n        "IsActive": true,\r\n        "IsStockKeepingUnit": false\r\n    },\r\n    {\r\n        "Name": "Specification C",\r\n        "CategoryId": 1,\r\n        "FieldId": 35,\r\n        "IsActive": false,\r\n        "IsStockKeepingUnit": false\r\n    }\r\n]\r\n```',
    })
    .input(
      v.object({
        categoryId: v.pipe(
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
    .output(CategorySpecificationSchema),
  getApiCatalogSystemPubSpecificationFieldGetFieldId: oc
    .route({
      method: 'GET',
      path: '/api/catalog_system/pub/specification/fieldGet/{fieldId}',
      tags: ['Specification Field'],
      summary: 'Get Specification Field',
      description:
        'Retrieves details from a specification field by this field\'s ID. \r\n>⚠️ This is a legacy endpoint. We recommend using [Get Specification](https://developers.vtex.com/vtex-rest-api/reference/get_api-catalog-pvt-specification-specificationid) instead.\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Name": "Material",\r\n    "CategoryId": 4,\r\n    "FieldId": 88,\r\n    "IsActive": true,\r\n    "IsRequired": true,\r\n    "FieldTypeId": 1,\r\n    "FieldTypeName": "Texto",\r\n    "FieldValueId": null,\r\n    "Description": "Composition of the product.",\r\n    "IsStockKeepingUnit": false,\r\n    "IsFilter": true,\r\n    "IsOnProductDetails": false,\r\n    "Position": 1,\r\n    "IsWizard": false,\r\n    "IsTopMenuLinkActive": false,\r\n    "IsSideMenuLinkActive": true,\r\n    "DefaultValue": null,\r\n    "FieldGroupId": 20,\r\n    "FieldGroupName": "Clothes specifications"\r\n}\r\n```\r\n\r\n',
    })
    .input(
      v.object({
        fieldId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [88] }),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          DefaultValue: v.pipe(
            v.nullable(v.string()),
            v.description('Specification default value.'),
          ),
          Description: v.pipe(v.nullable(v.string()), v.metadata({ deprecated: true })),
          FieldGroupId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('ID of the group of specifications that contains the new specification.'),
          ),
          FieldGroupName: v.pipe(v.string(), v.description('Specification Field Group Name.')),
          FieldId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Specification field ID.'),
          ),
          FieldTypeId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Field Type ID can be `1 - Text`, `2 - Multi-Line Text`, `4 - Number`, `5 - Combo`, `6 - Radio`, `7 - Checkbox`, `8 - Indexed Text`, `9 - Indexed Multi-Line Text`.',
            ),
          ),
          FieldTypeName: v.pipe(
            v.string(),
            v.description(
              'Field Type name, which can be `Text`, `Multi-Line Text`, `Number`, `Combo`, `Radio`, `Checkbox`, `Indexed Text` or `Indexed Multi-Line Text`.',
            ),
          ),
          FieldValueId: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('Specification value ID.'),
          ),
          IsActive: v.pipe(
            v.boolean(),
            v.description('Enable (`true`) or disable (`false`) specification.'),
          ),
          IsFilter: v.pipe(
            v.boolean(),
            v.description(
              'Store Framework - Deprecated.\r\nLegacy CMS Portal - To allow the specification to be used as a facet (filter) on the search navigation bar.\r\n',
            ),
          ),
          IsOnProductDetails: v.pipe(
            v.boolean(),
            v.description(
              'Store Framework - Deprecated.\r\nLegacy CMS Portal -If specification is visible on the product page.\r\n',
            ),
          ),
          IsRequired: v.pipe(
            v.boolean(),
            v.description('Makes the specification mandatory (`true`) or optional (`false`).'),
          ),
          IsSideMenuLinkActive: v.pipe(
            v.boolean(),
            v.description(
              'Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification field clickable in the search navigation bar.\r\n',
            ),
          ),
          IsStockKeepingUnit: v.pipe(
            v.boolean(),
            v.description(
              'If `true`, it will be added as a SKU specification. If `false`, it will be added as a product specification field.',
            ),
          ),
          IsTopMenuLinkActive: v.pipe(
            v.boolean(),
            v.description(
              "Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification visible in the store's upper menu.\r\n",
            ),
          ),
          IsWizard: v.pipe(v.nullable(v.boolean()), v.metadata({ deprecated: true })),
          Name: v.pipe(v.string(), v.description('Specification field name.')),
          Position: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Store Framework - Deprecated.\r\nLegacy CMS Portal - This position number is used in ordering the specifications both in the navigation menu and in the specification listing on the product page.\r\n',
            ),
          ),
        }),
      ),
    ),
  getApiCatalogSystemPubSpecificationFieldvalueFieldId: oc
    .route({
      method: 'GET',
      path: '/api/catalog_system/pub/specification/fieldvalue/{fieldId}',
      tags: ['Specification Field Value'],
      summary: 'Get Specification Values By Field ID',
      description:
        'Gets a list of all specification values from a Specification Field by this field\'s ID. \r\n\r\n## Response body example\r\n\r\n```json\r\n[\r\n    {\r\n        "FieldValueId": 52,\r\n        "Value": "0 a 6 meses",\r\n        "IsActive": true,\r\n        "Position": 1\r\n    },\r\n    {\r\n        "FieldValueId": 53,\r\n        "Value": "1 a 2 anos",\r\n        "IsActive": true,\r\n        "Position": 4\r\n    },\r\n    {\r\n        "FieldValueId": 54,\r\n        "Value": "3 a 4 anos",\r\n        "IsActive": true,\r\n        "Position": 3\r\n    },\r\n    {\r\n        "FieldValueId": 55,\r\n        "Value": "5 a 6 anos",\r\n        "IsActive": true,\r\n        "Position": 2\r\n    },\r\n    {\r\n        "FieldValueId": 56,\r\n        "Value": "7 a 8 anos",\r\n        "IsActive": true,\r\n        "Position": 5\r\n    },\r\n    {\r\n        "FieldValueId": 57,\r\n        "Value": "9 a 10 anos",\r\n        "IsActive": true,\r\n        "Position": 6\r\n    },\r\n    {\r\n        "FieldValueId": 58,\r\n        "Value": "Acima de 10 anos",\r\n        "IsActive": true,\r\n        "Position": 7\r\n    }\r\n]\r\n```',
    })
    .input(
      v.object({
        fieldId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [34] }),
        ),
      }),
    )
    .output(v.array(GetSpecFieldValueSchema)),
  getApiCatalogSystemPubSpecificationGroupGetGroupId: oc
    .route({
      method: 'GET',
      path: '/api/catalog_system/pub/specification/groupGet/{groupId}',
      tags: ['Specification Group'],
      summary: 'Get Specification Group',
      description:
        'Retrieves details from a specification group by the ID of the group. \r\n## Response body example\r\n\r\n```json\r\n{\r\n  "CategoryId": 1,\r\n  "Id": 6,\r\n  "Name": "Sizes",\r\n  "Position": 3\r\n}\r\n```',
    })
    .input(v.object({ groupId: v.pipe(v.string(), v.metadata({ examples: ['6'] })) }))
    .output(SpecificationsGroupSchema),
  getApiCatalogSystemPvtBrandList: oc
    .route({
      method: 'GET',
      path: '/api/catalog_system/pvt/brand/list',
      tags: ['Brand'],
      summary: 'Get Brand List',
      description:
        'Retrieves all Brands registered in the store\'s Catalog. \r\n>⚠️ This route\'s response is limited to 20k results. If you need to obtain more results, please use the [Get Brand List](https://developers.vtex.com/vtex-rest-api/reference/catalog-api-get-brand-list) endpoint instead to get a paginated response. \r\n## Response body example\r\n\r\n```json\r\n[\r\n  {\r\n    "id": 9280,\r\n    "name": "Brand",\r\n    "isActive": true,\r\n    "title": "Brand",\r\n    "metaTagDescription": "Brand",\r\n    "imageUrl": null\r\n  },\r\n  {\r\n    "id": 2000000,\r\n    "name": "Orma Carbon",\r\n    "isActive": true,\r\n    "title": "Orma Carbon",\r\n    "metaTagDescription": "Orma Carbon",\r\n    "imageUrl": null\r\n  },\r\n  {\r\n    "id": 2000001,\r\n    "name": "Pedigree",\r\n    "isActive": true,\r\n    "title": "Pedigree",\r\n    "metaTagDescription": "",\r\n    "imageUrl": null\r\n  }\r\n]\r\n```',
    })
    .output(
      v.pipe(
        v.array(BrandGetSchema),
        v.description('An array with all brands registered in the store.'),
      ),
    ),
  getApiCatalogSystemPvtBrandPagedlist: oc
    .route({
      method: 'GET',
      path: '/api/catalog_system/pvt/brand/pagedlist',
      tags: ['Brand'],
      summary: 'Get Brand List Per Page',
      description:
        'Retrieves all Brands registered in the store\'s Catalog by page number.\r\n## Response body example\r\n\r\n```json\r\n{\r\n  "items": [\r\n    {\r\n      "id": 2000000,\r\n      "name": "Farm",\r\n      "isActive": true,\r\n      "title": "Farm",\r\n      "metaTagDescription": "Farm",\r\n      "imageUrl": null\r\n    },\r\n    {\r\n      "id": 2000001,\r\n      "name": "Adidas",\r\n      "isActive": true,\r\n      "title": "",\r\n      "metaTagDescription": "",\r\n      "imageUrl": null\r\n    },\r\n    {\r\n      "id": 2000002,\r\n      "name": "Brastemp",\r\n      "isActive": true,\r\n      "title": "Brastemp",\r\n      "metaTagDescription": "Brastemp",\r\n      "imageUrl": null\r\n    }\r\n  ],\r\n    "paging": {\r\n      "page": 1,\r\n        "perPage": 3,\r\n          "total": 6,\r\n            "pages": 2\r\n    }\r\n}\r\n```',
    })
    .input(
      v.object({
        pageSize: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [5] }),
        ),
        page: v.pipe(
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
      v.object({
        items: v.pipe(
          v.array(BrandGetSchema),
          v.description("Array of objects with information of the store's brands."),
        ),
        paging: v.pipe(
          v.object({
            page: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Page number of the brand list.'),
              v.metadata({ examples: [1] }),
            ),
            pages: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Total number of pages.'),
              v.metadata({ examples: [2] }),
            ),
            perPage: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Quantity of brands per page.'),
              v.metadata({ examples: [3] }),
            ),
            total: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Total of brands in the store.'),
              v.metadata({ examples: [6] }),
            ),
          }),
          v.description('Object with pagination information.'),
          v.metadata({ examples: [{ page: 1, pages: 2, perPage: 3, total: 6 }] }),
        ),
      }),
    ),
  getApiCatalogSystemPvtBrandBrandId: oc
    .route({
      method: 'GET',
      path: '/api/catalog_system/pvt/brand/{brandId}',
      tags: ['Brand'],
      summary: 'Get Brand',
      description:
        'Retrieves a specific Brand by its ID.\r\n## Response body example\r\n\r\n```json\r\n{\r\n  "id": 7000000,\r\n  "name": "Pedigree",\r\n  "isActive": true,\r\n  "title": "Pedigree",\r\n  "metaTagDescription": "Pedigree",\r\n  "imageUrl": null\r\n}\r\n```',
    })
    .input(v.object({ brandId: v.pipe(v.string(), v.metadata({ examples: ['123'] })) }))
    .output(BrandGetSchema),
  getApiCatalogSystemPvtCollectionSearch: oc
    .route({
      method: 'GET',
      path: '/api/catalog_system/pvt/collection/search',
      tags: ['Collection Beta'],
      summary: 'Get All Collections',
      description: 'Retrieves a list of all collections matching a filter.',
    })
    .input(
      v.object({
        page: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [2] }),
        ),
        pageSize: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [15] }),
        ),
        orderByAsc: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [true] }),
        ),
      }),
    ),
  getApiCatalogSystemPvtCollectionSearchSearchTerms: oc
    .route({
      method: 'GET',
      path: '/api/catalog_system/pvt/collection/search/{searchTerms}',
      tags: ['Collection Beta'],
      summary: 'Get Collections by search terms',
      description: 'Retrieves a list of collections matching a filter.',
    })
    .input(
      v.object({
        searchTerms: v.pipe(v.string(), v.metadata({ examples: ['costume'] })),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [2] }),
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [15] }),
          ),
        ),
        orderByAsc: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    ),
  getApiCatalogSystemPvtCommercialconditionList: oc
    .route({
      method: 'GET',
      path: '/api/catalog_system/pvt/commercialcondition/list',
      tags: ['Commercial Conditions'],
      summary: 'Get all commercial conditions',
      description:
        'Lists all commercial conditions on the store. \r\n## Response body example\r\n\r\n```json\r\n[\r\n    {\r\n        "Id": 1,\r\n        "Name": "Padrão",\r\n        "IsDefault": true\r\n    },\r\n    {\r\n        "Id": 2,\r\n        "Name": "Teste Fast",\r\n        "IsDefault": false\r\n    }\r\n]\r\n```',
    })
    .output(
      v.pipe(
        v.array(
          v.pipe(
            v.partial(
              v.object({
                Id: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Commercial condition ID.'),
                  v.metadata({ examples: [1] }),
                ),
                IsDefault: v.pipe(
                  v.boolean(),
                  v.description(
                    'Defines if the commercial condition is default (`true`) or not (`false`).',
                  ),
                  v.metadata({ examples: [true] }),
                ),
                Name: v.pipe(
                  v.string(),
                  v.description('Commercial condition name.'),
                  v.metadata({ examples: ['Padrão'] }),
                ),
              }),
            ),
            v.description('Object with information of the commercial condition.'),
            v.metadata({ examples: [{ Id: 1, IsDefault: true, Name: 'Padrão' }] }),
          ),
        ),
        v.metadata({
          examples: [
            [
              { Id: 1, IsDefault: true, Name: 'Padrão' },
              { Id: 2, IsDefault: false, Name: 'Secundária' },
              { Id: 3, IsDefault: false, Name: 'Parcelamento 18x' },
            ],
          ],
        }),
      ),
    ),
  getApiCatalogSystemPvtCommercialconditionCommercialConditionId: oc
    .route({
      method: 'GET',
      path: '/api/catalog_system/pvt/commercialcondition/{commercialConditionId}',
      tags: ['Commercial Conditions'],
      summary: 'Get commercial condition',
      description:
        'Retrieves information of a commercial condition by its ID. \r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 1,\r\n    "Name": "Padrão",\r\n    "IsDefault": true\r\n}\r\n```',
    })
    .input(
      v.object({
        commercialConditionId: v.pipe(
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
      v.pipe(
        v.partial(
          v.object({
            Id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Commercial condition ID.'),
              v.metadata({ examples: [1] }),
            ),
            IsDefault: v.pipe(
              v.boolean(),
              v.description('If the commercial condition is default (`true`) or not (`false`).'),
              v.metadata({ examples: [true] }),
            ),
            Name: v.pipe(
              v.string(),
              v.description('Commercial condition name.'),
              v.metadata({ examples: ['Padrão'] }),
            ),
          }),
        ),
        v.description('Object with information of the commercial condition.'),
        v.metadata({ examples: [{ Id: 1, IsDefault: true, Name: 'Padrão' }] }),
      ),
    ),
  getApiCatalogSystemPvtProductsGetIndexedInfoProductId: oc
    .route({
      method: 'GET',
      path: '/api/catalog_system/pvt/products/GetIndexedInfo/{productId}',
      tags: ['Product Indexing'],
      summary: 'Get Product Indexed Information',
      description:
        'Retrieve details of a Product\'s Indexed Information in XML format. \r\n## Response body example\r\n\r\n```xml\r\n"\r\n<?xml version=\\"1.0\\" encoding=\\"UTF-8\\"?>\\n\r\n<response>\\n\r\n    <lst name=\\"responseHeader\\">\r\n        <bool name=\\"zkConnected\\">true</bool>\r\n        <int name=\\"status\\">0</int>\r\n        <int name=\\"QTime\\">2</int>\r\n        <lst name=\\"params\\">\r\n            <str name=\\"fl\\">*</str>\r\n            <arr name=\\"fq\\">\r\n                <str>instanceId:394dbdc8-b1f4-4dea-adfa-1ec104f3bfe1</str>\r\n                <str>productId:1</str>\r\n            </arr>\r\n        </lst>\r\n    </lst>\r\n    <result name=\\"response\\" numFound=\\"0\\" start=\\"0\\" maxScore=\\"0.0\\"></result>\r\n    <lst name=\\"facet_counts\\">\r\n        <lst name=\\"facet_queries\\"/>\r\n        <lst name=\\"facet_fields\\"/>\r\n        <lst name=\\"facet_ranges\\"/>\r\n        <lst name=\\"facet_intervals\\"/>\r\n        <lst name=\\"facet_heatmaps\\"/></lst>\\n\r\n</response>\\n"\r\n```',
    })
    .input(v.object({ productId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) })),
  getApiCatalogSystemPvtProductsGetProductAndSkuIds: oc
    .route({
      method: 'GET',
      path: '/api/catalog_system/pvt/products/GetProductAndSkuIds',
      tags: ['Product'],
      summary: 'Get Product and SKU IDs',
      description:
        "Retrieves the IDs of products and SKUs. \r\n> 📘 Onboarding guide \r\n>\r\n> Check the new [Catalog onboarding guide](https://developers.vtex.com/vtex-rest-api/docs/catalog-overview). We created this guide to improve the onboarding experience for developers at VTEX. It assembles all documentation on our Developer Portal about Catalog and is organized by focusing on the developer's journey.",
    })
    .input(
      v.object({
        categoryId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        _from: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        _to: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          data: v.pipe(
            v.partial(
              v.object({
                'Product ID': v.pipe(
                  v.partial(
                    v.object({
                      'SKU ID.': v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Product SKU ID.'),
                      ),
                    }),
                  ),
                  v.description('Array with SKU IDs of a certain product.'),
                ),
              }),
            ),
            v.description(
              'Object composed by Product IDs and SKU IDs, where the parent ID is from Products and the SKU IDs are the Child IDs.',
            ),
          ),
          range: v.pipe(
            v.partial(
              v.object({
                from: v.pipe(v.pipe(v.number(), v.integer()), v.description('Initial product ID.')),
                to: v.pipe(v.pipe(v.number(), v.integer()), v.description('Final product ID.')),
                total: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Total quantity of SKUs.'),
                ),
              }),
            ),
            v.description('Object with information about the product and SKUs list.'),
          ),
        }),
      ),
    ),
  getApiCatalogSystemPvtProductsProductgetProductId: oc
    .route({
      method: 'GET',
      path: '/api/catalog_system/pvt/products/productget/{productId}',
      tags: ['Product'],
      summary: 'Get Product and its general context',
      description:
        "Retrieves a specific product's general information as name, description and the trade policies that it is included.",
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
      v.partial(
        v.object({
          AdWordsRemarketingCode: v.pipe(
            v.string(),
            v.description(
              'This is a legacy field. Do not take this information into consideration.',
            ),
            v.metadata({ deprecated: true }),
          ),
          BrandId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Product brand ID.'),
            v.metadata({ examples: [2000000] }),
          ),
          CategoryId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Product category ID.'),
            v.metadata({ examples: [10] }),
          ),
          DepartmentId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Product department ID.'),
            v.metadata({ examples: [1] }),
          ),
          Description: v.pipe(
            v.string(),
            v.description('Product description.'),
            v.metadata({ examples: ['Description'] }),
          ),
          DescriptionShort: v.pipe(
            v.string(),
            v.description('Product complement name.'),
            v.metadata({ examples: [''] }),
          ),
          Id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Product ID.'),
            v.metadata({ examples: [1] }),
          ),
          IsActive: v.pipe(
            v.boolean(),
            v.description('If the product is active (`true`) or not (`false`) at the store.'),
            v.metadata({ examples: [true] }),
          ),
          IsVisible: v.pipe(
            v.boolean(),
            v.description('If the Product is visible on the store.'),
            v.metadata({ examples: [true] }),
          ),
          KeyWords: v.pipe(
            v.string(),
            v.description('Substitutes words for the product.'),
            v.metadata({ examples: ['ração, racao, animal'] }),
          ),
          LinkId: v.pipe(
            v.string(),
            v.description('Product text link.'),
            v.metadata({ examples: ['racao-royal-canin-feline-urinary'] }),
          ),
          ListStoreId: v.pipe(
            v.array(v.any()),
            v.description('List with the Trade Policies IDs that the product is included.'),
            v.metadata({ examples: [[1, 2]] }),
          ),
          LomadeeCampaignCode: v.pipe(
            v.string(),
            v.description(
              'This is a legacy field. Do not take this information into consideration.',
            ),
            v.metadata({ deprecated: true }),
          ),
          MetaTagDescription: v.pipe(
            v.string(),
            v.description('Product meta tag description.'),
            v.metadata({ examples: ['Description'] }),
          ),
          Name: v.pipe(
            v.string(),
            v.description("Product's name. Limited to 150 characters."),
            v.metadata({ examples: ['Ração Royal Canin Feline Urinary'] }),
          ),
          RefId: v.pipe(
            v.string(),
            v.description('Product referecial code.'),
            v.metadata({ examples: [''] }),
          ),
          ReleaseDate: v.pipe(
            v.string(),
            v.description('Product release date.'),
            v.metadata({ examples: ['2020-01-06T00:00:00'] }),
          ),
          ShowWithoutStock: v.pipe(
            v.boolean(),
            v.description(
              'Defines if the Product will remain being shown in the store even if it’s out of stock.',
            ),
            v.metadata({ examples: [true] }),
          ),
          SupplierId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Product supplier ID.'),
            v.metadata({ examples: [1] }),
          ),
          TaxCode: v.pipe(
            v.string(),
            v.description('Product fiscal code.'),
            v.metadata({ examples: [''] }),
          ),
          Title: v.pipe(
            v.string(),
            v.description(
              "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
            ),
            v.metadata({ examples: ['Ração Royal Canin Feline Urinary'] }),
          ),
        }),
      ),
    ),
  getApiCatalogSystemPvtProductsProductgetbyrefidRefId: oc
    .route({
      method: 'GET',
      path: '/api/catalog_system/pvt/products/productgetbyrefid/{refId}',
      tags: ['Product'],
      summary: 'Get Product by RefId',
      description: 'Retrieves a specific product by its Reference ID.',
    })
    .input(v.object({ refId: v.string() }))
    .output(
      v.partial(
        v.object({
          AdWordsRemarketingCode: v.pipe(
            v.string(),
            v.description(
              'This is a legacy field. Do not take this information into consideration.',
            ),
            v.metadata({ deprecated: true }),
          ),
          BrandId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('ID of the product Brand.'),
          ),
          CategoryId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('ID of product Category.'),
          ),
          DepartmentId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('ID of product department.'),
          ),
          Description: v.pipe(v.string(), v.description('Product Description, HTML is allowed.')),
          DescriptionShort: v.pipe(v.string(), v.description('Product Short Description.')),
          Id: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the Product.')),
          IsActive: v.pipe(v.boolean(), v.description('If the product is Active.')),
          IsVisible: v.pipe(
            v.boolean(),
            v.description('If the product are visible in search and list pages.'),
          ),
          KeyWords: v.pipe(
            v.string(),
            v.description('Alternatives Keywords to improve the product findability.'),
          ),
          LinkId: v.pipe(v.string(), v.description('Category URL.')),
          ListStoreId: v.pipe(
            v.array(v.pipe(v.pipe(v.number(), v.integer()), v.description('Trade policy ID.'))),
            v.description(
              'Array with the ID of all the trade policies that are related to the product.',
            ),
          ),
          LomadeeCampaignCode: v.pipe(
            v.string(),
            v.description(
              'This is a legacy field. Do not take this information into consideration.',
            ),
            v.metadata({ deprecated: true }),
          ),
          MetaTagDescription: v.pipe(
            v.string(),
            v.description('Meta Description for the Product page.'),
          ),
          Name: v.pipe(v.string(), v.description('Name of the Product.')),
          RefId: v.pipe(v.string(), v.description('Product Reference ID.')),
          ReleaseDate: v.pipe(
            v.string(),
            v.description('Product Release Date, for list ordering and product cluster highlight.'),
          ),
          ShowWithoutStock: v.pipe(
            v.boolean(),
            v.description('If the product can be visible without stock.'),
          ),
          SupplierId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Product Supplier ID.'),
          ),
          TaxCode: v.pipe(v.string(), v.description('SKU Tax Code.')),
          Title: v.pipe(
            v.string(),
            v.description(
              "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
            ),
          ),
        }),
      ),
    ),
  getApiCatalogSystemPvtProductsProductIdSpecification: oc
    .route({
      method: 'GET',
      path: '/api/catalog_system/pvt/products/{productId}/specification',
      tags: ['Product Specification'],
      summary: 'Get Product Specification by Product ID',
      description:
        'Retrieves all specifications of a product by the product\'s ID.\r\n> 📘 Onboarding guide \r\n>\r\n> Check the new [Catalog onboarding guide](https://developers.vtex.com/vtex-rest-api/docs/catalog-overview). We created this guide to improve the onboarding experience for developers at VTEX. It assembles all documentation on our Developer Portal about Catalog and is organized by focusing on the developer\'s journey.\r\n\r\n### Response body example\r\n\r\n```json\r\n[\r\n    {\r\n        "Value": [\r\n            "Iron",\r\n            "Plastic"\r\n        ],\r\n        "Id": 30,\r\n        "Name": "Material"\r\n    }\r\n]\r\n```',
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
      v.pipe(
        v.array(GetorUpdateProductSpecificationSchema),
        v.metadata({ examples: [[{ Id: 30, Name: 'Material', Value: ['Iron', 'Plastic'] }]] }),
      ),
    ),
  postApiCatalogSystemPvtProductsProductIdSpecification: oc
    .route({
      method: 'POST',
      path: '/api/catalog_system/pvt/products/{productId}/specification',
      tags: ['Product Specification'],
      summary: 'Update Product Specification by Product ID',
      description:
        'Updates the value of a product specification by the product\'s ID. The ID or name can be used to identify what product specification will be updated. Specification fields must be previously created in your Catalog.\r\n\r\n### Request body example\r\n\r\n```json\r\n[\r\n    {\r\n        "Value": [\r\n            "Iron",\r\n            "Plastic"\r\n        ],\r\n        "Id": 30,\r\n        "Name": "Material"\r\n    }\r\n]\r\n```',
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
  getApiCatalogSystemPvtSaleschannelList: oc
    .route({
      method: 'GET',
      path: '/api/catalog_system/pvt/saleschannel/list',
      tags: ['Sales Channel'],
      summary: 'Get Sales Channel List',
      description:
        'Retrieves a list with details about the store\'s sales channels. \r\n## Response body example\r\n\r\n```json\r\n[\r\n    {\r\n        "Id": 1,\r\n        "Name": "Loja Principal",\r\n        "IsActive": true,\r\n        "ProductClusterId": null,\r\n        "CountryCode": "BRA",\r\n        "CultureInfo": "pt-BR",\r\n        "TimeZone": "E. South America Standard Time",\r\n        "CurrencyCode": "BRL",\r\n        "CurrencySymbol": "R$",\r\n        "CurrencyLocale": 1046,\r\n        "CurrencyFormatInfo": {\r\n            "CurrencyDecimalDigits": 1,\r\n            "CurrencyDecimalSeparator": ",",\r\n            "CurrencyGroupSeparator": ".",\r\n            "CurrencyGroupSize": 3,\r\n            "StartsWithCurrencySymbol": true\r\n        },\r\n        "Origin": null,\r\n        "Position": 2,\r\n        "ConditionRule": null,\r\n        "CurrencyDecimalDigits": 1\r\n    }\r\n]\r\n```',
    })
    .output(
      v.array(
        v.partial(
          v.object({
            ConditionRule: v.pipe(
              v.nullable(v.string()),
              v.description('Defines what is the conditional rule to activate de Sales Channel.'),
              v.metadata({ examples: ['approved=true'] }),
            ),
            CountryCode: v.pipe(
              v.string(),
              v.description('Country Code in ISO 3166-1 alfa-3 Standard.'),
              v.metadata({ examples: ['BRA'] }),
            ),
            CultureInfo: v.pipe(
              v.string(),
              v.description('Language Country code in LCIDstring Standard.'),
              v.metadata({ examples: ['pt-BR'] }),
            ),
            CurrencyCode: v.pipe(
              v.string(),
              v.description('Currency Code in ISO 4217 standard.'),
              v.metadata({ examples: ['BRL'] }),
            ),
            CurrencyDecimalDigits: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Quantity of Currency Decimal Digits.'),
              v.metadata({ examples: [1] }),
            ),
            CurrencyFormatInfo: v.pipe(
              v.partial(
                v.object({
                  CurrencyDecimalDigits: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Quantity of Currency Decimal Digits.'),
                    v.metadata({ examples: [1] }),
                  ),
                  CurrencyDecimalSeparator: v.pipe(
                    v.string(),
                    v.description('Defines which Currency Decimal Separator will be applied.'),
                    v.metadata({ examples: [','] }),
                  ),
                  CurrencyGroupSeparator: v.pipe(
                    v.string(),
                    v.description('Defines which Currency Group Separator will be applied.'),
                    v.metadata({ examples: ['.'] }),
                  ),
                  CurrencyGroupSize: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Define how many characters will be grouped.'),
                    v.metadata({ examples: [3] }),
                  ),
                  StartsWithCurrencySymbol: v.pipe(
                    v.boolean(),
                    v.description(
                      'Defines if all prices will be initiated with Currency Symbol (`true`) or not (`false`).',
                    ),
                    v.metadata({ examples: [true] }),
                  ),
                }),
              ),
              v.description('Object with currency format.'),
            ),
            CurrencyLocale: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Currency Locale Code in LCID standard.'),
              v.metadata({ examples: [1046] }),
            ),
            CurrencySymbol: v.pipe(
              v.string(),
              v.description('Currency symbol.'),
              v.metadata({ examples: ['R$'] }),
            ),
            Id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Sales Channel unique identifier.'),
              v.metadata({ examples: [1] }),
            ),
            IsActive: v.pipe(
              v.boolean(),
              v.description('Defines if the Sales Channel is active (`true`) or not (`false`).'),
            ),
            Name: v.pipe(
              v.string(),
              v.description('Sales Channel name.'),
              v.metadata({ examples: ['Loja Principal'] }),
            ),
            Origin: v.pipe(
              v.nullable(v.string()),
              v.description('Origin of products in the Sales Channel.'),
              v.metadata({ examples: [null] }),
            ),
            Position: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description('Defines the position on index.'),
              v.metadata({ examples: [1] }),
            ),
            ProductClusterId: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description(
                'Product Cluster ID, if the Sales Channel has releated Product Cluster.',
              ),
              v.metadata({ examples: [null] }),
            ),
            TimeZone: v.pipe(
              v.string(),
              v.description('Name of Time Zone.'),
              v.metadata({ examples: ['E. South America Standard Time'] }),
            ),
          }),
        ),
      ),
    ),
  postApiCatalogSystemPvtSeller: oc
    .route({
      method: 'POST',
      path: '/api/catalog_system/pvt/seller',
      tags: ['Seller'],
      summary: 'Create Seller',
      description: 'Creates a new seller.',
    })
    .input(CreateSellerRequestSchema)
    .output(
      v.pipe(
        v.partial(
          v.object({
            ArchiveId: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description('Seller archive ID.'),
            ),
            CNPJ: v.pipe(v.string(), v.description('Company registration number.')),
            CSCIdentification: v.pipe(v.string(), v.description('CSC identification.')),
            CatalogSystemEndpoint: v.pipe(
              v.string(),
              v.description(
                "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `http://{sellerName}.vtexcommercestable.com.br/api/catalog_system/`.",
              ),
            ),
            CategoryCommissionPercentage: v.pipe(
              v.string(),
              v.description(
                'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
              ),
            ),
            DeliveryPolicy: v.pipe(
              v.string(),
              v.description(
                'Text describing the delivery policy previously agreed between the marketplace and the seller.',
              ),
            ),
            Description: v.pipe(
              v.string(),
              v.description(
                'Text describing the seller with a marketing tone. You can display this text in the marketplace window display by [customizing the CMS](https://help.vtex.com/en/tutorial/list-of-controls-for-templates--tutorials_563).',
              ),
            ),
            Email: v.pipe(
              v.string(),
              v.description('Email of the admin responsible for the seller. '),
            ),
            ExchangeReturnPolicy: v.pipe(
              v.string(),
              v.description(
                'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
              ),
            ),
            FreightCommissionPercentage: v.pipe(
              v.number(),
              v.description(
                'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
              ),
            ),
            FulfillmentEndpoint: v.pipe(
              v.nullable(v.string()),
              v.description(
                "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. This field applies to all sellers, regardless of their type. However, for `VTEX Stores`, you don’t need to fill it in because the system will do that automatically. You can edit this field once the seller has been successfully added.",
              ),
            ),
            FulfillmentSellerId: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description(
                'Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be left blank.',
              ),
            ),
            IsActive: v.pipe(
              v.boolean(),
              v.description('If the selle is active (`true`) or not (`false`).'),
            ),
            IsBetterScope: v.pipe(
              v.boolean(),
              v.description(
                'Indicates whether it is a [comprehensive seller](https://help.vtex.com/en/tutorial/comprehensive-seller--5Qn4O2GpjUIzWTPpvLUfkI).',
              ),
            ),
            MerchantName: v.pipe(
              v.string(),
              v.description(
                'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [Split Payment](https://help.vtex.com/en/tutorial/split-de-pagamento--6k5JidhYRUxileNolY2VLx) article to know more.',
              ),
            ),
            Name: v.pipe(
              v.string(),
              v.description(
                "Name of the account in the seller's environment. You can find it on **Account settings > Account > Account Name**). Applicable only if the seller uses their own payment method.",
              ),
            ),
            Password: v.pipe(v.nullable(v.string()), v.description('Seller password.')),
            ProductCommissionPercentage: v.pipe(
              v.number(),
              v.description(
                'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
              ),
            ),
            SecutityPrivacyPolicy: v.pipe(
              v.string(),
              v.description(
                'Text describing the security policy previously agreed between the marketplace and the seller.',
              ),
            ),
            SellerId: v.pipe(
              v.string(),
              v.description(
                "Code used to identify the seller. It is assigned by the marketplace. We recommend filling it in with the seller's account name.",
              ),
            ),
            SellerType: v.pipe(v.pipe(v.number(), v.integer()), v.description('Seller type.')),
            TrustPolicy: v.pipe(
              v.string(),
              v.description(
                "Seller trust policy. The default value is `'Default'`, but if your store is a B2B marketplace and you want to share the customers'emails with the sellers you need to set this field as `'AllowEmailSharing'`.",
              ),
            ),
            UrlLogo: v.pipe(v.nullable(v.string()), v.description('Seller URL logo.')),
            UseHybridPaymentOptions: v.pipe(
              v.boolean(),
              v.description(
                'Allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller. ',
              ),
            ),
            UserName: v.pipe(v.nullable(v.string()), v.description('Seller username.')),
          }),
        ),
        v.metadata({
          examples: [
            {
              ArchiveId: null,
              CNPJ: '12035072751',
              CSCIdentification: 'pedrostore',
              CatalogSystemEndpoint:
                'http://pedrostore.vtexcommercestable.com.br/api/catalog_system/',
              CategoryCommissionPercentage:
                '[{"CategoryId":14,"ProductCommission":15.0,"FreightCommission":0.0}]',
              DeliveryPolicy: '',
              Description: '',
              Email: 'breno@breno.com',
              ExchangeReturnPolicy: '',
              FreightCommissionPercentage: 0,
              FulfillmentEndpoint:
                'http://pedrostore.vtexcommercestable.com.br/api/fulfillment?affiliateid=LDB&sc=1',
              FulfillmentSellerId: null,
              IsActive: true,
              IsBetterScope: false,
              MerchantName: '',
              Name: 'pedrostore',
              Password: null,
              ProductCommissionPercentage: 0,
              SecutityPrivacyPolicy: '',
              SellerId: 'pedrostore',
              SellerType: 1,
              TrustPolicy: 'Default',
              UrlLogo: null,
              UseHybridPaymentOptions: false,
              UserName: null,
            },
          ],
        }),
      ),
    ),
  putApiCatalogSystemPvtSeller: oc
    .route({
      method: 'PUT',
      path: '/api/catalog_system/pvt/seller',
      tags: ['Seller'],
      summary: 'Update Seller',
      description: 'Updates a seller.',
    })
    .input(UpdateSellerRequestSchema)
    .output(
      v.pipe(
        v.partial(
          v.object({
            ArchiveId: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description('Seller archive ID.'),
            ),
            CNPJ: v.pipe(v.string(), v.description('Company registration number.')),
            CSCIdentification: v.pipe(v.string(), v.description('CSC identification.')),
            CatalogSystemEndpoint: v.pipe(
              v.string(),
              v.description(
                "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `http://{sellerName}.vtexcommercestable.com.br/api/catalog_system/`.",
              ),
            ),
            CategoryCommissionPercentage: v.pipe(
              v.string(),
              v.description(
                'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
              ),
            ),
            DeliveryPolicy: v.pipe(
              v.string(),
              v.description(
                'Text describing the delivery policy previously agreed between the marketplace and the seller.',
              ),
            ),
            Description: v.pipe(
              v.string(),
              v.description(
                'Text describing the seller with a marketing tone. You can display this text in the marketplace window display by [customizing the CMS](https://help.vtex.com/en/tutorial/list-of-controls-for-templates--tutorials_563).',
              ),
            ),
            Email: v.pipe(
              v.string(),
              v.description('Email of the admin responsible for the seller.'),
            ),
            ExchangeReturnPolicy: v.pipe(
              v.string(),
              v.description(
                'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
              ),
            ),
            FreightCommissionPercentage: v.pipe(
              v.number(),
              v.description(
                'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
              ),
            ),
            FulfillmentEndpoint: v.pipe(
              v.nullable(v.string()),
              v.description(
                "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. This field applies to all sellers, regardless of their type. However, for `VTEX Stores`, you don’t need to fill it in because the system will do that automatically. You can edit this field once the seller has been successfully added.",
              ),
            ),
            FulfillmentSellerId: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description(
                'Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be left blank.',
              ),
            ),
            IsActive: v.pipe(
              v.boolean(),
              v.description('If the selle is active (`true`) or not (`false`).'),
            ),
            IsBetterScope: v.pipe(
              v.boolean(),
              v.description(
                'Indicates whether it is a [comprehensive seller](https://help.vtex.com/en/tutorial/comprehensive-seller--5Qn4O2GpjUIzWTPpvLUfkI).',
              ),
            ),
            MerchantName: v.pipe(
              v.string(),
              v.description(
                'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [Split Payment](https://help.vtex.com/en/tutorial/split-de-pagamento--6k5JidhYRUxileNolY2VLx) article to know more.',
              ),
            ),
            Name: v.pipe(
              v.string(),
              v.description(
                "Name of the account in the seller's environment. You can find it on **Account settings > Account > Account Name**). Applicable only if the seller uses their own payment method.",
              ),
            ),
            Password: v.pipe(v.nullable(v.string()), v.description('Seller password.')),
            ProductCommissionPercentage: v.pipe(
              v.number(),
              v.description(
                'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
              ),
            ),
            SecutityPrivacyPolicy: v.pipe(
              v.string(),
              v.description(
                'Text describing the security policy previously agreed between the marketplace and the seller.',
              ),
            ),
            SellerId: v.pipe(
              v.string(),
              v.description(
                "Code used to identify the seller. It is assigned by the marketplace. We recommend filling it in with the seller's account name.",
              ),
            ),
            SellerType: v.pipe(v.pipe(v.number(), v.integer()), v.description('Seller type.')),
            TrustPolicy: v.pipe(
              v.string(),
              v.description(
                "Seller trust policy. The default value is `'Default'`, but if your store is a B2B marketplace and you want to share the customers'emails with the sellers you need to set this field as `'AllowEmailSharing'`.",
              ),
            ),
            UrlLogo: v.pipe(v.nullable(v.string()), v.description('Seller URL logo.')),
            UseHybridPaymentOptions: v.pipe(
              v.boolean(),
              v.description(
                'Allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller.',
              ),
            ),
            UserName: v.pipe(v.nullable(v.string()), v.description('Seller username.')),
          }),
        ),
        v.metadata({
          examples: [
            {
              ArchiveId: null,
              CNPJ: '12035072751',
              CSCIdentification: 'pedrostore',
              CatalogSystemEndpoint:
                'http://pedrostore.vtexcommercestable.com.br/api/catalog_system/',
              CategoryCommissionPercentage:
                '[{"CategoryId":14,"ProductCommission":15.0,"FreightCommission":0.0}]',
              DeliveryPolicy: '',
              Description: '',
              Email: 'breno@breno.com',
              ExchangeReturnPolicy: '',
              FreightCommissionPercentage: 0,
              FulfillmentEndpoint:
                'http://pedrostore.vtexcommercestable.com.br/api/fulfillment?affiliateid=LDB&sc=1',
              FulfillmentSellerId: null,
              IsActive: true,
              IsBetterScope: false,
              MerchantName: '',
              Name: 'pedrostore',
              Password: null,
              ProductCommissionPercentage: 0,
              SecutityPrivacyPolicy: '',
              SellerId: 'pedrostore',
              SellerType: 1,
              TrustPolicy: 'Default',
              UrlLogo: null,
              UseHybridPaymentOptions: false,
              UserName: null,
            },
          ],
        }),
      ),
    ),
  getApiCatalogSystemPvtSellerList: oc
    .route({
      method: 'GET',
      path: '/api/catalog_system/pvt/seller/list',
      tags: ['Seller'],
      summary: 'Get Seller List',
      description: "Retrieves the seller's details by its ID.",
    })
    .input(
      v.object({
        sc: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sellerType: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        isBetterScope: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            ArchiveId: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description('Seller archive ID.'),
            ),
            CNPJ: v.pipe(v.string(), v.description('Company registration number.')),
            CSCIdentification: v.pipe(v.string(), v.description('CSC identification.')),
            CatalogSystemEndpoint: v.pipe(
              v.string(),
              v.description(
                "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `http://{sellerName}.vtexcommercestable.com.br/api/catalog_system/`.",
              ),
            ),
            CategoryCommissionPercentage: v.pipe(
              v.string(),
              v.description(
                'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
              ),
            ),
            DeliveryPolicy: v.pipe(
              v.string(),
              v.description(
                'Text describing the delivery policy previously agreed between the marketplace and the seller.',
              ),
            ),
            Description: v.pipe(
              v.string(),
              v.description(
                'Text describing the seller with a marketing tone. You can display this text in the marketplace window display by [customizing the CMS](https://help.vtex.com/en/tutorial/list-of-controls-for-templates--tutorials_563).',
              ),
            ),
            Email: v.pipe(
              v.string(),
              v.description('Email of the admin responsible for the seller.'),
            ),
            ExchangeReturnPolicy: v.pipe(
              v.string(),
              v.description(
                'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
              ),
            ),
            FreightCommissionPercentage: v.pipe(
              v.number(),
              v.description(
                'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
              ),
            ),
            FulfillmentEndpoint: v.pipe(
              v.nullable(v.string()),
              v.description(
                "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. This field applies to all sellers, regardless of their type. However, for `VTEX Stores`, you don’t need to fill it in because the system will do that automatically. You can edit this field once the seller has been successfully added.",
              ),
            ),
            FulfillmentSellerId: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description(
                'Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be left blank.',
              ),
            ),
            IsActive: v.pipe(
              v.boolean(),
              v.description('If the selle is active (`true`) or not (`false`).'),
            ),
            IsBetterScope: v.pipe(
              v.boolean(),
              v.description(
                'Indicates whether it is a [comprehensive seller](https://help.vtex.com/en/tutorial/comprehensive-seller--5Qn4O2GpjUIzWTPpvLUfkI).',
              ),
            ),
            MerchantName: v.pipe(
              v.string(),
              v.description(
                'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [Split Payment](https://help.vtex.com/en/tutorial/split-de-pagamento--6k5JidhYRUxileNolY2VLx) article to know more.',
              ),
            ),
            Name: v.pipe(
              v.string(),
              v.description(
                "Name of the account in the seller's environment. You can find it on **Account settings > Account > Account Name**). Applicable only if the seller uses their own payment method.",
              ),
            ),
            Password: v.pipe(v.nullable(v.string()), v.description('Seller password.')),
            ProductCommissionPercentage: v.pipe(
              v.number(),
              v.description(
                'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
              ),
            ),
            SecutityPrivacyPolicy: v.pipe(
              v.string(),
              v.description(
                'Text describing the security policy previously agreed between the marketplace and the seller.',
              ),
            ),
            SellerId: v.pipe(
              v.string(),
              v.description(
                "Code used to identify the seller. It is assigned by the marketplace. We recommend filling it in with the seller's account name.",
              ),
            ),
            SellerType: v.pipe(v.pipe(v.number(), v.integer()), v.description('Seller type.')),
            TrustPolicy: v.pipe(
              v.string(),
              v.description(
                "Seller trust policy. The default value is `'Default'`, but if your store is a B2B marketplace and you want to share the customers'emails with the sellers you need to set this field as `'AllowEmailSharing'`.",
              ),
            ),
            UrlLogo: v.pipe(v.nullable(v.string()), v.description('Seller URL logo.')),
            UseHybridPaymentOptions: v.pipe(
              v.boolean(),
              v.description(
                'Allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller.',
              ),
            ),
            UserName: v.pipe(v.nullable(v.string()), v.description('Seller username.')),
          }),
        ),
        v.metadata({
          examples: [
            {
              ArchiveId: null,
              CNPJ: '12035072751',
              CSCIdentification: 'pedrostore',
              CatalogSystemEndpoint:
                'http://pedrostore.vtexcommercestable.com.br/api/catalog_system/',
              CategoryCommissionPercentage:
                '[{"CategoryId":14,"ProductCommission":15.0,"FreightCommission":0.0}]',
              DeliveryPolicy: '',
              Description: '',
              Email: 'breno@breno.com',
              ExchangeReturnPolicy: '',
              FreightCommissionPercentage: 0,
              FulfillmentEndpoint:
                'http://pedrostore.vtexcommercestable.com.br/api/fulfillment?affiliateid=LDB&sc=1',
              FulfillmentSellerId: null,
              IsActive: true,
              IsBetterScope: false,
              MerchantName: '',
              Name: 'pedrostore',
              Password: null,
              ProductCommissionPercentage: 0,
              SecutityPrivacyPolicy: '',
              SellerId: 'pedrostore',
              SellerType: 1,
              TrustPolicy: 'Default',
              UrlLogo: null,
              UseHybridPaymentOptions: false,
              UserName: null,
            },
          ],
        }),
      ),
    ),
  getApiCatalogSystemPvtSellerSellerId: oc
    .route({
      method: 'GET',
      path: '/api/catalog_system/pvt/seller/{sellerId}',
      tags: ['Seller'],
      summary: 'Get Seller by ID',
      description: "Retrieves the seller's details by its ID.",
    })
    .input(v.object({ sellerId: v.pipe(v.string(), v.metadata({ examples: ['pedrostore'] })) }))
    .output(
      v.pipe(
        v.partial(
          v.object({
            ArchiveId: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description('Seller archive ID.'),
            ),
            CNPJ: v.pipe(v.string(), v.description('Company registration number.')),
            CSCIdentification: v.pipe(v.string(), v.description('CSC identification.')),
            CatalogSystemEndpoint: v.pipe(
              v.string(),
              v.description(
                "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `http://{sellerName}.vtexcommercestable.com.br/api/catalog_system/`.",
              ),
            ),
            CategoryCommissionPercentage: v.pipe(
              v.string(),
              v.description(
                'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
              ),
            ),
            DeliveryPolicy: v.pipe(
              v.string(),
              v.description(
                'Text describing the delivery policy previously agreed between the marketplace and the seller.',
              ),
            ),
            Description: v.pipe(
              v.string(),
              v.description(
                'Text describing the seller with a marketing tone. You can display this text in the marketplace window display by [customizing the CMS](https://help.vtex.com/en/tutorial/list-of-controls-for-templates--tutorials_563).',
              ),
            ),
            Email: v.pipe(
              v.string(),
              v.description('Email of the admin responsible for the seller.'),
            ),
            ExchangeReturnPolicy: v.pipe(
              v.string(),
              v.description(
                'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
              ),
            ),
            FreightCommissionPercentage: v.pipe(
              v.number(),
              v.description(
                'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
              ),
            ),
            FulfillmentEndpoint: v.pipe(
              v.nullable(v.string()),
              v.description(
                "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. This field applies to all sellers, regardless of their type. However, for `VTEX Stores`, you don’t need to fill it in because the system will do that automatically. You can edit this field once the seller has been successfully added.",
              ),
            ),
            FulfillmentSellerId: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description(
                'Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be left blank.',
              ),
            ),
            IsActive: v.pipe(
              v.boolean(),
              v.description('If the selle is active (`true`) or not (`false`).'),
            ),
            IsBetterScope: v.pipe(
              v.boolean(),
              v.description(
                'Indicates whether it is a [comprehensive seller](https://help.vtex.com/en/tutorial/comprehensive-seller--5Qn4O2GpjUIzWTPpvLUfkI).',
              ),
            ),
            MerchantName: v.pipe(
              v.string(),
              v.description(
                'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [Split Payment](https://help.vtex.com/en/tutorial/split-de-pagamento--6k5JidhYRUxileNolY2VLx) article to know more.',
              ),
            ),
            Name: v.pipe(
              v.string(),
              v.description(
                "Name of the account in the seller's environment. You can find it on **Account settings > Account > Account Name**). Applicable only if the seller uses their own payment method.",
              ),
            ),
            Password: v.pipe(v.nullable(v.string()), v.description('Seller password.')),
            ProductCommissionPercentage: v.pipe(
              v.number(),
              v.description(
                'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
              ),
            ),
            SecutityPrivacyPolicy: v.pipe(
              v.string(),
              v.description(
                'Text describing the security policy previously agreed between the marketplace and the seller.',
              ),
            ),
            SellerId: v.pipe(
              v.string(),
              v.description(
                "Code used to identify the seller. It is assigned by the marketplace. We recommend filling it in with the seller's account name.",
              ),
            ),
            SellerType: v.pipe(v.pipe(v.number(), v.integer()), v.description('Seller type.')),
            TrustPolicy: v.pipe(
              v.string(),
              v.description(
                "Seller trust policy. The default value is `'Default'`, but if your store is a B2B marketplace and you want to share the customers'emails with the sellers you need to set this field as `'AllowEmailSharing'`.",
              ),
            ),
            UrlLogo: v.pipe(v.string(), v.description('Seller URL logo.')),
            UseHybridPaymentOptions: v.pipe(
              v.boolean(),
              v.description(
                'Allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller. ',
              ),
            ),
            UserName: v.pipe(v.nullable(v.string()), v.description('Seller username.')),
          }),
        ),
        v.description('Object with information of all sellers in the store.'),
        v.metadata({
          examples: [
            {
              ArchiveId: null,
              CNPJ: '12035072751',
              CSCIdentification: 'pedrostore',
              CatalogSystemEndpoint:
                'http://pedrostore.vtexcommercestable.com.br/api/catalog_system/',
              CategoryCommissionPercentage:
                '[{"CategoryId":14,"ProductCommission":15.0,"FreightCommission":0.0}]',
              DeliveryPolicy: '',
              Description: '',
              Email: 'breno@breno.com',
              ExchangeReturnPolicy: '',
              FreightCommissionPercentage: 0,
              FulfillmentEndpoint:
                'http://pedrostore.vtexcommercestable.com.br/api/fulfillment?affiliateid=LDB&sc=1',
              FulfillmentSellerId: null,
              IsActive: true,
              IsBetterScope: false,
              MerchantName: '',
              Name: 'pedrostore',
              Password: null,
              ProductCommissionPercentage: 0,
              SecutityPrivacyPolicy: '',
              SellerId: 'pedrostore',
              SellerType: 1,
              TrustPolicy: 'Default',
              UrlLogo: '',
              UseHybridPaymentOptions: false,
              UserName: null,
            },
          ],
        }),
      ),
    ),
  getApiCatalogSystemPvtSellersSellerId: oc
    .route({
      method: 'GET',
      path: '/api/catalog_system/pvt/sellers/{sellerId}',
      tags: ['Seller'],
      summary: 'Get Seller by ID',
      description: "Retrieves the seller's details by its ID.",
    })
    .input(v.object({ sellerId: v.pipe(v.string(), v.metadata({ examples: ['pedrostore'] })) }))
    .output(
      v.pipe(
        v.partial(
          v.object({
            ArchiveId: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description('Seller archive ID.'),
            ),
            CNPJ: v.pipe(v.string(), v.description('Company registration number.')),
            CSCIdentification: v.pipe(v.string(), v.description('CSC identification.')),
            CatalogSystemEndpoint: v.pipe(
              v.string(),
              v.description(
                "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `http://{sellerName}.vtexcommercestable.com.br/api/catalog_system/`.",
              ),
            ),
            CategoryCommissionPercentage: v.pipe(
              v.string(),
              v.description(
                'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
              ),
            ),
            DeliveryPolicy: v.pipe(
              v.string(),
              v.description(
                'Text describing the delivery policy previously agreed between the marketplace and the seller.',
              ),
            ),
            Description: v.pipe(
              v.string(),
              v.description(
                'Text describing the seller with a marketing tone. You can display this text in the marketplace window display by [customizing the CMS](https://help.vtex.com/en/tutorial/list-of-controls-for-templates--tutorials_563).',
              ),
            ),
            Email: v.pipe(
              v.nullable(v.string()),
              v.description('Email of the admin responsible for the seller. '),
            ),
            ExchangeReturnPolicy: v.pipe(
              v.string(),
              v.description(
                'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
              ),
            ),
            FreightCommissionPercentage: v.pipe(
              v.number(),
              v.description(
                'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
              ),
            ),
            FulfillmentEndpoint: v.pipe(
              v.nullable(v.string()),
              v.description(
                "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. This field applies to all sellers, regardless of their type. However, for `VTEX Stores`, you don’t need to fill it in because the system will do that automatically. You can edit this field once the seller has been successfully added.",
              ),
            ),
            FulfillmentSellerId: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description(
                'Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be left blank.',
              ),
            ),
            IsActive: v.pipe(
              v.boolean(),
              v.description('If the selle is active (`true`) or not (`false`).'),
            ),
            IsBetterScope: v.pipe(
              v.boolean(),
              v.description(
                'Indicates whether it is a [comprehensive seller](https://help.vtex.com/en/tutorial/comprehensive-seller--5Qn4O2GpjUIzWTPpvLUfkI).',
              ),
            ),
            MerchantName: v.pipe(
              v.string(),
              v.description(
                'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [Split Payment](https://help.vtex.com/en/tutorial/split-de-pagamento--6k5JidhYRUxileNolY2VLx) article to know more.',
              ),
            ),
            Name: v.pipe(
              v.nullable(v.string()),
              v.description(
                "Name of the account in the seller's environment. You can find it on **Account settings > Account > Account Name**). Applicable only if the seller uses their own payment method.",
              ),
            ),
            Password: v.pipe(v.nullable(v.string()), v.description('Seller password.')),
            ProductCommissionPercentage: v.pipe(
              v.number(),
              v.description(
                'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
              ),
            ),
            SecutityPrivacyPolicy: v.pipe(
              v.string(),
              v.description(
                'Text describing the security policy previously agreed between the marketplace and the seller.',
              ),
            ),
            SellerId: v.pipe(
              v.string(),
              v.description(
                "Code used to identify the seller. It is assigned by the marketplace. We recommend filling it in with the seller's account name.",
              ),
            ),
            SellerType: v.pipe(v.pipe(v.number(), v.integer()), v.description('Seller type.')),
            TrustPolicy: v.pipe(
              v.string(),
              v.description(
                "Seller trust policy. The default value is `'Default'`, but if your store is a B2B marketplace and you want to share the customers'emails with the sellers you need to set this field as `'AllowEmailSharing'`.",
              ),
            ),
            UrlLogo: v.pipe(v.string(), v.description('Seller URL logo.')),
            UseHybridPaymentOptions: v.pipe(
              v.boolean(),
              v.description(
                'Allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller. ',
              ),
            ),
            UserName: v.pipe(v.nullable(v.string()), v.description('Seller username.')),
          }),
        ),
        v.description('Object with information of all sellers in the store.'),
        v.metadata({
          examples: [
            {
              ArchiveId: null,
              CNPJ: '12035072751',
              CSCIdentification: 'pedrostore',
              CatalogSystemEndpoint:
                'http://pedrostore.vtexcommercestable.com.br/api/catalog_system/',
              CategoryCommissionPercentage:
                '[{"CategoryId":14,"ProductCommission":15.0,"FreightCommission":0.0}]',
              DeliveryPolicy: '',
              Description: '',
              Email: 'breno@breno.com',
              ExchangeReturnPolicy: '',
              FreightCommissionPercentage: 0,
              FulfillmentEndpoint:
                'http://pedrostore.vtexcommercestable.com.br/api/fulfillment?affiliateid=LDB&sc=1',
              FulfillmentSellerId: null,
              IsActive: true,
              IsBetterScope: false,
              MerchantName: '',
              Name: 'pedrostore',
              Password: null,
              ProductCommissionPercentage: 0,
              SecutityPrivacyPolicy: '',
              SellerId: 'pedrostore',
              SellerType: 1,
              TrustPolicy: 'Default',
              UrlLogo: '',
              UseHybridPaymentOptions: false,
              UserName: null,
            },
          ],
        }),
      ),
    ),
  postApiCatalogSystemPvtSkuAssociateattachments: oc
    .route({
      method: 'POST',
      path: '/api/catalog_system/pvt/sku/associateattachments',
      tags: ['SKU Attachment'],
      summary: 'Associate attachments to an SKU',
      description:
        'Associates attachments to an SKU based on a given SKU ID and attachment names.\n\rThis request removes existing SKU attachment associations and recreates the associations with the attachments being sent. \r\n## Request body example\r\n\r\n```json\r\n{\r\n    "SkuId": 1,\r\n    "AttachmentNames": [\r\n        "T-Shirt Customization"\r\n    ]\r\n}\r\n```',
    })
    .input(
      v.object({
        AttachmentNames: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.description('Attachment Name.'),
              v.metadata({ examples: ['T-Shirt Customization'] }),
            ),
          ),
          v.description(
            'Array with all the names of the attachments that you need to associate to the SKU.',
          ),
        ),
        SkuId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Unique identifier of the SKU.'),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
  getApiCatalogSystemPvtSkuComplementsParentSkuIdType: oc
    .route({
      method: 'GET',
      path: '/api/catalog_system/pvt/sku/complements/{parentSkuId}/{type}',
      tags: ['SKU Complement'],
      summary: 'Get SKU complements by type',
      description:
        'Retrieves all the existing SKU complements with the same complement type ID of a specific SKU. \r\n \r\n## Response body example\r\n\r\n```json\r\n{\r\n    "ParentSkuId": 1,\r\n    "ComplementSkuIds": [\r\n        7\r\n    ],\r\n    "Type": "1"\r\n}\r\n```',
    })
    .input(
      v.object({
        parentSkuId: v.pipe(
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
        type: v.pipe(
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
      v.pipe(
        v.object({
          ComplementSkuIds: v.pipe(
            v.array(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('SKU Complement ID.'),
                v.metadata({ examples: [7] }),
              ),
            ),
            v.description('Array with SKU complements IDs.'),
            v.metadata({ examples: [[7]] }),
          ),
          ParentSkuId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('ID of the Parent SKU, where the Complement is inserted.'),
            v.metadata({ examples: [1] }),
          ),
          Type: v.pipe(
            v.string(),
            v.description(
              'Complement Type ID. This represents the type of the complement. The possible values are: `1` for Accessory; `2` for Suggestion; `3` for Similar Product; `5` for Show Together.',
            ),
            v.metadata({ examples: ['1'] }),
          ),
        }),
        v.metadata({ examples: [{ ComplementSkuIds: [7], ParentSkuId: 1, Type: '1' }] }),
      ),
    ),
  getApiCatalogSystemPvtSkuStockkeepingunitByProductIdProductId: oc
    .route({
      method: 'GET',
      path: '/api/catalog_system/pvt/sku/stockkeepingunitByProductId/{productId}',
      tags: ['SKU'],
      summary: 'Get SKU list by Product ID',
      description:
        'Retrieves a list with the SKUs related to a product by the product\'s ID.\r\n\r\n### Response body example\r\n\r\n```json\r\n[\r\n    {\r\n        "IsPersisted": true,\r\n        "IsRemoved": false,\r\n        "Id": 2000035,\r\n        "ProductId": 2000024,\r\n        "IsActive": true,\r\n        "Name": "33 - Preto",\r\n        "Height": 8,\r\n        "RealHeight": null,\r\n        "Width": 15,\r\n        "RealWidth": null,\r\n        "Length": 8,\r\n        "RealLength": null,\r\n        "WeightKg": 340,\r\n        "RealWeightKg": null,\r\n        "ModalId": 1,\r\n        "RefId": "",\r\n        "CubicWeight": 0.2,\r\n        "IsKit": false,\r\n        "IsDynamicKit": null,\r\n        "InternalNote": null,\r\n        "DateUpdated": "2015-11-06T19:10:00",\r\n        "RewardValue": 0.01,\r\n        "CommercialConditionId": 1,\r\n        "EstimatedDateArrival": "",\r\n        "FlagKitItensSellApart": false,\r\n        "ManufacturerCode": "",\r\n        "ReferenceStockKeepingUnitId": null,\r\n        "Position": 0,\r\n        "EditionSkuId": null,\r\n        "ApprovedAdminId": 123,\r\n        "EditionAdminId": 123,\r\n        "ActivateIfPossible": true,\r\n        "SupplierCode": null,\r\n        "MeasurementUnit": "un",\r\n        "UnitMultiplier": 2.0000,\r\n        "IsInventoried": null,\r\n        "IsTransported": null,\r\n        "IsGiftCardRecharge": null,\r\n        "ModalType": ""\r\n    }\r\n]\r\n```',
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
      v.pipe(
        v.array(SkulistbyProductIdSchema),
        v.metadata({
          examples: [
            [
              {
                ActivateIfPossible: true,
                ApprovedAdminId: 123,
                CommercialConditionId: 1,
                CubicWeight: 0.2,
                DateUpdated: '2015-11-06T19:10:00',
                EditionAdminId: 123,
                EditionSkuId: null,
                EstimatedDateArrival: null,
                FlagKitItensSellApart: false,
                Height: 8,
                Id: 2000035,
                InternalNote: null,
                IsActive: true,
                IsDynamicKit: null,
                IsGiftCardRecharge: null,
                IsInventoried: null,
                IsKit: false,
                IsPersisted: true,
                IsRemoved: false,
                IsTransported: null,
                Length: 8,
                ManufacturerCode: '',
                MeasurementUnit: 'un',
                ModalId: 1,
                ModalType: null,
                Name: '33 - Preto',
                Position: 0,
                ProductId: 2000024,
                RealHeight: null,
                RealLength: null,
                RealWeightKg: null,
                RealWidth: null,
                RefId: '',
                ReferenceStockKeepingUnitId: null,
                RewardValue: 0.01,
                SupplierCode: null,
                UnitMultiplier: 2,
                WeightKg: 340,
                Width: 15,
              },
            ],
          ],
        }),
      ),
    ),
  getApiCatalogSystemPvtSkuStockkeepingunitbyalternateIdAlternateId: oc
    .route({
      method: 'GET',
      path: '/api/catalog_system/pvt/sku/stockkeepingunitbyalternateId/{alternateId}',
      tags: ['SKU'],
      summary: 'Get SKU by Alternate ID',
      description:
        'Retrieves an SKU by its Alternate ID.\r\n\r\n### Response body example\r\n\r\n```json\r\n{\r\n    "Id": 310118450,\r\n    "ProductId": 2,\r\n    "NameComplete": "Caixa de Areia Azul Petmate sku test",\r\n    "ComplementName": "",\r\n    "ProductName": "Caixa de Areia Azul Petmate",\r\n    "ProductDescription": "",\r\n    "ProductRefId": "",\r\n    "TaxCode": "",\r\n    "SkuName": "sku test",\r\n    "IsActive": true,\r\n    "IsTransported": true,\r\n    "IsInventoried": true,\r\n    "IsGiftCardRecharge": false,\r\n    "ImageUrl": "https://lojadobreno.vteximg.com.br/arquivos/ids/155451-55-55/caixa-areia-azul-petmate.jpg?v=637139451191670000",\r\n    "DetailUrl": "/caixa-de-areia-azul-petmate/p",\r\n    "CSCIdentification": null,\r\n    "BrandId": "2000005",\r\n    "BrandName": "Petmate",\r\n    "IsBrandActive": true,\r\n    "Dimension": {\r\n        "cubicweight": 0.2083,\r\n        "height": 10.0000,\r\n        "length": 10.0000,\r\n        "weight": 10.0000,\r\n        "width": 10.0000\r\n    },\r\n    "RealDimension": {\r\n        "realCubicWeight": 0.000,\r\n        "realHeight": 0.0,\r\n        "realLength": 0.0,\r\n        "realWeight": 0.0,\r\n        "realWidth": 0.0\r\n    },\r\n    "ManufacturerCode": "123",\r\n    "IsKit": false,\r\n    "KitItems": [],\r\n    "Services": [],\r\n    "Categories": [],\r\n    "CategoriesFullPath": [\r\n        "/3/15/",\r\n        "/3/",\r\n        "/1/"\r\n    ],\r\n    "Attachments": [],\r\n    "Collections": [],\r\n    "SkuSellers": [\r\n        {\r\n            "SellerId": "1",\r\n            "StockKeepingUnitId": 310118450,\r\n            "SellerStockKeepingUnitId": "310118450",\r\n            "IsActive": true,\r\n            "FreightCommissionPercentage": 0.0,\r\n            "ProductCommissionPercentage": 0.0\r\n        }\r\n    ],\r\n    "SalesChannels": [\r\n        1,\r\n        3\r\n    ],\r\n    "Images": [\r\n        {\r\n            "ImageUrl": "https://lojadobreno.vteximg.com.br/arquivos/ids/155451/caixa-areia-azul-petmate.jpg?v=637139451191670000",\r\n            "ImageName": null,\r\n            "FileId": 155451\r\n        }\r\n    ],\r\n    "Videos": [],\r\n    "SkuSpecifications": [],\r\n    "ProductSpecifications": [],\r\n    "ProductClustersIds": "151,158",\r\n    "PositionsInClusters": {\r\n        "151": 1,\r\n        "158": 2\r\n    },\r\n    "ProductClusterNames": {\r\n        "151": "asdfghj",\r\n        "158": "Coleção halloween"\r\n    },\r\n    "ProductClusterHighlights": {\r\n        "151": "asdfghj"\r\n    },\r\n    "ProductCategoryIds": "/3/15/",\r\n    "IsDirectCategoryActive": true,\r\n    "ProductGlobalCategoryId": 5000,\r\n    "ProductCategories": {\r\n        "15": "Caixa de Areia",\r\n        "3": "Higiene",\r\n        "1": "Alimentação"\r\n    },\r\n    "CommercialConditionId": 1,\r\n    "RewardValue": 0.0,\r\n    "AlternateIds": {\r\n        "RefId": "1"\r\n    },\r\n    "AlternateIdValues": [\r\n        "1"\r\n    ],\r\n    "EstimatedDateArrival": null,\r\n    "MeasurementUnit": "un",\r\n    "UnitMultiplier": 1.0000,\r\n    "InformationSource": null,\r\n    "ModalType": null,\r\n    "KeyWords": "",\r\n    "ReleaseDate": "2020-01-06T00:00:00Z",\r\n    "ProductIsVisible": true,\r\n    "ShowIfNotAvailable": true,\r\n    "IsProductActive": true,\r\n    "ProductFinalScore": 0\r\n}\r\n```',
    })
    .input(
      v.object({
        alternateId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [10] }),
        ),
      }),
    )
    .output(GetSKUAltIDSchema),
  getApiCatalogSystemPvtSkuStockkeepingunitbyeanEan: oc
    .route({
      method: 'GET',
      path: '/api/catalog_system/pvt/sku/stockkeepingunitbyean/{ean}',
      tags: ['SKU EAN'],
      summary: 'Get SKU by EAN',
      description:
        'Retrieves an SKU by its EAN ID. \r\n## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 2001773,\r\n    "ProductId": 2001426,\r\n    "NameComplete": "Tabela de Basquete",\r\n    "ProductName": "Tabela de Basquete",\r\n    "ProductDescription": "Tabela de Basquete",\r\n    "SkuName": "Tabela de Basquete",\r\n    "IsActive": true,\r\n    "IsTransported": true,\r\n    "IsInventoried": true,\r\n    "IsGiftCardRecharge": false,\r\n    "ImageUrl": "http://ambienteqa.vteximg.com.br/arquivos/ids/168952-55-55/7508800GG.jpg",\r\n    "DetailUrl": "/tabela-de-basquete/p",\r\n    "CSCIdentification": null,\r\n    "BrandId": "2000018",\r\n    "BrandName": "MARCA ARGOLO TESTE",\r\n    "Dimension": {\r\n        "cubicweight": 81.6833,\r\n        "height": 65,\r\n        "length": 58,\r\n        "weight": 10000,\r\n        "width": 130\r\n    },\r\n    "RealDimension": {\r\n        "realCubicWeight": 274.1375,\r\n        "realHeight": 241,\r\n        "realLength": 65,\r\n        "realWeight": 9800,\r\n        "realWidth": 105\r\n    },\r\n    "ManufacturerCode": "",\r\n    "IsKit": false,\r\n    "KitItems": [],\r\n    "Services": [],\r\n    "Categories": [],\r\n    "Attachments": [\r\n        {\r\n            "Id": 3,\r\n            "Name": "Mensagem",\r\n            "Keys": [\r\n                "nome;20",\r\n                "foto;40"\r\n            ],\r\n            "Fields": [\r\n                {\r\n                    "FieldName": "nome",\r\n                    "MaxCaracters": "20",\r\n                    "DomainValues": "Adalberto,Pedro,João"\r\n                },\r\n                {\r\n                    "FieldName": "foto",\r\n                    "MaxCaracters": "40",\r\n                    "DomainValues": null\r\n                }\r\n            ],\r\n            "IsActive": true,\r\n            "IsRequired": false\r\n        }\r\n    ],\r\n    "Collections": [],\r\n    "SkuSellers": [\r\n        {\r\n            "SellerId": "1",\r\n            "StockKeepingUnitId": 2001773,\r\n            "SellerStockKeepingUnitId": "2001773",\r\n            "IsActive": true,\r\n            "FreightCommissionPercentage": 0,\r\n            "ProductCommissionPercentage": 0\r\n        }\r\n    ],\r\n    "SalesChannels": [\r\n        1,\r\n        2,\r\n        3,\r\n        10\r\n    ],\r\n    "Images": [\r\n        {\r\n            "ImageUrl": "http://ambienteqa.vteximg.com.br/arquivos/ids/168952/7508800GG.jpg",\r\n            "ImageName": "",\r\n            "FileId": 168952\r\n        },\r\n        {\r\n            "ImageUrl": "http://ambienteqa.vteximg.com.br/arquivos/ids/168953/7508800_1GG.jpg",\r\n            "ImageName": "",\r\n            "FileId": 168953\r\n        },\r\n        {\r\n            "ImageUrl": "http://ambienteqa.vteximg.com.br/arquivos/ids/168954/7508800_2GG.jpg",\r\n            "ImageName": "",\r\n            "FileId": 168954\r\n        }\r\n    ],\r\n    "SkuSpecifications": [\r\n        {\r\n            "FieldId": 102,\r\n            "FieldName": "Cor",\r\n            "FieldValueIds": [\r\n                266\r\n            ],\r\n            "FieldValues": [\r\n                "Padrão"\r\n            ]\r\n        }\r\n    ],\r\n    "ProductSpecifications": [\r\n        {\r\n            "FieldId": 7,\r\n            "FieldName": "Faixa Etária",\r\n            "FieldValueIds": [\r\n                58,\r\n                56,\r\n                55,\r\n                52\r\n            ],\r\n            "FieldValues": [\r\n                "5 a 6 anos",\r\n                "7 a 8 anos",\r\n                "9 a 10 anos",\r\n                "Acima de 10 anos"\r\n            ]\r\n        },\r\n        {\r\n            "FieldId": 23,\r\n            "FieldName": "Fabricante",\r\n            "FieldValueIds": [],\r\n            "FieldValues": [\r\n                "Xalingo"\r\n            ]\r\n        }\r\n    ],\r\n    "ProductClustersIds": "176,187,192,194,211,217,235,242",\r\n    "ProductCategoryIds": "/59/",\r\n    "ProductGlobalCategoryId": null,\r\n    "ProductCategories": {\r\n        "59": "Brinquedos"\r\n    },\r\n    "CommercialConditionId": 1,\r\n    "RewardValue": 100.0,\r\n    "AlternateIds": {\r\n        "Ean": "8781",\r\n        "RefId": "878181"\r\n    },\r\n    "AlternateIdValues": [\r\n        "8781",\r\n        "878181"\r\n    ],\r\n    "EstimatedDateArrival": "",\r\n    "MeasurementUnit": "un",\r\n    "UnitMultiplier": 2.0000,\r\n    "InformationSource": null,\r\n    "ModalType": ""\r\n}\r\n```',
    })
    .input(v.object({ ean: v.string() }))
    .output(GetSKUAltIDSchema),
  getApiCatalogSystemPvtSkuStockkeepingunitbyidSkuId: oc
    .route({
      method: 'GET',
      path: '/api/catalog_system/pvt/sku/stockkeepingunitbyid/{skuId}',
      tags: ['SKU'],
      summary: 'Get SKU and context',
      description:
        'Retrieves context of an SKU.\r\n> 📘 Onboarding guide \r\n>\r\n> Check the new [Catalog onboarding guide](https://developers.vtex.com/vtex-rest-api/docs/catalog-overview). We created this guide to improve the onboarding experience for developers at VTEX. It assembles all documentation on our Developer Portal about Catalog and is organized by focusing on the developer\'s journey.\r\n\r\n ## Response body example\r\n\r\n```json\r\n{\r\n    "Id": 2001773,\r\n    "ProductId": 2001426,\r\n    "NameComplete": "Tabela de Basquete",\r\n    "ComplementName": "",\r\n    "ProductName": "Tabela de Basquete",\r\n    "ProductDescription": "Tabela de Basquete",\r\n    "SkuName": "Tabela de Basquete",\r\n    "ProductRefId": "0987",\r\n    "TaxCode": "",\r\n    "IsActive": true,\r\n    "IsTransported": true,\r\n    "IsInventoried": true,\r\n    "IsGiftCardRecharge": false,\r\n    "ImageUrl": "http://ambienteqa.vteximg.com.br/arquivos/ids/168952-55-55/7508800GG.jpg",\r\n    "DetailUrl": "/tabela-de-basquete/p",\r\n    "CSCIdentification": null,\r\n    "BrandId": "2000018",\r\n    "BrandName": "MARCA ARGOLO TESTE",\r\n    "IsBrandActive": true,\r\n    "Dimension": {\r\n        "cubicweight": 81.6833,\r\n        "height": 65,\r\n        "length": 58,\r\n        "weight": 10000,\r\n        "width": 130\r\n    },\r\n    "RealDimension": {\r\n        "realCubicWeight": 274.1375,\r\n        "realHeight": 241,\r\n        "realLength": 65,\r\n        "realWeight": 9800,\r\n        "realWidth": 105\r\n    },\r\n    "ManufacturerCode": "",\r\n    "IsKit": false,\r\n    "KitItems": [],\r\n    "Services": [],\r\n    "Categories": [],\r\n    "CategoriesFullPath": [\r\n        "/1/10/",\r\n        "/1/",\r\n        "/20/"\r\n    ],\r\n    "Attachments": [\r\n        {\r\n            "Id": 3,\r\n            "Name": "Mensagem",\r\n            "Keys": [\r\n                "nome;20",\r\n                "foto;40"\r\n            ],\r\n            "Fields": [\r\n                {\r\n                    "FieldName": "nome",\r\n                    "MaxCaracters": "20",\r\n                    "DomainValues": "Adalberto,Pedro,João"\r\n                },\r\n                {\r\n                    "FieldName": "foto",\r\n                    "MaxCaracters": "40",\r\n                    "DomainValues": null\r\n                }\r\n            ],\r\n            "IsActive": true,\r\n            "IsRequired": false\r\n        }\r\n    ],\r\n    "Collections": [],\r\n    "SkuSellers": [\r\n        {\r\n            "SellerId": "1",\r\n            "StockKeepingUnitId": 2001773,\r\n            "SellerStockKeepingUnitId": "2001773",\r\n            "IsActive": true,\r\n            "FreightCommissionPercentage": 0,\r\n            "ProductCommissionPercentage": 0\r\n        }\r\n    ],\r\n    "SalesChannels": [\r\n        1,\r\n        2,\r\n        3,\r\n        10\r\n    ],\r\n    "Images": [\r\n        {\r\n            "ImageUrl": "http://ambienteqa.vteximg.com.br/arquivos/ids/168952/7508800GG.jpg",\r\n            "ImageName": "",\r\n            "FileId": 168952\r\n        },\r\n        {\r\n            "ImageUrl": "http://ambienteqa.vteximg.com.br/arquivos/ids/168953/7508800_1GG.jpg",\r\n            "ImageName": "",\r\n            "FileId": 168953\r\n        },\r\n        {\r\n            "ImageUrl": "http://ambienteqa.vteximg.com.br/arquivos/ids/168954/7508800_2GG.jpg",\r\n            "ImageName": "",\r\n            "FileId": 168954\r\n        }\r\n    ],\r\n    "Videos": [\r\n        "www.google.com"\r\n    ],\r\n    "SkuSpecifications": [\r\n        {\r\n            "FieldId": 102,\r\n            "FieldName": "Cor",\r\n            "FieldValueIds": [\r\n                266\r\n            ],\r\n            "FieldValues": [\r\n                "Padrão"\r\n            ],\r\n            "IsFilter": false,\r\n            "FieldGroupId": 11,\r\n            "FieldGroupName": "Especificações"\r\n        }\r\n    ],\r\n    "ProductSpecifications": [\r\n        {\r\n            "FieldId": 7,\r\n            "FieldName": "Faixa Etária",\r\n            "FieldValueIds": [\r\n                58,\r\n                56,\r\n                55,\r\n                52\r\n            ],\r\n            "FieldValues": [\r\n                "5 a 6 anos",\r\n                "7 a 8 anos",\r\n                "9 a 10 anos",\r\n                "Acima de 10 anos"\r\n            ],\r\n            "IsFilter": true,\r\n            "FieldGroupId": 17,\r\n            "FieldGroupName": "NewGroupName 2"\r\n        },\r\n        {\r\n            "FieldId": 23,\r\n            "FieldName": "Fabricante",\r\n            "FieldValueIds": [],\r\n            "FieldValues": [\r\n                "Xalingo"\r\n            ],\r\n            "IsFilter": false,\r\n            "FieldGroupId": 17,\r\n            "FieldGroupName": "NewGroupName 2"\r\n        }\r\n    ],\r\n    "ProductClustersIds": "176,187,192,194,211,217,235,242",\r\n    "PositionsInClusters": {\r\n        "151": 3,\r\n        "152": 0,\r\n        "158": 1\r\n    },\r\n    "ProductClusterNames": {\r\n        "151": "asdfghj",\r\n        "152": "George",\r\n        "158": "Coleção halloween"\r\n    },\r\n    "ProductClusterHighlights": {\r\n        "151": "asdfghj",\r\n        "152": "George"\r\n    },\r\n    "ProductCategoryIds": "/59/",\r\n    "IsDirectCategoryActive": false,\r\n    "ProductGlobalCategoryId": null,\r\n    "ProductCategories": {\r\n        "59": "Brinquedos"\r\n    },\r\n    "CommercialConditionId": 1,\r\n    "RewardValue": 100.0,\r\n    "AlternateIds": {\r\n        "Ean": "8781",\r\n        "RefId": "878181"\r\n    },\r\n    "AlternateIdValues": [\r\n        "8781",\r\n        "878181"\r\n    ],\r\n    "EstimatedDateArrival": "",\r\n    "MeasurementUnit": "un",\r\n    "UnitMultiplier": 2.0000,\r\n    "InformationSource": "Indexer",\r\n    "ModalType": "",\r\n    "KeyWords": "basquete, tabela",\r\n    "ReleaseDate": "2020-01-06T00:00:00",\r\n    "ProductIsVisible": true,\r\n    "ShowIfNotAvailable": true,\r\n    "IsProductActive": true,\r\n    "ProductFinalScore": 0\r\n}\r\n```',
    })
    .input(
      v.object({
        skuId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [2001773] }),
        ),
        sc: v.optional(
          v.pipe(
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
        ),
      }),
    )
    .output(GetSKUandContextSchema),
  getApiCatalogSystemPvtSkuStockkeepingunitidbyrefidRefId: oc
    .route({
      method: 'GET',
      path: '/api/catalog_system/pvt/sku/stockkeepingunitidbyrefid/{refId}',
      tags: ['SKU'],
      summary: 'Get SKU ID by Reference ID',
      description:
        'Retrieves an SKU ID by the SKU\'s Reference ID. \r\n\r\n### Response body example\r\n\r\n```json\r\n"310118450"\r\n```',
    })
    .input(v.object({ refId: v.pipe(v.string(), v.metadata({ examples: ['0001'] })) }))
    .output(v.pipe(v.string(), v.description('SKU ID.'), v.metadata({ examples: ['1'] }))),
  getApiCatalogSystemPvtSkuStockkeepingunitids: oc
    .route({
      method: 'GET',
      path: '/api/catalog_system/pvt/sku/stockkeepingunitids',
      tags: ['SKU'],
      summary: 'List all SKU IDs',
      description:
        "Retrieves the IDs of all SKUs in your store. Presents the results with page size and pagination.\r\n> 📘 Onboarding guide \r\n>\r\n> Check the new [Catalog onboarding guide](https://developers.vtex.com/vtex-rest-api/docs/catalog-overview). We created this guide to improve the onboarding experience for developers at VTEX. It assembles all documentation on our Developer Portal about Catalog and is organized by focusing on the developer's journey.\r\n\r\n### Response body example\r\n\r\n```json\r\n[\r\n  1,\r\n  2,\r\n  3,\r\n  4,\r\n  5,\r\n  6,\r\n  7,\r\n  8,\r\n  9,\r\n  10\r\n]\r\n```",
    })
    .input(
      v.object({
        page: v.pipe(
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
        pagesize: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [25] }),
        ),
      }),
    )
    .output(
      v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('SKU ID.'),
            v.metadata({ examples: [1] }),
          ),
        ),
        v.description('Array composed by SKU IDs, in the search context.'),
        v.metadata({ examples: [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]] }),
      ),
    ),
  getApiCatalogSystemPvtSkuStockkeepingunitidsbysaleschannel: oc
    .route({
      method: 'GET',
      path: '/api/catalog_system/pvt/sku/stockkeepingunitidsbysaleschannel',
      tags: ['Trade Policy'],
      summary: 'List all SKUs of a Trade Policy',
      description:
        'Retrieves a list of SKU IDs of a Trade Policy. \r\n## Response body example\r\n\r\n```json\r\n[\r\n    405380,\r\n    405381,\r\n    405382,\r\n    405383,\r\n    405384,\r\n    405385,\r\n    405386,\r\n    405387,\r\n    405388,\r\n    405389,\r\n    405390,\r\n    405391,\r\n    405392,\r\n    405393,\r\n    405394,\r\n    405395,\r\n    405396,\r\n    405397,\r\n    405398,\r\n    405399,\r\n    405400,\r\n    405556\r\n]\r\n```',
    })
    .input(
      v.object({
        sc: v.pipe(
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
        page: v.optional(
          v.pipe(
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
        ),
        pageSize: v.optional(
          v.pipe(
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
        ),
        onlyAssigned: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.array(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] }))),
        v.description('List of SKU IDs of the Trade Policy.'),
      ),
    ),
  postApiCatalogSystemPvtSkusellerChangenotificationSellerIdSellerSkuId: oc
    .route({
      method: 'POST',
      path: '/api/catalog_system/pvt/skuseller/changenotification/{sellerId}/{sellerSkuId}',
      tags: ['SKU Seller'],
      summary: 'Change Notification with Seller ID and Seller SKU ID',
      description:
        ' > ⚠️ Check out the updated version of the SKU Seller endpoints in our [SKU Bindings API documentation](https://developers.vtex.com/vtex-rest-api/reference/getbyskuid). If you are doing this integration for the first time, we recommend that you follow the updated documentation.\n\nThe seller is responsible for suggesting new SKUs to be sold in the VTEX marketplace and also for informing the marketplace about changes in their SKUs that already exist in the marketplace. Both actions start with a catalog notification, which is made by this request.\n\nWith this notification, the seller is telling the marketplace that something has changed about a specific SKU, like price or inventory, or that this is a new SKU that the seller would like to offer to the marketplace.\n\nThere are two information expected by the marketplace in this request: the `sellerId`, which identifies the seller, and the `sellerSkuId`, which identifies the binding of the seller with the SKU.\n\nBoth information are passed through the request URL. The body of the request should be empty.',
      successStatus: 204,
    })
    .input(
      v.object({
        sellerId: v.pipe(v.string(), v.metadata({ examples: ['101'] })),
        sellerSkuId: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
      }),
    ),
  postApiCatalogSystemPvtSkusellerChangenotificationSkuId: oc
    .route({
      method: 'POST',
      path: '/api/catalog_system/pvt/skuseller/changenotification/{skuId}',
      tags: ['SKU Seller'],
      summary: 'Change Notification with SKU ID',
      description:
        ' > ⚠️ Check out the updated version of the SKU Seller endpoints in our [SKU Bindings API documentation](https://developers.vtex.com/vtex-rest-api/reference/getbyskuid). If you are doing this integration for the first time, we recommend that you follow the updated documentation.\n\nThe seller is responsible for suggesting new SKUs to be sold in the VTEX marketplace and also for informing the marketplace about changes in their SKUs that already exist in the marketplace. Both actions start with a catalog notification, which is made by this request.\n\nWith this notification, the seller is telling the marketplace that something has changed about a specific SKU, like price or inventory, or that this is a new SKU that the seller would like to offer to the marketplace.\n\nThe body of the request should be empty.\r\n## Example\r\n\r\nLet\'s say your seller has the ID `123` in the marketplace and you want to inform the marketplace that has been a change in the SKU with ID `700`.\r\n\r\nIn this case, you would have to replace the `sellerId` parameter with the value `123` and the `skuId` parameter with the value `700`. The URL of the request would be the following.\r\n\r\n```\r\nhttps://{{accountName}}.vtexcommercestable.com.br/api/catalog_system/pvt/skuseller/changenotification/123/700\r\n```\r\n\r\n## Response codes\r\n\r\nThe following response codes are possible for this request.\r\n\r\n* 404: the SKU was not found in the marketplace. The body of the response, in this case, should follow this format: "Seller StockKeepingUnit `{{skuId}}` not found for this seller id `{{sellerId}}`". This means that the seller can now proceed with sending an offer to the marketplace in order to suggest that this SKU is sold there.\r\n* 200: the SKU whose ID was informed in the URL already exists in the marketplace and was found. The marketplace can now proceed with a fulfillment simulation in order to get updated information about this SKU\'s inventory and price.\r\n* 429 - Failure due to too many requests.\r\n* 403 - Failure in the authentication.',
    })
    .input(v.object({ skuId: v.pipe(v.string(), v.metadata({ examples: ['10'] })) })),
  postApiCatalogSystemPvtSkusellerRemoveSellerIdSellerSkuId: oc
    .route({
      method: 'POST',
      path: '/api/catalog_system/pvt/skuseller/remove/{sellerId}/{sellerSkuId}',
      tags: ['SKU Seller'],
      summary: "Remove a seller's SKU binding",
      description:
        " > ⚠️ Check out the updated version of the SKU Seller endpoints in our [SKU Bindings API documentation](https://developers.vtex.com/vtex-rest-api/reference/getbyskuid). If you are doing this integration for the first time, we recommend that you follow the updated documentation.\n\nRemove a seller's SKU binding, given the seller ID and the SKU ID in the seller's store.",
    })
    .input(
      v.object({
        sellerId: v.pipe(v.string(), v.metadata({ examples: ['101'] })),
        sellerSkuId: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
      }),
    ),
  getApiCatalogSystemPvtSkusellerSellerIdSellerSkuId: oc
    .route({
      method: 'GET',
      path: '/api/catalog_system/pvt/skuseller/{sellerId}/{sellerSkuId}',
      tags: ['SKU Seller'],
      summary: "Get details of a seller's SKU",
      description:
        ' > ⚠️ Check out the updated version of the SKU Seller endpoints in our [SKU Bindings API documentation](https://developers.vtex.com/vtex-rest-api/reference/getbyskuid). If you are doing this integration for the first time, we recommend that you follow the updated documentation.\n\nRetrieves the details of a seller\'s SKU given a seller ID and the SKU ID in the seller\'s store. \r\n## Response body example\r\n\r\n```json\r\n{\r\n    "IsPersisted": true,\r\n    "IsRemoved": false,\r\n    "SkuSellerId": 799,\r\n    "SellerId": "myseller",\r\n    "StockKeepingUnitId": 50,\r\n    "SellerStockKeepingUnitId": "502",\r\n    "IsActive": true,\r\n    "UpdateDate": "2018-10-11T04:52:42.1",\r\n    "RequestedUpdateDate": null\r\n}\r\n```',
    })
    .input(
      v.object({
        sellerId: v.pipe(v.string(), v.metadata({ examples: ['101'] })),
        sellerSkuId: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
      }),
    )
    .output(
      v.pipe(
        v.object({
          IsActive: v.pipe(v.boolean(), v.description('Defines if the SKU binding is active.')),
          IsPersisted: v.pipe(v.boolean(), v.description('Defines if the seller is persisted.')),
          IsRemoved: v.pipe(v.boolean(), v.description('Defines if the seller is removed.')),
          RequestedUpdateDate: v.pipe(
            v.nullable(v.string()),
            v.description(
              'Date when an SKU binding update was requested for the last time, in UTC format.',
            ),
          ),
          SellerId: v.pipe(
            v.string(),
            v.description(
              'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
            ),
          ),
          SellerStockKeepingUnitId: v.pipe(v.string(), v.description('SKU seller ID.')),
          SkuSellerId: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description("SKU ID in the seller's store."),
          ),
          StockKeepingUnitId: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('SKU ID in the VTEX marketplace.'),
          ),
          UpdateDate: v.pipe(
            v.string(),
            v.description(
              'Date when the SKU binding was updated for the last time, in UTC format.',
            ),
          ),
        }),
        v.metadata({
          examples: [
            {
              IsActive: true,
              IsPersisted: true,
              IsRemoved: false,
              RequestedUpdateDate: null,
              SellerId: 'myseller',
              SellerStockKeepingUnitId: '502',
              SkuSellerId: 799,
              StockKeepingUnitId: 50,
              UpdateDate: '2018-10-11T04:52:42.1',
            },
          ],
        }),
      ),
    ),
  postApiCatalogSystemPvtSpecificationField: oc
    .route({
      method: 'POST',
      path: '/api/catalog_system/pvt/specification/field',
      tags: ['Specification Field'],
      summary: 'Create Specification Field',
      description:
        'Creates a specification field in a category. \r\n>⚠️ This is a legacy endpoint. We recommend using [Create Specification](https://developers.vtex.com/vtex-rest-api/reference/catalog-api-post-specification) instead.\r\n\r\n## Request body example\r\n\r\n```json\r\n{\r\n    "Name": "Material",\r\n    "CategoryId": 4,\r\n    "FieldId": 88,\r\n    "IsActive": true,\r\n    "IsRequired": true,\r\n    "FieldTypeId": 1,\r\n    "FieldValueId": 1,\r\n    "IsStockKeepingUnit": false,\r\n    "Description": "Composition of the product.",\r\n    "IsFilter": true,\r\n    "IsOnProductDetails": false,\r\n    "Position": 1,\r\n    "IsWizard": false,\r\n    "IsTopMenuLinkActive": true,\r\n    "IsSideMenuLinkActive": true,\r\n    "DefaultValue": null,\r\n    "FieldGroupId": 20,\r\n    "FieldGroupName": "Clothes specifications"\r\n}\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n89\r\n```',
    })
    .input(SpecificationsInsertFieldRequestSchema)
    .output(v.pipe(v.pipe(v.number(), v.integer()), v.description('Specification field ID.'))),
  putApiCatalogSystemPvtSpecificationField: oc
    .route({
      method: 'PUT',
      path: '/api/catalog_system/pvt/specification/field',
      tags: ['Specification Field'],
      summary: 'Update Specification Field',
      description:
        'Updates a specification field in a category. \r\n>⚠️ This is a legacy endpoint. We recommend using [Update Specification](https://developers.vtex.com/vtex-rest-api/reference/catalog-api-put-specification) instead.\r\n\r\n## Request body example\r\n\r\n```json\r\n{\r\n    "FieldId": 89,\r\n    "Name": "Material",\r\n    "CategoryId": 4,\r\n    "IsActive": true,\r\n    "IsRequired": true,\r\n    "FieldTypeId": 1,\r\n    "Description": "Composition of the product.",\r\n    "IsStockKeepingUnit": false,\r\n    "IsFilter": true,\r\n    "IsOnProductDetails": true,\r\n    "Position": 1,\r\n    "IsWizard": false,\r\n    "IsTopMenuLinkActive": false,\r\n    "IsSideMenuLinkActive": false,\r\n    "DefaultValue": "Cotton",\r\n    "FieldGroupId": 20,\r\n    "FieldGroupName": "Clothes specifications"\r\n}\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n89\r\n```',
    })
    .input(SpecificationsInsertFieldUpdateRequestSchema)
    .output(v.pipe(v.pipe(v.number(), v.integer()), v.description('Specification field ID.'))),
  postApiCatalogSystemPvtSpecificationFieldValue: oc
    .route({
      method: 'POST',
      path: '/api/catalog_system/pvt/specification/fieldValue',
      tags: ['Specification Field Value'],
      summary: 'Create Specification Field Value',
      description:
        'Creates a specification field value by the specification field\'s ID. \r\n>⚠️ This is a legacy endpoint. We recommend using [Create Specification Value](https://developers.vtex.com/vtex-rest-api/reference/catalog-api-post-specification-value) instead.\r\n\r\n\r\n## Request body example\r\n\r\n```json\r\n{\r\n    "FieldId": 34,\r\n    "Name": "Cotton",\r\n    "Text": "Cotton fibers",\r\n    "IsActive": true,\r\n    "Position": 100\r\n}\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "FieldValueId": 143,\r\n    "FieldId": 34,\r\n    "Name": "Cotton",\r\n    "Text": "Cotton fibers",\r\n    "IsActive": true,\r\n    "Position": 100\r\n}\r\n```',
    })
    .input(SpecificationsInsertFieldValueRequestSchema)
    .output(
      v.partial(
        v.object({
          FieldId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Specification Field ID.'),
          ),
          FieldValueId: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Specification Field Value ID.'),
          ),
          IsActive: v.pipe(
            v.boolean(),
            v.description(
              'Defines if the Specification Field Value is active (`true`) or inactive (`false`).',
            ),
          ),
          Name: v.pipe(v.string(), v.description('Specification Field Value Name.')),
          Position: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Specification Field Value Position.'),
          ),
          Text: v.pipe(v.string(), v.description('Specification Field Value Description.')),
        }),
      ),
    ),
  putApiCatalogSystemPvtSpecificationFieldValue: oc
    .route({
      method: 'PUT',
      path: '/api/catalog_system/pvt/specification/fieldValue',
      tags: ['Specification Field Value'],
      summary: 'Update Specification Field Value',
      description:
        'Updates a specification field value by the specification field\'s ID. \r\n>⚠️ This is a legacy endpoint. We recommend using [Update Specification Field Value](https://developers.vtex.com/vtex-rest-api/reference/catalog-api-put-specification-value-id) instead.\r\n\r\n\r\n## Request body example\r\n\r\n```json\r\n{\r\n    "FieldId": 1,\r\n    "FieldValueId": 143,\r\n    "Name": "Cotton",\r\n    "Text": "Cotton fibers",\r\n    "IsActive": true,\r\n    "Position": 100\r\n}\r\n```\r\n\r\n## Response body example (200 OK)\r\n\r\n```json\r\n"Field Value Updated"\r\n```',
    })
    .input(SpecificationsUpdateFieldValueRequestSchema)
    .output(v.pipe(v.string(), v.description('Status of the request.'))),
  getApiCatalogSystemPvtSpecificationFieldValueFieldValueId: oc
    .route({
      method: 'GET',
      path: '/api/catalog_system/pvt/specification/fieldValue/{fieldValueId}',
      tags: ['Specification Field Value'],
      summary: 'Get Specification Field Value',
      description:
        'Retrieves details from a specification field\'s value by this value\'s ID. \r\n>⚠️ This is a legacy endpoint. We recommend using [Get Specification Value](https://developers.vtex.com/vtex-rest-api/reference/catalog-api-get-specification-value-id) instead.\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "FieldValueId": 143,\r\n    "FieldId": 34,\r\n    "Name": "TesteInsert",\r\n    "Text": "Value Description",\r\n    "IsActive": true,\r\n    "Position": 100\r\n}\r\n```',
    })
    .input(v.object({ fieldValueId: v.pipe(v.string(), v.metadata({ examples: ['143'] })) }))
    .output(
      v.partial(
        v.object({
          FieldId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Specification Field ID.'),
          ),
          FieldValueId: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Specification Field Value ID.'),
          ),
          IsActive: v.pipe(
            v.boolean(),
            v.description(
              'Defines if the Specification Field Value is active (`true`) or inactive (`false`).',
            ),
          ),
          Name: v.pipe(v.string(), v.description('Specification Field Value Name.')),
          Position: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Specification Field Value Position.'),
          ),
          Text: v.pipe(v.string(), v.description('Specification Field Value Description.')),
        }),
      ),
    ),
  getApiCatalogSystemPvtSpecificationGroupbycategoryCategoryId: oc
    .route({
      method: 'GET',
      path: '/api/catalog_system/pvt/specification/groupbycategory/{categoryId}',
      tags: ['Specification Group'],
      summary: 'List Specification Group by Category',
      description:
        'Retrieves a list of specification groups by the category ID. \r\n## Response body example\r\n\r\n```json\r\n[\r\n    {\r\n      "CategoryId": 1,\r\n      "Id": 5,\r\n      "Name": "Materials",\r\n      "Position": 2\r\n    },\r\n    {\r\n      "CategoryId": 1,\r\n      "Id": 6,\r\n      "Name": "Sizes",\r\n      "Position": 3\r\n    }\r\n  ]\r\n```',
    })
    .input(v.object({ categoryId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }))
    .output(v.array(SpecificationsGroupSchema)),
}
