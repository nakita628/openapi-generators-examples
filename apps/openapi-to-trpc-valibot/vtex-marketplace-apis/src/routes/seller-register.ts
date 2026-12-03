import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        environment: v.optional(v.string(), 'vtexcommercestable'),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          15,
        ),
        isConnected: v.optional(v.string(), ''),
        search: v.optional(v.string(), 'user email'),
        status: v.optional(v.string(), 'invited'),
        orderBy: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSellerRegisterPvtSellerLeads: t.procedure
    .input(
      v.object({
        accountName: v.optional(v.string(), 'apiexample'),
        environment: v.optional(v.string(), 'vtexcommercestable'),
        accountId: v.pipe(
          v.optional(v.string(), '5fb38ace-d95e-45ad-970d-ee97cce9fbcd'),
          v.description("Marketplace's account ID"),
        ),
        accountable: AccountableSchema,
        address: AddressSchema,
        document: v.pipe(
          v.optional(v.string(), '12345671000'),
          v.description("Company's legal document code."),
        ),
        email: v.optional(v.string(), 'email@email.com'),
        hasAcceptedLegalTerms: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            "Indicates if the seller has accepted the platform's legal terms and conditions.",
          ),
        ),
        salesChannel: v.pipe(
          v.optional(v.string(), '1'),
          v.description(
            'Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) associated to the seller account created.',
          ),
        ),
        sellerAccountName: v.pipe(
          v.optional(v.string(), 'seller123'),
          v.description("Name of the seller's account, part of the url of their VTEX Admin."),
        ),
        sellerEmail: v.pipe(
          v.optional(v.string(), 'selleremail@email.com'),
          v.description("Seller's contact email;"),
        ),
        sellerName: v.pipe(
          v.optional(v.string(), 'Seller Name'),
          v.description("Seller's store's name."),
        ),
        sellerType: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            1,
          ),
          v.description(
            'Type of seller, including: \n\n`1`: regular seller \n\n`2`: whitelabel seller',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSellerRegisterPvtSellerLeadsSellerLeadId: t.procedure
    .input(
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        environment: v.optional(v.string(), 'vtexcommercestable'),
        sellerLeadId: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSellerRegisterPvtSellerLeadsSellerLeadId: t.procedure
    .input(
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        environment: v.optional(v.string(), 'vtexcommercestable'),
        sellerLeadId: v.string(),
        accountId: v.pipe(
          v.optional(v.string(), '5fb38ace-d95e-45ad-970d-ee97cce9fbcd'),
          v.description("Marketplace's account ID"),
        ),
        accountable: AccountableSchema,
        address: AddressSchema,
        document: v.pipe(
          v.optional(v.string(), '12345671000'),
          v.description("Company's legal document code."),
        ),
        email: v.pipe(
          v.optional(v.string(), 'seller@email.com'),
          v.description('email of the admin responsible for the seller.'),
        ),
        hasAcceptedLegalTerms: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            "Indicates if the seller has accepted the platform's legal terms and conditions.",
          ),
        ),
        salesChannel: v.pipe(
          v.optional(v.string(), '1'),
          v.description(
            'Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) associated to the seller account created.',
          ),
        ),
        sellerAccountName: v.pipe(
          v.optional(v.string(), 'seller123'),
          v.description("Name of the seller's account, part of the url of their VTEX Admin."),
        ),
        sellerEmail: v.pipe(
          v.optional(v.string(), 'selleremail@email.com'),
          v.description("Seller's contact email."),
        ),
        sellerName: v.pipe(
          v.optional(v.string(), 'Seller Name'),
          v.description("Seller's store's name."),
        ),
        sellerType: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            1,
          ),
          v.description(
            'Type of seller, including: \n\n`1`: regular seller \n\n`2`: whitelabel seller',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSellerRegisterPvtSellerLeadsSellerLeadId: t.procedure
    .input(
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        environment: v.optional(v.string(), 'vtexcommercestable'),
        sellerLeadId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSellerRegisterPvtSellerLeadsSellerLeadIdSeller: t.procedure
    .input(
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        environment: v.optional(v.string(), 'vtexcommercestable'),
        isActive: v.optional(v.boolean(), false),
        sellerLeadId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSellerRegisterPvtSellerLeadsSellerLeadIdStatus: t.procedure
    .input(
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        environment: v.optional(v.string(), 'vtexcommercestable'),
        sellerLeadId: v.string(),
        status: v.pipe(
          v.optional(v.string(), 'accepted'),
          v.description("Seller Lead's status. Includes `accepted`, `connected` or `invited`."),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSellerRegisterPvtSellers: t.procedure
    .input(
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        environment: v.optional(v.string(), 'vtexcommercestable'),
        from: v.optional(v.number(), 0),
        to: v.optional(v.number(), 100),
        keyword: v.optional(v.string(), 'keyword'),
        integration: v.optional(v.string(), 'vtex-seller'),
        'group ': v.optional(v.string(), 'Group'),
        isActive: v.optional(v.boolean(), false),
        isBetterScope: v.optional(v.boolean(), false),
        isVtex: v.optional(v.boolean(), false),
        sc: v.optional(v.string(), '1'),
        sellerType: v.optional(v.pipe(v.number(), v.integer()), 1),
        sort: v.optional(v.string(), 'id:asc'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSellerRegisterPvtSellers: t.procedure
    .input(
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        environment: v.optional(v.string(), 'vtexcommercestable'),
        CSCIdentification: v.pipe(
          v.optional(v.string(), 'cscidentification 123'),
          v.description('SKU Seller Identification'),
        ),
        account: v.pipe(
          v.optional(v.string(), 'partner01'),
          v.description("Seller's account name"),
        ),
        allowHybridPayments: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Flag that allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller.',
          ),
        ),
        availableSalesChannels: v.pipe(
          v.optional(v.array(AvailableSalesChannelSchema), []),
          v.description(
            'Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) available.',
          ),
        ),
        catalogSystemEndpoint: v.pipe(
          v.optional(
            v.string(),
            'https://pedrostore.vtexcommercestable.com.br/api/catalog_system/',
          ),
          v.description(
            "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `https://{sellerName}.vtexcommercestable.com.br/api/catalog_system/.`",
          ),
        ),
        channel: v.pipe(v.optional(v.string(), 'channel name'), v.description("Channel's name.")),
        deliveryPolicy: v.pipe(
          v.optional(v.string(), 'Describe delivery policy'),
          v.description(
            'Text describing the delivery policy previously agreed between the marketplace and the seller.',
          ),
        ),
        description: v.pipe(
          v.optional(v.string(), 'Seller A, from the B industry.'),
          v.description('String describing the seller'),
        ),
        email: v.pipe(
          v.optional(v.string(), 'seller@email.com'),
          v.description('email of the admin responsible for the seller.'),
        ),
        exchangeReturnPolicy: v.pipe(
          v.optional(v.string(), 'Describe exchange and returns policy'),
          v.description(
            'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
          ),
        ),
        fulfillmentEndpoint: v.pipe(
          v.optional(
            v.string(),
            'http://{SellerName}.vtexcommercestable.com.br/api/fulfillment?&sc={TradePolicyID}',
          ),
          v.description(
            "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. \n\nFor **external sellers**, please include the URL of the seller's endpoint. External sellers have different endpoint standards. The seller must inform this endpoint to the marketplace so that the marketplace can complete the configuration process. \n\nFor **VTEX Stores**, the field format will be as follows: `https://{SellerName}.vtexcommercestable.com.br/api/fulfillment?&sc={TradePolicyID}`. \n\nThe value `SellerName` corresponds to the store name if the seller is a VTEX store. \n\nThe value `TradePolicyID` corresponds to the [trade policy](https://help.vtex.com/en/tutorial/how-trade-policies-work--6Xef8PZiFm40kg2STrMkMV#master-data) created by the seller in their own VTEX environment. The seller must inform this ID to the marketplace so that the marketplace can complete the configuration process. \n\nThe value `AffiliateID` corresponds to the 3-digit affiliate identification code created by the seller. The seller must inform this ID to the marketplace so that the marketplace can complete the configuration process. \n\nTo configure the [Multilevel Omnichannel Inventory](https://developers.vtex.com/vtex-rest-api/docs/multilevel-omnichannel-inventory) feature, fill in this field with the checkout endpoint following this example: `https://{{sellerAccount}}.vtexcommercestable.com.br/api/checkout?affiliateid={{affiliateId}}&sc={{salesChannel`",
          ),
        ),
        fulfillmentSellerId: v.pipe(
          v.optional(v.string(), 'seller1'),
          v.description(
            ' Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be nulled.',
          ),
        ),
        groups: v.optional(
          v.pipe(
            v.array(GroupsSchema),
            v.description(
              'Array of groups attached to the seller. Groups are defined by key-words that group sellers into categories defined by the marketplace when adding a new seller through the [Configure Seller Account](https://developers.vtex.com/vtex-rest-api/reference/sellers#putupsertseller) endpoint. It is possible to filter sellers by group in the Seller Management page in your VTEX Admin. Know more about groups through our [Seller Management](https://help.vtex.com/en/tutorial/gerenciamento-de-sellers-beta--6eEiOISwxuAWJ8w6MtK7iv#groups) documentation.',
            ),
          ),
        ),
        id: v.pipe(
          v.optional(v.string(), 'seller123'),
          v.description(
            "Seller ID assigned by the marketplace. We recommend filling it in with the seller's account name.",
          ),
        ),
        isActive: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Whether the seller is active on the marketplace or not.'),
        ),
        isBetterScope: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Flag used by the VTEX Checkout to simmulate shopping carts, products and shipping only in sellers with the boolean set as `true`, avoiding performance issues.',
          ),
        ),
        isVtex: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Flag determining whether the seller configured is a VTEX store or not.'),
        ),
        name: v.pipe(
          v.optional(v.string(), 'Seller Name'),
          v.description("Name of the seller's store, configured in the seller's environment."),
        ),
        password: v.pipe(
          v.optional(v.nullable(v.string()), 'integrationHubPassword'),
          v.description(
            'User password, if you are using a hub to integrate with the external seller.',
          ),
        ),
        salesChannel: v.pipe(
          v.optional(v.string(), '1'),
          v.description(
            "Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/how-trade-policies-work--6Xef8PZiFm40kg2STrMkMV)) associated to the seller account created. If no value is specified, the system will automatically use the sales channel configured in the seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187) ID.",
          ),
        ),
        score: v.pipe(v.optional(v.number(), 0), v.description('Score attributed to this seller.')),
        securityPrivacyPolicy: v.pipe(
          v.optional(v.nullable(v.string()), 'Describe privacy and security policy'),
          v.description(
            ' Text describing the security policy previously agreed between the marketplace and the seller.',
          ),
        ),
        sellerCommissionConfiguration: v.object({}),
        sellerType: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            1,
          ),
          v.description(
            'Type of seller, including: \n\n`1`: regular seller \n\n`2`: whitelabel seller',
          ),
        ),
        taxCode: v.pipe(
          v.optional(v.string(), '34444'),
          v.description(
            'This code is the Identity Number for the legal entity and is linked to information in its base country.',
          ),
        ),
        trustPolicy: v.pipe(
          v.optional(v.string(), 'AllowEmailSharing'),
          v.description(
            " the marketplace must first allow VTEX to share clients’ email addresses with the seller. To do so, it is necessary to set 'AllowEmailSharing' as the value for the TrustPolicy field",
          ),
        ),
        user: v.pipe(
          v.optional(v.nullable(v.string()), 'integrationHubUserName'),
          v.description('Username, if you are using a hub to integrate with the external seller.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSellerRegisterPvtSellersSellerId: t.procedure
    .input(
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        environment: v.optional(v.string(), 'vtexcommercestable'),
        sc: v.optional(v.string(), '1'),
        sellerId: v.optional(v.string(), 'seller123'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSellerRegisterPvtSellersSellerId: t.procedure
    .input(
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        environment: v.optional(v.string(), 'vtexcommercestable'),
        sellerId: v.optional(v.string(), 'seller123'),
        body: v.pipe(
          v.array(
            v.object({
              operation: v.pipe(
                v.optional(v.string(), 'replace'),
                v.description('The action being performed, which is always going to be `replace`.'),
              ),
              path: v.pipe(
                v.optional(v.string(), '/field'),
                v.description(
                  "The path in which the value is being updated. It follows the standardized format `/{field}`, where `{field}` is the path's name.",
                ),
              ),
              value: v.pipe(
                v.optional(v.boolean(), false),
                v.description(
                  'The value that is being updated. Notice that the type will depend on the path that is being updated.',
                ),
              ),
            }),
          ),
          v.description('array of objects'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSellerRegisterPvtSellersSellerIdCommissions: t.procedure
    .input(
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        environment: v.optional(v.string(), 'vtexcommercestable'),
        sellerId: v.optional(v.string(), 'seller123'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSellerRegisterPvtSellersSellerIdCommissionsCategories: t.procedure
    .input(
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        environment: v.optional(v.string(), 'vtexcommercestable'),
        sellerId: v.optional(v.string(), 'seller123'),
        body: v.pipe(
          v.array(BulkUpsertSellerCommissionsRequestSchema),
          v.description(''),
          v.metadata({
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
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSellerRegisterPvtSellersSellerIdCommissionsCategoryId: t.procedure
    .input(
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        environment: v.optional(v.string(), 'vtexcommercestable'),
        sellerId: v.optional(v.string(), 'seller123'),
        categoryId: v.optional(v.string(), '6'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSellerRegisterPvtSellersSellerIdCommissionsCategoryId: t.procedure
    .input(
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        environment: v.optional(v.string(), 'vtexcommercestable'),
        sellerId: v.optional(v.string(), 'seller123'),
        categoryId: v.optional(v.string(), '6'),
        categoryFullPath: v.pipe(
          v.optional(v.nullable(v.string()), 'Appliances/Oven'),
          v.description(
            "Full path to the SKU's category. It should be written as {department}/{category}. For example: if the department is **Appliances** and the category is **Oven**, the full path should be 'Appliances/Oven'.",
          ),
        ),
        freightCommissionPercentage: v.pipe(
          v.optional(v.number(), 2.43),
          v.description('Percentage of the comission applied to the freight in decimals.'),
        ),
        productCommissionPercentage: v.pipe(
          v.optional(v.number(), 9.85),
          v.description('Percentage of the comission applied to the product in decimals.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSellerRegisterPvtSellersSellerIdCommissionsCategoryId: t.procedure
    .input(
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        environment: v.optional(v.string(), 'vtexcommercestable'),
        sellerId: v.optional(v.string(), 'seller123'),
        categoryId: v.optional(v.string(), '6'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSellerRegisterPvtSellersSellerIdSalesChannelMapping: t.procedure
    .input(
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        environment: v.optional(v.string(), 'vtexcommercestable'),
        an: v.optional(v.string(), 'apiexamples'),
        sellerId: v.optional(v.string(), 'seller123'),
      }),
    )
    .output(
      v.pipe(
        v.object({
          marketplaceSalesChannel: v.pipe(
            v.optional(v.pipe(v.number(), v.integer()), 1),
            v.description(
              "Marketplace's sales channel that will be associated to the seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187).",
            ),
          ),
          sellerChannel: v.pipe(
            v.optional(v.string(), 'GCB'),
            v.description(
              "Seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187) that will be associated with the marketplace's sales channel. Through the affiliate, the seller determines which of his sales channel will be used for the mapping.",
            ),
          ),
        }),
        v.metadata({ examples: [[{ marketplaceSalesChannel: '1', sellerChannel: 'GCC' }]] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSellerRegisterPvtSellersSellerIdSalesChannelMapping: t.procedure
    .input(
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        environment: v.optional(v.string(), 'vtexcommercestable'),
        an: v.optional(v.string(), 'apiexamples'),
        sellerId: v.optional(v.string(), 'seller123'),
        body: v.pipe(
          v.array(UpsertMappingRequestSchema),
          v.metadata({
            examples: [
              [
                { marketplaceSalesChannel: 1, sellerChannel: 'GCB' },
                { marketplaceSalesChannel: 2, sellerChannel: 'GCB' },
              ],
            ],
          }),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          marketplaceSalesChannel: v.pipe(
            v.optional(v.pipe(v.number(), v.integer()), 1),
            v.description(
              "Marketplace's sales channel that will be associated to the seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187).",
            ),
          ),
          sellerChannel: v.pipe(
            v.optional(v.string(), 'GCB'),
            v.description(
              "Seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187) that will be associated with the marketplace's sales channel. Through the affiliate, the seller determines which of his sales channel will be used for the mapping.",
            ),
          ),
        }),
        v.metadata({ examples: [[{ marketplaceSalesChannel: '1', sellerChannel: 'GCC' }]] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
