import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AccountableSchema,
  AddressSchema,
  AvailableSalesChannelSchema,
  BulkUpsertSellerCommissionsRequestSchema,
  GroupsSchema,
  UpsertMappingRequestSchema,
} from '../components'

const t = initTRPC.create()

export const sellerRegisterRouter = t.router({
  getSellerRegisterPvtSellerLeads: t.procedure
    .input(
      z.object({
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
        offset: z.int32().default(0),
        limit: z.int32().default(15),
        isConnected: z.string().default(''),
        search: z.string().default('user email'),
        status: z.string().default('invited'),
        orderBy: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSellerRegisterPvtSellerLeads: t.procedure
    .input(
      z.object({
        accountName: z.string().default('apiexample'),
        environment: z.string().default('vtexcommercestable'),
        accountId: z
          .string()
          .default('5fb38ace-d95e-45ad-970d-ee97cce9fbcd')
          .meta({ description: "Marketplace's account ID" }),
        accountable: AccountableSchema,
        address: AddressSchema,
        document: z
          .string()
          .default('12345671000')
          .meta({ description: "Company's legal document code." }),
        email: z.string().default('email@email.com'),
        hasAcceptedLegalTerms: z
          .boolean()
          .default(true)
          .meta({
            description:
              "Indicates if the seller has accepted the platform's legal terms and conditions.",
          }),
        salesChannel: z
          .string()
          .default('1')
          .meta({
            description:
              'Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) associated to the seller account created.',
          }),
        sellerAccountName: z
          .string()
          .default('seller123')
          .meta({
            description: "Name of the seller's account, part of the url of their VTEX Admin.",
          }),
        sellerEmail: z
          .string()
          .default('selleremail@email.com')
          .meta({ description: "Seller's contact email;" }),
        sellerName: z
          .string()
          .default('Seller Name')
          .meta({ description: "Seller's store's name." }),
        sellerType: z
          .int32()
          .default(1)
          .meta({
            description:
              'Type of seller, including: \n\n`1`: regular seller \n\n`2`: whitelabel seller',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSellerRegisterPvtSellerLeadsSellerLeadId: t.procedure
    .input(
      z.object({
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
        sellerLeadId: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSellerRegisterPvtSellerLeadsSellerLeadId: t.procedure
    .input(
      z.object({
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
        sellerLeadId: z.string(),
        accountId: z
          .string()
          .default('5fb38ace-d95e-45ad-970d-ee97cce9fbcd')
          .meta({ description: "Marketplace's account ID" }),
        accountable: AccountableSchema,
        address: AddressSchema,
        document: z
          .string()
          .default('12345671000')
          .meta({ description: "Company's legal document code." }),
        email: z
          .string()
          .default('seller@email.com')
          .meta({ description: 'email of the admin responsible for the seller.' }),
        hasAcceptedLegalTerms: z
          .boolean()
          .default(true)
          .meta({
            description:
              "Indicates if the seller has accepted the platform's legal terms and conditions.",
          }),
        salesChannel: z
          .string()
          .default('1')
          .meta({
            description:
              'Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) associated to the seller account created.',
          }),
        sellerAccountName: z
          .string()
          .default('seller123')
          .meta({
            description: "Name of the seller's account, part of the url of their VTEX Admin.",
          }),
        sellerEmail: z
          .string()
          .default('selleremail@email.com')
          .meta({ description: "Seller's contact email." }),
        sellerName: z
          .string()
          .default('Seller Name')
          .meta({ description: "Seller's store's name." }),
        sellerType: z
          .int32()
          .default(1)
          .meta({
            description:
              'Type of seller, including: \n\n`1`: regular seller \n\n`2`: whitelabel seller',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSellerRegisterPvtSellerLeadsSellerLeadId: t.procedure
    .input(
      z.object({
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
        sellerLeadId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSellerRegisterPvtSellerLeadsSellerLeadIdSeller: t.procedure
    .input(
      z.object({
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
        isActive: z.boolean().default(false),
        sellerLeadId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSellerRegisterPvtSellerLeadsSellerLeadIdStatus: t.procedure
    .input(
      z.object({
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
        sellerLeadId: z.string(),
        status: z
          .string()
          .default('accepted')
          .meta({
            description: "Seller Lead's status. Includes `accepted`, `connected` or `invited`.",
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSellerRegisterPvtSellers: t.procedure
    .input(
      z.object({
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
        from: z.number().default(0).exactOptional(),
        to: z.number().default(100).exactOptional(),
        keyword: z.string().default('keyword').exactOptional(),
        integration: z.string().default('vtex-seller').exactOptional(),
        'group ': z.string().default('Group').exactOptional(),
        isActive: z.boolean().default(false).exactOptional(),
        isBetterScope: z.boolean().default(false).exactOptional(),
        isVtex: z.boolean().default(false).exactOptional(),
        sc: z.string().default('1').exactOptional(),
        sellerType: z.int().default(1).exactOptional(),
        sort: z.string().default('id:asc').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSellerRegisterPvtSellers: t.procedure
    .input(
      z.object({
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
        CSCIdentification: z
          .string()
          .default('cscidentification 123')
          .meta({ description: 'SKU Seller Identification' }),
        account: z.string().default('partner01').meta({ description: "Seller's account name" }),
        allowHybridPayments: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Flag that allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller.',
          }),
        availableSalesChannels: z
          .array(AvailableSalesChannelSchema)
          .default([])
          .meta({
            description:
              'Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) available.',
          }),
        catalogSystemEndpoint: z
          .string()
          .default('https://pedrostore.vtexcommercestable.com.br/api/catalog_system/')
          .meta({
            description:
              "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `https://{sellerName}.vtexcommercestable.com.br/api/catalog_system/.`",
          }),
        channel: z.string().default('channel name').meta({ description: "Channel's name." }),
        deliveryPolicy: z
          .string()
          .default('Describe delivery policy')
          .meta({
            description:
              'Text describing the delivery policy previously agreed between the marketplace and the seller.',
          }),
        description: z
          .string()
          .default('Seller A, from the B industry.')
          .meta({ description: 'String describing the seller' }),
        email: z
          .string()
          .default('seller@email.com')
          .meta({ description: 'email of the admin responsible for the seller.' }),
        exchangeReturnPolicy: z
          .string()
          .default('Describe exchange and returns policy')
          .meta({
            description:
              'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
          }),
        fulfillmentEndpoint: z
          .string()
          .default(
            'http://{SellerName}.vtexcommercestable.com.br/api/fulfillment?&sc={TradePolicyID}',
          )
          .meta({
            description:
              "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. \n\nFor **external sellers**, please include the URL of the seller's endpoint. External sellers have different endpoint standards. The seller must inform this endpoint to the marketplace so that the marketplace can complete the configuration process. \n\nFor **VTEX Stores**, the field format will be as follows: `https://{SellerName}.vtexcommercestable.com.br/api/fulfillment?&sc={TradePolicyID}`. \n\nThe value `SellerName` corresponds to the store name if the seller is a VTEX store. \n\nThe value `TradePolicyID` corresponds to the [trade policy](https://help.vtex.com/en/tutorial/how-trade-policies-work--6Xef8PZiFm40kg2STrMkMV#master-data) created by the seller in their own VTEX environment. The seller must inform this ID to the marketplace so that the marketplace can complete the configuration process. \n\nThe value `AffiliateID` corresponds to the 3-digit affiliate identification code created by the seller. The seller must inform this ID to the marketplace so that the marketplace can complete the configuration process. \n\nTo configure the [Multilevel Omnichannel Inventory](https://developers.vtex.com/vtex-rest-api/docs/multilevel-omnichannel-inventory) feature, fill in this field with the checkout endpoint following this example: `https://{{sellerAccount}}.vtexcommercestable.com.br/api/checkout?affiliateid={{affiliateId}}&sc={{salesChannel`",
          }),
        fulfillmentSellerId: z
          .string()
          .default('seller1')
          .meta({
            description:
              ' Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be nulled.',
          }),
        groups: z
          .array(GroupsSchema)
          .meta({
            description:
              'Array of groups attached to the seller. Groups are defined by key-words that group sellers into categories defined by the marketplace when adding a new seller through the [Configure Seller Account](https://developers.vtex.com/vtex-rest-api/reference/sellers#putupsertseller) endpoint. It is possible to filter sellers by group in the Seller Management page in your VTEX Admin. Know more about groups through our [Seller Management](https://help.vtex.com/en/tutorial/gerenciamento-de-sellers-beta--6eEiOISwxuAWJ8w6MtK7iv#groups) documentation.',
          })
          .exactOptional(),
        id: z
          .string()
          .default('seller123')
          .meta({
            description:
              "Seller ID assigned by the marketplace. We recommend filling it in with the seller's account name.",
          }),
        isActive: z
          .boolean()
          .default(true)
          .meta({ description: 'Whether the seller is active on the marketplace or not.' }),
        isBetterScope: z
          .boolean()
          .default(true)
          .meta({
            description:
              'Flag used by the VTEX Checkout to simmulate shopping carts, products and shipping only in sellers with the boolean set as `true`, avoiding performance issues.',
          }),
        isVtex: z
          .boolean()
          .default(true)
          .meta({
            description: 'Flag determining whether the seller configured is a VTEX store or not.',
          }),
        name: z
          .string()
          .default('Seller Name')
          .meta({
            description: "Name of the seller's store, configured in the seller's environment.",
          }),
        password: z
          .string()
          .nullable()
          .default('integrationHubPassword')
          .meta({
            description:
              'User password, if you are using a hub to integrate with the external seller.',
          }),
        salesChannel: z
          .string()
          .default('1')
          .meta({
            description:
              "Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/how-trade-policies-work--6Xef8PZiFm40kg2STrMkMV)) associated to the seller account created. If no value is specified, the system will automatically use the sales channel configured in the seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187) ID.",
          }),
        score: z.number().default(0).meta({ description: 'Score attributed to this seller.' }),
        securityPrivacyPolicy: z
          .string()
          .nullable()
          .default('Describe privacy and security policy')
          .meta({
            description:
              ' Text describing the security policy previously agreed between the marketplace and the seller.',
          }),
        sellerCommissionConfiguration: z.object({}),
        sellerType: z
          .int32()
          .default(1)
          .meta({
            description:
              'Type of seller, including: \n\n`1`: regular seller \n\n`2`: whitelabel seller',
          }),
        taxCode: z
          .string()
          .default('34444')
          .meta({
            description:
              'This code is the Identity Number for the legal entity and is linked to information in its base country.',
          }),
        trustPolicy: z
          .string()
          .default('AllowEmailSharing')
          .meta({
            description:
              " the marketplace must first allow VTEX to share clients’ email addresses with the seller. To do so, it is necessary to set 'AllowEmailSharing' as the value for the TrustPolicy field",
          }),
        user: z
          .string()
          .nullable()
          .default('integrationHubUserName')
          .meta({
            description: 'Username, if you are using a hub to integrate with the external seller.',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSellerRegisterPvtSellersSellerId: t.procedure
    .input(
      z.object({
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
        sc: z.string().default('1').exactOptional(),
        sellerId: z.string().default('seller123'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSellerRegisterPvtSellersSellerId: t.procedure
    .input(
      z.object({
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
        sellerId: z.string().default('seller123'),
        body: z
          .array(
            z.object({
              operation: z
                .string()
                .default('replace')
                .meta({
                  description: 'The action being performed, which is always going to be `replace`.',
                }),
              path: z
                .string()
                .default('/field')
                .meta({
                  description:
                    "The path in which the value is being updated. It follows the standardized format `/{field}`, where `{field}` is the path's name.",
                }),
              value: z
                .boolean()
                .default(false)
                .meta({
                  description:
                    'The value that is being updated. Notice that the type will depend on the path that is being updated.',
                }),
            }),
          )
          .meta({ description: 'array of objects' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSellerRegisterPvtSellersSellerIdCommissions: t.procedure
    .input(
      z.object({
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
        sellerId: z.string().default('seller123'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSellerRegisterPvtSellersSellerIdCommissionsCategories: t.procedure
    .input(
      z.object({
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
        sellerId: z.string().default('seller123'),
        body: z
          .array(BulkUpsertSellerCommissionsRequestSchema)
          .meta({
            description: '',
            examples: [
              [
                {
                  categoryFullPath: null,
                  categoryId: '6',
                  freightCommissionPercentage: 2.43,
                  productCommissionPercentage: 9.85,
                },
              ],
            ],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSellerRegisterPvtSellersSellerIdCommissionsCategoryId: t.procedure
    .input(
      z.object({
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
        sellerId: z.string().default('seller123'),
        categoryId: z.string().default('6'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSellerRegisterPvtSellersSellerIdCommissionsCategoryId: t.procedure
    .input(
      z.object({
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
        sellerId: z.string().default('seller123'),
        categoryId: z.string().default('6'),
        categoryFullPath: z
          .string()
          .nullable()
          .default('Appliances/Oven')
          .meta({
            description:
              "Full path to the SKU's category. It should be written as {department}/{category}. For example: if the department is **Appliances** and the category is **Oven**, the full path should be 'Appliances/Oven'.",
          }),
        freightCommissionPercentage: z
          .number()
          .default(2.43)
          .meta({ description: 'Percentage of the comission applied to the freight in decimals.' }),
        productCommissionPercentage: z
          .number()
          .default(9.85)
          .meta({ description: 'Percentage of the comission applied to the product in decimals.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSellerRegisterPvtSellersSellerIdCommissionsCategoryId: t.procedure
    .input(
      z.object({
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
        sellerId: z.string().default('seller123'),
        categoryId: z.string().default('6'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSellerRegisterPvtSellersSellerIdSalesChannelMapping: t.procedure
    .input(
      z.object({
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
        an: z.string().default('apiexamples'),
        sellerId: z.string().default('seller123'),
      }),
    )
    .output(
      z
        .object({
          marketplaceSalesChannel: z
            .int()
            .default(1)
            .meta({
              description:
                "Marketplace's sales channel that will be associated to the seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187).",
            })
            .exactOptional(),
          sellerChannel: z
            .string()
            .default('GCB')
            .meta({
              description:
                "Seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187) that will be associated with the marketplace's sales channel. Through the affiliate, the seller determines which of his sales channel will be used for the mapping.",
            })
            .exactOptional(),
        })
        .meta({ examples: [[{ marketplaceSalesChannel: '1', sellerChannel: 'GCC' }]] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSellerRegisterPvtSellersSellerIdSalesChannelMapping: t.procedure
    .input(
      z.object({
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
        an: z.string().default('apiexamples'),
        sellerId: z.string().default('seller123'),
        body: z.array(UpsertMappingRequestSchema).meta({
          examples: [
            [
              { marketplaceSalesChannel: 1, sellerChannel: 'GCB' },
              { marketplaceSalesChannel: 2, sellerChannel: 'GCB' },
            ],
          ],
        }),
      }),
    )
    .output(
      z
        .object({
          marketplaceSalesChannel: z
            .int()
            .default(1)
            .meta({
              description:
                "Marketplace's sales channel that will be associated to the seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187).",
            })
            .exactOptional(),
          sellerChannel: z
            .string()
            .default('GCB')
            .meta({
              description:
                "Seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187) that will be associated with the marketplace's sales channel. Through the affiliate, the seller determines which of his sales channel will be used for the mapping.",
            })
            .exactOptional(),
        })
        .meta({ examples: [[{ marketplaceSalesChannel: '1', sellerChannel: 'GCC' }]] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
