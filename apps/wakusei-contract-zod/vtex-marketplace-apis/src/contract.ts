import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AccountableSchema,
  AddressSchema,
  AvailableSalesChannelSchema,
  GroupsSchema,
  Sku2Schema,
} from './components'

export const contract = {
  postNotificatorSellerIdChangenotificationSkuIdInventory: oc
    .route({
      method: 'POST',
      path: '/notificator/{sellerId}/changenotification/{skuId}/inventory',
      tags: ['Notification'],
      summary: 'Notify marketplace of inventory update',
      description:
        'This endpoint is used by *sellers* to notify marketplaces that the inventory level has changed for one of their SKUs. \n\nThere is no request body in this call, indicating the new inventory level, for instance. It only notifies a specific marketplace (`accountName`) that a seller (`sellerId`) has changed the inventory level of an SKU (`skuId`). \n\n*Marketplaces* will then call the [fulfillment endpoint](https://developers.vtex.com/vtex-rest-api/reference/fulfillment-simulation) provided in the seller registration form to get the updated inventory  information.',
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(
      z.object({
        sellerId: z.string().default('seller123'),
        skuId: z.string().default('1234'),
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
      }),
    ),
  postNotificatorSellerIdChangenotificationSkuIdPrice: oc
    .route({
      method: 'POST',
      path: '/notificator/{sellerId}/changenotification/{skuId}/price',
      tags: ['Notification'],
      summary: 'Notify marketplace of price update',
      description:
        'This endpoint is used by *sellers* to notify marketplaces that the price has changed for one of their SKUs. \n\nThere is no request body in this call, indicating the new price value, for instance. It only notifies a specific marketplace (`accountName`) that a seller (`sellerId`) has changed the price of an SKU (`skuId`). \n\n*Marketplaces* will then call the [fulfillment endpoint](https://developers.vtex.com/vtex-rest-api/reference/fulfillment-simulation) provided in the seller registration form to get the updated price information.',
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(
      z.object({
        sellerId: z.string().default('seller123'),
        skuId: z.string().default('1234'),
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
      }),
    ),
  getOfferManagerPvtOffers: oc
    .route({
      method: 'GET',
      path: '/offer-manager/pvt/offers',
      tags: ['Matched Offers'],
      summary: 'Get Matched Offers List',
      description:
        "Offers are seller's products and SKUs that were sent to the marketplace, and already have their price and inventory level configured. \n\n This endpoint retrieves the available offers in a marketplace. It differs from the Get Suggestions endpoints, since it retrieves products that were already matched by the marketplace, and are currently in its catalog. \n\nIt is possible to filter the search through the following parameters: \n\n- rows \n- sort \n\n- start \n\n- fq",
    })
    .input(
      z.object({
        sort: z
          .string()
          .meta({ examples: ['availability,desc'] })
          .exactOptional(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(21)
          .exactOptional(),
        fq: z
          .string()
          .meta({ examples: ['skuId:172'] })
          .exactOptional(),
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
      }),
    )
    .output(
      z.array(
        z.object({
          BrandId: z
            .int32()
            .default(2004291)
            .meta({
              description:
                "Offer's brand ID that the product belongs to, configured in the Catalog. It should be the marketplace's brand chosen for the offer to be matched with.",
            }),
          CategoryId: z
            .int32()
            .default(1563)
            .meta({
              description:
                "Offer's Category ID that the product belongs to, configured in the Catalog. It should be the marketplace's category chosen for the offer to be matched with.",
            }),
          LastModified: z
            .string()
            .default('2021-05-06T21:37:24.262529')
            .meta({ description: 'Last date the offer was modified.' }),
          ProductId: z
            .string()
            .default('941947')
            .meta({
              description:
                "A string that identifies the seller's product. This is the ID that the marketplace will use for all references to this product.",
            }),
          ProductName: z
            .string()
            .default('Name of the Product - 123')
            .meta({ description: "Name of the offer's product." }),
          Skus: z.array(Sku2Schema).meta({ description: 'Array of SKUs in the offer.' }),
        }),
      ),
    ),
  getOfferManagerPvtProductProductId: oc
    .route({
      method: 'GET',
      path: '/offer-manager/pvt/product/{productId}',
      tags: ['Matched Offers'],
      summary: "Get Matched Offer's Data by Product ID",
      description:
        "Offers are seller products and SKUs that were sent to the marketplace, and already have their price and inventory level configured. \n\nThis endpoint retrieves the available offers for a speciic Product ID in the marketplace's catalog. It differs from the Get Suggestions endpoints, since it retrieves products that were already matched by the marketplace operator, and are currently active in its catalog. \n\nThe call returns a list of offers for that ID, that contain the following data: \n\n- Seller that sells the SKU \n\n- Correspondent SKU ID \n\n- SKU's price value \n\n- Inventory level \n\n- Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) that it is available at.",
    })
    .input(
      z.object({
        productId: z.string().default('123456'),
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
      }),
    ),
  getOfferManagerPvtProductProductIdSkuSkuId: oc
    .route({
      method: 'GET',
      path: '/offer-manager/pvt/product/{productId}/sku/{skuId}',
      tags: ['Matched Offers'],
      summary: "Get Matched Offer's Data by SKU ID",
      description:
        "Offers are seller products and SKUs that were sent to the marketplace, and already have their price and inventory level configured. \n\nThis endpoint retrieves the available offers for a speciic SKU ID in the marketplace's catalog. It differs from the Get Suggestions endpoints, since it retrieves products that were already matched by the marketplace operator, and are currently active in its catalog. \n\nThe call returns a list of offers for that ID, that contain the following data: \n\n- Seller that sells the SKU \n\n- Correspondent SKU ID \n\n- SKU's price value \n\n- Inventory level \n\n- Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) that it is available at.",
    })
    .input(
      z.object({
        productId: z.string().default('123456'),
        skuId: z.string().default('1234'),
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
      }),
    ),
  getSellerRegisterPvtSellerLeads: oc
    .route({
      method: 'GET',
      path: '/seller-register/pvt/seller-leads',
      tags: ['Seller Invite'],
      summary: 'List Seller Leads',
      description:
        "This call's response includes a list of all sellers invited by the marketplace operator to join them. Retrieved results can be filtered by adding optional query fields to the request. Each seller listed includes the following information: \n\n- `id` \n\n- `createdAt` \n\n- `status` \n\n- `isConnected` \n\n- `sellerEmail` \n\n- `sellerName` \n\n- `salesChannel` \n\n- `email`",
    })
    .input(
      z.object({
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(15),
        isConnected: z.string().default(''),
        search: z.string().default('user email'),
        status: z.string().default('invited'),
        orderBy: z.string(),
      }),
    ),
  postSellerRegisterPvtSellerLeads: oc
    .route({
      method: 'POST',
      path: '/seller-register/pvt/seller-leads',
      tags: ['Seller Invite'],
      summary: 'Invite Seller Lead',
      description:
        "This API is used by marketplace operators to invite sellers to join their marketplace. The request sends an email to the seller, inviting sellers to activate their store. The invitation's link in the email is unique per user, and available for only seven days for the seller to click and begin activating their store. \n\nThe email template is completely customizable. All email templates that VTEX sends to seller leads can be found and edited in the marketplace's VTEX Admin, on the Message Center section.",
    })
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
    ),
  getSellerRegisterPvtSellerLeadsSellerLeadId: oc
    .route({
      method: 'GET',
      path: '/seller-register/pvt/seller-leads/{sellerLeadId}',
      tags: ['Seller Invite'],
      summary: "Get Seller Lead's Data by Id",
      description:
        "Marketplace operators may call this endpoint to retrieve information about a specific seller invited to the Seller Portal, by searching through their `Seller Lead Id`. To know the chosen seller's `sellerLeadId`, marketplace operators can count on the *List Sellers* endpoint's response as well. Each seller listed includes the following information: \n\n- `id` \n\n- `createdAt` \n\n- `status` \n\n- `isConnected` \n\n- `sellerEmail` \n\n- `sellerName` \n\n- `salesChannel` \n\n- `email`",
    })
    .input(
      z.object({
        sellerLeadId: z.string(),
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
      }),
    ),
  putSellerRegisterPvtSellerLeadsSellerLeadId: oc
    .route({
      method: 'PUT',
      path: '/seller-register/pvt/seller-leads/{sellerLeadId}',
      tags: ['Seller Invite'],
      summary: 'Accept Seller Lead',
      description:
        "This endpoint is triggered by the seller onboarding wizard, once the seller confirms their invitation. It can be used by marketplace operators to manually accept seller leads, and carry on with their onboarding process. \n\nNote that there's no specific API call that allows status changes. The operations only allow the seller lead to move forward: \n\n From `invite` > to `Accept` > closing on `Create Seller`.  \n\nIf you want to change the status, you can start the process again, by deleting that lead through the *Delete Seller Lead* endpoint, and resending the invite through the *Resend Seller Lead's Invite* endpoint.",
    })
    .input(
      z.object({
        sellerLeadId: z.string(),
        accountName: z.string().default('apiexamples'),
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
    ),
  deleteSellerRegisterPvtSellerLeadsSellerLeadId: oc
    .route({
      method: 'DELETE',
      path: '/seller-register/pvt/seller-leads/{sellerLeadId}',
      tags: ['Seller Invite'],
      summary: 'Delete Seller Lead',
      description:
        'This endpoint permanently deletes a seller previously invited to the marketplace, if the seller has not already accepted the invitation.',
    })
    .input(
      z.object({
        sellerLeadId: z.string(),
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
      }),
    ),
  putSellerRegisterPvtSellerLeadsSellerLeadIdSeller: oc
    .route({
      method: 'PUT',
      path: '/seller-register/pvt/seller-leads/{sellerLeadId}/seller',
      tags: ['Seller Invite'],
      summary: 'Create Seller From Lead',
      description:
        "This endpoint is used by marketplace operators to create seller accounts. The request will only accept Seller Leads whose status is `accepted`. If they are already `connected` or `invited`, the call will not be fulfilled. \n\nThe creation of the account at VTEX is done by an internal Billing service. There is no seller account and marketplace affiliation if you do not go through this step. \n\nNote that there's no specific API call that allows status changes. The operations only allow the seller lead to move forward: \n\n From `invite` > to `Accept` > closing on `Create Seller`.  \n\nIf you want to change the status, you can start the process again, by deleting that lead through the *Delete Seller Lead* endpoint, and resending the invite through the *Resend Seller Lead's Invite* endpoint.",
    })
    .input(
      z.object({
        sellerLeadId: z.string(),
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
        isActive: z.stringbool().default(false),
      }),
    ),
  putSellerRegisterPvtSellerLeadsSellerLeadIdStatus: oc
    .route({
      method: 'PUT',
      path: '/seller-register/pvt/seller-leads/{sellerLeadId}/status',
      tags: ['Seller Invite'],
      summary: 'Resend Seller Lead Invite',
      description:
        'This endpoint allows marketplace operators to resend an invitation to a seller lead, previously invited to join their marketplace. The request will only accept Seller Leads whose status is `invited`. If they are already `connected` or `accepted`, the call will not be fulfilled.',
    })
    .input(
      z.object({
        sellerLeadId: z.string(),
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
        status: z
          .string()
          .default('accepted')
          .meta({
            description: "Seller Lead's status. Includes `accepted`, `connected` or `invited`.",
          }),
      }),
    ),
  getSellerRegisterPvtSellers: oc
    .route({
      method: 'GET',
      path: '/seller-register/pvt/sellers',
      tags: ['Sellers'],
      summary: 'List Sellers',
      description:
        "This endpoint lists all Sellers. This call's results can be filtered by [trade policies](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data) through the `sc` query param.",
    })
    .input(
      z.object({
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        to: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(100)
          .exactOptional(),
        keyword: z.string().default('keyword').exactOptional(),
        integration: z.string().default('vtex-seller').exactOptional(),
        'group ': z.string().default('Group').exactOptional(),
        isActive: z.stringbool().default(false).exactOptional(),
        isBetterScope: z.stringbool().default(false).exactOptional(),
        isVtex: z.stringbool().default(false).exactOptional(),
        sc: z.string().default('1').exactOptional(),
        sellerType: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        sort: z.string().default('id:asc').exactOptional(),
      }),
    ),
  postSellerRegisterPvtSellers: oc
    .route({
      method: 'POST',
      path: '/seller-register/pvt/sellers',
      tags: ['Sellers'],
      summary: 'Configure Seller Account',
      description:
        'This endpoint is used by marketplace operators to configure the accounts of sellers that have already accepted the invitation to join their marketplaces. \n\nFor marketplaces to [add sellers](https://help.vtex.com/en/tutorial/adding-a-seller--tutorials_392) without the [Seller Invite](https://help.vtex.com/en/tutorial/marketplace-invited-sellers--6rb2FkcslmDueJ689Ulb9A) feature, call this endpoint directly. \n\nThis call includes all the information a seller needs to activate their account.',
    })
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
    ),
  getSellerRegisterPvtSellersSellerId: oc
    .route({
      method: 'GET',
      path: '/seller-register/pvt/sellers/{sellerId}',
      tags: ['Sellers'],
      summary: 'Get Seller data by ID',
      description:
        'Marketplace operator may call this endpoint to retrieve information about a specific seller by filtering by ID. It is also possible to filter results by sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) through the `sc` query param.',
    })
    .input(
      z.object({
        sellerId: z.string().default('seller123'),
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
        sc: z.string().default('1').exactOptional(),
      }),
    ),
  patchSellerRegisterPvtSellersSellerId: oc
    .route({
      method: 'PATCH',
      path: '/seller-register/pvt/sellers/{sellerId}',
      tags: ['Sellers'],
      summary: 'Update Seller by Seller ID',
      description:
        "This endpoint allows marketplace operators to update the information of sellers connected to their account. You can replace a path's value with another value in order to update that single information. There is no need to fill all the body params available, only the one you wish to update.",
    })
    .input(
      z.object({
        sellerId: z.string().default('seller123'),
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
      }),
    ),
  getSellerRegisterPvtSellersSellerIdCommissions: oc
    .route({
      method: 'GET',
      path: '/seller-register/pvt/sellers/{sellerId}/commissions',
      tags: ['Seller Commissions'],
      summary: 'List Seller Commissions by seller ID',
      description: 'This endpoint retrieves all comissions configured for a specific seller.',
    })
    .input(
      z.object({
        sellerId: z.string().default('seller123'),
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
      }),
    ),
  putSellerRegisterPvtSellersSellerIdCommissionsCategories: oc
    .route({
      method: 'PUT',
      path: '/seller-register/pvt/sellers/{sellerId}/commissions/categories',
      tags: ['Seller Commissions'],
      summary: 'Upsert Seller Commissions in Bulk',
      description:
        'This endpoint is used by marketplace operators to define comissions for multiple categories.',
    })
    .input(
      z.object({
        sellerId: z.string().default('seller123'),
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
      }),
    ),
  getSellerRegisterPvtSellersSellerIdCommissionsCategoryId: oc
    .route({
      method: 'GET',
      path: '/seller-register/pvt/sellers/{sellerId}/commissions/{categoryId}',
      tags: ['Seller Commissions'],
      summary: 'Get Seller Commissions by Category ID',
      description: 'This endpoint retrieves seller comissions applied to the selected category.',
    })
    .input(
      z.object({
        sellerId: z.string().default('seller123'),
        categoryId: z.string().default('6'),
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
      }),
    ),
  putSellerRegisterPvtSellersSellerIdCommissionsCategoryId: oc
    .route({
      method: 'PUT',
      path: '/seller-register/pvt/sellers/{sellerId}/commissions/{categoryId}',
      tags: ['Seller Commissions'],
      summary: 'Upsert Seller Commissions by Category ID',
      description:
        'This endpoint is used by marketplace operators to define comissions for a single category, by ID.',
    })
    .input(
      z.object({
        sellerId: z.string().default('seller123'),
        categoryId: z.string().default('6'),
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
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
    ),
  deleteSellerRegisterPvtSellersSellerIdCommissionsCategoryId: oc
    .route({
      method: 'DELETE',
      path: '/seller-register/pvt/sellers/{sellerId}/commissions/{categoryId}',
      tags: ['Seller Commissions'],
      summary: 'Remove Seller Commissions by Category ID',
      description: 'This endpoint removes a seller comission on the selected category.',
    })
    .input(
      z.object({
        sellerId: z.string().default('seller123'),
        categoryId: z.string().default('6'),
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
      }),
    ),
  getSellerRegisterPvtSellersSellerIdSalesChannelMapping: oc
    .route({
      method: 'GET',
      path: '/seller-register/pvt/sellers/{sellerId}/sales-channel/mapping',
      tags: ['Sales Channel Mapping'],
      summary: 'Get Sales Channel Mapping Data',
      description:
        "Retrieves information about the mapping between marketplace's sales channels and a specific seller.",
    })
    .input(
      z.object({
        sellerId: z.string().default('seller123'),
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
        an: z.string().default('apiexamples'),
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
    ),
  putSellerRegisterPvtSellersSellerIdSalesChannelMapping: oc
    .route({
      method: 'PUT',
      path: '/seller-register/pvt/sellers/{sellerId}/sales-channel/mapping',
      tags: ['Sales Channel Mapping'],
      summary: 'Upsert Sales Channel Mapping',
      description:
        "This endpoint allows the marketplace to map its sales channels with a seller's [affiliate](https://help.vtex.com/en/tutorial/configuring-affiliates--tutorials_187). The seller can have multiple sales channels associated with the same marketplace, by creating different affiliates. The mapping enables the seller to segment catalog, prices, inventory, logistics, and payments in the marketplace.",
    })
    .input(
      z.object({
        sellerId: z.string().default('seller123'),
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
        an: z.string().default('apiexamples'),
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
    ),
}
