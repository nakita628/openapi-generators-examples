import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiAddonPvtGiftlistGetListId: t.procedure
    .input(z.object({ listId: z.int().meta({ examples: [1] }) }))
    .output(
      z
        .object({
          IsPublic: z
            .boolean()
            .meta({ description: 'Defines if the gift list is public.', examples: [true] })
            .exactOptional(),
          address: z
            .string()
            .nullable()
            .meta({ description: 'Address of the gift list.', examples: ['Botafogo'] })
            .exactOptional(),
          dateCreated: z
            .string()
            .meta({
              description: 'Date when the gift list was created.',
              examples: ['2013-10-31T19:03:00'],
            })
            .exactOptional(),
          eventCity: z
            .string()
            .meta({
              description: 'City of the event associated with the Gift List.',
              examples: ['Rio de Janeiro'],
            })
            .exactOptional(),
          eventDate: z
            .string()
            .meta({
              description: 'Date of the event associated with the Gift List.',
              examples: ['2014-07-20T00:00:00'],
            })
            .exactOptional(),
          eventLocation: z
            .string()
            .meta({
              description: 'Location of the event associated with the Gift List.',
              examples: ['Botafogo'],
            })
            .exactOptional(),
          eventState: z
            .string()
            .meta({
              description: 'State of the event associated with the Gift List.',
              examples: ['RJ'],
            })
            .exactOptional(),
          fileId: z
            .int()
            .nullable()
            .meta({ description: 'File ID.', examples: [155233] })
            .exactOptional(),
          fileUrl: z
            .string()
            .nullable()
            .meta({
              description: 'File URL.',
              examples: ['/arquivos/ids/155233-800-800/gl-0_635266293044683588.jpg'],
            })
            .exactOptional(),
          giftCardId: z
            .int()
            .meta({ description: 'Gift Card ID.', examples: [2] })
            .exactOptional(),
          giftCardRechargeSkuId: z
            .int()
            .nullable()
            .meta({ description: 'ID of the SKU that recharges the gift card.', examples: [1] })
            .exactOptional(),
          giftListId: z
            .int()
            .meta({ description: 'Gift List ID.', examples: [1] })
            .exactOptional(),
          giftListMembers: z
            .array(
              z
                .object({
                  clientId: z
                    .string()
                    .nullable()
                    .meta({ description: 'Client ID.' })
                    .exactOptional(),
                  giftListId: z.int().meta({ description: 'Gift List ID.' }).exactOptional(),
                  giftListMemberId: z
                    .int()
                    .meta({ description: 'Gift List member ID.' })
                    .exactOptional(),
                  isActive: z
                    .boolean()
                    .meta({ description: 'Defines if the Gift List user is active or not.' })
                    .exactOptional(),
                  isAdmin: z
                    .boolean()
                    .meta({
                      description:
                        'Defines if the Gift List member is an administrator of the Gift List or not.',
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ description: 'Name of the Gift List member.' })
                    .exactOptional(),
                  surname: z
                    .string()
                    .meta({ description: 'Surname of the Gift List member.' })
                    .exactOptional(),
                  text1: z
                    .string()
                    .nullable()
                    .meta({ description: 'Complementary text.' })
                    .exactOptional(),
                  text2: z
                    .string()
                    .nullable()
                    .meta({ description: 'Complementary text.' })
                    .exactOptional(),
                  title: z
                    .string()
                    .nullable()
                    .meta({ description: 'Title of the Gift List member.' })
                    .exactOptional(),
                  userId: z.string().meta({ description: 'User ID.' }).exactOptional(),
                })
                .meta({
                  description: 'Object with information about each gift list member.',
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
            )
            .meta({ description: 'Array of members of the gift list.' })
            .exactOptional(),
          giftListSkuIds: z
            .array(z.string().meta({ description: 'SKU ID.' }))
            .meta({ description: 'Array with the IDs of SKUs that are part of the gift list.' })
            .exactOptional(),
          giftListTypeId: z
            .int()
            .meta({ description: 'Gift List Type ID.', examples: [1] })
            .exactOptional(),
          giftListTypeName: z
            .string()
            .meta({ description: 'Gift List Type name.', examples: ['Wedding list'] })
            .exactOptional(),
          isActive: z
            .boolean()
            .meta({ description: 'Defines if the gift list is active.', examples: [true] })
            .exactOptional(),
          isAddressOk: z
            .boolean()
            .meta({ description: 'Validates the address of the gift list.', examples: [false] })
            .exactOptional(),
          memberNames: z
            .string()
            .meta({
              description: 'Name of the members of the gift list.',
              examples: ['Rafael Villa-Verde'],
            })
            .exactOptional(),
          message: z
            .string()
            .meta({
              description: 'Gift List message.',
              examples: ['This is a gift list for my wedding.'],
            })
            .exactOptional(),
          name: z
            .string()
            .meta({ description: 'Gift List name.', examples: ['My list'] })
            .exactOptional(),
          profileSystemUserAddressName: z
            .string()
            .meta({ description: "Name of the user's address.", examples: ['CASA'] })
            .exactOptional(),
          profileSystemUserId: z
            .string()
            .meta({
              description: 'User ID on Profile System.',
              examples: ['a6e7d995-e884-409d-911f-36b25c40169a'],
            })
            .exactOptional(),
          shipsToOwner: z
            .boolean()
            .meta({
              description:
                'Defines if items purchased from the gift list will be shipped to the owner of the gift list.',
              examples: [false],
            })
            .exactOptional(),
          telemarketingId: z
            .int()
            .nullable()
            .meta({ description: 'Telemarketing ID.', examples: [1] })
            .exactOptional(),
          telemarketingObservation: z
            .string()
            .meta({ description: 'Telemarketing observation.', examples: [''] })
            .exactOptional(),
          urlFolder: z
            .string()
            .meta({
              description: 'Slug of the gift list that will be part of its URL.',
              examples: ['myweddinglist'],
            })
            .exactOptional(),
          userId: z
            .string()
            .meta({ description: 'User ID.', examples: ['a6e7d995-e884-409d-911f-36b25c40169a'] })
            .exactOptional(),
          version: z
            .int()
            .meta({ description: 'Version of the gift list.', examples: [1] })
            .exactOptional(),
        })
        .meta({
          description: 'Object with information about the Gift List.',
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAddonPvtReviewGetProductRateProductId: t.procedure
    .input(z.object({ productId: z.int().meta({ examples: [1] }) }))
    .output(z.number().meta({ description: 'Review rate numeber.', examples: [3] }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtAttachment: t.procedure
    .input(AttachmentRequestSchema)
    .output(AttachmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtAttachmentAttachmentid: t.procedure
    .input(z.object({ attachmentid: z.string().meta({ examples: ['8'] }) }))
    .output(AttachmentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCatalogPvtAttachmentAttachmentid: t.procedure
    .input(
      z.object({
        attachmentid: z.string().meta({ examples: ['vtexcommercestable'] }),
        Domains: z
          .array(
            z.object({
              DomainValues: z
                .string()
                .meta({ description: 'Allowed key values.', examples: ['7,9,10'] })
                .exactOptional(),
              FieldName: z
                .string()
                .meta({ description: 'Attachment key name.', examples: ['Number'] })
                .exactOptional(),
              MaxCaracters: z
                .string()
                .meta({
                  description: 'Maximum number of characters in the attachment key.',
                  examples: ['1'],
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'List of characteristics related to the attachment.' }),
        IsActive: z
          .boolean()
          .meta({ description: 'Defines if the attachment is active or not.', examples: [false] }),
        IsRequired: z
          .boolean()
          .meta({
            description: 'Defines if the attachment is required or not.',
            examples: [false],
          }),
        Name: z
          .string()
          .meta({ description: 'Attachment Name.', examples: ['Shirt customization'] }),
      }),
    )
    .output(AttachmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtAttachmentAttachmentid: t.procedure
    .input(z.object({ attachmentid: z.string().meta({ examples: ['vtexcommercestable'] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtAttachments: t.procedure
    .output(
      z.object({
        Data: z
          .array(AttachmentResponseSchema)
          .meta({ description: 'Array containing attachments data.' })
          .exactOptional(),
        Page: z
          .int()
          .meta({ description: 'Current page of results.', examples: [1] })
          .exactOptional(),
        Size: z
          .int()
          .meta({ description: 'Total number of results in the current page.', examples: [11] })
          .exactOptional(),
        TotalPage: z
          .int()
          .meta({ description: 'Total number of pages with results.', examples: [1] })
          .exactOptional(),
        TotalRows: z
          .int()
          .meta({ description: 'Total number of rows with results.', examples: [11] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtBrand: t.procedure
    .input(BrandCreateUpdateSchema)
    .output(BrandCreateUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtBrandBrandId: t.procedure
    .input(z.object({ brandId: z.string().meta({ examples: ['123'] }) }))
    .output(BrandCreateUpdateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCatalogPvtBrandBrandId: t.procedure
    .input(
      z.object({
        brandId: z.string().meta({ examples: ['123'] }),
        Active: z
          .boolean()
          .meta({
            description: 'Defines if the brand is active (`true`) or not (`false`).',
            examples: [true],
          })
          .exactOptional(),
        AdWordsRemarketingCode: z
          .string()
          .meta({
            description: 'This is a legacy field. Do not take this information into consideration.',
            deprecated: true,
          })
          .exactOptional(),
        Id: z
          .int()
          .meta({ description: "Brand's unique numerical identifier.", examples: [2000003] }),
        Keywords: z
          .string()
          .meta({
            description:
              'Store Framework - Deprecated.\r\nLegacy CMS Portal - Alternative search terms that will lead to the specific brand. The user can find the desired brand even when misspelling it. Used especially when words are of foreign origin and have a distinct spelling that is transcribed into a generic one, or when small spelling mistakes occur.\r\n',
            examples: ['adidas'],
          })
          .exactOptional(),
        LinkId: z
          .string()
          .nullable()
          .meta({
            description: 'Brand page slug. Only lowercase letters and hyphens (`-`) are allowed.',
            examples: ['adidas-sports'],
          })
          .exactOptional(),
        LomadeeCampaignCode: z
          .string()
          .meta({
            description: 'This is a legacy field. Do not take this information into consideration.',
            deprecated: true,
          })
          .exactOptional(),
        MenuHome: z
          .boolean()
          .meta({
            description:
              'Store Framework - Deprecated.\r\nLegacy CMS Portal - Defines if the Brand appears in the Department Menu control (`<vtex.cmc:departmentNavigator/>`).\r\n',
            examples: [true],
          })
          .exactOptional(),
        Name: z.string().meta({ description: 'Brand name.', examples: ['Adidas'] }),
        Score: z
          .int()
          .nullable()
          .meta({
            description:
              'Store Framework - Deprecated\r\nLegacy CMS Portal - Value used to set the priority on the search result page.\r\n',
            examples: [10],
          })
          .exactOptional(),
        SiteTitle: z
          .string()
          .meta({ description: 'Meta Title for the Brand page.', examples: ['Adidas'] })
          .exactOptional(),
        Text: z
          .string()
          .meta({
            description:
              'Meta Description for the Brand page. A brief description of the brand, displayed by search engines. Since search engines can only display less than 150 characters, we recommend not exceeding this character limit when creating the description.',
            examples: ['Adidas'],
          })
          .exactOptional(),
      }),
    )
    .output(BrandCreateUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtBrandBrandId: t.procedure
    .input(z.object({ brandId: z.string().meta({ examples: ['123'] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtCategory: t.procedure
    .input(CreateCategoryRequestSchema)
    .output(CategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtCategoryCategoryId: t.procedure
    .input(z.object({ categoryId: z.int().meta({ examples: [9289] }) }))
    .output(CategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCatalogPvtCategoryCategoryId: t.procedure
    .input(
      z.object({
        categoryId: z.int().meta({ examples: [9289] }),
        ActiveStoreFrontLink: z
          .boolean()
          .meta({
            description: 'If true, the Category link becomes active in store.',
            examples: [true],
          }),
        AdWordsRemarketingCode: z
          .string()
          .meta({
            description: 'This is a legacy field. Do not take this information into consideration.',
            examples: ['Sale'],
            deprecated: true,
          }),
        Description: z
          .string()
          .meta({
            description: 'Text used in meta description tag for Category page.',
            examples: [
              'Discover our range of home appliances. Find smart vacuums, kitchen and laundry appliances to suit your needs. Order online now.',
            ],
          }),
        FatherCategoryId: z
          .int()
          .nullable()
          .meta({
            description: 'ID of the parent category, apply in case of category and subcategory.',
            examples: [2],
          }),
        GlobalCategoryId: z
          .int()
          .meta({ description: 'Google Global Category ID.', examples: [222] }),
        IsActive: z
          .boolean()
          .meta({
            description: 'If true, the Category page becomes available in store.',
            examples: [true],
          }),
        Keywords: z
          .string()
          .meta({
            description: 'Substitute words for the Category.',
            examples: ['Kitchen, Laundry, Appliances'],
          }),
        LomadeeCampaignCode: z
          .string()
          .meta({
            description: 'This is a legacy field. Do not take this information into consideration.',
            examples: ['Sale'],
            deprecated: true,
          }),
        Name: z.string().meta({ description: 'Category name.', examples: ['Home Appliances'] }),
        Score: z.int().meta({ description: 'Score for search sorting order.', examples: [3] }),
        ShowBrandFilter: z
          .boolean()
          .meta({
            description: 'If true, the Category page displays a Brand filter.',
            examples: [true],
          }),
        ShowInStoreFront: z
          .boolean()
          .meta({
            description: 'If true, the Category is shown in the top and side menu.',
            examples: [true],
          }),
        StockKeepingUnitSelectionMode: z
          .string()
          .meta({
            description: 'Defines how the SKU will be exhibited',
            examples: ['SPECIFICATION'],
          }),
        Title: z
          .string()
          .meta({
            description: 'Text used in title tag for Category page.',
            examples: ['Home Appliances'],
          }),
      }),
    )
    .output(CategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtCollection: t.procedure
    .input(
      z.object({
        DateFrom: z
          .string()
          .meta({
            description: 'Initial value date for the Collection.',
            examples: ['2017-09-27T10:47:00'],
          }),
        DateTo: z
          .string()
          .meta({
            description: 'Final value date for the Collection.',
            examples: ['2017-09-27T10:47:00'],
          }),
        Highlight: z
          .boolean()
          .meta({
            description: 'Defines if the Collection is highlighted or not.',
            examples: [false],
          }),
        Name: z.string().meta({ description: 'Collection Name.', examples: ['Test'] }),
        Searchable: z
          .boolean()
          .meta({
            description: 'Defines if the Collection is searchable or not.',
            examples: [true],
          }),
      }),
    )
    .output(
      z.object({
        DateFrom: z
          .string()
          .meta({
            description: 'Initial value date for the Collection.',
            examples: ['2017-09-27T10:47:00'],
          })
          .exactOptional(),
        DateTo: z
          .string()
          .meta({
            description: 'Final value date for the Collection.',
            examples: ['2017-09-27T10:47:00'],
          })
          .exactOptional(),
        Description: z
          .string()
          .nullable()
          .meta({ description: 'Collection description.', examples: ['Winter outfits.'] })
          .exactOptional(),
        Highlight: z
          .boolean()
          .meta({
            description: 'Defines if the Collection is highlighted or not.',
            examples: [false],
          })
          .exactOptional(),
        Id: z
          .int()
          .meta({ description: 'Collection ID.', examples: [150] })
          .exactOptional(),
        Name: z
          .string()
          .meta({ description: 'Collection Name.', examples: ['Test'] })
          .exactOptional(),
        Searchable: z
          .boolean()
          .meta({
            description: 'Defines if the Collection is searchable or not.',
            examples: [true],
          })
          .exactOptional(),
        TotalProducts: z
          .int()
          .meta({ description: 'Total quantity of products in the collection.', examples: [150] })
          .exactOptional(),
        Type: z
          .string()
          .meta({ description: 'Type of collection.', examples: ['Manual'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtCollection: t.procedure
    .input(
      z
        .looseObject({
          DateFrom: z
            .string()
            .meta({
              description:
                'Collection start date and time. If a future date and time are set, the collection will have a scheduled status.',
              examples: ['2020-11-26T15:23:00'],
            }),
          DateTo: z
            .string()
            .meta({
              description: 'Collection end date and time.',
              examples: ['2069-11-26T15:23:00'],
            }),
          Description: z
            .string()
            .meta({
              description:
                "Collection's description for internal use, with the collection's details. It will not be used for search engines.",
              examples: ['HomeHalloween'],
            }),
          Highlight: z
            .boolean()
            .meta({
              description:
                'Option if you want the collection to highlight specific products using a tag.',
              examples: [false],
            }),
          Name: z
            .string()
            .meta({ description: "Collection's Name.", examples: ['Halloween costumes'] }),
          Searchable: z
            .boolean()
            .meta({
              description: 'Option making the collection searchable in the store.',
              examples: [false],
            }),
        })
        .refine((val) => ['TotalProducts', 'Type'].every((key) => key in val))
        .meta({ description: '' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtCollectionInactive: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiCatalogPvtCollectionStockkeepingunitImportfileexample: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiCatalogPvtCollectionCollectionId: t.procedure
    .input(z.object({ collectionId: z.int().meta({ examples: [151] }) }))
    .output(
      z.object({
        DateFrom: z
          .string()
          .meta({
            description: 'Initial value date for the Collection.',
            examples: ['2017-09-27T10:47:00'],
          })
          .exactOptional(),
        DateTo: z
          .string()
          .meta({
            description: 'Final value date for the Collection.',
            examples: ['2017-09-27T10:47:00'],
          })
          .exactOptional(),
        Description: z
          .string()
          .nullable()
          .meta({ description: 'Collection description.', examples: ['Winter outfits.'] })
          .exactOptional(),
        Highlight: z
          .boolean()
          .meta({
            description: 'Defines if the Collection is highlighted or not.',
            examples: [false],
          })
          .exactOptional(),
        Id: z
          .int()
          .meta({ description: 'Collection ID.', examples: [150] })
          .exactOptional(),
        Name: z
          .string()
          .meta({ description: 'Collection Name.', examples: ['Test'] })
          .exactOptional(),
        Searchable: z
          .boolean()
          .meta({
            description: 'Defines if the Collection is searchable or not.',
            examples: [true],
          })
          .exactOptional(),
        TotalProducts: z
          .int()
          .meta({ description: 'Total quantity of products in the collection.', examples: [150] })
          .exactOptional(),
        Type: z
          .string()
          .meta({ description: 'Type of collection.', examples: ['Manual'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCatalogPvtCollectionCollectionId: t.procedure
    .input(
      z.object({
        collectionId: z.int().meta({ examples: [151] }),
        DateFrom: z
          .string()
          .meta({
            description: 'Initial value date for the Collection.',
            examples: ['2017-09-27T10:47:00'],
          }),
        DateTo: z
          .string()
          .meta({
            description: 'Final value date for the Collection.',
            examples: ['2017-09-27T10:47:00'],
          }),
        Highlight: z
          .boolean()
          .meta({
            description: 'Defines if the Collection is highlighted or not',
            examples: [false],
          }),
        Name: z.string().meta({ description: 'Collection Name.', examples: ['Test'] }),
        Searchable: z
          .boolean()
          .meta({
            description: 'Defines if the Collection is searchable or not.',
            examples: [true],
          }),
      }),
    )
    .output(
      z.object({
        DateFrom: z
          .string()
          .meta({
            description: 'Initial value date for the Collection.',
            examples: ['2017-09-27T10:47:00'],
          })
          .exactOptional(),
        DateTo: z
          .string()
          .meta({
            description: 'Final value date for the Collection.',
            examples: ['2017-09-27T10:47:00'],
          })
          .exactOptional(),
        Description: z
          .string()
          .nullable()
          .meta({ description: 'Collection description.', examples: ['Winter outfits.'] })
          .exactOptional(),
        Highlight: z
          .boolean()
          .meta({
            description: 'Defines if the Collection is highlighted or not.',
            examples: [false],
          })
          .exactOptional(),
        Id: z
          .int()
          .meta({ description: 'Collection ID.', examples: [150] })
          .exactOptional(),
        Name: z
          .string()
          .meta({ description: 'Collection Name.', examples: ['Test'] })
          .exactOptional(),
        Searchable: z
          .boolean()
          .meta({
            description: 'Defines if the Collection is searchable or not.',
            examples: [true],
          })
          .exactOptional(),
        TotalProducts: z
          .int()
          .meta({ description: 'Total quantity of products in the collection.', examples: [150] })
          .exactOptional(),
        Type: z
          .string()
          .meta({ description: 'Type of collection.', examples: ['Manual'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtCollectionCollectionId: t.procedure
    .input(z.object({ collectionId: z.int().meta({ examples: [151] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtCollectionCollectionIdPosition: t.procedure
    .input(
      z.object({
        collectionId: z.int().meta({ examples: [151] }),
        position: z.int().meta({ description: 'SKU position.', examples: [1] }),
        skuId: z.int().meta({ description: 'SKU ID.', examples: [1] }),
        subCollectionId: z.int().meta({ description: 'Subcollection ID.', examples: [17] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtCollectionCollectionIdProducts: t.procedure
    .input(
      z.object({
        collectionId: z.int().meta({ examples: [1] }),
        page: z
          .int()
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .int()
          .meta({ examples: [15] })
          .exactOptional(),
        Filter: z
          .string()
          .meta({ examples: ['Pre launch'] })
          .exactOptional(),
        Active: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        Visible: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        CategoryId: z
          .int()
          .meta({ examples: [12] })
          .exactOptional(),
        BrandId: z
          .int()
          .meta({ examples: [3] })
          .exactOptional(),
        SupplierId: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        SalesChannelId: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        ReleaseFrom: z
          .string()
          .meta({ examples: ['2069-11-26T15:23:00'] })
          .exactOptional(),
        ReleaseTo: z
          .string()
          .meta({ examples: ['2069-11-26T15:23:00'] })
          .exactOptional(),
        SpecificationProduct: z
          .string()
          .meta({ examples: ['M'] })
          .exactOptional(),
        SpecificationFieldId: z
          .int()
          .meta({ examples: [40] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtCollectionCollectionIdStockkeepingunitImportexclude: t.procedure
    .input(z.object({ collectionId: z.int().meta({ examples: [1] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtCollectionCollectionIdStockkeepingunitImportinsert: t.procedure
    .input(z.object({ collectionId: z.int().meta({ examples: [1] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtCollectionCollectionIdSubcollection: t.procedure
    .input(z.object({ collectionId: z.int().meta({ examples: [151] }) }))
    .output(
      z.array(
        z.object({
          CollectionId: z.int().meta({ description: 'Collection ID.' }).exactOptional(),
          Id: z.int().meta({ description: 'Subcollection ID.' }).exactOptional(),
          Name: z.string().meta({ description: 'Subcollection Name.' }).exactOptional(),
          PreSale: z
            .boolean()
            .meta({ description: 'Defines if the collection is on PreSale.' })
            .exactOptional(),
          Release: z
            .boolean()
            .meta({ description: 'Defines if the collection is a new released one.' })
            .exactOptional(),
          Type: z
            .string()
            .meta({
              description:
                'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
            })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtProduct: t.procedure
    .input(
      z.object({
        AdWordsRemarketingCode: z
          .string()
          .meta({
            description: 'This is a legacy field. Do not take this information into consideration.',
            deprecated: true,
          })
          .exactOptional(),
        BrandId: z
          .int()
          .meta({
            description:
              'ID of an existing Brand that will be associated with this product. It is mandatory to use either this field or the `BrandName` field.',
            examples: [12121219],
          })
          .exactOptional(),
        BrandName: z
          .string()
          .meta({
            description:
              'Name of the brand that will be associated with this product. It is mandatory to use either this field or the `BrandId` field. If you wish to create a new brand, that is, in case the brand does not exist yet, use this field instead of `BrandId`.',
            examples: ['Sample Brand'],
          })
          .exactOptional(),
        CategoryId: z
          .int()
          .meta({
            description:
              'ID of an existing Category that will be associated with this product. It is mandatory to use either this field or the `CategoryPath` field.',
            examples: [2000090],
          })
          .exactOptional(),
        CategoryPath: z
          .string()
          .meta({
            description:
              'Path of categories associated with this product, from the highest level of category to the lowest level, separated by `/`. It is mandatory to use either this field or the `CategoryId` field.',
            examples: ['Mens/Clothing/T-Shirts'],
          })
          .exactOptional(),
        Description: z
          .string()
          .meta({
            description: 'Product description.',
            examples: [
              "The Nike Zoom Stefan Janoski Men's Shoe is made with a premium leather upper for superior durability and a flexible midsole for all-day comfort. A tacky gum rubber outsole delivers outstanding traction.",
            ],
          })
          .exactOptional(),
        DescriptionShort: z
          .string()
          .meta({
            description:
              'Short product description. This information can be displayed on both the product page and the shelf, using the following controls:\r\n Store Framework:  `$product.DescriptionShort`.\r\n Legacy CMS Portal: `<vtex.cmc:productDescriptionShort/>`.\r\n',
            examples: ['The Nike Zoom Stefan Janoski is made with a premium leather.'],
          })
          .exactOptional(),
        Id: z
          .int()
          .meta({
            description:
              'Product’s unique numerical identifier. If not informed, it will be automatically generated by VTEX.',
            examples: [42],
          })
          .exactOptional(),
        IsActive: z
          .boolean()
          .meta({
            description: 'Activate (`true`) or inactivate (`false`) product.',
            examples: [true],
          })
          .exactOptional(),
        IsVisible: z
          .boolean()
          .meta({
            description:
              'Shows (`true`) or hides (`false`) the product in search result and product pages, but the product can still be added to the shopping cart. Usually applicable for gifts.',
            examples: [true],
          })
          .exactOptional(),
        KeyWords: z
          .string()
          .meta({
            description:
              'Store Framework: Deprecated. \r\nLegacy CMS Portal: Keywords or synonyms related to the product, separated by comma (`,`). "Television", for example, can have a substitute word like "TV". This field is important to make your searches more comprehensive.\r\n',
            examples: ['Zoom,Stefan,Janoski'],
          })
          .exactOptional(),
        LinkId: z
          .string()
          .meta({
            description:
              "Slug that will be used to build the product page URL. If it not informed, it will be generated according to the product's name replacing spaces and special characters by hyphens (`-`).",
            examples: ['stefan-janoski-canvas-varsity-red'],
          })
          .exactOptional(),
        LomadeeCampaignCode: z
          .string()
          .meta({
            description: 'This is a legacy field. Do not take this information into consideration.',
            deprecated: true,
          })
          .exactOptional(),
        MetaTagDescription: z
          .string()
          .meta({
            description:
              'Brief description of the product for SEO. It is recommended not to exceed 150 characters.',
            examples: [
              "The Nike Zoom Stefan Janoski Men's Shoe is made with a premium leather upper for superior durability and a flexible midsole for all-day comfort. A tacky gum rubber outsole delivers outstanding traction.",
            ],
          })
          .exactOptional(),
        Name: z
          .string()
          .meta({
            description: "Product's name. Limited to 150 characters.",
            examples: ['Zoom Stefan Janoski Canvas RM SB Varsity Red'],
          }),
        RefId: z
          .string()
          .meta({ description: 'Product Reference Code.', examples: ['sr_1_90'] })
          .exactOptional(),
        ReleaseDate: z
          .string()
          .meta({
            description:
              'Used to assist in the ordering of the search result of the site. Using the `O=OrderByReleaseDateDESC` query string, you can pull this value and show the display order by release date. This attribute is also used as a condition for dynamic collections.',
            examples: ['2019-01-01T00:00:00'],
          })
          .exactOptional(),
        Score: z
          .int()
          .meta({
            description: 'Value used to set the priority on the search result page.',
            examples: [1],
          })
          .exactOptional(),
        ShowWithoutStock: z
          .boolean()
          .meta({
            description:
              'If `true`, activates the [Notify Me](https://help.vtex.com/en/tutorial/setting-up-the-notify-me-option--2VqVifQuf6Co2KG048Yu6e) option when the product is out of stock.',
            examples: [true],
          })
          .exactOptional(),
        SupplierId: z.int().nullable().meta({ deprecated: true }).exactOptional(),
        TaxCode: z
          .string()
          .meta({ description: 'Product tax code, used for tax calculation.', examples: ['12345'] })
          .exactOptional(),
        Title: z
          .string()
          .meta({
            description:
              "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
            examples: ['Zoom Stefan Janoski Canvas RM SB Varsity Red'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          AdWordsRemarketingCode: z
            .string()
            .meta({
              description:
                'This is a legacy field. Do not take this information into consideration.',
              deprecated: true,
            })
            .exactOptional(),
          BrandId: z
            .int()
            .meta({ description: 'Brand ID associated with this product.' })
            .exactOptional(),
          CategoryId: z
            .int()
            .meta({ description: 'Category ID associated with this product.' })
            .exactOptional(),
          DepartmentId: z
            .int()
            .meta({ description: "Department ID according to the product's category." })
            .exactOptional(),
          Description: z.string().meta({ description: 'Product description.' }).exactOptional(),
          DescriptionShort: z
            .string()
            .meta({
              description:
                'Short product description. This information can be displayed on both the product page and the shelf, using the following controls:\r\n Store Framework:  `$product.DescriptionShort`.\r\n Legacy CMS Portal: `<vtex.cmc:productDescriptionShort/>`.\r\n',
            })
            .exactOptional(),
          Id: z
            .int()
            .meta({ description: 'Product’s unique numerical identifier.' })
            .exactOptional(),
          IsActive: z
            .boolean()
            .meta({ description: 'Activate (`true`) or inactivate (`false`) product.' })
            .exactOptional(),
          IsVisible: z
            .boolean()
            .meta({
              description:
                'Shows (`true`) or hides (`false`) the product in search result and product pages, but the product can still be added to the shopping cart. Usually applicable for gifts.',
            })
            .exactOptional(),
          KeyWords: z
            .string()
            .meta({
              description:
                'Store Framework: Deprecated. \r\nLegacy CMS Portal:  Keywords or synonyms related to the product, separated by comma (`,`). "Television", for example, can have a substitute word like "TV". This field is important to make your searches more comprehensive.\r\n',
            })
            .exactOptional(),
          LinkId: z
            .string()
            .meta({
              description:
                "Slug that will be used to build the product page URL. If it not informed, it will be generated according to the product's name replacing spaces and special characters by hyphens (`-`).",
            })
            .exactOptional(),
          LomadeeCampaignCode: z
            .string()
            .meta({
              description:
                'This is a legacy field. Do not take this information into consideration.',
              deprecated: true,
            })
            .exactOptional(),
          MetaTagDescription: z
            .string()
            .meta({
              description:
                "Brief description of the product for SEO. It's recommended that you don't exceed 150 characters.",
            })
            .exactOptional(),
          Name: z
            .string()
            .meta({ description: "Product's name. Limited to 150 characters." })
            .exactOptional(),
          RefId: z.string().meta({ description: 'Product Reference Code.' }).exactOptional(),
          ReleaseDate: z
            .string()
            .meta({
              description:
                'Used to assist in the ordering of the search result of the site. Using the `O=OrderByReleaseDateDESC` query string, you can pull this value and show the display order by release date. This attribute is also used as a condition for dynamic collections.',
            })
            .exactOptional(),
          Score: z
            .int()
            .meta({ description: 'Value used to set the priority on the search result page.' })
            .exactOptional(),
          ShowWithoutStock: z
            .boolean()
            .meta({
              description:
                'If `true`, activates the [Notify Me](https://help.vtex.com/en/tutorial/setting-up-the-notify-me-option--2VqVifQuf6Co2KG048Yu6e) option when the product is out of stock.',
            })
            .exactOptional(),
          SupplierId: z.int().nullable().meta({ deprecated: true }).exactOptional(),
          TaxCode: z
            .string()
            .meta({ description: 'Product tax  code, used for tax calculation.' })
            .exactOptional(),
          Title: z
            .string()
            .meta({
              description:
                "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
            })
            .exactOptional(),
        })
        .meta({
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtProductProductId: t.procedure
    .input(z.object({ productId: z.string() }))
    .output(
      z
        .object({
          AdWordsRemarketingCode: z
            .string()
            .meta({
              description:
                'This is a legacy field. Do not take this information into consideration.',
              deprecated: true,
            })
            .exactOptional(),
          BrandId: z
            .int()
            .meta({ description: 'Brand ID associated with this product.' })
            .exactOptional(),
          CategoryId: z
            .int()
            .meta({ description: 'Category ID associated with this product.' })
            .exactOptional(),
          DepartmentId: z
            .int()
            .meta({ description: "Department ID according to the product's category." })
            .exactOptional(),
          Description: z.string().meta({ description: 'Product description.' }).exactOptional(),
          DescriptionShort: z
            .string()
            .meta({
              description:
                'Short product description. This information can be displayed on both the product page and the shelf, using the following controls:\r\n Store Framework:  `$product.DescriptionShort`.\r\n Legacy CMS Portal: `<vtex.cmc:productDescriptionShort/>`.\r\n',
            })
            .exactOptional(),
          Id: z
            .int()
            .meta({ description: 'Product’s unique numerical identifier.' })
            .exactOptional(),
          IsActive: z
            .boolean()
            .meta({ description: 'Activate (`true`) or inactivate (`false`) product.' })
            .exactOptional(),
          IsVisible: z
            .boolean()
            .meta({
              description:
                'Shows (`true`) or hides (`false`) the product in search result and product pages, but the product can still be added to the shopping cart. Usually applicable for gifts.',
            })
            .exactOptional(),
          KeyWords: z
            .string()
            .meta({
              description:
                'Store Framework: Deprecated. \r\nLegacy CMS Portal: Keywords or synonyms related to the product, separated by comma (`,`). "Television", for example, can have a substitute word like "TV". This field is important to make your searches more comprehensive.\r\n',
            })
            .exactOptional(),
          LinkId: z
            .string()
            .meta({
              description:
                "Slug that will be used to build the product page URL. If it not informed, it will be generated according to the product's name replacing spaces and special characters by hyphens (`-`).",
            })
            .exactOptional(),
          LomadeeCampaignCode: z
            .string()
            .meta({
              description:
                'This is a legacy field. Do not take this information into consideration.',
              deprecated: true,
            })
            .exactOptional(),
          MetaTagDescription: z
            .string()
            .meta({
              description:
                'Brief description of the product for SEO. It is recommended not to exceed 150 characters.',
            })
            .exactOptional(),
          Name: z
            .string()
            .meta({ description: "Product's name. Limited to 150 characters." })
            .exactOptional(),
          RefId: z.string().meta({ description: 'Product Reference Code.' }).exactOptional(),
          ReleaseDate: z
            .string()
            .meta({
              description:
                'Used to assist in the ordering of the search result of the site. Using the `O=OrderByReleaseDateDESC` query string, you can pull this value and show the display order by release date. This attribute is also used as a condition for dynamic collections.',
            })
            .exactOptional(),
          Score: z
            .int()
            .meta({
              description: 'Value used to set the priority on the search result page.',
              examples: [1],
            })
            .exactOptional(),
          ShowWithoutStock: z
            .boolean()
            .meta({
              description:
                'If `true`, activates the [Notify Me](https://help.vtex.com/en/tutorial/setting-up-the-notify-me-option--2VqVifQuf6Co2KG048Yu6e) option when the product is out of stock.',
            })
            .exactOptional(),
          SupplierId: z.int().nullable().meta({ deprecated: true }).exactOptional(),
          TaxCode: z
            .string()
            .meta({ description: 'Product tax code, used for tax calculation.' })
            .exactOptional(),
          Title: z
            .string()
            .meta({
              description:
                "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
            })
            .exactOptional(),
        })
        .meta({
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCatalogPvtProductProductId: t.procedure
    .input(
      z.object({
        productId: z.int().meta({ examples: [1] }),
        AdWordsRemarketingCode: z
          .string()
          .meta({
            description: 'This is a legacy field. Do not take this information into consideration.',
            deprecated: true,
          })
          .exactOptional(),
        BrandId: z
          .int()
          .meta({ description: 'Brand ID associated with this product.', examples: [12121219] }),
        CategoryId: z
          .int()
          .meta({ description: 'Category ID associated with this product.', examples: [2000090] }),
        DepartmentId: z
          .int()
          .meta({
            description: "Department ID according to the product's category.",
            examples: [2000089],
          })
          .exactOptional(),
        Description: z
          .string()
          .meta({
            description: 'Product description.',
            examples: [
              "The Nike Zoom Stefan Janoski Men's Shoe is made with a premium leather upper for superior durability and a flexible midsole for all-day comfort. A tacky gum rubber outsole delivers outstanding traction.",
            ],
          })
          .exactOptional(),
        DescriptionShort: z
          .string()
          .meta({
            description:
              'Short product description. This information can be displayed on both the product page and the shelf, using the following controls:\r\n Store Framework:  `$product.DescriptionShort`.\r\n Legacy CMS Portal: `<vtex.cmc:productDescriptionShort/>`.\r\n',
            examples: ['The Nike Zoom Stefan Janoski is made with a premium leather.'],
          })
          .exactOptional(),
        IsActive: z
          .boolean()
          .meta({
            description: 'Activate (`true`) or inactivate (`false`) product.',
            examples: [true],
          })
          .exactOptional(),
        IsVisible: z
          .boolean()
          .meta({
            description:
              'Shows (`true`) or hides (`false`) the product in search result and product pages, but the product can still be added to the shopping cart. Usually applicable for gifts.',
            examples: [true],
          })
          .exactOptional(),
        KeyWords: z
          .string()
          .meta({
            description:
              'Store Framework: Deprecated. \r\nLegacy CMS Portal: Keywords or synonyms related to the product, separated by comma (`,`). "Television", for example, can have a substitute word like "TV". This field is important to make your searches more comprehensive.\r\n',
            examples: ['Zoom,Stefan,Janoski'],
          })
          .exactOptional(),
        LinkId: z
          .string()
          .meta({
            description:
              "Slug that will be used to build the product page URL. If it not informed, it will be generated according to the product's name replacing spaces and special characters by hyphens (`-`).",
            examples: ['stefan-janoski-canvas-varsity-red'],
          })
          .exactOptional(),
        LomadeeCampaignCode: z
          .string()
          .meta({
            description: 'This is a legacy field. Do not take this information into consideration.',
            deprecated: true,
          })
          .exactOptional(),
        MetaTagDescription: z
          .string()
          .meta({
            description:
              'Brief description of the product for SEO. It is recommended not to exceed 150 characters.',
            examples: [
              "The Nike Zoom Stefan Janoski Men's Shoe is made with a premium leather upper for superior durability and a flexible midsole for all-day comfort. A tacky gum rubber outsole delivers outstanding traction.",
            ],
          })
          .exactOptional(),
        Name: z
          .string()
          .meta({
            description: "Product's name. Limited to 150 characters.",
            examples: ['Zoom Stefan Janoski Canvas RM SB Varsity Red'],
          }),
        RefId: z
          .string()
          .meta({ description: 'Product Reference Code.', examples: ['sr_1_90'] })
          .exactOptional(),
        ReleaseDate: z
          .string()
          .meta({
            description:
              'Used to assist in the ordering of the search result of the site. Using the `O=OrderByReleaseDateDESC` query string, you can pull this value and show the display order by release date. This attribute is also used as a condition for dynamic collections.',
            examples: ['2019-01-01T00:00:00'],
          })
          .exactOptional(),
        Score: z
          .int()
          .meta({
            description: 'Value used to set the priority on the search result page.',
            examples: [1],
          })
          .exactOptional(),
        ShowWithoutStock: z
          .boolean()
          .meta({
            description:
              'If `true`, activates the [Notify Me](https://help.vtex.com/en/tutorial/setting-up-the-notify-me-option--2VqVifQuf6Co2KG048Yu6e) option when the product is out of stock.',
            examples: [true],
          })
          .exactOptional(),
        SupplierId: z.int().nullable().meta({ deprecated: true }).exactOptional(),
        TaxCode: z
          .string()
          .meta({ description: 'Product tax code, used for tax calculation.', examples: ['12345'] })
          .exactOptional(),
        Title: z
          .string()
          .meta({
            description:
              "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
            examples: ['Zoom Stefan Janoski Canvas RM SB Varsity Red'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          AdWordsRemarketingCode: z
            .string()
            .meta({
              description:
                'This is a legacy field. Do not take this information into consideration.',
              deprecated: true,
            })
            .exactOptional(),
          BrandId: z
            .int()
            .meta({ description: 'Brand ID associated with this product.' })
            .exactOptional(),
          CategoryId: z
            .int()
            .meta({ description: 'Category ID associated with this product.' })
            .exactOptional(),
          DepartmentId: z
            .int()
            .meta({ description: "Department ID according to the product's category." })
            .exactOptional(),
          Description: z.string().meta({ description: 'Product description.' }).exactOptional(),
          DescriptionShort: z
            .string()
            .meta({
              description:
                'Short product description. This information can be displayed on both the product page and the shelf, using the following controls:\r\n Store Framework:  `$product.DescriptionShort`.\r\n Legacy CMS Portal: `<vtex.cmc:productDescriptionShort/>`.\r\n',
            })
            .exactOptional(),
          Id: z
            .int()
            .meta({ description: 'Product’s unique numerical identifier.' })
            .exactOptional(),
          IsActive: z
            .boolean()
            .meta({ description: 'Activate (`true`) or inactivate (`false`) product.' })
            .exactOptional(),
          IsVisible: z
            .boolean()
            .meta({
              description:
                'Shows (`true`) or hides (`false`) the product in search result and product pages, but the product can still be added to the shopping cart. Usually applicable for gifts.',
            })
            .exactOptional(),
          KeyWords: z
            .string()
            .meta({
              description:
                'Store Framework: Deprecated. \r\nLegacy CMS Portal:  Keywords or synonyms related to the product, separated by comma (`,`). "Television", for example, can have a substitute word like "TV". This field is important to make your searches more comprehensive.\r\n',
            })
            .exactOptional(),
          LinkId: z
            .string()
            .meta({
              description:
                "Slug that will be used to build the product page URL. If it not informed, it will be generated according to the product's name replacing spaces and special characters by hyphens (`-`).",
            })
            .exactOptional(),
          LomadeeCampaignCode: z
            .string()
            .meta({
              description:
                'This is a legacy field. Do not take this information into consideration.',
              deprecated: true,
            })
            .exactOptional(),
          MetaTagDescription: z
            .string()
            .meta({
              description:
                "Brief description of the product for SEO. It's recommended that you don't exceed 150 characters.",
            })
            .exactOptional(),
          Name: z
            .string()
            .meta({ description: "Product's name. Limited to 150 characters." })
            .exactOptional(),
          RefId: z.string().meta({ description: 'Product Reference Code.' }).exactOptional(),
          ReleaseDate: z
            .string()
            .meta({
              description:
                'Used to assist in the ordering of the search result of the site. Using the `O=OrderByReleaseDateDESC` query string, you can pull this value and show the display order by release date. This attribute is also used as a condition for dynamic collections.',
            })
            .exactOptional(),
          Score: z
            .int()
            .meta({ description: 'Value used to set the priority on the search result page.' })
            .exactOptional(),
          ShowWithoutStock: z
            .boolean()
            .meta({
              description:
                'If `true`, activates the [Notify Me](https://help.vtex.com/en/tutorial/setting-up-the-notify-me-option--2VqVifQuf6Co2KG048Yu6e) option when the product is out of stock.',
            })
            .exactOptional(),
          SupplierId: z.int().nullable().meta({ deprecated: true }).exactOptional(),
          TaxCode: z
            .string()
            .meta({ description: 'Product tax  code, used for tax calculation.' })
            .exactOptional(),
          Title: z
            .string()
            .meta({
              description:
                "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
            })
            .exactOptional(),
        })
        .meta({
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtProductProductIdSalespolicy: t.procedure
    .input(z.object({ productId: z.int().meta({ examples: [1] }) }))
    .output(
      z.array(
        z
          .object({
            ProductId: z
              .int()
              .meta({ description: 'Product’s unique numerical identifier.', examples: [1] })
              .exactOptional(),
            StoreId: z
              .int()
              .meta({ description: "Trade policy's unique numerical identifier.", examples: [1] })
              .exactOptional(),
          })
          .meta({ description: 'Object containing the Product ID and the Trade Policy ID.' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtProductProductIdSalespolicyTradepolicyId: t.procedure
    .input(
      z.object({
        productId: z.int().meta({ examples: [1] }),
        tradepolicyId: z.int().meta({ examples: [1] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtProductProductIdSalespolicyTradepolicyId: t.procedure
    .input(
      z.object({
        productId: z.int().meta({ examples: [1] }),
        tradepolicyId: z.int().meta({ examples: [1] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtProductProductIdSimilarcategory: t.procedure
    .input(z.object({ productId: z.int().meta({ examples: [1] }) }))
    .output(
      z
        .array(
          z
            .object({
              CategoryId: z
                .int()
                .meta({ description: 'Similar Category ID.', examples: [20] })
                .exactOptional(),
              ProductId: z
                .int()
                .meta({ description: 'Product ID.', examples: [1] })
                .exactOptional(),
            })
            .meta({ description: 'Object containing Product ID and Similar Category ID.' }),
        )
        .meta({ description: 'Array of objects with similar category information.' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtProductProductIdSimilarcategoryCategoryId: t.procedure
    .input(
      z.object({
        productId: z.int().meta({ examples: [1] }),
        categoryId: z.int().meta({ examples: [1] }),
      }),
    )
    .output(
      z
        .object({
          ProductId: z
            .int()
            .meta({ description: 'Product ID.', examples: [1] })
            .exactOptional(),
          StoreId: z
            .int()
            .meta({ description: 'Trade Policy ID.', examples: [1] })
            .exactOptional(),
        })
        .meta({ description: 'Object containing information related to the similar category.' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtProductProductIdSimilarcategoryCategoryId: t.procedure
    .input(
      z.object({
        productId: z.int().meta({ examples: [1] }),
        categoryId: z.int().meta({ examples: [1] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtProductProductIdSpecification: t.procedure
    .input(z.object({ productId: z.int().meta({ examples: [1] }) }))
    .output(
      z
        .array(
          z
            .object({
              FieldId: z.int().meta({ description: 'Specification ID.' }).exactOptional(),
              FieldValueId: z
                .int()
                .meta({ description: 'Current specification value ID.' })
                .exactOptional(),
              Id: z
                .int()
                .meta({
                  description:
                    'ID of the association of the specification and the product. This ID is used to update or delete the specification.',
                })
                .exactOptional(),
              ProductId: z.int().meta({ description: 'Product ID.' }).exactOptional(),
              Text: z
                .string()
                .meta({ description: 'Current specification value text.' })
                .exactOptional(),
            })
            .meta({ description: 'Object with the product specification information.' }),
        )
        .meta({
          examples: [
            [
              { FieldId: 33, FieldValueId: 135, Id: 227, ProductId: 1, Text: 'ValueA' },
              { FieldId: 34, FieldValueId: 1, Id: 228, ProductId: 1, Text: 'Giant' },
            ],
          ],
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtProductProductIdSpecification: t.procedure
    .input(
      z.object({
        productId: z.int().meta({ examples: [1] }),
        FieldId: z.int().meta({ description: 'Specification ID.', examples: [19] }),
        FieldValueId: z
          .int()
          .meta({
            description:
              'Specification Value ID. Mandatory for `FieldTypeId` `5`, `6` and `7`. Must not be used for any other field types',
            examples: [12],
          })
          .exactOptional(),
        Text: z
          .string()
          .meta({
            description:
              'Value of specification. Only for `FieldTypeId` different from `5`, `6` and `7`.',
            examples: ['Metal'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          FieldId: z.int().meta({ description: 'Specification ID.' }).exactOptional(),
          FieldValueId: z
            .int()
            .meta({
              description:
                'Specification Value ID. Mandatory for `FieldTypeId` `5`, `6` and `7`. Must not be used for any other field types',
            })
            .exactOptional(),
          Id: z
            .int()
            .meta({
              description:
                'ID of the association of the specification and the product. This ID is used to update or delete the specification.',
            })
            .exactOptional(),
          ProductId: z.int().meta({ description: 'Product ID.' }).exactOptional(),
          Text: z
            .string()
            .meta({
              description:
                'Value of specification. Only for `FieldTypeId` different from `5`, `6` and `7`.',
            })
            .exactOptional(),
        })
        .meta({ examples: [{ FieldId: 19, FieldValueId: 1, Id: 41, Text: 'test' }] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtProductProductIdSpecification: t.procedure
    .input(z.object({ productId: z.int().meta({ examples: [1] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtProductProductIdSpecificationSpecificationId: t.procedure
    .input(
      z.object({
        productId: z.int().meta({ examples: [1] }),
        specificationId: z.int().meta({ examples: [7] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCatalogPvtProductProductIdSpecificationvalue: t.procedure
    .input(
      z.object({
        productId: z.int().meta({ examples: [1] }),
        FieldName: z.string().meta({ description: 'Specification name.', examples: ['Material'] }),
        FieldValues: z
          .array(z.string().meta({ description: 'Specification value.', examples: ['Cotton'] }))
          .meta({
            description: 'Array of specification values.',
            examples: [['Cotton', 'Polyester']],
          }),
        GroupName: z.string().meta({ description: 'Group name.', examples: ['Composition'] }),
        RootLevelSpecification: z
          .boolean()
          .meta({ description: 'Root level specification.', examples: [true] }),
      }),
    )
    .output(
      z
        .array(
          z
            .object({
              FieldId: z.int().meta({ description: 'Specification ID.' }).exactOptional(),
              FieldValueId: z
                .int()
                .meta({ description: 'Current specification value ID.' })
                .exactOptional(),
              Id: z
                .int()
                .meta({
                  description: 'ID of the association of the Product and the specification.',
                })
                .exactOptional(),
              ProductId: z.int().meta({ description: 'Product ID.' }).exactOptional(),
              Text: z
                .string()
                .meta({ description: 'Current specification value text.' })
                .exactOptional(),
            })
            .meta({ description: 'Object with information of the specification.' }),
        )
        .meta({
          description: 'Array with information of all product specifications.',
          examples: [[{ FieldId: 85, FieldValueId: 193, Id: 239, ProductId: 1, Text: 'Value123' }]],
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtSkuattachment: t.procedure
    .input(
      z.object({
        AttachmentId: z.int().meta({ description: 'Attachment ID.', examples: [1] }),
        SkuId: z.int().meta({ description: 'Unique identifier of an SKU.', examples: [1] }),
      }),
    )
    .output(
      z
        .object({
          AttachmentId: z
            .int()
            .meta({ description: 'Attachment ID.', examples: [1] })
            .exactOptional(),
          Id: z
            .int()
            .meta({
              description: "Identifier of the SKU's association to the attachment.",
              examples: [31],
            })
            .exactOptional(),
          SkuId: z
            .int()
            .meta({ description: 'Unique identifier of the SKU.', examples: [7] })
            .exactOptional(),
        })
        .meta({
          description:
            'Object containing information about the association between the SKU and the attachment.',
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtSkuattachment: t.procedure
    .input(
      z.object({
        skuId: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        attachmentId: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtSkuattachmentSkuAttachmentAssociationId: t.procedure
    .input(z.object({ skuAttachmentAssociationId: z.int().meta({ examples: [1] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtSkucomplement: t.procedure
    .input(
      z
        .object({
          ComplementTypeId: z
            .int()
            .meta({
              description:
                'Complement Type ID. This represents the type of the complement. The possible values are: `1` for Accessory; `2` for Suggestion; `3` for Similar Product; `5` for Show Together.',
              examples: [1],
            }),
          ParentSkuId: z
            .int()
            .meta({
              description: 'ID of the Parent SKU, where the Complement is inserted.',
              examples: [1],
            }),
          SkuId: z
            .int()
            .meta({
              description:
                'ID of the SKU which will be inserted as a Complement in the Parent SKU.',
              examples: [1],
            }),
        })
        .meta({ examples: [{ ComplementTypeId: 2, ParentSkuId: 1, SkuId: 2 }] }),
    )
    .output(SkuComplementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtSkucomplementSkuComplementId: t.procedure
    .input(z.object({ skuComplementId: z.int().meta({ examples: [1] }) }))
    .output(SkuComplementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtSkucomplementSkuComplementId: t.procedure
    .input(z.object({ skuComplementId: z.int().meta({ examples: [1] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtSkuservice: t.procedure
    .input(
      z.object({
        IsActive: z
          .boolean()
          .meta({ description: 'Defines if the SKU Service is active or not.', examples: [true] }),
        Name: z
          .string()
          .meta({
            description: 'SKU Service Name. Maximum of 50 characters.',
            examples: ['Engraving'],
          }),
        SkuId: z.int().meta({ description: 'SKU ID.', examples: [1] }),
        SkuServiceTypeId: z.int().meta({ description: 'SKU Service Type ID.', examples: [1] }),
        SkuServiceValueId: z.int().meta({ description: 'SKU Service Value ID.', examples: [1] }),
        Text: z
          .string()
          .meta({
            description: 'Internal description of the SKU Service. Maximum of 100 characters.',
            examples: ['Name engraving additional service.'],
          }),
      }),
    )
    .output(SKUServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtSkuserviceSkuServiceId: t.procedure
    .input(z.object({ skuServiceId: z.int().meta({ examples: [5] }) }))
    .output(SKUServiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCatalogPvtSkuserviceSkuServiceId: t.procedure
    .input(
      z.object({
        skuServiceId: z.int().meta({ examples: [5] }),
        IsActive: z
          .boolean()
          .meta({ description: 'Defines if the SKU Service is active or not.', examples: [true] }),
        Name: z
          .string()
          .meta({
            description: 'SKU Service Name. Maximum of 50 characters.',
            examples: ['Test name'],
          }),
        SkuId: z.int().meta({ description: 'SKU ID.', examples: [1] }),
        SkuServiceTypeId: z.int().meta({ description: 'SKU Service Type ID.', examples: [2] }),
        SkuServiceValueId: z.int().meta({ description: 'SKU Service Value ID.', examples: [1] }),
        Text: z
          .string()
          .meta({
            description: 'Internal description for the SKU Service. Maximum of 100 characters.',
            examples: ['Text'],
          }),
      }),
    )
    .output(SKUServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtSkuserviceSkuServiceId: t.procedure
    .input(z.object({ skuServiceId: z.int().meta({ examples: [1] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtSkuservicetype: t.procedure
    .input(SKUServiceTypeRequestSchema)
    .output(SKUServiceTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtSkuservicetypeSkuServiceTypeId: t.procedure
    .input(z.object({ skuServiceTypeId: z.int().meta({ examples: [1] }) }))
    .output(SKUServiceTypeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCatalogPvtSkuservicetypeSkuServiceTypeId: t.procedure
    .input(
      z.object({
        skuServiceTypeId: z.int().meta({ examples: [1] }),
        IsActive: z
          .boolean()
          .default(true)
          .meta({ description: 'Defines if the SKU Service Type is active or not.' }),
        IsGiftCard: z
          .boolean()
          .meta({
            description: 'Defines if the SKU Service Type is displayed as a Gift Card.',
            examples: [false],
          }),
        IsRequired: z
          .boolean()
          .meta({
            description: 'Defines if the SKU Service type is mandatory.',
            examples: [false],
          }),
        Name: z
          .string()
          .default('Test API Sku Services')
          .meta({ description: 'SKU Service Type Name. Maximum of 100 characters.' }),
        ShowOnAttachmentFront: z
          .boolean()
          .meta({
            description: 'Defines if the SKU Service Type has an attachment.',
            examples: [false],
          }),
        ShowOnCartFront: z
          .boolean()
          .meta({
            description: 'Defines if the SKU Service Type is displayed on the cart screen.',
            examples: [false],
          }),
        ShowOnFileUpload: z
          .boolean()
          .meta({
            description:
              'Defines if the SKU Service Type can be associated with an attachment or not.',
            examples: [false],
          }),
        ShowOnProductFront: z
          .boolean()
          .meta({ description: 'Deprecated', examples: [false], deprecated: true }),
      }),
    )
    .output(SKUServiceTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtSkuservicetypeSkuServiceTypeId: t.procedure
    .input(z.object({ skuServiceTypeId: z.int().meta({ examples: [1] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtSkuservicetypeattachment: t.procedure
    .input(
      z.object({
        AttachmentId: z.int().meta({ description: 'Attachment ID.', examples: [1] }),
        SkuServiceTypeId: z
          .int()
          .meta({
            description: 'An explanation about the purpose of this instance.',
            examples: [1],
          }),
      }),
    )
    .output(
      z.object({
        AttachmentId: z
          .int()
          .meta({ description: 'Attachment ID.', examples: [1] })
          .exactOptional(),
        Id: z
          .int()
          .meta({ description: 'SKU Service Type Attachment association ID.', examples: [1] })
          .exactOptional(),
        SkuServiceTypeId: z
          .int()
          .meta({ description: 'SKU Service Type ID.', examples: [1] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtSkuservicetypeattachment: t.procedure
    .input(
      z.object({
        attachmentId: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        skuServiceTypeId: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtSkuservicetypeattachmentSkuServiceTypeAttachmentId: t.procedure
    .input(z.object({ skuServiceTypeAttachmentId: z.int().meta({ examples: [1] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtSkuservicevalue: t.procedure
    .input(SKUServiceValueRequestSchema)
    .output(SKUServiceValueResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtSkuservicevalueSkuServiceValueId: t.procedure
    .input(z.object({ skuServiceValueId: z.int().meta({ examples: [1] }) }))
    .output(SKUServiceValueResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCatalogPvtSkuservicevalueSkuServiceValueId: t.procedure
    .input(
      z.object({
        skuServiceValueId: z.int().meta({ examples: [1] }),
        Cost: z.number().meta({ description: 'SKU Service Value cost.', examples: [10.5] }),
        Name: z
          .string()
          .meta({
            description: 'SKU Service Value name. Maximum of 100 characters.',
            examples: ['Test ServiceValue API'],
          }),
        SkuServiceTypeId: z.int().meta({ description: 'SKU Service Type ID.', examples: [2] }),
        Value: z.number().meta({ description: 'SKU Service Value value.', examples: [10.5] }),
      }),
    )
    .output(SKUServiceValueResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtSkuservicevalueSkuServiceValueId: t.procedure
    .input(z.object({ skuServiceValueId: z.int().meta({ examples: [1] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtSpecification: t.procedure
    .input(
      z.object({
        CategoryId: z
          .int()
          .meta({ description: 'Category ID associated with this specification.', examples: [1] })
          .exactOptional(),
        DefaultValue: z
          .string()
          .meta({ description: 'Specification default value.', examples: ['Cotton'] })
          .exactOptional(),
        Description: z
          .string()
          .nullable()
          .meta({ examples: ['Composition of the product.'], deprecated: true })
          .exactOptional(),
        FieldGroupId: z
          .int()
          .meta({
            description: 'ID of the group of specifications that contains the new specification.',
            examples: [22],
          }),
        FieldTypeId: z
          .int()
          .meta({
            description:
              'Field Type ID can be `1 - Text`, `2 - Multi-Line Text`, `4 - Number`, `5 - Combo`, `6 - Radio`, `7 - Checkbox`, `8 - Indexed Text`, `9 - Indexed Multi-Line Text`.',
            examples: [1],
          }),
        IsActive: z
          .boolean()
          .meta({
            description: 'Enable (`true`) or disable (`false`) specification.',
            examples: [true],
          })
          .exactOptional(),
        IsFilter: z
          .boolean()
          .meta({
            description:
              'Store Framework - Deprecated.\r\nLegacy CMS Portal - To allow the specification to be used as a facet (filter) on the search navigation bar.\r\n',
            examples: [false],
          })
          .exactOptional(),
        IsOnProductDetails: z
          .boolean()
          .meta({
            description:
              'Store Framework - Deprecated.\r\nLegacy CMS Portal -If specification is visible on the product page.\r\n',
            examples: [true],
          })
          .exactOptional(),
        IsRequired: z
          .boolean()
          .meta({
            description: 'Makes the specification mandatory (`true`) or optional (`false`).',
            examples: [false],
          })
          .exactOptional(),
        IsSideMenuLinkActive: z
          .boolean()
          .meta({
            description:
              'Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification field clickable in the search navigation bar.\r\n',
            examples: [false],
          })
          .exactOptional(),
        IsStockKeepingUnit: z
          .boolean()
          .meta({
            description:
              'If `true`, it will be added as a SKU specification. If `false`, it will be added as a product specification field.',
            examples: [false],
          })
          .exactOptional(),
        IsTopMenuLinkActive: z
          .boolean()
          .meta({
            description:
              "Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification visible in the store's upper menu.\r\n",
            examples: [false],
          })
          .exactOptional(),
        IsWizard: z.boolean().nullable().meta({ deprecated: true }).exactOptional(),
        Name: z.string().meta({ description: 'Specification name.', examples: ['Material'] }),
        Position: z
          .int()
          .meta({
            description:
              'Store Framework - Deprecated.\r\nLegacy CMS Portal - This position number is used in ordering the specifications both in the navigation menu and in the specification listing on the product page.\r\n',
            examples: [1],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        CategoryId: z
          .int()
          .meta({ description: 'Category ID associated with this specification.' })
          .exactOptional(),
        DefaultValue: z
          .string()
          .meta({ description: 'Specification default value.' })
          .exactOptional(),
        Description: z.string().nullable().meta({ deprecated: true }).exactOptional(),
        FieldGroupId: z
          .int()
          .meta({
            description: 'ID of the group of specifications that contains the new specification.',
          })
          .exactOptional(),
        FieldTypeId: z
          .int()
          .meta({
            description:
              'Field Type ID can be `1 - Text`, `2 - Multi-Line Text`, `4 - Number`, `5 - Combo`, `6 - Radio`, `7 - Checkbox`, `8 - Indexed Text`, `9 - Indexed Multi-Line Text`.',
          })
          .exactOptional(),
        Id: z.int().meta({ description: 'Specification ID.' }).exactOptional(),
        IsActive: z
          .boolean()
          .meta({ description: 'Enable (`true`) or disable (`false`) specification.' })
          .exactOptional(),
        IsFilter: z
          .boolean()
          .meta({
            description:
              'Store Framework - Deprecated.\r\nLegacy CMS Portal - To allow the specification to be used as a facet (filter) on the search navigation bar.\r\n',
          })
          .exactOptional(),
        IsOnProductDetails: z
          .boolean()
          .meta({
            description:
              'Store Framework - Deprecated.\r\nLegacy CMS Portal -If specification is visible on the product page.\r\n',
          })
          .exactOptional(),
        IsRequired: z
          .boolean()
          .meta({
            description: 'Makes the specification mandatory (`true`) or optional (`false`).',
          })
          .exactOptional(),
        IsSideMenuLinkActive: z
          .boolean()
          .meta({
            description:
              'Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification field clickable in the search navigation bar.\r\n',
          })
          .exactOptional(),
        IsStockKeepingUnit: z
          .boolean()
          .meta({
            description:
              'If `true`, it will be added as a SKU specification. If `false`, it will be added as a product specification field.',
          })
          .exactOptional(),
        IsTopMenuLinkActive: z
          .boolean()
          .meta({
            description:
              "Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification visible in the store's upper menu.\r\n",
          })
          .exactOptional(),
        IsWizard: z.boolean().nullable().meta({ deprecated: true }).exactOptional(),
        Name: z.string().meta({ description: 'Specification name.' }).exactOptional(),
        Position: z
          .int()
          .meta({
            description:
              'Store Framework - Deprecated.\r\nLegacy CMS Portal - This position number is used in ordering the specifications both in the navigation menu and in the specification listing on the product page.\r\n',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtSpecificationNonstructured: t.procedure
    .input(z.object({ skuId: z.int().meta({ examples: [1] }) }))
    .output(
      z.array(
        z.object({
          Id: z
            .int()
            .meta({
              description: 'Non Structured Specification’s unique numerical identifier.',
              examples: [1010],
            })
            .exactOptional(),
          SkuId: z
            .int()
            .meta({ description: "SKU's unique numerical identifier.", examples: [310119072] })
            .exactOptional(),
          SpecificationName: z
            .string()
            .meta({ description: 'Name of the Non Structured Specification.', examples: ['size'] })
            .exactOptional(),
          SpecificationValue: z
            .string()
            .meta({
              description: 'Value of the Non Structured Specification.',
              examples: ['Small'],
            })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtSpecificationNonstructured: t.procedure
    .input(z.object({ skuId: z.int().meta({ examples: [1] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtSpecificationNonstructuredId: t.procedure
    .input(z.object({ Id: z.int().meta({ examples: [1010] }) }))
    .output(
      z.array(
        z.object({
          Id: z
            .int()
            .meta({
              description: 'Non Structured Specification’s unique numerical identifier.',
              examples: [1010],
            })
            .exactOptional(),
          SkuId: z
            .int()
            .meta({ description: "SKU's unique numerical identifier.", examples: [310119072] })
            .exactOptional(),
          SpecificationName: z
            .string()
            .meta({ description: 'Name of the Non Structured Specification.', examples: ['size'] })
            .exactOptional(),
          SpecificationValue: z
            .string()
            .meta({
              description: 'Value of the Non Structured Specification.',
              examples: ['Small'],
            })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtSpecificationNonstructuredId: t.procedure
    .input(z.object({ Id: z.int().meta({ examples: [1] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtSpecificationSpecificationId: t.procedure
    .input(z.object({ specificationId: z.int().meta({ examples: [1] }) }))
    .output(
      z.object({
        CategoryId: z.int().meta({ description: 'Specification Category ID.', examples: [0] }),
        DefaultValue: z
          .string()
          .nullable()
          .meta({ description: 'Specification Default Value.', examples: [''] }),
        Description: z.string().meta({ description: 'Specification Description.', examples: [''] }),
        FieldGroupId: z
          .int()
          .meta({
            description:
              'Numerical ID of the Group of Specifications that contains the new Specification.',
            examples: [0],
          }),
        FieldTypeId: z
          .int()
          .meta({
            description:
              'Field Type can be `1 - Text`, `2 - Multi-Line Text`, `4 - Number`, `5 - Combo`, `6 - Radio`, `7 - Checkbox`, `8 - Indexed Text`, `9 - Indexed Multi-Line Text`.',
            examples: [1],
          }),
        Id: z.int().meta({ description: 'Created Specification’s ID.', examples: [32] }),
        IsActive: z
          .boolean()
          .meta({
            description: 'Defines if the Specification is active or not.',
            examples: [false],
          }),
        IsFilter: z
          .boolean()
          .meta({
            description: 'Defines if the Specification can be used as a Filter.',
            examples: [false],
          }),
        IsOnProductDetails: z
          .boolean()
          .meta({
            description:
              'Defines if the Specification will be shown on the Product screen in the specification area.',
            examples: [false],
          }),
        IsRequired: z
          .boolean()
          .meta({
            description: 'Defines if the Specification is required or not.',
            examples: [false],
          }),
        IsSideMenuLinkActive: z
          .boolean()
          .meta({
            description: 'Defines if the Specification is shown in the side menu.',
            examples: [false],
          }),
        IsStockKeepingUnit: z
          .boolean()
          .meta({
            description: 'Defines if the Specification is applied to a specific SKU.',
            examples: [false],
          }),
        IsTopMenuLinkActive: z
          .boolean()
          .meta({
            description: 'Defines if the Specification is shown in the main menu of the site.',
            examples: [false],
          }),
        IsWizard: z
          .boolean()
          .meta({ description: 'Deprecated', examples: [false], deprecated: true }),
        Name: z.string().meta({ description: 'Specification Name.', examples: [''] }),
        Position: z
          .int()
          .meta({
            description:
              "The current Specification's position in comparison to the other Specifications.",
            examples: [0],
          }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCatalogPvtSpecificationSpecificationId: t.procedure
    .input(
      z.object({
        specificationId: z.int().meta({ examples: [88] }),
        CategoryId: z.int().meta({ description: 'Specification Category ID.', examples: [0] }),
        DefaultValue: z
          .string()
          .meta({ description: 'Specification Default Value.', examples: ['Leather'] }),
        Description: z
          .string()
          .meta({
            description: 'Specification Description.',
            examples: ['Composition of the product.'],
          }),
        FieldGroupId: z
          .int()
          .meta({
            description:
              'Numerical ID of the Group of Specifications that contains the new Specification.',
            examples: [0],
          }),
        FieldTypeId: z
          .int()
          .meta({
            description:
              'Field Type can be `1 - Text`, `2 - Multi-Line Text`, `4 - Number`, `5 - Combo`, `6 - Radio`, `7 - Checkbox`, `8 - Indexed Text`, `9 - Indexed Multi-Line Text`.',
            examples: [1],
          }),
        IsActive: z
          .boolean()
          .meta({
            description: 'Defines if the Specification is active or not.',
            examples: [false],
          }),
        IsFilter: z
          .boolean()
          .meta({
            description: 'Defines if the Specification can be used as a Filter.',
            examples: [false],
          }),
        IsOnProductDetails: z
          .boolean()
          .meta({
            description:
              'Defines if the Specification will be  shown on the Product screen in the specification area.',
            examples: [false],
          }),
        IsRequired: z
          .boolean()
          .meta({
            description: 'Defines if the Specification is required or not.',
            examples: [false],
          }),
        IsSideMenuLinkActive: z
          .boolean()
          .meta({
            description: 'Defines if the Specification is shown in the side menu.',
            examples: [false],
          }),
        IsStockKeepingUnit: z
          .boolean()
          .meta({
            description: 'Defines if the Specification is applied to a specific SKU.',
            examples: [false],
          }),
        IsTopMenuLinkActive: z
          .boolean()
          .meta({
            description: 'Defines if the Specification is shown in the main menu of the site.',
            examples: [false],
          }),
        IsWizard: z
          .boolean()
          .meta({ description: 'Deprecated', examples: [false], deprecated: true }),
        Name: z.string().meta({ description: 'Specification Name.', examples: ['Material'] }),
        Position: z
          .int()
          .meta({
            description:
              "The current Specification's position in comparison to the other Specifications.",
            examples: [1],
          }),
      }),
    )
    .output(
      z.object({
        CategoryId: z
          .int()
          .meta({ description: 'Category ID associated with this specification.' })
          .exactOptional(),
        DefaultValue: z
          .string()
          .meta({ description: 'Specification default value.' })
          .exactOptional(),
        Description: z.string().nullable().meta({ deprecated: true }).exactOptional(),
        FieldGroupId: z
          .int()
          .meta({
            description: 'ID of the group of specifications that contains the new specification.',
          })
          .exactOptional(),
        FieldTypeId: z
          .int()
          .meta({
            description:
              'Field Type ID can be `1 - Text`, `2 - Multi-Line Text`, `4 - Number`, `5 - Combo`, `6 - Radio`, `7 - Checkbox`, `8 - Indexed Text`, `9 - Indexed Multi-Line Text`.',
          })
          .exactOptional(),
        Id: z.int().meta({ description: 'Specification ID.' }).exactOptional(),
        IsActive: z
          .boolean()
          .meta({ description: 'Enable (`true`) or disable (`false`) specification.' })
          .exactOptional(),
        IsFilter: z
          .boolean()
          .meta({
            description:
              'Store Framework - Deprecated.\r\nLegacy CMS Portal - To allow the specification to be used as a facet (filter) on the search navigation bar.\r\n',
          })
          .exactOptional(),
        IsOnProductDetails: z
          .boolean()
          .meta({
            description:
              'Store Framework - Deprecated.\r\nLegacy CMS Portal -If specification is visible on the product page.\r\n',
          })
          .exactOptional(),
        IsRequired: z
          .boolean()
          .meta({
            description: 'Makes the specification mandatory (`true`) or optional (`false`).',
          })
          .exactOptional(),
        IsSideMenuLinkActive: z
          .boolean()
          .meta({
            description:
              'Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification field clickable in the search navigation bar.\r\n',
          })
          .exactOptional(),
        IsStockKeepingUnit: z
          .boolean()
          .meta({
            description:
              'If `true`, it will be added as a SKU specification. If `false`, it will be added as a product specification field.',
          })
          .exactOptional(),
        IsTopMenuLinkActive: z
          .boolean()
          .meta({
            description:
              "Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification visible in the store's upper menu.\r\n",
          })
          .exactOptional(),
        IsWizard: z.boolean().nullable().meta({ deprecated: true }).exactOptional(),
        Name: z.string().meta({ description: 'Specification name.' }).exactOptional(),
        Position: z
          .int()
          .meta({
            description:
              'Store Framework - Deprecated.\r\nLegacy CMS Portal - This position number is used in ordering the specifications both in the navigation menu and in the specification listing on the product page.\r\n',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtSpecificationgroup: t.procedure
    .input(SpecificationGroupInsertRequestSchema)
    .output(
      z.object({
        CategoryId: z.int32().meta({ description: 'Category ID.' }).exactOptional(),
        Id: z.int32().meta({ description: 'Specification Group ID.' }).exactOptional(),
        Name: z.string().meta({ description: 'Specification Group Name.' }).exactOptional(),
        Position: z
          .int32()
          .meta({
            description:
              'Store Framework - Deprecated.\r\nLegacy CMS Portal - Specification Group Position.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCatalogPvtSpecificationgroupGroupId: t.procedure
    .input(
      z.object({
        groupId: z.int().meta({ examples: [1] }),
        CategoryId: z
          .int()
          .meta({
            description: 'Category ID where the Specification Group is contained.',
            examples: [1],
          }),
        Id: z.int32().meta({ description: 'Specification Group ID.', examples: [24] }),
        Name: z.string().meta({ description: 'Specification Group Name.', examples: ['Sizes'] }),
        Position: z.int().meta({ description: 'Specification Group Position.', examples: [1] }),
      }),
    )
    .output(
      z.object({
        CategoryId: z
          .int()
          .meta({
            description: 'Category ID where the Specification Group is contained.',
            examples: [1],
          })
          .exactOptional(),
        Id: z
          .int32()
          .meta({ description: 'Specification Group ID.', examples: [24] })
          .exactOptional(),
        Name: z
          .string()
          .meta({ description: 'Specification Group Name.', examples: ['Sizes'] })
          .exactOptional(),
        Position: z
          .int()
          .meta({ description: 'Specification Group Position.', examples: [1] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtSpecificationvalue: t.procedure
    .input(
      z.object({
        FieldId: z
          .int()
          .meta({
            description: 'Specification ID associated with this specification value.',
            examples: [193],
          }),
        IsActive: z
          .boolean()
          .meta({
            description: 'Enable (`true`) or disable (`false`) specification value.',
            examples: [true],
          })
          .exactOptional(),
        Name: z.string().meta({ description: 'Specification Value name.', examples: ['Metal'] }),
        Position: z
          .int()
          .meta({
            description:
              'The position of the value to be shown on product registration page (`/admin/Site/Produto.aspx`).',
            examples: [1],
          })
          .exactOptional(),
        Text: z
          .string()
          .nullable()
          .meta({ description: 'Specification Value Text.', deprecated: true })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        FieldId: z
          .int()
          .meta({ description: 'Specification ID associated with this specification value.' })
          .exactOptional(),
        FieldValueId: z.int().meta({ description: 'Specification value ID.' }).exactOptional(),
        IsActive: z
          .boolean()
          .meta({ description: 'Enable (`true`) or disable (`false`) specification value.' })
          .exactOptional(),
        Name: z.string().meta({ description: 'Specification Value name.' }).exactOptional(),
        Position: z
          .int()
          .meta({
            description:
              'The position of the value to be shown on product registration page (`/admin/Site/Produto.aspx`).',
          })
          .exactOptional(),
        Text: z
          .string()
          .nullable()
          .meta({ description: 'Specification Value Text.', deprecated: true })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtSpecificationvalueSpecificationValueId: t.procedure
    .input(z.object({ specificationValueId: z.int().meta({ examples: [143] }) }))
    .output(
      z.object({
        FieldId: z.int().meta({ description: 'Specification Field ID.' }).exactOptional(),
        FieldValueId: z
          .int32()
          .meta({ description: 'Specification Field Value ID.' })
          .exactOptional(),
        IsActive: z
          .boolean()
          .meta({
            description:
              'Defines if the Specification Field Value is active (`true`) or inactive (`false`).',
          })
          .exactOptional(),
        Name: z.string().meta({ description: 'Specification Field Value Name.' }).exactOptional(),
        Position: z
          .int32()
          .meta({ description: 'Specification Field Value Position.' })
          .exactOptional(),
        Text: z
          .string()
          .meta({ description: 'Specification Field Value Description.' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCatalogPvtSpecificationvalueSpecificationValueId: t.procedure
    .input(
      z.object({
        specificationValueId: z.int().meta({ examples: [1] }),
        FieldId: z
          .int()
          .meta({
            description: 'Specification ID associated with this specification value.',
            examples: [193],
          }),
        IsActive: z
          .boolean()
          .meta({
            description: 'Enable (`true`) or disable (`false`) specification value.',
            examples: [true],
          })
          .exactOptional(),
        Name: z.string().meta({ description: 'Specification Value name.', examples: ['Metal'] }),
        Position: z
          .int()
          .meta({
            description:
              'The position of the value to be shown on product registration page (`/admin/Site/Produto.aspx`).',
            examples: [1],
          })
          .exactOptional(),
        Text: z
          .string()
          .nullable()
          .meta({ description: 'Specification Value Text.', deprecated: true })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        FieldId: z
          .int()
          .meta({ description: 'Specification ID associated with this specification value.' })
          .exactOptional(),
        FieldValueId: z.int().meta({ description: 'Specification value ID.' }).exactOptional(),
        IsActive: z
          .boolean()
          .meta({ description: 'Enable (`true`) or disable (`false`) specification value.' })
          .exactOptional(),
        Name: z.string().meta({ description: 'Specification Value name.' }).exactOptional(),
        Position: z
          .int()
          .meta({
            description:
              'The position of the value to be shown on product registration page (`/admin/Site/Produto.aspx`).',
          })
          .exactOptional(),
        Text: z
          .string()
          .nullable()
          .meta({ description: 'Specification Value Text.', deprecated: true })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtStockkeepingunit: t.procedure
    .input(z.object({ refId: z.string().meta({ examples: ['1'] }) }))
    .output(
      z.object({
        ActivateIfPossible: z
          .boolean()
          .meta({
            description:
              'When set to `true`, this attribute will automatically update the SKU as active once associated with an image or an active component.',
          })
          .exactOptional(),
        CommercialConditionId: z
          .int()
          .meta({ description: 'Commercial Condition ID.' })
          .exactOptional(),
        CreationDate: z.string().meta({ description: 'SKU Creation Date.' }).exactOptional(),
        CubicWeight: z
          .number()
          .meta({
            description:
              '[Cubic Weight](https://help.vtex.com/en/tutorial/understanding-the-cubic-weight-factor--tutorials_128).',
          })
          .exactOptional(),
        EstimatedDateArrival: z
          .string()
          .nullable()
          .meta({
            description:
              'SKU estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format, when the product is on pre-sale. You must take into consideration both the launch date and the freight calculation for the arrival date.',
          })
          .exactOptional(),
        Height: z.number().meta({ description: 'SKU Height.' }).exactOptional(),
        Id: z.int().meta({ description: 'SKU ID.' }).exactOptional(),
        IsActive: z
          .boolean()
          .meta({ description: 'Defines if the SKU is active (`true`) or not (`false`).' })
          .exactOptional(),
        IsKit: z
          .boolean()
          .meta({ description: 'Shows if the SKU is a Kit (`true`) or not (`false`).' })
          .exactOptional(),
        KitItensSellApart: z
          .boolean()
          .meta({ description: 'Defines if Kit components can be sold apart.' })
          .exactOptional(),
        Length: z.number().meta({ description: 'SKU Length.' }).exactOptional(),
        ManufacturerCode: z.string().meta({ description: 'Manufacturer Code.' }).exactOptional(),
        MeasurementUnit: z.string().meta({ description: 'Measurement Unit.' }).exactOptional(),
        ModalType: z
          .string()
          .nullable()
          .meta({
            description:
              'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
          })
          .exactOptional(),
        Name: z.string().meta({ description: 'SKU Name.' }).exactOptional(),
        PackagedHeight: z.number().meta({ description: 'Packaged Height.' }).exactOptional(),
        PackagedLength: z.number().meta({ description: 'Packaged Length.' }).exactOptional(),
        PackagedWeightKg: z
          .number()
          .meta({
            description:
              'Packaged Weight, in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
          })
          .exactOptional(),
        PackagedWidth: z.number().meta({ description: 'Packaged Width.' }).exactOptional(),
        ProductId: z.int().meta({ description: 'Product ID.' }).exactOptional(),
        RefId: z.string().meta({ description: 'SKU RefId.' }).exactOptional(),
        RewardValue: z
          .number()
          .meta({
            description: 'Defines the value of the reward for clients who purchase the SKU.',
          })
          .exactOptional(),
        UnitMultiplier: z
          .number()
          .meta({
            description:
              'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
          })
          .exactOptional(),
        Videos: z.string().nullable().meta({ description: 'Video URLs.' }).exactOptional(),
        WeightKg: z
          .number()
          .meta({
            description:
              'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
          })
          .exactOptional(),
        Width: z.number().meta({ description: 'SKU Width.' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtStockkeepingunit: t.procedure
    .input(
      z.object({
        ActivateIfPossible: z
          .boolean()
          .meta({
            description:
              'When set to `true`, this attribute will automatically update the SKU as active once associated with an image or an active component.',
            examples: [true],
          })
          .exactOptional(),
        CommercialConditionId: z
          .int()
          .meta({
            description:
              'Used to define SKU specific promotions or installment rules. In case of no specific condition, use `1` (default value). This field does not accept `0`. Find out more by reading [Registering a commercial condition](https://help.vtex.com/tutorial/registering-a-commercial-condition--tutorials_445).',
            examples: [1],
          })
          .exactOptional(),
        CreationDate: z
          .string()
          .meta({
            description: "Date and time of the SKU's creation.",
            examples: ['2020-01-25T15:51:29.2614605'],
          })
          .exactOptional(),
        CubicWeight: z
          .number()
          .meta({
            description:
              '[Cubic weight](https://help.vtex.com/en/tutorial/understanding-the-cubic-weight-factor--tutorials_128).',
            examples: [0.1667],
          })
          .exactOptional(),
        Ean: z
          .string()
          .meta({
            description:
              'EAN code. Required only if `RefId` is not informed, but can be used alongside `RefId` as well.',
            examples: ['8949461894984'],
          })
          .exactOptional(),
        EstimatedDateArrival: z
          .string()
          .nullable()
          .meta({
            description:
              'To add the product as pre-sale, enter the product estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format. You must take into consideration both the launch date and the freight calculation for the arrival date.',
            examples: [null],
          })
          .exactOptional(),
        Height: z
          .number()
          .meta({ description: 'SKU real height.', examples: [1] })
          .exactOptional(),
        Id: z
          .int()
          .meta({
            description:
              'SKU unique identifier. If not informed, it will be automatically generated by VTEX.',
            examples: [1],
          })
          .exactOptional(),
        IsActive: z
          .boolean()
          .meta({
            description: 'Shows if the SKU is active (`true`) or not (`false`).',
            examples: [false],
          })
          .exactOptional(),
        IsKit: z
          .boolean()
          .meta({
            description:
              'Flag to set whether the product SKU is made up of one or more SKUs, thereby becoming a bundle. Must be enabled if you are adding a bundle. Once activated, the flag cannot be reverted.',
            examples: [false],
          })
          .exactOptional(),
        KitItensSellApart: z
          .boolean()
          .meta({ description: 'Defines if Kit components can be sold apart.', examples: [false] })
          .exactOptional(),
        Length: z
          .number()
          .meta({ description: 'SKU real length.', examples: [1] })
          .exactOptional(),
        ManufacturerCode: z
          .string()
          .meta({
            description:
              'Provided by the manufacturers to identify their product. This field should be filled in if the product has a specific manufacturer’s code.',
            examples: ['123'],
          })
          .exactOptional(),
        MeasurementUnit: z
          .string()
          .meta({
            description:
              "Used only in cases when you need to convert the unit of measure for sale. If a product is sold in boxes for example, but customers want to buy per square meter (m²). In common cases, use `'un'`.",
            examples: ['un'],
          })
          .exactOptional(),
        ModalType: z
          .string()
          .nullable()
          .meta({
            description:
              'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
            examples: [null],
          })
          .exactOptional(),
        Name: z
          .string()
          .meta({
            description:
              'SKU name, meaning the variation of the previously added product. For example: **Product** - _Fridge_, **SKU** - _110V_.',
            examples: ['Size 10'],
          }),
        PackagedHeight: z
          .number()
          .meta({ description: 'Height used for shipping calculation.', examples: [10] }),
        PackagedLength: z
          .number()
          .meta({ description: 'Length used for shipping calculation.', examples: [10] }),
        PackagedWeightKg: z
          .int()
          .meta({
            description:
              'Weight used for shipping calculation, in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
            examples: [10],
          }),
        PackagedWidth: z
          .number()
          .meta({ description: 'Width used for shipping calculation.', examples: [10] }),
        ProductId: z
          .int()
          .meta({ description: 'ID of the Product associated with this SKU.', examples: [42] }),
        RefId: z
          .string()
          .meta({
            description:
              'Reference code used internally for organizational purposes. Must be unique. Required only if `Ean` is not informed, but can be used alongside `Ean` as well.',
            examples: ['B096QW8Y8Z'],
          })
          .exactOptional(),
        RewardValue: z
          .number()
          .meta({
            description:
              'Credit that the customer receives when finalizing an order of one specific SKU unit. By filling this field out with `1`, the customer gets U$ 1 credit on the site.',
            examples: [1],
          })
          .exactOptional(),
        UnitMultiplier: z
          .number()
          .meta({
            description:
              'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
            examples: [2],
          })
          .exactOptional(),
        Videos: z
          .array(z.string().meta({ description: 'URL', examples: ['https://www.youtube.com/'] }))
          .meta({ description: 'Videos URLs', examples: [['https://www.youtube.com/']] })
          .exactOptional(),
        WeightKg: z
          .number()
          .meta({
            description:
              'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
            examples: [1],
          })
          .exactOptional(),
        Width: z
          .number()
          .meta({ description: 'SKU real width.', examples: [1] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        ActivateIfPossible: z
          .boolean()
          .meta({
            description:
              'When set to `true`, this attribute will automatically update the SKU as active once associated with an image or an active component.',
          })
          .exactOptional(),
        CommercialConditionId: z
          .int()
          .meta({
            description:
              'Used to define SKU specific promotions or installment rules. In case of no specific condition, use `1` (default value). This field does not accept `0`. Find out more by reading [Registering a commercial condition](https://help.vtex.com/tutorial/registering-a-commercial-condition--tutorials_445).',
          })
          .exactOptional(),
        CreationDate: z
          .string()
          .meta({ description: "Date and time of the SKU's creation." })
          .exactOptional(),
        CubicWeight: z
          .number()
          .meta({
            description:
              '[Cubic weight](https://help.vtex.com/en/tutorial/understanding-the-cubic-weight-factor--tutorials_128).',
          })
          .exactOptional(),
        Ean: z
          .string()
          .meta({
            description:
              'EAN code. Required only if `RefId` is not informed, but can be used alongside `RefId` as well.',
          })
          .exactOptional(),
        EstimatedDateArrival: z
          .string()
          .nullable()
          .meta({
            description:
              'SKU estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format, when the product is on pre-sale. You must take into consideration both the launch date and the freight calculation for the arrival date.',
          })
          .exactOptional(),
        Height: z.number().meta({ description: 'SKU real height.' }).exactOptional(),
        Id: z.int().meta({ description: 'SKU unique identifier.' }).exactOptional(),
        IsActive: z
          .boolean()
          .meta({ description: 'Shows if the SKU is active (`true`) or not (`false`).' })
          .exactOptional(),
        IsKit: z
          .boolean()
          .meta({
            description:
              'Flag to set whether the product SKU is made up of one or more SKUs, thereby becoming a bundle. Must be enabled if you are adding a bundle. Once activated, the flag cannot be reverted.',
          })
          .exactOptional(),
        KitItensSellApart: z
          .boolean()
          .meta({ description: 'Defines if Kit components can be sold apart.' })
          .exactOptional(),
        Length: z.number().meta({ description: 'SKU real length.' }).exactOptional(),
        ManufacturerCode: z
          .string()
          .meta({
            description:
              'Provided by the manufacturers to identify their product. This field should be filled in if the product has a specific manufacturer’s code.',
          })
          .exactOptional(),
        MeasurementUnit: z
          .string()
          .meta({
            description:
              "Used only in cases when you need to convert the unit of measure for sale. If a product is sold in boxes for example, but customers want to buy per square meter (m²). In common cases, use `'un'`.",
            examples: ['un'],
          })
          .exactOptional(),
        ModalType: z
          .string()
          .nullable()
          .meta({
            description:
              'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
          })
          .exactOptional(),
        Name: z
          .string()
          .meta({
            description:
              'SKU name, meaning the variation of the previously added product. For example: **Product** - _Fridge_, **SKU** - _110V_.',
          })
          .exactOptional(),
        PackagedHeight: z
          .number()
          .meta({ description: 'Height used for shipping calculation.' })
          .exactOptional(),
        PackagedLength: z
          .number()
          .meta({ description: 'Length used for shipping calculation.' })
          .exactOptional(),
        PackagedWeightKg: z
          .int()
          .meta({
            description:
              'Weight used for shipping calculation, in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
          })
          .exactOptional(),
        PackagedWidth: z
          .number()
          .meta({ description: 'Width used for shipping calculation.' })
          .exactOptional(),
        ProductId: z
          .int()
          .meta({ description: 'ID of the Product associated with this SKU.' })
          .exactOptional(),
        RefId: z
          .string()
          .meta({
            description:
              'Reference code used internally for organizational purposes. Must be unique. Required only if `Ean` is not informed, but can be used alongside `Ean` as well.',
          })
          .exactOptional(),
        RewardValue: z
          .number()
          .meta({
            description:
              'Credit that the customer receives when finalizing an order of one specific SKU unit. By filling this field out with `1`, the customer gets U$ 1 credit on the site.',
          })
          .exactOptional(),
        UnitMultiplier: z
          .number()
          .meta({
            description:
              'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
          })
          .exactOptional(),
        Videos: z
          .array(z.string().meta({ description: 'Video URL.' }))
          .meta({ description: 'Videos URLs.' })
          .exactOptional(),
        WeightKg: z
          .number()
          .meta({
            description:
              'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
          })
          .exactOptional(),
        Width: z.number().meta({ description: 'SKU real width.' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCatalogPvtStockkeepingunitCopySkuIdfromSkuIdtoFile: t.procedure
    .input(
      z.object({
        skuIdfrom: z.int().meta({ examples: [1] }),
        skuIdto: z.int().meta({ examples: [2] }),
      }),
    )
    .output(
      z
        .array(
          z
            .object({
              ArchiveId: z
                .int()
                .meta({ description: 'Unique identifier of the image file.', examples: [155404] })
                .exactOptional(),
              Id: z
                .int()
                .meta({
                  description: 'Unique identifier of the association of the Image to the SKU.',
                  examples: [1],
                })
                .exactOptional(),
              IsMain: z
                .boolean()
                .meta({
                  description: 'Defines if the Image is the Main Image of the SKU.',
                  examples: [true],
                })
                .exactOptional(),
              Label: z
                .string()
                .nullable()
                .meta({ description: 'Image label.', examples: ['cat'] })
                .exactOptional(),
              SkuId: z
                .int()
                .meta({ description: 'Unique identifier of the SKU.', examples: [1] })
                .exactOptional(),
            })
            .meta({ description: "Object containing each SKU File's information." }),
        )
        .meta({
          description:
            "Array with objects containing information about each of the target SKU's Files.",
          examples: [
            [
              { ArchiveId: 155404, Id: 1964, IsMain: true, Label: '', SkuId: 1 },
              { ArchiveId: 155429, Id: 1965, IsMain: false, Label: '', SkuId: 1 },
            ],
          ],
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtStockkeepingunitDisassociateSkuIdFileSkuFileId: t.procedure
    .input(
      z.object({
        skuId: z.int().meta({ examples: [1] }),
        skuFileId: z.int().meta({ examples: [32] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtStockkeepingunitSkuId: t.procedure
    .input(z.object({ skuId: z.int().meta({ examples: [1] }) }))
    .output(
      z.object({
        ActivateIfPossible: z
          .boolean()
          .meta({
            description:
              'When set to `true`, this attribute will automatically update the SKU as active once associated with an image or an active component.',
          })
          .exactOptional(),
        CommercialConditionId: z
          .int()
          .meta({
            description:
              'Used to define SKU specific promotions or installment rules. In case of no specific condition, use `1` (default value). This field does not accept `0`. Find out more by reading [Registering a commercial condition](https://help.vtex.com/tutorial/registering-a-commercial-condition--tutorials_445).',
          })
          .exactOptional(),
        CreationDate: z
          .string()
          .meta({ description: "Date and time of the SKU's creation." })
          .exactOptional(),
        CubicWeight: z
          .number()
          .meta({
            description:
              '[Cubic weight](https://help.vtex.com/en/tutorial/understanding-the-cubic-weight-factor--tutorials_128).',
          })
          .exactOptional(),
        EstimatedDateArrival: z
          .string()
          .nullable()
          .meta({
            description:
              'SKU estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format, when the product is on pre-sale. You must take into consideration both the launch date and the freight calculation for the arrival date.',
          })
          .exactOptional(),
        Height: z.number().meta({ description: 'SKU real height.' }).exactOptional(),
        Id: z.int().meta({ description: 'SKU unique identifier.' }).exactOptional(),
        IsActive: z
          .boolean()
          .meta({ description: 'Shows if the SKU is active (`true`) or not (`false`).' })
          .exactOptional(),
        IsKit: z
          .boolean()
          .meta({
            description:
              'Flag to set whether the product SKU is made up of one or more SKUs, thereby becoming a bundle. Must be enabled if you are adding a bundle. Once activated, the flag cannot be reverted.',
          })
          .exactOptional(),
        KitItensSellApart: z
          .boolean()
          .meta({ description: 'Defines if Kit components can be sold apart.' })
          .exactOptional(),
        Length: z.number().meta({ description: 'SKU real length.' }).exactOptional(),
        ManufacturerCode: z
          .string()
          .meta({
            description:
              'Provided by the manufacturers to identify their product. This field should be filled in if the product has a specific manufacturer’s code.',
          })
          .exactOptional(),
        MeasurementUnit: z
          .string()
          .meta({
            description:
              "Used only in cases when you need to convert the unit of measure for sale. If a product is sold in boxes for example, but customers want to buy per square meter (m²). In common cases, use `'un'`.",
            examples: ['un'],
          })
          .exactOptional(),
        ModalType: z
          .string()
          .nullable()
          .meta({
            description:
              'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
          })
          .exactOptional(),
        Name: z
          .string()
          .meta({
            description:
              'SKU name, meaning the variation of the previously added product. For example: **Product** - _Fridge_, **SKU** - _110V_.',
          })
          .exactOptional(),
        PackagedHeight: z
          .number()
          .meta({ description: 'Height used for shipping calculation.' })
          .exactOptional(),
        PackagedLength: z
          .number()
          .meta({ description: 'Length used for shipping calculation.' })
          .exactOptional(),
        PackagedWeightKg: z
          .int()
          .meta({ description: 'Weight used for shipping calculation.' })
          .exactOptional(),
        PackagedWidth: z
          .number()
          .meta({ description: 'Width used for shipping calculation.' })
          .exactOptional(),
        ProductId: z
          .int()
          .meta({ description: 'ID of the Product associated with this SKU.' })
          .exactOptional(),
        RefId: z
          .string()
          .meta({
            description:
              'Reference code used internally for organizational purposes. Must be unique. It is not required only if EAN code already exists. If not, this field must be provided.',
          })
          .exactOptional(),
        RewardValue: z
          .number()
          .meta({
            description:
              'Credit that the customer receives when finalizing an order of one specific SKU unit. By filling this field out with `1`, the customer gets U$ 1 credit on the site.',
          })
          .exactOptional(),
        UnitMultiplier: z
          .number()
          .meta({
            description:
              'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
          })
          .exactOptional(),
        Videos: z
          .array(z.string().meta({ description: 'Video URL.' }))
          .meta({ description: 'Videos URLs.' })
          .exactOptional(),
        WeightKg: z
          .number()
          .meta({
            description:
              'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
          })
          .exactOptional(),
        Width: z.number().meta({ description: 'SKU real width.' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCatalogPvtStockkeepingunitSkuId: t.procedure
    .input(
      z.object({
        skuId: z.int().meta({ examples: [1] }),
        ActivateIfPossible: z
          .boolean()
          .meta({
            description:
              'When set to `true`, this attribute will automatically update the SKU as active once associated with an image or an active component.',
            examples: [false],
          })
          .exactOptional(),
        CommercialConditionId: z
          .int()
          .meta({
            description:
              'Used to define SKU specific promotions or installment rules. In case of no specific condition, use `1` (default value). This field does not accept `0`. Find out more by reading [Registering a commercial condition](https://help.vtex.com/tutorial/registering-a-commercial-condition--tutorials_445).',
            examples: [1],
          })
          .exactOptional(),
        CreationDate: z
          .string()
          .meta({
            description: "Date and time of the SKU's creation.",
            examples: ['2020-01-25T15:51:00'],
          })
          .exactOptional(),
        CubicWeight: z
          .number()
          .meta({
            description:
              '[Cubic weight](https://help.vtex.com/en/tutorial/understanding-the-cubic-weight-factor--tutorials_128).',
            examples: [0.1667],
          })
          .exactOptional(),
        EstimatedDateArrival: z
          .string()
          .nullable()
          .meta({
            description:
              'To add the product as pre-sale, enter the product estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format. You must take into consideration both the launch date and the freight calculation for the arrival date.',
            examples: [null],
          })
          .exactOptional(),
        Height: z
          .number()
          .meta({ description: 'SKU real height.', examples: [1] })
          .exactOptional(),
        IsActive: z
          .boolean()
          .meta({
            description: 'Shows if the SKU is active (`true`) or not (`false`).',
            examples: [false],
          })
          .exactOptional(),
        IsKit: z
          .boolean()
          .meta({
            description:
              'Flag to set whether the product SKU is made up of one or more SKUs, thereby becoming a bundle. Must be enabled if you are adding a bundle. Once activated, the flag cannot be reverted.',
            examples: [false],
          })
          .exactOptional(),
        KitItensSellApart: z
          .boolean()
          .meta({ description: 'Defines if Kit components can be sold apart.', examples: [false] })
          .exactOptional(),
        Length: z
          .number()
          .meta({ description: 'SKU real length.', examples: [1] })
          .exactOptional(),
        ManufacturerCode: z
          .string()
          .meta({
            description:
              'Provided by the manufacturers to identify their product. This field should be filled in if the product has a specific manufacturer’s code.',
            examples: ['123'],
          })
          .exactOptional(),
        MeasurementUnit: z
          .string()
          .meta({
            description:
              "Used only in cases when you need to convert the unit of measure for sale. If a product is sold in boxes for example, but customers want to buy per square meter (m²). In common cases, use `'un'`.",
            examples: ['un'],
          })
          .exactOptional(),
        ModalType: z
          .string()
          .nullable()
          .meta({
            description:
              'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
            examples: [null],
          })
          .exactOptional(),
        Name: z
          .string()
          .meta({
            description:
              'SKU name, meaning the variation of the previously added product. For example: **Product** - _Fridge_, **SKU** - _110V_.',
            examples: ['Size 10'],
          }),
        PackagedHeight: z
          .number()
          .meta({ description: 'Height used for shipping calculation.', examples: [10] }),
        PackagedLength: z
          .number()
          .meta({ description: 'Length used for shipping calculation.', examples: [10] }),
        PackagedWeightKg: z
          .int()
          .meta({
            description:
              'Weight used for shipping calculation, in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
            examples: [10],
          }),
        PackagedWidth: z
          .number()
          .meta({ description: 'Width used for shipping calculation.', examples: [10] }),
        ProductId: z
          .int()
          .meta({ description: 'ID of the Product associated with this SKU.', examples: [42] }),
        RefId: z
          .string()
          .meta({
            description:
              'Reference code used internally for organizational purposes. Must be unique. It is not required only if EAN code already exists. If not, this field must be provided.',
            examples: ['B096QW8Y8Z'],
          })
          .exactOptional(),
        RewardValue: z
          .number()
          .meta({
            description:
              'Credit that the customer receives when finalizing an order of one specific SKU unit. By filling this field out with `1`, the customer gets U$ 1 credit on the site.',
            examples: [1],
          })
          .exactOptional(),
        UnitMultiplier: z
          .number()
          .meta({
            description:
              'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
            examples: [2],
          })
          .exactOptional(),
        Videos: z
          .array(z.string().meta({ description: 'URL', examples: ['https://www.youtube.com/'] }))
          .meta({ description: 'Videos URLs', examples: [['https://www.youtube.com/']] })
          .exactOptional(),
        WeightKg: z
          .number()
          .meta({
            description:
              'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
            examples: [1],
          })
          .exactOptional(),
        Width: z
          .number()
          .meta({ description: 'SKU real width.', examples: [1] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        ActivateIfPossible: z
          .boolean()
          .meta({
            description:
              'When set to `true`, this attribute will automatically update the SKU as active once associated with an image or an active component.',
          })
          .exactOptional(),
        CommercialConditionId: z
          .int()
          .meta({
            description:
              'Used to define SKU specific promotions or installment rules. In case of no specific condition, use `1` (default value). This field does not accept `0`. Find out more by reading [Registering a commercial condition](https://help.vtex.com/tutorial/registering-a-commercial-condition--tutorials_445).',
          })
          .exactOptional(),
        CreationDate: z
          .string()
          .meta({ description: "Date and time of the SKU's creation." })
          .exactOptional(),
        CubicWeight: z
          .number()
          .meta({
            description:
              '[Cubic weight](https://help.vtex.com/en/tutorial/understanding-the-cubic-weight-factor--tutorials_128).',
          })
          .exactOptional(),
        EstimatedDateArrival: z
          .string()
          .nullable()
          .meta({
            description:
              'SKU estimated arrival date in [ISO-8601](https://en.wikipedia.org/wiki/ISO_8601) format, when the product is on pre-sale. You must take into consideration both the launch date and the freight calculation for the arrival date.',
          })
          .exactOptional(),
        Height: z.number().meta({ description: 'SKU real height.' }).exactOptional(),
        Id: z.int().meta({ description: 'SKU unique identifier.' }).exactOptional(),
        IsActive: z
          .boolean()
          .meta({ description: 'Shows if the SKU is active (`true`) or not (`false`).' })
          .exactOptional(),
        IsKit: z
          .boolean()
          .meta({
            description:
              'Flag to set whether the product SKU is made up of one or more SKUs, thereby becoming a bundle. Must be enabled if you are adding a bundle. Once activated, the flag cannot be reverted.',
          })
          .exactOptional(),
        KitItensSellApart: z
          .boolean()
          .meta({ description: 'Defines if Kit components can be sold apart.' })
          .exactOptional(),
        Length: z.number().meta({ description: 'SKU real length.' }).exactOptional(),
        ManufacturerCode: z
          .string()
          .meta({
            description:
              'Provided by the manufacturers to identify their product. This field should be filled in if the product has a specific manufacturer’s code.',
          })
          .exactOptional(),
        MeasurementUnit: z
          .string()
          .meta({
            description:
              "Used only in cases when you need to convert the unit of measure for sale. If a product is sold in boxes for example, but customers want to buy per square meter (m²). In common cases, use `'un'`.",
            examples: ['un'],
          })
          .exactOptional(),
        ModalType: z
          .string()
          .nullable()
          .meta({
            description:
              'Links an unusual type of SKU to a carrier specialized in delivering it. This field should be filled in with the name of the modal (e.g. "Chemicals" or "Refrigerated products"). To learn more about this feature, read our articles [How the modal works](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125) and [Setting up modal for carriers](https://help.vtex.com/en/tutorial/configure-modal--3jhLqxuPhuiq24UoykCcqy).',
          })
          .exactOptional(),
        Name: z
          .string()
          .meta({
            description:
              'SKU name, meaning the variation of the previously added product. For example: **Product** - _Fridge_, **SKU** - _110V_.',
          })
          .exactOptional(),
        PackagedHeight: z
          .number()
          .meta({ description: 'Height used for shipping calculation.' })
          .exactOptional(),
        PackagedLength: z
          .number()
          .meta({ description: 'Length used for shipping calculation.' })
          .exactOptional(),
        PackagedWeightKg: z
          .int()
          .meta({
            description:
              'Weight used for shipping calculation, in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
          })
          .exactOptional(),
        PackagedWidth: z
          .number()
          .meta({ description: 'Width used for shipping calculation.' })
          .exactOptional(),
        ProductId: z
          .int()
          .meta({ description: 'ID of the Product associated with this SKU.' })
          .exactOptional(),
        RefId: z
          .string()
          .meta({
            description:
              'Reference code used internally for organizational purposes. Must be unique. It is not required only if EAN code already exists. If not, this field must be provided.',
          })
          .exactOptional(),
        RewardValue: z
          .number()
          .meta({
            description:
              'Credit that the customer receives when finalizing an order of one specific SKU unit. By filling this field out with `1`, the customer gets U$ 1 credit on the site.',
          })
          .exactOptional(),
        UnitMultiplier: z
          .number()
          .meta({
            description:
              'This is the multiple number of SKU. If the Multiplier is 5.0000, the product can be added in multiple quantities of 5, 10, 15, 20, onward.',
          })
          .exactOptional(),
        Videos: z
          .array(z.string().meta({ description: 'Video URL.' }))
          .meta({ description: 'Videos URLs.' })
          .exactOptional(),
        WeightKg: z
          .number()
          .meta({
            description:
              'Weight of the SKU in the measurement [configured in the store](https://help.vtex.com/en/tutorial/filling-in-system-settings--tutorials_269), which by default is in grams.',
          })
          .exactOptional(),
        Width: z.number().meta({ description: 'SKU real width.' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtStockkeepingunitSkuIdAttachment: t.procedure
    .input(z.object({ skuId: z.int().meta({ examples: [1] }) }))
    .output(
      z
        .array(
          z
            .object({
              AttachmentId: z
                .int()
                .meta({ description: 'Attachment ID.', examples: [1] })
                .exactOptional(),
              Id: z
                .int()
                .meta({
                  description: "Identifier of the SKU's association to the attachment.",
                  examples: [31],
                })
                .exactOptional(),
              SkuId: z
                .int()
                .meta({ description: 'Unique identifier of the SKU.', examples: [7] })
                .exactOptional(),
            })
            .meta({
              description:
                'Object containing information about the association between the SKU and the attachment.',
            }),
        )
        .meta({
          description:
            'Array of objects with information about the association between the attachments and the SKU.',
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtStockkeepingunitSkuIdComplement: t.procedure
    .input(z.object({ skuId: z.int().meta({ examples: [1] }) }))
    .output(SkuComplementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtStockkeepingunitSkuIdComplementComplementTypeId: t.procedure
    .input(
      z.object({
        skuId: z.int().meta({ examples: [1] }),
        complementTypeId: z.int().meta({ examples: [1] }),
      }),
    )
    .output(SkuComplementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtStockkeepingunitSkuIdEan: t.procedure
    .input(z.object({ skuId: z.int().meta({ examples: [1] }) }))
    .output(
      z
        .array(z.string().meta({ description: 'EAN.', examples: ['1234567890123'] }))
        .meta({ description: 'Array with EANs associated with the SKU.' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtStockkeepingunitSkuIdEan: t.procedure
    .input(z.object({ skuId: z.int().meta({ examples: [1] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtStockkeepingunitSkuIdEanEan: t.procedure
    .input(
      z.object({
        skuId: z.int().meta({ examples: [1] }),
        ean: z.string().meta({ examples: ['1234567'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtStockkeepingunitSkuIdEanEan: t.procedure
    .input(
      z.object({
        skuId: z.int().meta({ examples: [1] }),
        ean: z.string().meta({ examples: ['ABC123'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtStockkeepingunitSkuIdFile: t.procedure
    .input(z.object({ skuId: z.int().meta({ examples: [1] }) }))
    .output(
      z
        .array(
          z
            .object({
              ArchiveId: z
                .int()
                .meta({ description: 'Unique identifier of the Image.', examples: [1] })
                .exactOptional(),
              Id: z
                .int()
                .meta({
                  description: 'Unique identifier of the association of the Image to the SKU.',
                  examples: [1],
                })
                .exactOptional(),
              IsMain: z
                .boolean()
                .meta({
                  description: 'Defines if the Image is the Main Image of the SKU.',
                  examples: [true],
                })
                .exactOptional(),
              Label: z
                .string()
                .nullable()
                .meta({ description: 'Image label.', examples: ['cat'] })
                .exactOptional(),
              Name: z
                .string()
                .meta({ description: 'Image name.', examples: ['cat-picture'] })
                .exactOptional(),
              SkuId: z
                .int()
                .meta({ description: 'Unique identifier of the SKU.', examples: [1] })
                .exactOptional(),
            })
            .meta({ description: "Object containing each SKU File's information." }),
        )
        .meta({
          description: 'Array with objects containing SKU Files information.',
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtStockkeepingunitSkuIdFile: t.procedure
    .input(
      z.object({
        skuId: z.int().meta({ examples: [123456] }),
        IsMain: z
          .boolean()
          .meta({
            description: 'Defines if the Image is the main image of the SKU.',
            examples: [true],
          })
          .exactOptional(),
        Label: z
          .string()
          .meta({ description: 'SKU image label.', examples: ['Main'] })
          .exactOptional(),
        Name: z.string().meta({ description: 'SKU image name.', examples: ['Nike-Red-Janoski-1'] }),
        Text: z
          .string()
          .nullable()
          .meta({ description: 'General text of the image.', examples: ['Nike-Red-Janoski'] })
          .exactOptional(),
        Url: z
          .string()
          .meta({
            description:
              "External Image's URL.  The URL must start with the protocol identifier (`http://` or `https://`) and end with the file extension (`.jpg`, `.png` or `.gif`).",
            examples: ['https://m.media-amazon.com/images/I/610G2-sJx5L._AC_UX695_.jpg'],
          }),
      }),
    )
    .output(
      z.object({
        ArchiveId: z
          .int()
          .meta({ description: 'Unique identifier of the image file.' })
          .exactOptional(),
        Id: z
          .int()
          .meta({
            description:
              'ID of the association of the SKU and the image (`SkuFileId`). This is the ID that is used to update or delete it.',
          })
          .exactOptional(),
        IsMain: z
          .boolean()
          .meta({ description: 'Set the image as the main image for the product.' })
          .exactOptional(),
        Label: z.string().meta({ description: 'Image label.' }).exactOptional(),
        SkuId: z.int().meta({ description: 'SKU ID.' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtStockkeepingunitSkuIdFile: t.procedure
    .input(z.object({ skuId: z.int().meta({ examples: [1] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCatalogPvtStockkeepingunitSkuIdFileSkuFileId: t.procedure
    .input(
      z.object({
        skuId: z.int().meta({ examples: [123456] }),
        skuFileId: z.int().meta({ examples: [517] }),
        IsMain: z
          .boolean()
          .meta({
            description: 'Defines if the Image is the main image of the SKU.',
            examples: [true],
          })
          .exactOptional(),
        Label: z
          .string()
          .meta({ description: 'SKU image label.', examples: ['Main'] })
          .exactOptional(),
        Name: z.string().meta({ description: 'SKU image name.', examples: ['Nike-Red-Janoski-1'] }),
        Text: z
          .string()
          .nullable()
          .meta({ description: 'General text of the image.', examples: ['Nike-Red-Janoski'] })
          .exactOptional(),
        Url: z
          .string()
          .meta({
            description:
              "External Image's URL.  The URL must start with the protocol identifier (`http://` or `https://`) and end with the file extension (`.jpg`, `.png` or `.gif`).",
            examples: ['https://m.media-amazon.com/images/I/610G2-sJx5L._AC_UX695_.jpg'],
          }),
      }),
    )
    .output(
      z.object({
        ArchiveId: z
          .int()
          .meta({ description: 'Unique identifier of the image file.' })
          .exactOptional(),
        Id: z
          .int()
          .meta({
            description:
              'ID of the association of the SKU and the image (`SkuFileId`). This is the ID that is used to update or delete it.',
          })
          .exactOptional(),
        IsMain: z
          .boolean()
          .meta({ description: 'Set the image as the main image for the product.' })
          .exactOptional(),
        Label: z.string().meta({ description: 'Image label.' }).exactOptional(),
        SkuId: z.int().meta({ description: 'SKU ID.' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtStockkeepingunitSkuIdFileSkuFileId: t.procedure
    .input(
      z.object({
        skuId: z.int().meta({ examples: [1] }),
        skuFileId: z.int().meta({ examples: [1] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtStockkeepingunitSkuIdSpecification: t.procedure
    .input(z.object({ skuId: z.int().meta({ examples: [1] }) }))
    .output(z.array(SKUSpecificationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCatalogPvtStockkeepingunitSkuIdSpecification: t.procedure
    .input(
      z.object({
        skuId: z.int().meta({ examples: [21] }),
        FieldId: z
          .int()
          .meta({
            description: 'Specification unique identifier. This field cannot be updated.',
            examples: [32],
          }),
        FieldValueId: z
          .int()
          .meta({
            description:
              'Specification value unique identifier. This field can only be updated with other values of the same `FieldId`.',
            examples: [131],
          }),
        Id: z
          .int()
          .meta({
            description:
              'Specification and SKU association unique identifier. This field cannot be updated.',
            examples: [65],
          }),
        SkuId: z
          .int()
          .meta({
            description: 'SKU unique identifier. This field cannot be updated.',
            examples: [21],
          })
          .exactOptional(),
        Text: z
          .string()
          .meta({
            description:
              'Specification Value Name. This field is automatically updated if the `FieldValue` is updated. Otherwise, the value cannot be modified.',
            examples: ['Red'],
          })
          .exactOptional(),
      }),
    )
    .output(z.array(SKUSpecificationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtStockkeepingunitSkuIdSpecification: t.procedure
    .input(
      z.object({
        skuId: z.int().meta({ examples: [1234568387] }),
        FieldId: z.int().meta({ description: 'Specification ID.', examples: [13] }),
        FieldValueId: z
          .int()
          .meta({
            description:
              'Specification Value ID. Required only for `FieldTypeId` as `5`, `6` and `7`.',
            examples: [101],
          })
          .exactOptional(),
      }),
    )
    .output(SKUSpecificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtStockkeepingunitSkuIdSpecification: t.procedure
    .input(z.object({ skuId: z.int().meta({ examples: [1] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtStockkeepingunitSkuIdSpecificationSpecificationId: t.procedure
    .input(
      z.object({
        skuId: z.int().meta({ examples: [1] }),
        specificationId: z.int().meta({ examples: [1] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCatalogPvtStockkeepingunitSkuIdSpecificationvalue: t.procedure
    .input(
      z.object({
        skuId: z.int().meta({ examples: [1] }),
        FieldName: z.string().meta({ description: 'Specification name.', examples: ['Material'] }),
        FieldValues: z
          .array(z.string().meta({ description: 'Specification value.', examples: ['M'] }))
          .meta({
            description:
              'Array of specification values. SKU Specifications must contain only one value.',
            examples: [['M']],
          }),
        GroupName: z.string().meta({ description: 'Group name.', examples: ['Composition'] }),
        RootLevelSpecification: z
          .boolean()
          .meta({ description: 'Root level specification.', examples: [true] }),
      }),
    )
    .output(
      z
        .array(
          z
            .object({
              FieldId: z.int().meta({ description: 'Specification ID.' }).exactOptional(),
              FieldValueId: z
                .int()
                .meta({ description: 'Current specification value ID.' })
                .exactOptional(),
              Id: z
                .int()
                .meta({ description: 'ID of the association of the SKU and the specification.' })
                .exactOptional(),
              SkuId: z.int().meta({ description: 'SKU ID.' }).exactOptional(),
              Text: z
                .string()
                .meta({ description: 'Current specification value text.' })
                .exactOptional(),
            })
            .meta({ description: 'Object with information of the specification.' }),
        )
        .meta({
          description: 'Array with information of all SKU specifications.',
          examples: [[{ FieldId: 29, FieldValueId: 76, Id: 418, SkuId: 5, Text: 'M' }]],
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtStockkeepingunitkit: t.procedure
    .input(
      z.object({
        skuId: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        parentSkuId: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .output(SkuKitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtStockkeepingunitkit: t.procedure
    .input(
      z.object({
        Quantity: z.int().meta({ description: 'Component quantity.', examples: [3] }),
        StockKeepingUnitId: z
          .int()
          .meta({ description: 'Component SKU ID.', examples: [31018374] }),
        StockKeepingUnitParent: z
          .int()
          .meta({ description: 'SKU ID of the SKU Kit.', examples: [31018373] }),
        UnitPrice: z.number().meta({ description: 'Component price per unit.', examples: [15.5] }),
      }),
    )
    .output(SkuKitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtStockkeepingunitkit: t.procedure
    .input(
      z.object({
        skuId: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        parentSkuId: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtStockkeepingunitkitKitId: t.procedure
    .input(z.object({ kitId: z.int().meta({ examples: [1] }) }))
    .output(SkuKitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtStockkeepingunitkitKitId: t.procedure
    .input(z.object({ kitId: z.int().meta({ examples: [1] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtSubcollection: t.procedure
    .input(
      z.object({
        CollectionId: z.int().meta({ description: 'SubCollection ID.', examples: [17] }),
        Name: z.string().meta({ description: 'SubCollection Name.', examples: ['group 1'] }),
        PreSale: z.boolean().meta({ description: 'Defines PreSale date.', examples: [false] }),
        Release: z.boolean().meta({ description: 'Defines Release date.', examples: [false] }),
        Type: z
          .string()
          .meta({
            description:
              'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
            examples: ['Inclusive'],
          }),
      }),
    )
    .output(
      z.object({
        CollectionId: z.int().meta({ description: 'Collection ID.' }).exactOptional(),
        Id: z.int().meta({ description: 'Subcollection ID.' }).exactOptional(),
        Name: z.string().meta({ description: 'Subcollection Name.' }).exactOptional(),
        PreSale: z
          .boolean()
          .meta({ description: 'Defines if the collection is on PreSale.' })
          .exactOptional(),
        Release: z
          .boolean()
          .meta({ description: 'Defines if the collection is a new released one.' })
          .exactOptional(),
        Type: z
          .string()
          .meta({
            description:
              'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogPvtSubcollectionSubCollectionId: t.procedure
    .input(z.object({ subCollectionId: z.int().meta({ examples: [17] }) }))
    .output(
      z.object({
        CollectionId: z.int().meta({ description: 'Collection ID.' }).exactOptional(),
        Id: z.int().meta({ description: 'Subcollection ID.' }).exactOptional(),
        Name: z.string().meta({ description: 'Subcollection Name.' }).exactOptional(),
        PreSale: z
          .boolean()
          .meta({ description: 'Defines if the collection is on PreSale.' })
          .exactOptional(),
        Release: z
          .boolean()
          .meta({ description: 'Defines if the collection is a new released one.' })
          .exactOptional(),
        Type: z
          .string()
          .meta({
            description:
              'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCatalogPvtSubcollectionSubCollectionId: t.procedure
    .input(
      z.object({
        subCollectionId: z.int().meta({ examples: [17] }),
        CollectionId: z.int().meta({ description: 'Collection ID.', examples: [17] }),
        Name: z.string().meta({ description: 'Subcollection Name.', examples: ['group 1'] }),
        PreSale: z.boolean().meta({ description: 'Defines PreSale date.', examples: [false] }),
        Release: z.boolean().meta({ description: 'Defines Release date.', examples: [false] }),
        Type: z
          .string()
          .meta({
            description:
              'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
            examples: ['Inclusive'],
          }),
      }),
    )
    .output(
      z.object({
        CollectionId: z.int().meta({ description: 'Collection ID.' }).exactOptional(),
        Id: z.int().meta({ description: 'Subcollection ID.' }).exactOptional(),
        Name: z.string().meta({ description: 'Subcollection Name.' }).exactOptional(),
        PreSale: z
          .boolean()
          .meta({ description: 'Defines if the collection is on PreSale.' })
          .exactOptional(),
        Release: z
          .boolean()
          .meta({ description: 'Defines if the collection is a new released one.' })
          .exactOptional(),
        Type: z
          .string()
          .meta({
            description:
              'Either `“Exclusive”` (all the products contained in it will not be used) or `“Inclusive”` (all the products contained in it will be used).',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtSubcollectionSubCollectionId: t.procedure
    .input(z.object({ subCollectionId: z.int().meta({ examples: [1] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtSubcollectionSubCollectionIdBrand: t.procedure
    .input(
      z.object({
        subCollectionId: z.int().meta({ examples: [1] }),
        BrandId: z
          .int()
          .meta({ description: 'Unique identifier of a Brand.', examples: [2000000] }),
      }),
    )
    .output(
      z
        .object({
          BrandId: z
            .int()
            .meta({ description: 'Unique identifier of the Brand.', examples: [2000000] })
            .exactOptional(),
          SubCollectionId: z
            .int()
            .meta({ description: 'Subcollection’s unique numerical identifier.', examples: [17] })
            .exactOptional(),
        })
        .meta({ examples: [{ BrandId: 2000000, SubCollectionId: 17 }] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtSubcollectionSubCollectionIdBrandBrandId: t.procedure
    .input(
      z.object({
        subCollectionId: z.int().meta({ examples: [1] }),
        brandId: z.int().meta({ examples: [1] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtSubcollectionSubCollectionIdBrandCategoryId: t.procedure
    .input(
      z.object({
        subCollectionId: z.int().meta({ examples: [1] }),
        categoryId: z.int().meta({ examples: [1] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtSubcollectionSubCollectionIdCategory: t.procedure
    .input(
      z.object({
        subCollectionId: z.int().meta({ examples: [1] }),
        CategoryId: z
          .int()
          .meta({ description: 'Unique identifier of a Category.', examples: [0] }),
      }),
    )
    .output(
      z
        .object({
          CategoryId: z
            .int()
            .meta({ description: 'Unique identifier of the Category.', examples: [1] })
            .exactOptional(),
          SubCollectionId: z
            .int()
            .meta({ description: 'Subcollection’s unique numerical identifier.', examples: [17] })
            .exactOptional(),
        })
        .meta({ examples: [{ CategoryId: 1, SubCollectionId: 17 }] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtSubcollectionSubCollectionIdStockkeepingunit: t.procedure
    .input(
      z.object({
        subCollectionId: z.int().meta({ examples: [1] }),
        SkuId: z.int().meta({ description: 'Unique identifier of an SKU.', examples: [1] }),
      }),
    )
    .output(
      z
        .object({
          SkuId: z
            .int()
            .meta({ description: 'Unique identifier of the SKU.', examples: [1] })
            .exactOptional(),
          SubCollectionId: z
            .int()
            .meta({ description: 'Subcollection’s unique numerical identifier.', examples: [17] })
            .exactOptional(),
        })
        .meta({ examples: [{ SkuId: 1, SubCollectionId: 17 }] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtSubcollectionSubCollectionIdStockkeepingunitSkuId: t.procedure
    .input(
      z.object({
        subCollectionId: z.int().meta({ examples: [1] }),
        skuId: z.int().meta({ examples: [1] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogPvtSupplier: t.procedure
    .input(SupplierRequestSchema)
    .output(SupplierResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCatalogPvtSupplierSupplierId: t.procedure
    .input(
      z.object({
        supplierId: z.int().meta({ examples: [1] }),
        CellPhone: z
          .string()
          .meta({ description: 'Supplier Cellphone.', examples: ['4444444444'] }),
        Cnpj: z.string().meta({ description: 'Corporate legal ID.', examples: ['33304981001272'] }),
        CorporateName: z
          .string()
          .meta({ description: 'Supplier Corporate Name.', examples: ['TopStore'] }),
        CorportePhone: z
          .string()
          .meta({ description: 'Supplier Corporate Phone.', examples: ['5555555555'] }),
        Email: z.string().meta({ description: 'Supplier email.', examples: ['email@email.com'] }),
        IsActive: z
          .boolean()
          .meta({
            description: 'Defines if the Supplier is active (`true`) or not (`false`).',
            examples: [false],
          }),
        Name: z.string().meta({ description: 'Supplier Name.', examples: ['Supplier'] }),
        Phone: z.string().meta({ description: 'Supplier Phone.', examples: ['3333333333'] }),
        StateInscription: z
          .string()
          .meta({ description: 'State Inscription.', examples: ['123456'] }),
      }),
    )
    .output(SupplierResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCatalogPvtSupplierSupplierId: t.procedure
    .input(z.object({ supplierId: z.int().meta({ examples: [1] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPubCategoryTreeCategoryLevels: t.procedure
    .input(z.object({ categoryLevels: z.string().meta({ examples: ['1'] }) }))
    .output(z.array(GetCategoryTreeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPubProductsVariationsProductId: t.procedure
    .input(z.object({ productId: z.int().meta({ examples: [1] }) }))
    .output(
      z
        .object({
          available: z
            .boolean()
            .meta({ description: 'Defines if the product is available (`true`) or not (`false`).' })
            .exactOptional(),
          dimensions: z
            .array(z.string().meta({ description: 'Name of the SKU specification.' }))
            .meta({ description: 'Lists SKU specifications.' })
            .exactOptional(),
          dimensionsInputType: z
            .record(z.string(), z.string())
            .meta({
              description:
                'Lists SKU specifications and their field type, in the following format: `"{specificationName}":"{fieldType}"`.',
            })
            .exactOptional(),
          dimensionsMap: z
            .record(z.string(), z.array(z.any()))
            .meta({
              description: 'Lists SKU specifications and their possible values inside arrays.',
            })
            .exactOptional(),
          displayMode: z
            .string()
            .meta({ description: 'Defines the mannner SKUs are displayed.' })
            .exactOptional(),
          name: z.string().meta({ description: 'Product name.' }).exactOptional(),
          productId: z
            .int()
            .meta({ description: 'Product’s unique numerical identifier.' })
            .exactOptional(),
          salesChannel: z.string().meta({ description: 'Trade policy ID.' }).exactOptional(),
          skus: z
            .array(
              z
                .object({
                  available: z
                    .boolean()
                    .meta({
                      description: 'Defines if the SKU is available (`true`) or not (`false`).',
                    })
                    .exactOptional(),
                  availablequantity: z
                    .int()
                    .meta({ description: 'Available quantity of the SKU in stock.' })
                    .exactOptional(),
                  bestPrice: z.int().meta({ description: 'Best price.' }).exactOptional(),
                  bestPriceFormated: z
                    .string()
                    .meta({ description: 'Best price formatted according to the valid currency.' })
                    .exactOptional(),
                  cacheVersionUsedToCallCheckout: z
                    .string()
                    .nullable()
                    .meta({ description: 'Cache version used to call Checkout.' })
                    .exactOptional(),
                  dimensions: z
                    .record(z.string(), z.string())
                    .meta({ description: 'Lists SKU specifications and their respective values.' })
                    .exactOptional(),
                  image: z.string().meta({ description: 'SKU image URL.' }).exactOptional(),
                  installments: z
                    .int()
                    .meta({ description: 'Number of installments.' })
                    .exactOptional(),
                  installmentsInsterestRate: z
                    .int()
                    .nullable()
                    .meta({ description: 'Interest rate of installments.' })
                    .exactOptional(),
                  installmentsValue: z
                    .int()
                    .meta({ description: 'Value of installments.' })
                    .exactOptional(),
                  listPrice: z.int().meta({ description: 'List price.' }).exactOptional(),
                  listPriceFormated: z
                    .string()
                    .meta({ description: 'List price formatted according to the valid currency.' })
                    .exactOptional(),
                  measures: z
                    .object({
                      cubicweight: z
                        .number()
                        .meta({ description: 'Cubic weight.' })
                        .exactOptional(),
                      height: z.number().meta({ description: 'Height.' }).exactOptional(),
                      length: z.number().meta({ description: 'Length.' }).exactOptional(),
                      weight: z.number().meta({ description: 'Weight.' }).exactOptional(),
                      width: z.number().meta({ description: 'Width.' }).exactOptional(),
                    })
                    .meta({ description: 'SKU measures.' })
                    .exactOptional(),
                  rewardValue: z
                    .int()
                    .meta({ description: 'SKU reward value for rewards program.' })
                    .exactOptional(),
                  sellerId: z.string().meta({ description: 'Seller ID.' }).exactOptional(),
                  sku: z.int().meta({ description: 'SKU ID.' }).exactOptional(),
                  skuname: z.string().meta({ description: 'SKU Name.' }).exactOptional(),
                  spotPrice: z.int().meta({ description: 'Spot price.' }).exactOptional(),
                  taxAsInt: z.int().meta({ description: 'Tax value.' }).exactOptional(),
                  taxFormated: z
                    .string()
                    .meta({ description: 'Tax value formatted according to the valid currency.' })
                    .exactOptional(),
                  unitMultiplier: z
                    .number()
                    .meta({ description: 'SKU Unit Multiplier.' })
                    .exactOptional(),
                })
                .meta({ description: 'Object containing information about a specific SKU.' }),
            )
            .meta({ description: "Array containing information about the product's SKUs." })
            .exactOptional(),
        })
        .meta({
          description: 'Response body.',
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPubSaleschannelSalesChannelId: t.procedure
    .input(z.object({ salesChannelId: z.string().meta({ examples: ['1'] }) }))
    .output(
      z.object({
        ConditionRule: z
          .string()
          .nullable()
          .meta({
            description: 'Defines what is the conditional rule to activate de Sales Channel.',
            examples: ['approved=true'],
          })
          .exactOptional(),
        CountryCode: z
          .string()
          .meta({ description: 'Country Code in ISO 3166-1 alfa-3 Standard.', examples: ['BRA'] })
          .exactOptional(),
        CultureInfo: z
          .string()
          .meta({
            description: 'Language Country code in LCIDstring Standard.',
            examples: ['pt-BR'],
          })
          .exactOptional(),
        CurrencyCode: z
          .string()
          .meta({ description: 'Currency Code in ISO 4217 standard.', examples: ['BRL'] })
          .exactOptional(),
        CurrencyDecimalDigits: z
          .int()
          .meta({ description: 'Quantity of Currency Decimal Digits.', examples: [1] })
          .exactOptional(),
        CurrencyFormatInfo: z
          .object({
            CurrencyDecimalDigits: z
              .int()
              .meta({ description: 'Quantity of Currency Decimal Digits.', examples: [1] })
              .exactOptional(),
            CurrencyDecimalSeparator: z
              .string()
              .meta({
                description: 'Defines which Currency Decimal Separator will be applied.',
                examples: [','],
              })
              .exactOptional(),
            CurrencyGroupSeparator: z
              .string()
              .meta({
                description: 'Defines which Currency Group Separator will be applied.',
                examples: ['.'],
              })
              .exactOptional(),
            CurrencyGroupSize: z
              .int()
              .meta({ description: 'Define how many characters will be grouped.', examples: [3] })
              .exactOptional(),
            StartsWithCurrencySymbol: z
              .boolean()
              .meta({
                description:
                  'Defines if all prices will be initiated with Currency Symbol (`true`) or not (`false`).',
                examples: [true],
              })
              .exactOptional(),
          })
          .meta({ description: 'Object with currency format.' })
          .exactOptional(),
        CurrencyLocale: z
          .int()
          .meta({ description: 'Currency Locale Code in LCID standard.', examples: [1046] })
          .exactOptional(),
        CurrencySymbol: z
          .string()
          .meta({ description: 'Currency symbol.', examples: ['R$'] })
          .exactOptional(),
        Id: z
          .int()
          .meta({ description: 'Sales Channel unique identifier.', examples: [1] })
          .exactOptional(),
        IsActive: z
          .boolean()
          .meta({
            description: 'Defines if the Sales Channel is active (`true`) or not (`false`).',
          })
          .exactOptional(),
        Name: z
          .string()
          .meta({ description: 'Sales Channel name.', examples: ['Loja Principal'] })
          .exactOptional(),
        Origin: z
          .string()
          .nullable()
          .meta({ description: 'Origin of products in the Sales Channel.', examples: [null] })
          .exactOptional(),
        Position: z
          .int()
          .nullable()
          .meta({ description: 'Defines the position on index.', examples: [1] })
          .exactOptional(),
        ProductClusterId: z
          .int()
          .nullable()
          .meta({
            description: 'Product Cluster ID, if the Sales Channel has releated Product Cluster.',
            examples: [null],
          })
          .exactOptional(),
        TimeZone: z
          .string()
          .meta({ description: 'Name of Time Zone.', examples: ['E. South America Standard Time'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogSystemPubSkuStockkeepingunitidsbyrefids: t.procedure
    .input(
      z
        .array(z.string().meta({ description: 'SKU Reference ID.', examples: ['799'] }))
        .meta({
          description:
            "Array with SKU reference IDs from which you need to retrieve the related SKU IDs. Don't repeat values in the array, or the API will return an error 500.",
        }),
    )
    .output(
      z
        .record(z.string(), z.string().meta({ description: 'Reference ID.' }))
        .meta({
          description:
            'Object composed by a list of SKU IDs related to each Reference ID list searched. Structure: "{RefId}": "{SkuId}".',
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPubSpecificationFieldListByCategoryIdCategoryId: t.procedure
    .input(z.object({ categoryId: z.int().meta({ examples: [1] }) }))
    .output(CategorySpecificationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPubSpecificationFieldListTreeByCategoryIdCategoryId: t.procedure
    .input(z.object({ categoryId: z.int().meta({ examples: [1] }) }))
    .output(CategorySpecificationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPubSpecificationFieldGetFieldId: t.procedure
    .input(z.object({ fieldId: z.int().meta({ examples: [88] }) }))
    .output(
      z.object({
        DefaultValue: z
          .string()
          .nullable()
          .meta({ description: 'Specification default value.' })
          .exactOptional(),
        Description: z.string().nullable().meta({ deprecated: true }).exactOptional(),
        FieldGroupId: z
          .int()
          .meta({
            description: 'ID of the group of specifications that contains the new specification.',
          })
          .exactOptional(),
        FieldGroupName: z
          .string()
          .meta({ description: 'Specification Field Group Name.' })
          .exactOptional(),
        FieldId: z.int().meta({ description: 'Specification field ID.' }).exactOptional(),
        FieldTypeId: z
          .int()
          .meta({
            description:
              'Field Type ID can be `1 - Text`, `2 - Multi-Line Text`, `4 - Number`, `5 - Combo`, `6 - Radio`, `7 - Checkbox`, `8 - Indexed Text`, `9 - Indexed Multi-Line Text`.',
          })
          .exactOptional(),
        FieldTypeName: z
          .string()
          .meta({
            description:
              'Field Type name, which can be `Text`, `Multi-Line Text`, `Number`, `Combo`, `Radio`, `Checkbox`, `Indexed Text` or `Indexed Multi-Line Text`.',
          })
          .exactOptional(),
        FieldValueId: z
          .int()
          .nullable()
          .meta({ description: 'Specification value ID.' })
          .exactOptional(),
        IsActive: z
          .boolean()
          .meta({ description: 'Enable (`true`) or disable (`false`) specification.' })
          .exactOptional(),
        IsFilter: z
          .boolean()
          .meta({
            description:
              'Store Framework - Deprecated.\r\nLegacy CMS Portal - To allow the specification to be used as a facet (filter) on the search navigation bar.\r\n',
          })
          .exactOptional(),
        IsOnProductDetails: z
          .boolean()
          .meta({
            description:
              'Store Framework - Deprecated.\r\nLegacy CMS Portal -If specification is visible on the product page.\r\n',
          })
          .exactOptional(),
        IsRequired: z
          .boolean()
          .meta({
            description: 'Makes the specification mandatory (`true`) or optional (`false`).',
          })
          .exactOptional(),
        IsSideMenuLinkActive: z
          .boolean()
          .meta({
            description:
              'Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification field clickable in the search navigation bar.\r\n',
          })
          .exactOptional(),
        IsStockKeepingUnit: z
          .boolean()
          .meta({
            description:
              'If `true`, it will be added as a SKU specification. If `false`, it will be added as a product specification field.',
          })
          .exactOptional(),
        IsTopMenuLinkActive: z
          .boolean()
          .meta({
            description:
              "Store Framework - Deprecated.\r\nLegacy CMS Portal - To make the specification visible in the store's upper menu.\r\n",
          })
          .exactOptional(),
        IsWizard: z.boolean().nullable().meta({ deprecated: true }).exactOptional(),
        Name: z.string().meta({ description: 'Specification field name.' }).exactOptional(),
        Position: z
          .int()
          .meta({
            description:
              'Store Framework - Deprecated.\r\nLegacy CMS Portal - This position number is used in ordering the specifications both in the navigation menu and in the specification listing on the product page.\r\n',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPubSpecificationFieldvalueFieldId: t.procedure
    .input(z.object({ fieldId: z.int().meta({ examples: [34] }) }))
    .output(z.array(GetSpecFieldValueSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPubSpecificationGroupGetGroupId: t.procedure
    .input(z.object({ groupId: z.string().meta({ examples: ['6'] }) }))
    .output(SpecificationsGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPvtBrandList: t.procedure
    .output(
      z
        .array(BrandGetSchema)
        .meta({ description: 'An array with all brands registered in the store.' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPvtBrandPagedlist: t.procedure
    .input(
      z.object({
        pageSize: z.int().meta({ examples: [5] }),
        page: z.int().meta({ examples: [1] }),
      }),
    )
    .output(
      z.object({
        items: z
          .array(BrandGetSchema)
          .meta({ description: "Array of objects with information of the store's brands." }),
        paging: z
          .object({
            page: z.int().meta({ description: 'Page number of the brand list.', examples: [1] }),
            pages: z.int().meta({ description: 'Total number of pages.', examples: [2] }),
            perPage: z.int().meta({ description: 'Quantity of brands per page.', examples: [3] }),
            total: z.int().meta({ description: 'Total of brands in the store.', examples: [6] }),
          })
          .meta({
            description: 'Object with pagination information.',
            examples: [{ page: 1, pages: 2, perPage: 3, total: 6 }],
          }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPvtBrandBrandId: t.procedure
    .input(z.object({ brandId: z.string().meta({ examples: ['123'] }) }))
    .output(BrandGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPvtCollectionSearch: t.procedure
    .input(
      z.object({
        page: z.int().meta({ examples: [2] }),
        pageSize: z.int().meta({ examples: [15] }),
        orderByAsc: z.boolean().meta({ examples: [true] }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPvtCollectionSearchSearchTerms: t.procedure
    .input(
      z.object({
        searchTerms: z.string().meta({ examples: ['costume'] }),
        page: z
          .int()
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .int()
          .meta({ examples: [15] })
          .exactOptional(),
        orderByAsc: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPvtCommercialconditionList: t.procedure
    .output(
      z
        .array(
          z
            .object({
              Id: z
                .int()
                .meta({ description: 'Commercial condition ID.', examples: [1] })
                .exactOptional(),
              IsDefault: z
                .boolean()
                .meta({
                  description:
                    'Defines if the commercial condition is default (`true`) or not (`false`).',
                  examples: [true],
                })
                .exactOptional(),
              Name: z
                .string()
                .meta({ description: 'Commercial condition name.', examples: ['Padrão'] })
                .exactOptional(),
            })
            .meta({
              description: 'Object with information of the commercial condition.',
              examples: [{ Id: 1, IsDefault: true, Name: 'Padrão' }],
            }),
        )
        .meta({
          examples: [
            [
              { Id: 1, IsDefault: true, Name: 'Padrão' },
              { Id: 2, IsDefault: false, Name: 'Secundária' },
              { Id: 3, IsDefault: false, Name: 'Parcelamento 18x' },
            ],
          ],
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPvtCommercialconditionCommercialConditionId: t.procedure
    .input(z.object({ commercialConditionId: z.int().meta({ examples: [1] }) }))
    .output(
      z
        .object({
          Id: z
            .int()
            .meta({ description: 'Commercial condition ID.', examples: [1] })
            .exactOptional(),
          IsDefault: z
            .boolean()
            .meta({
              description: 'If the commercial condition is default (`true`) or not (`false`).',
              examples: [true],
            })
            .exactOptional(),
          Name: z
            .string()
            .meta({ description: 'Commercial condition name.', examples: ['Padrão'] })
            .exactOptional(),
        })
        .meta({
          description: 'Object with information of the commercial condition.',
          examples: [{ Id: 1, IsDefault: true, Name: 'Padrão' }],
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPvtProductsGetIndexedInfoProductId: t.procedure
    .input(z.object({ productId: z.string().meta({ examples: ['1'] }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPvtProductsGetProductAndSkuIds: t.procedure
    .input(
      z.object({
        categoryId: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        _from: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        _to: z
          .int32()
          .meta({ examples: [10] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z
          .object({
            'Product ID': z
              .object({
                'SKU ID.': z.int().meta({ description: 'Product SKU ID.' }).exactOptional(),
              })
              .meta({ description: 'Array with SKU IDs of a certain product.' })
              .exactOptional(),
          })
          .meta({
            description:
              'Object composed by Product IDs and SKU IDs, where the parent ID is from Products and the SKU IDs are the Child IDs.',
          })
          .exactOptional(),
        range: z
          .object({
            from: z.int().meta({ description: 'Initial product ID.' }).exactOptional(),
            to: z.int().meta({ description: 'Final product ID.' }).exactOptional(),
            total: z.int().meta({ description: 'Total quantity of SKUs.' }).exactOptional(),
          })
          .meta({ description: 'Object with information about the product and SKUs list.' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPvtProductsProductgetProductId: t.procedure
    .input(z.object({ productId: z.int().meta({ examples: [1] }) }))
    .output(
      z.object({
        AdWordsRemarketingCode: z
          .string()
          .meta({
            description: 'This is a legacy field. Do not take this information into consideration.',
            deprecated: true,
          })
          .exactOptional(),
        BrandId: z
          .int()
          .meta({ description: 'Product brand ID.', examples: [2000000] })
          .exactOptional(),
        CategoryId: z
          .int()
          .meta({ description: 'Product category ID.', examples: [10] })
          .exactOptional(),
        DepartmentId: z
          .int()
          .meta({ description: 'Product department ID.', examples: [1] })
          .exactOptional(),
        Description: z
          .string()
          .meta({ description: 'Product description.', examples: ['Description'] })
          .exactOptional(),
        DescriptionShort: z
          .string()
          .meta({ description: 'Product complement name.', examples: [''] })
          .exactOptional(),
        Id: z
          .int()
          .meta({ description: 'Product ID.', examples: [1] })
          .exactOptional(),
        IsActive: z
          .boolean()
          .meta({
            description: 'If the product is active (`true`) or not (`false`) at the store.',
            examples: [true],
          })
          .exactOptional(),
        IsVisible: z
          .boolean()
          .meta({ description: 'If the Product is visible on the store.', examples: [true] })
          .exactOptional(),
        KeyWords: z
          .string()
          .meta({
            description: 'Substitutes words for the product.',
            examples: ['ração, racao, animal'],
          })
          .exactOptional(),
        LinkId: z
          .string()
          .meta({
            description: 'Product text link.',
            examples: ['racao-royal-canin-feline-urinary'],
          })
          .exactOptional(),
        ListStoreId: z
          .array(z.any())
          .meta({
            description: 'List with the Trade Policies IDs that the product is included.',
            examples: [[1, 2]],
          })
          .exactOptional(),
        LomadeeCampaignCode: z
          .string()
          .meta({
            description: 'This is a legacy field. Do not take this information into consideration.',
            deprecated: true,
          })
          .exactOptional(),
        MetaTagDescription: z
          .string()
          .meta({ description: 'Product meta tag description.', examples: ['Description'] })
          .exactOptional(),
        Name: z
          .string()
          .meta({
            description: "Product's name. Limited to 150 characters.",
            examples: ['Ração Royal Canin Feline Urinary'],
          })
          .exactOptional(),
        RefId: z
          .string()
          .meta({ description: 'Product referecial code.', examples: [''] })
          .exactOptional(),
        ReleaseDate: z
          .string()
          .meta({ description: 'Product release date.', examples: ['2020-01-06T00:00:00'] })
          .exactOptional(),
        ShowWithoutStock: z
          .boolean()
          .meta({
            description:
              'Defines if the Product will remain being shown in the store even if it’s out of stock.',
            examples: [true],
          })
          .exactOptional(),
        SupplierId: z
          .int()
          .meta({ description: 'Product supplier ID.', examples: [1] })
          .exactOptional(),
        TaxCode: z
          .string()
          .meta({ description: 'Product fiscal code.', examples: [''] })
          .exactOptional(),
        Title: z
          .string()
          .meta({
            description:
              "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
            examples: ['Ração Royal Canin Feline Urinary'],
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPvtProductsProductgetbyrefidRefId: t.procedure
    .input(z.object({ refId: z.string() }))
    .output(
      z.object({
        AdWordsRemarketingCode: z
          .string()
          .meta({
            description: 'This is a legacy field. Do not take this information into consideration.',
            deprecated: true,
          })
          .exactOptional(),
        BrandId: z.int().meta({ description: 'ID of the product Brand.' }).exactOptional(),
        CategoryId: z.int().meta({ description: 'ID of product Category.' }).exactOptional(),
        DepartmentId: z.int().meta({ description: 'ID of product department.' }).exactOptional(),
        Description: z
          .string()
          .meta({ description: 'Product Description, HTML is allowed.' })
          .exactOptional(),
        DescriptionShort: z
          .string()
          .meta({ description: 'Product Short Description.' })
          .exactOptional(),
        Id: z.int().meta({ description: 'ID of the Product.' }).exactOptional(),
        IsActive: z.boolean().meta({ description: 'If the product is Active.' }).exactOptional(),
        IsVisible: z
          .boolean()
          .meta({ description: 'If the product are visible in search and list pages.' })
          .exactOptional(),
        KeyWords: z
          .string()
          .meta({ description: 'Alternatives Keywords to improve the product findability.' })
          .exactOptional(),
        LinkId: z.string().meta({ description: 'Category URL.' }).exactOptional(),
        ListStoreId: z
          .array(z.int().meta({ description: 'Trade policy ID.' }))
          .meta({
            description:
              'Array with the ID of all the trade policies that are related to the product.',
          })
          .exactOptional(),
        LomadeeCampaignCode: z
          .string()
          .meta({
            description: 'This is a legacy field. Do not take this information into consideration.',
            deprecated: true,
          })
          .exactOptional(),
        MetaTagDescription: z
          .string()
          .meta({ description: 'Meta Description for the Product page.' })
          .exactOptional(),
        Name: z.string().meta({ description: 'Name of the Product.' }).exactOptional(),
        RefId: z.string().meta({ description: 'Product Reference ID.' }).exactOptional(),
        ReleaseDate: z
          .string()
          .meta({
            description: 'Product Release Date, for list ordering and product cluster highlight.',
          })
          .exactOptional(),
        ShowWithoutStock: z
          .boolean()
          .meta({ description: 'If the product can be visible without stock.' })
          .exactOptional(),
        SupplierId: z.int().meta({ description: 'Product Supplier ID.' }).exactOptional(),
        TaxCode: z.string().meta({ description: 'SKU Tax Code.' }).exactOptional(),
        Title: z
          .string()
          .meta({
            description:
              "Product's Title tag. Limited to 150 characters. It is presented in the browser tab and corresponds to the title of the product page. This field is important for SEO.",
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPvtProductsProductIdSpecification: t.procedure
    .input(z.object({ productId: z.int().meta({ examples: [1] }) }))
    .output(
      z
        .array(GetorUpdateProductSpecificationSchema)
        .meta({ examples: [[{ Id: 30, Name: 'Material', Value: ['Iron', 'Plastic'] }]] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogSystemPvtProductsProductIdSpecification: t.procedure
    .input(
      z.object({
        productId: z.int().meta({ examples: [1] }),
        body: z.array(GetorUpdateProductSpecificationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPvtSaleschannelList: t.procedure
    .output(
      z.array(
        z.object({
          ConditionRule: z
            .string()
            .nullable()
            .meta({
              description: 'Defines what is the conditional rule to activate de Sales Channel.',
              examples: ['approved=true'],
            })
            .exactOptional(),
          CountryCode: z
            .string()
            .meta({ description: 'Country Code in ISO 3166-1 alfa-3 Standard.', examples: ['BRA'] })
            .exactOptional(),
          CultureInfo: z
            .string()
            .meta({
              description: 'Language Country code in LCIDstring Standard.',
              examples: ['pt-BR'],
            })
            .exactOptional(),
          CurrencyCode: z
            .string()
            .meta({ description: 'Currency Code in ISO 4217 standard.', examples: ['BRL'] })
            .exactOptional(),
          CurrencyDecimalDigits: z
            .int()
            .meta({ description: 'Quantity of Currency Decimal Digits.', examples: [1] })
            .exactOptional(),
          CurrencyFormatInfo: z
            .object({
              CurrencyDecimalDigits: z
                .int()
                .meta({ description: 'Quantity of Currency Decimal Digits.', examples: [1] })
                .exactOptional(),
              CurrencyDecimalSeparator: z
                .string()
                .meta({
                  description: 'Defines which Currency Decimal Separator will be applied.',
                  examples: [','],
                })
                .exactOptional(),
              CurrencyGroupSeparator: z
                .string()
                .meta({
                  description: 'Defines which Currency Group Separator will be applied.',
                  examples: ['.'],
                })
                .exactOptional(),
              CurrencyGroupSize: z
                .int()
                .meta({ description: 'Define how many characters will be grouped.', examples: [3] })
                .exactOptional(),
              StartsWithCurrencySymbol: z
                .boolean()
                .meta({
                  description:
                    'Defines if all prices will be initiated with Currency Symbol (`true`) or not (`false`).',
                  examples: [true],
                })
                .exactOptional(),
            })
            .meta({ description: 'Object with currency format.' })
            .exactOptional(),
          CurrencyLocale: z
            .int()
            .meta({ description: 'Currency Locale Code in LCID standard.', examples: [1046] })
            .exactOptional(),
          CurrencySymbol: z
            .string()
            .meta({ description: 'Currency symbol.', examples: ['R$'] })
            .exactOptional(),
          Id: z
            .int()
            .meta({ description: 'Sales Channel unique identifier.', examples: [1] })
            .exactOptional(),
          IsActive: z
            .boolean()
            .meta({
              description: 'Defines if the Sales Channel is active (`true`) or not (`false`).',
            })
            .exactOptional(),
          Name: z
            .string()
            .meta({ description: 'Sales Channel name.', examples: ['Loja Principal'] })
            .exactOptional(),
          Origin: z
            .string()
            .nullable()
            .meta({ description: 'Origin of products in the Sales Channel.', examples: [null] })
            .exactOptional(),
          Position: z
            .int()
            .nullable()
            .meta({ description: 'Defines the position on index.', examples: [1] })
            .exactOptional(),
          ProductClusterId: z
            .int()
            .nullable()
            .meta({
              description: 'Product Cluster ID, if the Sales Channel has releated Product Cluster.',
              examples: [null],
            })
            .exactOptional(),
          TimeZone: z
            .string()
            .meta({
              description: 'Name of Time Zone.',
              examples: ['E. South America Standard Time'],
            })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCatalogSystemPvtSeller: t.procedure
    .input(UpdateSellerRequestSchema)
    .output(
      z
        .object({
          ArchiveId: z.int().nullable().meta({ description: 'Seller archive ID.' }).exactOptional(),
          CNPJ: z.string().meta({ description: 'Company registration number.' }).exactOptional(),
          CSCIdentification: z
            .string()
            .meta({ description: 'CSC identification.' })
            .exactOptional(),
          CatalogSystemEndpoint: z
            .string()
            .meta({
              description:
                "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `http://{sellerName}.vtexcommercestable.com.br/api/catalog_system/`.",
            })
            .exactOptional(),
          CategoryCommissionPercentage: z
            .string()
            .meta({
              description:
                'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
            })
            .exactOptional(),
          DeliveryPolicy: z
            .string()
            .meta({
              description:
                'Text describing the delivery policy previously agreed between the marketplace and the seller.',
            })
            .exactOptional(),
          Description: z
            .string()
            .meta({
              description:
                'Text describing the seller with a marketing tone. You can display this text in the marketplace window display by [customizing the CMS](https://help.vtex.com/en/tutorial/list-of-controls-for-templates--tutorials_563).',
            })
            .exactOptional(),
          Email: z
            .string()
            .meta({ description: 'Email of the admin responsible for the seller.' })
            .exactOptional(),
          ExchangeReturnPolicy: z
            .string()
            .meta({
              description:
                'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
            })
            .exactOptional(),
          FreightCommissionPercentage: z
            .number()
            .meta({
              description:
                'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
            })
            .exactOptional(),
          FulfillmentEndpoint: z
            .string()
            .nullable()
            .meta({
              description:
                "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. This field applies to all sellers, regardless of their type. However, for `VTEX Stores`, you don’t need to fill it in because the system will do that automatically. You can edit this field once the seller has been successfully added.",
            })
            .exactOptional(),
          FulfillmentSellerId: z
            .int()
            .nullable()
            .meta({
              description:
                'Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be left blank.',
            })
            .exactOptional(),
          IsActive: z
            .boolean()
            .meta({ description: 'If the selle is active (`true`) or not (`false`).' })
            .exactOptional(),
          IsBetterScope: z
            .boolean()
            .meta({
              description:
                'Indicates whether it is a [comprehensive seller](https://help.vtex.com/en/tutorial/comprehensive-seller--5Qn4O2GpjUIzWTPpvLUfkI).',
            })
            .exactOptional(),
          MerchantName: z
            .string()
            .meta({
              description:
                'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [Split Payment](https://help.vtex.com/en/tutorial/split-de-pagamento--6k5JidhYRUxileNolY2VLx) article to know more.',
            })
            .exactOptional(),
          Name: z
            .string()
            .meta({
              description:
                "Name of the account in the seller's environment. You can find it on **Account settings > Account > Account Name**). Applicable only if the seller uses their own payment method.",
            })
            .exactOptional(),
          Password: z.string().nullable().meta({ description: 'Seller password.' }).exactOptional(),
          ProductCommissionPercentage: z
            .number()
            .meta({
              description:
                'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
            })
            .exactOptional(),
          SecutityPrivacyPolicy: z
            .string()
            .meta({
              description:
                'Text describing the security policy previously agreed between the marketplace and the seller.',
            })
            .exactOptional(),
          SellerId: z
            .string()
            .meta({
              description:
                "Code used to identify the seller. It is assigned by the marketplace. We recommend filling it in with the seller's account name.",
            })
            .exactOptional(),
          SellerType: z.int().meta({ description: 'Seller type.' }).exactOptional(),
          TrustPolicy: z
            .string()
            .meta({
              description:
                "Seller trust policy. The default value is `'Default'`, but if your store is a B2B marketplace and you want to share the customers'emails with the sellers you need to set this field as `'AllowEmailSharing'`.",
            })
            .exactOptional(),
          UrlLogo: z.string().nullable().meta({ description: 'Seller URL logo.' }).exactOptional(),
          UseHybridPaymentOptions: z
            .boolean()
            .meta({
              description:
                'Allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller.',
            })
            .exactOptional(),
          UserName: z.string().nullable().meta({ description: 'Seller username.' }).exactOptional(),
        })
        .meta({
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogSystemPvtSeller: t.procedure
    .input(CreateSellerRequestSchema)
    .output(
      z
        .object({
          ArchiveId: z.int().nullable().meta({ description: 'Seller archive ID.' }).exactOptional(),
          CNPJ: z.string().meta({ description: 'Company registration number.' }).exactOptional(),
          CSCIdentification: z
            .string()
            .meta({ description: 'CSC identification.' })
            .exactOptional(),
          CatalogSystemEndpoint: z
            .string()
            .meta({
              description:
                "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `http://{sellerName}.vtexcommercestable.com.br/api/catalog_system/`.",
            })
            .exactOptional(),
          CategoryCommissionPercentage: z
            .string()
            .meta({
              description:
                'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
            })
            .exactOptional(),
          DeliveryPolicy: z
            .string()
            .meta({
              description:
                'Text describing the delivery policy previously agreed between the marketplace and the seller.',
            })
            .exactOptional(),
          Description: z
            .string()
            .meta({
              description:
                'Text describing the seller with a marketing tone. You can display this text in the marketplace window display by [customizing the CMS](https://help.vtex.com/en/tutorial/list-of-controls-for-templates--tutorials_563).',
            })
            .exactOptional(),
          Email: z
            .string()
            .meta({ description: 'Email of the admin responsible for the seller. ' })
            .exactOptional(),
          ExchangeReturnPolicy: z
            .string()
            .meta({
              description:
                'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
            })
            .exactOptional(),
          FreightCommissionPercentage: z
            .number()
            .meta({
              description:
                'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
            })
            .exactOptional(),
          FulfillmentEndpoint: z
            .string()
            .nullable()
            .meta({
              description:
                "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. This field applies to all sellers, regardless of their type. However, for `VTEX Stores`, you don’t need to fill it in because the system will do that automatically. You can edit this field once the seller has been successfully added.",
            })
            .exactOptional(),
          FulfillmentSellerId: z
            .int()
            .nullable()
            .meta({
              description:
                'Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be left blank.',
            })
            .exactOptional(),
          IsActive: z
            .boolean()
            .meta({ description: 'If the selle is active (`true`) or not (`false`).' })
            .exactOptional(),
          IsBetterScope: z
            .boolean()
            .meta({
              description:
                'Indicates whether it is a [comprehensive seller](https://help.vtex.com/en/tutorial/comprehensive-seller--5Qn4O2GpjUIzWTPpvLUfkI).',
            })
            .exactOptional(),
          MerchantName: z
            .string()
            .meta({
              description:
                'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [Split Payment](https://help.vtex.com/en/tutorial/split-de-pagamento--6k5JidhYRUxileNolY2VLx) article to know more.',
            })
            .exactOptional(),
          Name: z
            .string()
            .meta({
              description:
                "Name of the account in the seller's environment. You can find it on **Account settings > Account > Account Name**). Applicable only if the seller uses their own payment method.",
            })
            .exactOptional(),
          Password: z.string().nullable().meta({ description: 'Seller password.' }).exactOptional(),
          ProductCommissionPercentage: z
            .number()
            .meta({
              description:
                'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
            })
            .exactOptional(),
          SecutityPrivacyPolicy: z
            .string()
            .meta({
              description:
                'Text describing the security policy previously agreed between the marketplace and the seller.',
            })
            .exactOptional(),
          SellerId: z
            .string()
            .meta({
              description:
                "Code used to identify the seller. It is assigned by the marketplace. We recommend filling it in with the seller's account name.",
            })
            .exactOptional(),
          SellerType: z.int().meta({ description: 'Seller type.' }).exactOptional(),
          TrustPolicy: z
            .string()
            .meta({
              description:
                "Seller trust policy. The default value is `'Default'`, but if your store is a B2B marketplace and you want to share the customers'emails with the sellers you need to set this field as `'AllowEmailSharing'`.",
            })
            .exactOptional(),
          UrlLogo: z.string().nullable().meta({ description: 'Seller URL logo.' }).exactOptional(),
          UseHybridPaymentOptions: z
            .boolean()
            .meta({
              description:
                'Allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller. ',
            })
            .exactOptional(),
          UserName: z.string().nullable().meta({ description: 'Seller username.' }).exactOptional(),
        })
        .meta({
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPvtSellerList: t.procedure
    .input(
      z.object({
        sc: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        sellerType: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        isBetterScope: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          ArchiveId: z.int().nullable().meta({ description: 'Seller archive ID.' }).exactOptional(),
          CNPJ: z.string().meta({ description: 'Company registration number.' }).exactOptional(),
          CSCIdentification: z
            .string()
            .meta({ description: 'CSC identification.' })
            .exactOptional(),
          CatalogSystemEndpoint: z
            .string()
            .meta({
              description:
                "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `http://{sellerName}.vtexcommercestable.com.br/api/catalog_system/`.",
            })
            .exactOptional(),
          CategoryCommissionPercentage: z
            .string()
            .meta({
              description:
                'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
            })
            .exactOptional(),
          DeliveryPolicy: z
            .string()
            .meta({
              description:
                'Text describing the delivery policy previously agreed between the marketplace and the seller.',
            })
            .exactOptional(),
          Description: z
            .string()
            .meta({
              description:
                'Text describing the seller with a marketing tone. You can display this text in the marketplace window display by [customizing the CMS](https://help.vtex.com/en/tutorial/list-of-controls-for-templates--tutorials_563).',
            })
            .exactOptional(),
          Email: z
            .string()
            .meta({ description: 'Email of the admin responsible for the seller.' })
            .exactOptional(),
          ExchangeReturnPolicy: z
            .string()
            .meta({
              description:
                'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
            })
            .exactOptional(),
          FreightCommissionPercentage: z
            .number()
            .meta({
              description:
                'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
            })
            .exactOptional(),
          FulfillmentEndpoint: z
            .string()
            .nullable()
            .meta({
              description:
                "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. This field applies to all sellers, regardless of their type. However, for `VTEX Stores`, you don’t need to fill it in because the system will do that automatically. You can edit this field once the seller has been successfully added.",
            })
            .exactOptional(),
          FulfillmentSellerId: z
            .int()
            .nullable()
            .meta({
              description:
                'Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be left blank.',
            })
            .exactOptional(),
          IsActive: z
            .boolean()
            .meta({ description: 'If the selle is active (`true`) or not (`false`).' })
            .exactOptional(),
          IsBetterScope: z
            .boolean()
            .meta({
              description:
                'Indicates whether it is a [comprehensive seller](https://help.vtex.com/en/tutorial/comprehensive-seller--5Qn4O2GpjUIzWTPpvLUfkI).',
            })
            .exactOptional(),
          MerchantName: z
            .string()
            .meta({
              description:
                'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [Split Payment](https://help.vtex.com/en/tutorial/split-de-pagamento--6k5JidhYRUxileNolY2VLx) article to know more.',
            })
            .exactOptional(),
          Name: z
            .string()
            .meta({
              description:
                "Name of the account in the seller's environment. You can find it on **Account settings > Account > Account Name**). Applicable only if the seller uses their own payment method.",
            })
            .exactOptional(),
          Password: z.string().nullable().meta({ description: 'Seller password.' }).exactOptional(),
          ProductCommissionPercentage: z
            .number()
            .meta({
              description:
                'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
            })
            .exactOptional(),
          SecutityPrivacyPolicy: z
            .string()
            .meta({
              description:
                'Text describing the security policy previously agreed between the marketplace and the seller.',
            })
            .exactOptional(),
          SellerId: z
            .string()
            .meta({
              description:
                "Code used to identify the seller. It is assigned by the marketplace. We recommend filling it in with the seller's account name.",
            })
            .exactOptional(),
          SellerType: z.int().meta({ description: 'Seller type.' }).exactOptional(),
          TrustPolicy: z
            .string()
            .meta({
              description:
                "Seller trust policy. The default value is `'Default'`, but if your store is a B2B marketplace and you want to share the customers'emails with the sellers you need to set this field as `'AllowEmailSharing'`.",
            })
            .exactOptional(),
          UrlLogo: z.string().nullable().meta({ description: 'Seller URL logo.' }).exactOptional(),
          UseHybridPaymentOptions: z
            .boolean()
            .meta({
              description:
                'Allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller.',
            })
            .exactOptional(),
          UserName: z.string().nullable().meta({ description: 'Seller username.' }).exactOptional(),
        })
        .meta({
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPvtSellerSellerId: t.procedure
    .input(z.object({ sellerId: z.string().meta({ examples: ['pedrostore'] }) }))
    .output(
      z
        .object({
          ArchiveId: z.int().nullable().meta({ description: 'Seller archive ID.' }).exactOptional(),
          CNPJ: z.string().meta({ description: 'Company registration number.' }).exactOptional(),
          CSCIdentification: z
            .string()
            .meta({ description: 'CSC identification.' })
            .exactOptional(),
          CatalogSystemEndpoint: z
            .string()
            .meta({
              description:
                "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `http://{sellerName}.vtexcommercestable.com.br/api/catalog_system/`.",
            })
            .exactOptional(),
          CategoryCommissionPercentage: z
            .string()
            .meta({
              description:
                'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
            })
            .exactOptional(),
          DeliveryPolicy: z
            .string()
            .meta({
              description:
                'Text describing the delivery policy previously agreed between the marketplace and the seller.',
            })
            .exactOptional(),
          Description: z
            .string()
            .meta({
              description:
                'Text describing the seller with a marketing tone. You can display this text in the marketplace window display by [customizing the CMS](https://help.vtex.com/en/tutorial/list-of-controls-for-templates--tutorials_563).',
            })
            .exactOptional(),
          Email: z
            .string()
            .meta({ description: 'Email of the admin responsible for the seller.' })
            .exactOptional(),
          ExchangeReturnPolicy: z
            .string()
            .meta({
              description:
                'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
            })
            .exactOptional(),
          FreightCommissionPercentage: z
            .number()
            .meta({
              description:
                'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
            })
            .exactOptional(),
          FulfillmentEndpoint: z
            .string()
            .nullable()
            .meta({
              description:
                "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. This field applies to all sellers, regardless of their type. However, for `VTEX Stores`, you don’t need to fill it in because the system will do that automatically. You can edit this field once the seller has been successfully added.",
            })
            .exactOptional(),
          FulfillmentSellerId: z
            .int()
            .nullable()
            .meta({
              description:
                'Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be left blank.',
            })
            .exactOptional(),
          IsActive: z
            .boolean()
            .meta({ description: 'If the selle is active (`true`) or not (`false`).' })
            .exactOptional(),
          IsBetterScope: z
            .boolean()
            .meta({
              description:
                'Indicates whether it is a [comprehensive seller](https://help.vtex.com/en/tutorial/comprehensive-seller--5Qn4O2GpjUIzWTPpvLUfkI).',
            })
            .exactOptional(),
          MerchantName: z
            .string()
            .meta({
              description:
                'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [Split Payment](https://help.vtex.com/en/tutorial/split-de-pagamento--6k5JidhYRUxileNolY2VLx) article to know more.',
            })
            .exactOptional(),
          Name: z
            .string()
            .meta({
              description:
                "Name of the account in the seller's environment. You can find it on **Account settings > Account > Account Name**). Applicable only if the seller uses their own payment method.",
            })
            .exactOptional(),
          Password: z.string().nullable().meta({ description: 'Seller password.' }).exactOptional(),
          ProductCommissionPercentage: z
            .number()
            .meta({
              description:
                'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
            })
            .exactOptional(),
          SecutityPrivacyPolicy: z
            .string()
            .meta({
              description:
                'Text describing the security policy previously agreed between the marketplace and the seller.',
            })
            .exactOptional(),
          SellerId: z
            .string()
            .meta({
              description:
                "Code used to identify the seller. It is assigned by the marketplace. We recommend filling it in with the seller's account name.",
            })
            .exactOptional(),
          SellerType: z.int().meta({ description: 'Seller type.' }).exactOptional(),
          TrustPolicy: z
            .string()
            .meta({
              description:
                "Seller trust policy. The default value is `'Default'`, but if your store is a B2B marketplace and you want to share the customers'emails with the sellers you need to set this field as `'AllowEmailSharing'`.",
            })
            .exactOptional(),
          UrlLogo: z.string().meta({ description: 'Seller URL logo.' }).exactOptional(),
          UseHybridPaymentOptions: z
            .boolean()
            .meta({
              description:
                'Allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller. ',
            })
            .exactOptional(),
          UserName: z.string().nullable().meta({ description: 'Seller username.' }).exactOptional(),
        })
        .meta({
          description: 'Object with information of all sellers in the store.',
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPvtSellersSellerId: t.procedure
    .input(z.object({ sellerId: z.string().meta({ examples: ['pedrostore'] }) }))
    .output(
      z
        .object({
          ArchiveId: z.int().nullable().meta({ description: 'Seller archive ID.' }).exactOptional(),
          CNPJ: z.string().meta({ description: 'Company registration number.' }).exactOptional(),
          CSCIdentification: z
            .string()
            .meta({ description: 'CSC identification.' })
            .exactOptional(),
          CatalogSystemEndpoint: z
            .string()
            .meta({
              description:
                "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `http://{sellerName}.vtexcommercestable.com.br/api/catalog_system/`.",
            })
            .exactOptional(),
          CategoryCommissionPercentage: z
            .string()
            .meta({
              description:
                'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
            })
            .exactOptional(),
          DeliveryPolicy: z
            .string()
            .meta({
              description:
                'Text describing the delivery policy previously agreed between the marketplace and the seller.',
            })
            .exactOptional(),
          Description: z
            .string()
            .meta({
              description:
                'Text describing the seller with a marketing tone. You can display this text in the marketplace window display by [customizing the CMS](https://help.vtex.com/en/tutorial/list-of-controls-for-templates--tutorials_563).',
            })
            .exactOptional(),
          Email: z
            .string()
            .nullable()
            .meta({ description: 'Email of the admin responsible for the seller. ' })
            .exactOptional(),
          ExchangeReturnPolicy: z
            .string()
            .meta({
              description:
                'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
            })
            .exactOptional(),
          FreightCommissionPercentage: z
            .number()
            .meta({
              description:
                'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
            })
            .exactOptional(),
          FulfillmentEndpoint: z
            .string()
            .nullable()
            .meta({
              description:
                "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. This field applies to all sellers, regardless of their type. However, for `VTEX Stores`, you don’t need to fill it in because the system will do that automatically. You can edit this field once the seller has been successfully added.",
            })
            .exactOptional(),
          FulfillmentSellerId: z
            .int()
            .nullable()
            .meta({
              description:
                'Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be left blank.',
            })
            .exactOptional(),
          IsActive: z
            .boolean()
            .meta({ description: 'If the selle is active (`true`) or not (`false`).' })
            .exactOptional(),
          IsBetterScope: z
            .boolean()
            .meta({
              description:
                'Indicates whether it is a [comprehensive seller](https://help.vtex.com/en/tutorial/comprehensive-seller--5Qn4O2GpjUIzWTPpvLUfkI).',
            })
            .exactOptional(),
          MerchantName: z
            .string()
            .meta({
              description:
                'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [Split Payment](https://help.vtex.com/en/tutorial/split-de-pagamento--6k5JidhYRUxileNolY2VLx) article to know more.',
            })
            .exactOptional(),
          Name: z
            .string()
            .nullable()
            .meta({
              description:
                "Name of the account in the seller's environment. You can find it on **Account settings > Account > Account Name**). Applicable only if the seller uses their own payment method.",
            })
            .exactOptional(),
          Password: z.string().nullable().meta({ description: 'Seller password.' }).exactOptional(),
          ProductCommissionPercentage: z
            .number()
            .meta({
              description:
                'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
            })
            .exactOptional(),
          SecutityPrivacyPolicy: z
            .string()
            .meta({
              description:
                'Text describing the security policy previously agreed between the marketplace and the seller.',
            })
            .exactOptional(),
          SellerId: z
            .string()
            .meta({
              description:
                "Code used to identify the seller. It is assigned by the marketplace. We recommend filling it in with the seller's account name.",
            })
            .exactOptional(),
          SellerType: z.int().meta({ description: 'Seller type.' }).exactOptional(),
          TrustPolicy: z
            .string()
            .meta({
              description:
                "Seller trust policy. The default value is `'Default'`, but if your store is a B2B marketplace and you want to share the customers'emails with the sellers you need to set this field as `'AllowEmailSharing'`.",
            })
            .exactOptional(),
          UrlLogo: z.string().meta({ description: 'Seller URL logo.' }).exactOptional(),
          UseHybridPaymentOptions: z
            .boolean()
            .meta({
              description:
                'Allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller. ',
            })
            .exactOptional(),
          UserName: z.string().nullable().meta({ description: 'Seller username.' }).exactOptional(),
        })
        .meta({
          description: 'Object with information of all sellers in the store.',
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogSystemPvtSkuAssociateattachments: t.procedure
    .input(
      z.object({
        AttachmentNames: z
          .array(
            z
              .string()
              .meta({ description: 'Attachment Name.', examples: ['T-Shirt Customization'] }),
          )
          .meta({
            description:
              'Array with all the names of the attachments that you need to associate to the SKU.',
          }),
        SkuId: z.int().meta({ description: 'Unique identifier of the SKU.', examples: [1] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPvtSkuComplementsParentSkuIdType: t.procedure
    .input(
      z.object({
        parentSkuId: z.int().meta({ examples: [1] }),
        type: z.int().meta({ examples: [1] }),
      }),
    )
    .output(
      z
        .object({
          ComplementSkuIds: z
            .array(z.int().meta({ description: 'SKU Complement ID.', examples: [7] }))
            .meta({ description: 'Array with SKU complements IDs.', examples: [[7]] }),
          ParentSkuId: z
            .int()
            .meta({
              description: 'ID of the Parent SKU, where the Complement is inserted.',
              examples: [1],
            }),
          Type: z
            .string()
            .meta({
              description:
                'Complement Type ID. This represents the type of the complement. The possible values are: `1` for Accessory; `2` for Suggestion; `3` for Similar Product; `5` for Show Together.',
              examples: ['1'],
            }),
        })
        .meta({ examples: [{ ComplementSkuIds: [7], ParentSkuId: 1, Type: '1' }] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPvtSkuStockkeepingunitByProductIdProductId: t.procedure
    .input(z.object({ productId: z.int().meta({ examples: [1] }) }))
    .output(
      z
        .array(SkulistbyProductIdSchema)
        .meta({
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPvtSkuStockkeepingunitbyalternateIdAlternateId: t.procedure
    .input(z.object({ alternateId: z.int().meta({ examples: [10] }) }))
    .output(GetSKUAltIDSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPvtSkuStockkeepingunitbyeanEan: t.procedure
    .input(z.object({ ean: z.string() }))
    .output(GetSKUAltIDSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPvtSkuStockkeepingunitbyidSkuId: t.procedure
    .input(
      z.object({
        skuId: z.int().meta({ examples: [2001773] }),
        sc: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .output(GetSKUandContextSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPvtSkuStockkeepingunitidbyrefidRefId: t.procedure
    .input(z.object({ refId: z.string().meta({ examples: ['0001'] }) }))
    .output(z.string().meta({ description: 'SKU ID.', examples: ['1'] }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPvtSkuStockkeepingunitids: t.procedure
    .input(
      z.object({
        page: z.int().meta({ examples: [1] }),
        pagesize: z.int().meta({ examples: [25] }),
      }),
    )
    .output(
      z
        .array(z.int32().meta({ description: 'SKU ID.', examples: [1] }))
        .meta({
          description: 'Array composed by SKU IDs, in the search context.',
          examples: [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]],
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPvtSkuStockkeepingunitidsbysaleschannel: t.procedure
    .input(
      z.object({
        sc: z.int().meta({ examples: [1] }),
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        pageSize: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        onlyAssigned: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .array(z.int().meta({ examples: [1] }))
        .meta({ description: 'List of SKU IDs of the Trade Policy.' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogSystemPvtSkusellerChangenotificationSellerIdSellerSkuId: t.procedure
    .input(
      z.object({
        sellerId: z.string().meta({ examples: ['101'] }),
        sellerSkuId: z.string().meta({ examples: ['1'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogSystemPvtSkusellerChangenotificationSkuId: t.procedure
    .input(z.object({ skuId: z.string().meta({ examples: ['10'] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogSystemPvtSkusellerRemoveSellerIdSellerSkuId: t.procedure
    .input(
      z.object({
        sellerId: z.string().meta({ examples: ['101'] }),
        sellerSkuId: z.string().meta({ examples: ['1'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPvtSkusellerSellerIdSellerSkuId: t.procedure
    .input(
      z.object({
        sellerId: z.string().meta({ examples: ['101'] }),
        sellerSkuId: z.string().meta({ examples: ['1'] }),
      }),
    )
    .output(
      z
        .object({
          IsActive: z.boolean().meta({ description: 'Defines if the SKU binding is active.' }),
          IsPersisted: z.boolean().meta({ description: 'Defines if the seller is persisted.' }),
          IsRemoved: z.boolean().meta({ description: 'Defines if the seller is removed.' }),
          RequestedUpdateDate: z
            .string()
            .nullable()
            .meta({
              description:
                'Date when an SKU binding update was requested for the last time, in UTC format.',
            }),
          SellerId: z
            .string()
            .meta({
              description:
                'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
            }),
          SellerStockKeepingUnitId: z.string().meta({ description: 'SKU seller ID.' }),
          SkuSellerId: z.int32().meta({ description: "SKU ID in the seller's store." }),
          StockKeepingUnitId: z.int32().meta({ description: 'SKU ID in the VTEX marketplace.' }),
          UpdateDate: z
            .string()
            .meta({
              description:
                'Date when the SKU binding was updated for the last time, in UTC format.',
            }),
        })
        .meta({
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCatalogSystemPvtSpecificationField: t.procedure
    .input(SpecificationsInsertFieldUpdateRequestSchema)
    .output(z.int().meta({ description: 'Specification field ID.' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogSystemPvtSpecificationField: t.procedure
    .input(SpecificationsInsertFieldRequestSchema)
    .output(z.int().meta({ description: 'Specification field ID.' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCatalogSystemPvtSpecificationFieldValue: t.procedure
    .input(SpecificationsUpdateFieldValueRequestSchema)
    .output(z.string().meta({ description: 'Status of the request.' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCatalogSystemPvtSpecificationFieldValue: t.procedure
    .input(SpecificationsInsertFieldValueRequestSchema)
    .output(
      z.object({
        FieldId: z.int().meta({ description: 'Specification Field ID.' }).exactOptional(),
        FieldValueId: z
          .int32()
          .meta({ description: 'Specification Field Value ID.' })
          .exactOptional(),
        IsActive: z
          .boolean()
          .meta({
            description:
              'Defines if the Specification Field Value is active (`true`) or inactive (`false`).',
          })
          .exactOptional(),
        Name: z.string().meta({ description: 'Specification Field Value Name.' }).exactOptional(),
        Position: z
          .int32()
          .meta({ description: 'Specification Field Value Position.' })
          .exactOptional(),
        Text: z
          .string()
          .meta({ description: 'Specification Field Value Description.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPvtSpecificationFieldValueFieldValueId: t.procedure
    .input(z.object({ fieldValueId: z.string().meta({ examples: ['143'] }) }))
    .output(
      z.object({
        FieldId: z.int().meta({ description: 'Specification Field ID.' }).exactOptional(),
        FieldValueId: z
          .int32()
          .meta({ description: 'Specification Field Value ID.' })
          .exactOptional(),
        IsActive: z
          .boolean()
          .meta({
            description:
              'Defines if the Specification Field Value is active (`true`) or inactive (`false`).',
          })
          .exactOptional(),
        Name: z.string().meta({ description: 'Specification Field Value Name.' }).exactOptional(),
        Position: z
          .int32()
          .meta({ description: 'Specification Field Value Position.' })
          .exactOptional(),
        Text: z
          .string()
          .meta({ description: 'Specification Field Value Description.' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCatalogSystemPvtSpecificationGroupbycategoryCategoryId: t.procedure
    .input(z.object({ categoryId: z.string().meta({ examples: ['1'] }) }))
    .output(z.array(SpecificationsGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
