import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('apiexamples')),
          ),
          environment: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('vtexcommercestable')),
          ),
          offset: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(15)),
          ),
          isConnected: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          search: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('user email'))),
          status: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('invited'))),
          orderBy: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSellerRegisterPvtSellerLeads: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('apiexample'))),
          environment: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('vtexcommercestable')),
          ),
          accountId: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('5fb38ace-d95e-45ad-970d-ee97cce9fbcd')),
          ).annotate({ description: "Marketplace's account ID" }),
          accountable: AccountableSchema,
          address: AddressSchema,
          document: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('12345671000')),
          ).annotate({ description: "Company's legal document code." }),
          email: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('email@email.com'))),
          hasAcceptedLegalTerms: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              "Indicates if the seller has accepted the platform's legal terms and conditions.",
          }),
          salesChannel: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('1')),
          ).annotate({
            description:
              'Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) associated to the seller account created.',
          }),
          sellerAccountName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('seller123')),
          ).annotate({
            description: "Name of the seller's account, part of the url of their VTEX Admin.",
          }),
          sellerEmail: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('selleremail@email.com')),
          ).annotate({ description: "Seller's contact email;" }),
          sellerName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('Seller Name')),
          ).annotate({ description: "Seller's store's name." }),
          sellerType: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({
              description:
                'Type of seller, including: \n\n`1`: regular seller \n\n`2`: whitelabel seller',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSellerRegisterPvtSellerLeadsSellerLeadId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('apiexamples')),
          ),
          environment: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('vtexcommercestable')),
          ),
          sellerLeadId: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSellerRegisterPvtSellerLeadsSellerLeadId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('apiexamples')),
          ),
          environment: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('vtexcommercestable')),
          ),
          sellerLeadId: Schema.String,
          accountId: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('5fb38ace-d95e-45ad-970d-ee97cce9fbcd')),
          ).annotate({ description: "Marketplace's account ID" }),
          accountable: AccountableSchema,
          address: AddressSchema,
          document: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('12345671000')),
          ).annotate({ description: "Company's legal document code." }),
          email: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('seller@email.com')),
          ).annotate({ description: 'email of the admin responsible for the seller.' }),
          hasAcceptedLegalTerms: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              "Indicates if the seller has accepted the platform's legal terms and conditions.",
          }),
          salesChannel: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('1')),
          ).annotate({
            description:
              'Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) associated to the seller account created.',
          }),
          sellerAccountName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('seller123')),
          ).annotate({
            description: "Name of the seller's account, part of the url of their VTEX Admin.",
          }),
          sellerEmail: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('selleremail@email.com')),
          ).annotate({ description: "Seller's contact email." }),
          sellerName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('Seller Name')),
          ).annotate({ description: "Seller's store's name." }),
          sellerType: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({
              description:
                'Type of seller, including: \n\n`1`: regular seller \n\n`2`: whitelabel seller',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSellerRegisterPvtSellerLeadsSellerLeadId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('apiexamples')),
          ),
          environment: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('vtexcommercestable')),
          ),
          sellerLeadId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSellerRegisterPvtSellerLeadsSellerLeadIdSeller: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('apiexamples')),
          ),
          environment: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('vtexcommercestable')),
          ),
          isActive: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          sellerLeadId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSellerRegisterPvtSellerLeadsSellerLeadIdStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('apiexamples')),
          ),
          environment: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('vtexcommercestable')),
          ),
          sellerLeadId: Schema.String,
          status: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('accepted')),
          ).annotate({
            description: "Seller Lead's status. Includes `accepted`, `connected` or `invited`.",
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSellerRegisterPvtSellers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('apiexamples')),
          ),
          environment: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('vtexcommercestable')),
          ),
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          to: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          keyword: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('keyword'))),
          integration: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('vtex-seller')),
          ),
          'group ': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Group'))),
          isActive: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          isBetterScope: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          isVtex: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          sc: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1'))),
          sellerType: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('id:asc'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSellerRegisterPvtSellers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('apiexamples')),
          ),
          environment: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('vtexcommercestable')),
          ),
          CSCIdentification: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('cscidentification 123')),
          ).annotate({ description: 'SKU Seller Identification' }),
          account: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('partner01')),
          ).annotate({ description: "Seller's account name" }),
          allowHybridPayments: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Flag that allows customers to use gift cards from the seller to buy their products on the marketplace. It identifies purchases made with a gift card so that only the final price (with discounts applied) is paid to the seller.',
          }),
          availableSalesChannels: Schema.Array(AvailableSalesChannelSchema)
            .pipe(Schema.withDecodingDefault(Effect.succeed([])))
            .annotate({
              description:
                'Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) available.',
            }),
          catalogSystemEndpoint: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('https://pedrostore.vtexcommercestable.com.br/api/catalog_system/'),
            ),
          ).annotate({
            description:
              "URL of the endpoint of the seller's catalog. This field will only be displayed if the seller type is VTEX Store. The field format will be as follows: `https://{sellerName}.vtexcommercestable.com.br/api/catalog_system/.`",
          }),
          channel: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('channel name')),
          ).annotate({ description: "Channel's name." }),
          deliveryPolicy: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('Describe delivery policy')),
          ).annotate({
            description:
              'Text describing the delivery policy previously agreed between the marketplace and the seller.',
          }),
          description: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('Seller A, from the B industry.')),
          ).annotate({ description: 'String describing the seller' }),
          email: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('seller@email.com')),
          ).annotate({ description: 'email of the admin responsible for the seller.' }),
          exchangeReturnPolicy: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('Describe exchange and returns policy')),
          ).annotate({
            description:
              'Text describing the exchange and return policy previously agreed between the marketplace and the seller.',
          }),
          fulfillmentEndpoint: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed(
                'http://{SellerName}.vtexcommercestable.com.br/api/fulfillment?&sc={TradePolicyID}',
              ),
            ),
          ).annotate({
            description:
              "URL of the endpoint for fulfillment of seller's orders, which the marketplace will use to communicate with the seller. \n\nFor **external sellers**, please include the URL of the seller's endpoint. External sellers have different endpoint standards. The seller must inform this endpoint to the marketplace so that the marketplace can complete the configuration process. \n\nFor **VTEX Stores**, the field format will be as follows: `https://{SellerName}.vtexcommercestable.com.br/api/fulfillment?&sc={TradePolicyID}`. \n\nThe value `SellerName` corresponds to the store name if the seller is a VTEX store. \n\nThe value `TradePolicyID` corresponds to the [trade policy](https://help.vtex.com/en/tutorial/how-trade-policies-work--6Xef8PZiFm40kg2STrMkMV#master-data) created by the seller in their own VTEX environment. The seller must inform this ID to the marketplace so that the marketplace can complete the configuration process. \n\nThe value `AffiliateID` corresponds to the 3-digit affiliate identification code created by the seller. The seller must inform this ID to the marketplace so that the marketplace can complete the configuration process. \n\nTo configure the [Multilevel Omnichannel Inventory](https://developers.vtex.com/vtex-rest-api/docs/multilevel-omnichannel-inventory) feature, fill in this field with the checkout endpoint following this example: `https://{{sellerAccount}}.vtexcommercestable.com.br/api/checkout?affiliateid={{affiliateId}}&sc={{salesChannel`",
          }),
          fulfillmentSellerId: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('seller1')),
          ).annotate({
            description:
              ' Identification code of the seller responsible for fulfilling the order. This is an optional field used when a seller sells SKUs from another seller. If the seller sells their own SKUs, it must be nulled.',
          }),
          groups: Schema.optionalKey(
            Schema.Array(GroupsSchema).annotate({
              description:
                'Array of groups attached to the seller. Groups are defined by key-words that group sellers into categories defined by the marketplace when adding a new seller through the [Configure Seller Account](https://developers.vtex.com/vtex-rest-api/reference/sellers#putupsertseller) endpoint. It is possible to filter sellers by group in the Seller Management page in your VTEX Admin. Know more about groups through our [Seller Management](https://help.vtex.com/en/tutorial/gerenciamento-de-sellers-beta--6eEiOISwxuAWJ8w6MtK7iv#groups) documentation.',
            }),
          ),
          id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('seller123'))).annotate({
            description:
              "Seller ID assigned by the marketplace. We recommend filling it in with the seller's account name.",
          }),
          isActive: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            description: 'Whether the seller is active on the marketplace or not.',
          }),
          isBetterScope: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'Flag used by the VTEX Checkout to simmulate shopping carts, products and shipping only in sellers with the boolean set as `true`, avoiding performance issues.',
          }),
          isVtex: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            description: 'Flag determining whether the seller configured is a VTEX store or not.',
          }),
          name: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('Seller Name')),
          ).annotate({
            description: "Name of the seller's store, configured in the seller's environment.",
          }),
          password: Schema.NullOr(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed('integrationHubPassword')))
            .annotate({
              description:
                'User password, if you are using a hub to integrate with the external seller.',
            }),
          salesChannel: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('1')),
          ).annotate({
            description:
              "Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/how-trade-policies-work--6Xef8PZiFm40kg2STrMkMV)) associated to the seller account created. If no value is specified, the system will automatically use the sales channel configured in the seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187) ID.",
          }),
          score: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
            description: 'Score attributed to this seller.',
          }),
          securityPrivacyPolicy: Schema.NullOr(Schema.String)
            .pipe(
              Schema.withDecodingDefault(Effect.succeed('Describe privacy and security policy')),
            )
            .annotate({
              description:
                ' Text describing the security policy previously agreed between the marketplace and the seller.',
            }),
          sellerCommissionConfiguration: Schema.Struct({}),
          sellerType: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({
              description:
                'Type of seller, including: \n\n`1`: regular seller \n\n`2`: whitelabel seller',
            }),
          taxCode: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('34444'))).annotate(
            {
              description:
                'This code is the Identity Number for the legal entity and is linked to information in its base country.',
            },
          ),
          trustPolicy: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('AllowEmailSharing')),
          ).annotate({
            description:
              " the marketplace must first allow VTEX to share clients’ email addresses with the seller. To do so, it is necessary to set 'AllowEmailSharing' as the value for the TrustPolicy field",
          }),
          user: Schema.NullOr(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed('integrationHubUserName')))
            .annotate({
              description:
                'Username, if you are using a hub to integrate with the external seller.',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSellerRegisterPvtSellersSellerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('apiexamples')),
          ),
          environment: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('vtexcommercestable')),
          ),
          sc: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1'))),
          sellerId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('seller123'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSellerRegisterPvtSellersSellerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('apiexamples')),
          ),
          environment: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('vtexcommercestable')),
          ),
          sellerId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('seller123'))),
          body: Schema.Array(
            Schema.Struct({
              operation: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('replace')),
              ).annotate({
                description: 'The action being performed, which is always going to be `replace`.',
              }),
              path: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('/field')),
              ).annotate({
                description:
                  "The path in which the value is being updated. It follows the standardized format `/{field}`, where `{field}` is the path's name.",
              }),
              value: Schema.Boolean.pipe(
                Schema.withDecodingDefault(Effect.succeed(false)),
              ).annotate({
                description:
                  'The value that is being updated. Notice that the type will depend on the path that is being updated.',
              }),
            }),
          ).annotate({ description: 'array of objects' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSellerRegisterPvtSellersSellerIdCommissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('apiexamples')),
          ),
          environment: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('vtexcommercestable')),
          ),
          sellerId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('seller123'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSellerRegisterPvtSellersSellerIdCommissionsCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('apiexamples')),
          ),
          environment: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('vtexcommercestable')),
          ),
          sellerId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('seller123'))),
          body: Schema.Array(BulkUpsertSellerCommissionsRequestSchema).annotate({
            description: '',
            jsonSchemaExamples: [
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSellerRegisterPvtSellersSellerIdCommissionsCategoryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('apiexamples')),
          ),
          environment: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('vtexcommercestable')),
          ),
          sellerId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('seller123'))),
          categoryId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('6'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSellerRegisterPvtSellersSellerIdCommissionsCategoryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('apiexamples')),
          ),
          environment: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('vtexcommercestable')),
          ),
          sellerId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('seller123'))),
          categoryId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('6'))),
          categoryFullPath: Schema.NullOr(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed('Appliances/Oven')))
            .annotate({
              description:
                "Full path to the SKU's category. It should be written as {department}/{category}. For example: if the department is **Appliances** and the category is **Oven**, the full path should be 'Appliances/Oven'.",
            }),
          freightCommissionPercentage: Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(2.43)),
          ).annotate({
            description: 'Percentage of the comission applied to the freight in decimals.',
          }),
          productCommissionPercentage: Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(9.85)),
          ).annotate({
            description: 'Percentage of the comission applied to the product in decimals.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSellerRegisterPvtSellersSellerIdCommissionsCategoryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('apiexamples')),
          ),
          environment: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('vtexcommercestable')),
          ),
          sellerId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('seller123'))),
          categoryId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('6'))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSellerRegisterPvtSellersSellerIdSalesChannelMapping: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('apiexamples')),
          ),
          environment: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('vtexcommercestable')),
          ),
          an: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('apiexamples'))),
          sellerId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('seller123'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceSalesChannel: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({
              description:
                "Marketplace's sales channel that will be associated to the seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187).",
            }),
          sellerChannel: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('GCB')),
          ).annotate({
            description:
              "Seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187) that will be associated with the marketplace's sales channel. Through the affiliate, the seller determines which of his sales channel will be used for the mapping.",
          }),
        }).annotate({
          jsonSchemaExamples: [[{ marketplaceSalesChannel: '1', sellerChannel: 'GCC' }]],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSellerRegisterPvtSellersSellerIdSalesChannelMapping: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('apiexamples')),
          ),
          environment: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('vtexcommercestable')),
          ),
          an: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('apiexamples'))),
          sellerId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('seller123'))),
          body: Schema.Array(UpsertMappingRequestSchema).annotate({
            jsonSchemaExamples: [
              [
                { marketplaceSalesChannel: 1, sellerChannel: 'GCB' },
                { marketplaceSalesChannel: 2, sellerChannel: 'GCB' },
              ],
            ],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceSalesChannel: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({
              description:
                "Marketplace's sales channel that will be associated to the seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187).",
            }),
          sellerChannel: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('GCB')),
          ).annotate({
            description:
              "Seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187) that will be associated with the marketplace's sales channel. Through the affiliate, the seller determines which of his sales channel will be used for the mapping.",
          }),
        }).annotate({
          jsonSchemaExamples: [[{ marketplaceSalesChannel: '1', sellerChannel: 'GCC' }]],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
