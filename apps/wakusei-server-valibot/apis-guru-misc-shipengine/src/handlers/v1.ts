import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AddFundsToCarrierResponseBodySchema,
  AddFundsToInsuranceRequestBodySchema,
  AddFundsToInsuranceResponseBodySchema,
  BatchStatusSchema,
  BatchesSortBySchema,
  CalculateRatesRequestBodySchema,
  CalculateRatesResponseBodySchema,
  CarrierNameSchema,
  CarrierNameWithSettingsSchema,
  CompareBulkRatesRequestBodySchema,
  CompareBulkRatesResponseBodySchema,
  ConnectCarrierResponseBodySchema,
  ConnectInsurerRequestBodySchema,
  ConnectInsurerResponseBodySchema,
  CreateBatchRequestBodySchema,
  CreateBatchResponseBodySchema,
  CreateLabelFromRateResponseBodySchema,
  CreateLabelFromShipmentResponseBodySchema,
  CreateLabelRequestBodySchema,
  CreateLabelResponseBodySchema,
  CreateManifestRequestBodySchema,
  CreateManifestResponseBodySchema,
  CreatePackageTypeRequestBodySchema,
  CreatePackageTypeResponseBodySchema,
  CreateReturnLabelResponseBodySchema,
  CreateShipmentsRequestBodySchema,
  CreateShipmentsResponseBodySchema,
  CreateTagResponseBodySchema,
  CreateWarehouseRequestBodySchema,
  CreateWarehouseResponseBodySchema,
  CreateWebhookRequestBodySchema,
  CreateWebhookResponseBodySchema,
  DateTimeSchema,
  DeletePickupByIdResponseBodySchema,
  DisconnectInsurerResponseBodySchema,
  DisplaySchemeSchema,
  EmptyResponseBodySchema,
  EstimateRatesRequestBodySchema,
  EstimateRatesResponseBodySchema,
  GetBatchByExternalIdResponseBodySchema,
  GetBatchByIdResponseBodySchema,
  GetCarrierByIdResponseBodySchema,
  GetCarrierOptionsResponseBodySchema,
  GetCarrierSettingsResponseBodySchema,
  GetCarriersResponseBodySchema,
  GetInsuranceBalanceResponseBodySchema,
  GetLabelByExternalShipmentIdResponseBodySchema,
  GetLabelByIdResponseBodySchema,
  GetManifestByIdResponseBodySchema,
  GetPackageTypeByIdResponseBodySchema,
  GetPickupByIdResponseBodySchema,
  GetPickupsResponseBodySchema,
  GetRateByIdResponseBodySchema,
  GetServicePointByIdResponseBodySchema,
  GetServicePointsRequestSchema,
  GetShipmentByExternalIdResponseBodySchema,
  GetShipmentByIdResponseBodySchema,
  GetTrackingLogFromLabelResponseBodySchema,
  GetTrackingLogResponseBodySchema,
  GetWarehouseByIdResponseBodySchema,
  GetWebhookByIdResponseBodySchema,
  ImageIdSchema,
  LabelChargeEventSchema,
  LabelDownloadTypeSchema,
  LabelFormatSchema,
  LabelLayoutSchema,
  LabelStatusSchema,
  ListBatchErrorsResponseBodySchema,
  ListBatchesResponseBodySchema,
  ListCarrierPackageTypesResponseBodySchema,
  ListCarrierServicesResponseBodySchema,
  ListLabelsResponseBodySchema,
  ListManifestsResponseBodySchema,
  ListPackageTypesResponseBodySchema,
  ListServicePointsResponseBodySchema,
  ListShipmentRatesResponseBodySchema,
  ListShipmentsResponseBodySchema,
  ListTagsResponseBodySchema,
  ListWarehousesResponseBodySchema,
  ListWebhooksResponseBodySchema,
  ParseAddressRequestBodySchema,
  ParseAddressResponseBodySchema,
  ParseShipmentRequestBodySchema,
  ParseShipmentResponseBodySchema,
  PickupResourceIdSchema,
  RedirectSchema,
  SchedulePickupRequestBodySchema,
  SchedulePickupResponseBodySchema,
  SeIdSchema,
  ServiceCodeSchema,
  ShipmentStatusSchema,
  ShipmentsSortBySchema,
  SortDirSchema,
  TagNameSchema,
  TagShipmentResponseBodySchema,
  TokensGetEphemeralTokenResponseBodyYamlSchema,
  UpdateShipmentResponseBodySchema,
  UrlSchema,
  ValidateAddressRequestBodySchema,
  ValidateAddressResponseBodySchema,
  ValidateAddressSchema,
  VoidLabelResponseBodySchema,
} from '../components'

export const putV1AddressesRecognize = os
  .route({
    method: 'PUT',
    path: '/v1/addresses/recognize',
    tags: ['addresses'],
    summary: 'Parse an address',
    description:
      "The address-recognition API makes it easy for you to extract address data from unstructured text, including the recipient name, line 1, line 2, city, postal code, and more.\n\nData often enters your system as unstructured text (for example: emails, SMS messages, support tickets, or other documents). ShipEngine's address-recognition API helps you extract meaningful, structured data from this unstructured text. The parsed address data is returned in the same structure that's used for other ShipEngine APIs, such as address validation, rate quotes, and shipping labels.\n\n> **Note:** Address recognition is currently supported for the United States, Canada, Australia, New Zealand, the United Kingdom, and Ireland.\n",
    successDescription:
      'Returns the parsed address, as well as a confidence score and a list of all the entities that were recognized in the text.\n',
  })
  .input(ParseAddressRequestBodySchema)
  .output(ParseAddressResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AddressesValidate = os
  .route({
    method: 'POST',
    path: '/v1/addresses/validate',
    tags: ['addresses'],
    summary: 'Validate An Address',
    description:
      'Address validation ensures accurate addresses and can lead to reduced shipping costs by preventing address correction surcharges.\nShipEngine cross references multiple databases to validate addresses and identify potential deliverability issues.\n',
    successDescription: 'The request was a success.',
  })
  .input(ValidateAddressRequestBodySchema)
  .output(ValidateAddressResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Batches = os
  .route({
    method: 'GET',
    path: '/v1/batches',
    tags: ['batches'],
    summary: 'List Batches',
    description: 'List Batches associated with your Shipengine account',
    successDescription: 'The request was a success.',
  })
  .input(
    v.object({
      status: v.optional(BatchStatusSchema),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
      sort_dir: v.optional(v.optional(SortDirSchema, 'desc')),
      batch_number: v.optional(v.string()),
      sort_by: v.optional(BatchesSortBySchema),
    }),
  )
  .output(ListBatchesResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Batches = os
  .route({
    method: 'POST',
    path: '/v1/batches',
    tags: ['batches'],
    summary: 'Create A Batch',
    description: 'Create a Batch',
    successDescription: 'The requested object creation was a success.',
  })
  .input(CreateBatchRequestBodySchema)
  .output(CreateBatchResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BatchesExternalBatchIdExternalBatchId = os
  .route({
    method: 'GET',
    path: '/v1/batches/external_batch_id/{external_batch_id}',
    tags: ['batches'],
    summary: 'Get Batch By External ID',
    description: 'Get Batch By External ID',
    successDescription: 'The request was a success.',
  })
  .input(v.object({ external_batch_id: v.string() }))
  .output(GetBatchByExternalIdResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BatchesBatchId = os
  .route({
    method: 'GET',
    path: '/v1/batches/{batch_id}',
    tags: ['batches'],
    summary: 'Get Batch By ID',
    description: 'Get Batch By ID',
    successDescription: 'The request was a success.',
  })
  .input(v.object({ batch_id: SeIdSchema }))
  .output(GetBatchByIdResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1BatchesBatchId = os
  .route({
    method: 'PUT',
    path: '/v1/batches/{batch_id}',
    tags: ['batches'],
    summary: 'Update Batch By Id',
    description: 'Update Batch By Id',
    successStatus: 204,
    successDescription: 'The request was successful.',
  })
  .input(v.object({ batch_id: SeIdSchema }))
  .output(EmptyResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1BatchesBatchId = os
  .route({
    method: 'DELETE',
    path: '/v1/batches/{batch_id}',
    tags: ['batches'],
    summary: 'Delete Batch By Id',
    description: 'Delete Batch By Id',
    successStatus: 204,
    successDescription: 'The request was successful.',
  })
  .input(v.object({ batch_id: SeIdSchema }))
  .output(EmptyResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1BatchesBatchIdAdd = os
  .route({
    method: 'POST',
    path: '/v1/batches/{batch_id}/add',
    tags: ['batches'],
    summary: 'Add to a Batch',
    description: 'Add a Shipment or Rate to a Batch',
    successStatus: 204,
    successDescription: 'The request was successful.',
  })
  .input(v.object({ batch_id: SeIdSchema }))
  .output(EmptyResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BatchesBatchIdErrors = os
  .route({
    method: 'GET',
    path: '/v1/batches/{batch_id}/errors',
    tags: ['batches'],
    summary: 'Get Batch Errors',
    description:
      'Error handling in batches are handled differently than in a single synchronous request.\nYou must retrieve the status of your batch by [getting a batch](https://www.shipengine.com/docs/reference/get-batch-by-id/) and getting an overview of the statuses or you can list errors directly here below to get detailed information about the errors.\n',
    successDescription: 'The request was a success.',
  })
  .input(
    v.object({
      batch_id: SeIdSchema,
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      pagesize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      ),
    }),
  )
  .output(ListBatchErrorsResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1BatchesBatchIdProcessLabels = os
  .route({
    method: 'POST',
    path: '/v1/batches/{batch_id}/process/labels',
    tags: ['batches'],
    summary: 'Process Batch ID Labels',
    description: 'Process Batch ID Labels',
    successStatus: 204,
    successDescription: 'The request was successful.',
  })
  .input(
    v.object({
      batch_id: SeIdSchema,
      display_scheme: v.optional(
        v.pipe(
          v.optional(DisplaySchemeSchema, 'label'),
          v.description('The display format that the label should be shown in.'),
        ),
      ),
      label_format: v.optional(v.optional(LabelFormatSchema, 'pdf')),
      label_layout: v.optional(v.optional(LabelLayoutSchema, '4x6')),
      ship_date: v.optional(
        v.pipe(DateTimeSchema, v.description('The Ship date the batch is being processed for')),
      ),
    }),
  )
  .output(EmptyResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1BatchesBatchIdRemove = os
  .route({
    method: 'POST',
    path: '/v1/batches/{batch_id}/remove',
    tags: ['batches'],
    summary: 'Remove From Batch',
    description: 'Remove a shipment or rate from a batch',
    successStatus: 204,
    successDescription: 'The request was successful.',
  })
  .input(v.object({ batch_id: SeIdSchema }))
  .output(EmptyResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Carriers = os
  .route({
    method: 'GET',
    path: '/v1/carriers',
    tags: ['carriers'],
    summary: 'List Carriers',
    description: 'List all carriers that have been added to this account',
    successDescription: 'The request was a success.',
  })
  .output(GetCarriersResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CarriersCarrierId = os
  .route({
    method: 'GET',
    path: '/v1/carriers/{carrier_id}',
    tags: ['carriers'],
    summary: 'Get Carrier By ID',
    description: 'Retrive carrier info by ID',
    successDescription: 'The request was a success.',
  })
  .input(v.object({ carrier_id: SeIdSchema }))
  .output(GetCarrierByIdResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1CarriersCarrierIdAddFunds = os
  .route({
    method: 'PUT',
    path: '/v1/carriers/{carrier_id}/add_funds',
    tags: ['carriers'],
    summary: 'Add Funds To Carrier',
    description: 'Add Funds To A Carrier',
    successDescription: 'The request was a success.',
  })
  .input(v.object({ carrier_id: SeIdSchema }))
  .output(AddFundsToCarrierResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CarriersCarrierIdOptions = os
  .route({
    method: 'GET',
    path: '/v1/carriers/{carrier_id}/options',
    tags: ['carriers'],
    summary: 'Get Carrier Options',
    description: 'Get a list of the options available for the carrier',
    successDescription: 'The request was a success.',
  })
  .input(v.object({ carrier_id: SeIdSchema }))
  .output(GetCarrierOptionsResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CarriersCarrierIdPackages = os
  .route({
    method: 'GET',
    path: '/v1/carriers/{carrier_id}/packages',
    tags: ['carriers'],
    summary: 'List Carrier Package Types',
    description: 'List the package types associated with the carrier',
    successDescription: 'The request was a success.',
  })
  .input(v.object({ carrier_id: SeIdSchema }))
  .output(ListCarrierPackageTypesResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CarriersCarrierIdServices = os
  .route({
    method: 'GET',
    path: '/v1/carriers/{carrier_id}/services',
    tags: ['carriers'],
    summary: 'List Carrier Services',
    description: 'List the services associated with the carrier ID',
    successDescription: 'The request was a success.',
  })
  .input(v.object({ carrier_id: SeIdSchema }))
  .output(ListCarrierServicesResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectionsCarriersCarrierName = os
  .route({
    method: 'POST',
    path: '/v1/connections/carriers/{carrier_name}',
    tags: ['carrier_accounts'],
    summary: 'Connect a carrier account',
    description: 'Connect a carrier account',
    successDescription: 'The request was a success.',
  })
  .input(v.object({ carrier_name: CarrierNameSchema }))
  .output(ConnectCarrierResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ConnectionsCarriersCarrierNameCarrierId = os
  .route({
    method: 'DELETE',
    path: '/v1/connections/carriers/{carrier_name}/{carrier_id}',
    tags: ['carrier_accounts'],
    summary: 'Disconnect a carrier',
    description: 'Disconnect a carrier',
    successStatus: 204,
    successDescription: 'The request was successful.',
  })
  .input(v.object({ carrier_name: CarrierNameSchema, carrier_id: SeIdSchema }))
  .output(EmptyResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ConnectionsCarriersCarrierNameCarrierIdSettings = os
  .route({
    method: 'GET',
    path: '/v1/connections/carriers/{carrier_name}/{carrier_id}/settings',
    tags: ['carrier_accounts'],
    summary: 'Get carrier settings',
    description: 'Get carrier settings',
    successDescription: 'The request was a success.',
  })
  .input(v.object({ carrier_name: CarrierNameWithSettingsSchema, carrier_id: SeIdSchema }))
  .output(GetCarrierSettingsResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ConnectionsCarriersCarrierNameCarrierIdSettings = os
  .route({
    method: 'PUT',
    path: '/v1/connections/carriers/{carrier_name}/{carrier_id}/settings',
    tags: ['carrier_accounts'],
    summary: 'Update carrier settings',
    description: 'Update carrier settings',
    successStatus: 204,
    successDescription: 'The request was successful.',
  })
  .input(v.object({ carrier_name: CarrierNameWithSettingsSchema, carrier_id: SeIdSchema }))
  .output(EmptyResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectionsInsuranceShipsurance = os
  .route({
    method: 'POST',
    path: '/v1/connections/insurance/shipsurance',
    tags: ['insurance'],
    summary: 'Connect a Shipsurance Account',
    description: 'Connect a Shipsurance Account',
    successDescription: 'The request was a success',
  })
  .input(ConnectInsurerRequestBodySchema)
  .output(ConnectInsurerResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ConnectionsInsuranceShipsurance = os
  .route({
    method: 'DELETE',
    path: '/v1/connections/insurance/shipsurance',
    tags: ['insurance'],
    summary: 'Disconnect a Shipsurance Account',
    description: 'Disconnect a Shipsurance Account',
    successDescription: 'The request was a success',
  })
  .output(DisconnectInsurerResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1DownloadsDirSubdirFilename = os
  .route({
    method: 'GET',
    path: '/v1/downloads/{dir}/{subdir}/{filename}',
    tags: ['downloads'],
    summary: 'Download File',
    description: 'Get File',
    successDescription: 'The request was a success',
  })
  .input(
    v.object({
      subdir: v.string(),
      filename: v.string(),
      dir: v.string(),
      download: v.optional(v.string()),
      rotation: v.optional(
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
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1EnvironmentWebhooks = os
  .route({
    method: 'GET',
    path: '/v1/environment/webhooks',
    tags: ['webhooks'],
    summary: 'List Webhooks',
    description: 'List all webhooks currently enabled for the account.',
    successDescription: 'The request was a success.',
  })
  .output(ListWebhooksResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1EnvironmentWebhooks = os
  .route({
    method: 'POST',
    path: '/v1/environment/webhooks',
    tags: ['webhooks'],
    summary: 'Create a Webhook',
    description: 'Create a webook for specific events in the environment.',
    successDescription: 'The request was a success.',
  })
  .input(CreateWebhookRequestBodySchema)
  .output(CreateWebhookResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1EnvironmentWebhooksWebhookId = os
  .route({
    method: 'GET',
    path: '/v1/environment/webhooks/{webhook_id}',
    tags: ['webhooks'],
    summary: 'Get Webhook By ID',
    description: 'Retrieve individual webhook by an ID',
    successDescription: 'The request was a success.',
  })
  .input(v.object({ webhook_id: SeIdSchema }))
  .output(GetWebhookByIdResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1EnvironmentWebhooksWebhookId = os
  .route({
    method: 'PUT',
    path: '/v1/environment/webhooks/{webhook_id}',
    tags: ['webhooks'],
    summary: 'Update a Webhook',
    description: 'Update the webhook url property',
    successStatus: 204,
    successDescription: 'The request was successful.',
  })
  .input(
    v.object({
      webhook_id: SeIdSchema,
      url: v.optional(
        v.pipe(
          UrlSchema,
          v.description('The url that the wehbook sends the request'),
          v.metadata({ examples: ['https://[YOUR ENDPOINT ID].x.requestbin.com'] }),
        ),
      ),
    }),
  )
  .output(EmptyResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1EnvironmentWebhooksWebhookId = os
  .route({
    method: 'DELETE',
    path: '/v1/environment/webhooks/{webhook_id}',
    tags: ['webhooks'],
    summary: 'Delete Webhook By ID',
    description: 'Delete a webhook',
    successStatus: 204,
    successDescription: 'The request was successful.',
  })
  .input(v.object({ webhook_id: SeIdSchema }))
  .output(EmptyResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1InsuranceShipsuranceAddFunds = os
  .route({
    method: 'PATCH',
    path: '/v1/insurance/shipsurance/add_funds',
    tags: ['insurance'],
    summary: 'Add Funds To Insurance',
    description:
      "You may need to auto fund your account from time to time. For example, if you don't normally ship items over $100,\nand may want to add funds to insurance rather than keeping the account funded.\n",
    successDescription: 'The request was a success.',
  })
  .input(AddFundsToInsuranceRequestBodySchema)
  .output(AddFundsToInsuranceResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1InsuranceShipsuranceBalance = os
  .route({
    method: 'GET',
    path: '/v1/insurance/shipsurance/balance',
    tags: ['insurance'],
    summary: 'Get Insurance Funds Balance',
    description: 'Retrieve the balance of your Shipsurance account.',
    successDescription: 'The request was a success.',
  })
  .output(GetInsuranceBalanceResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Labels = os
  .route({
    method: 'GET',
    path: '/v1/labels',
    tags: ['labels'],
    summary: 'List labels',
    description:
      "This endpoint returns a list of labels that you've [created](https://www.shipengine.com/docs/labels/create-a-label/). You can optionally filter the results as well as control their sort order and the number of results returned at a time.\n\nBy default, all labels are returned, 25 at a time, starting with the most recently created ones.  You can combine multiple filter options to narrow-down the results.  For example, if you only want to get your UPS labels for your east coast warehouse you could query by both `warehouse_id` and `carrier_id`\n",
    successDescription:
      'The response includes a `labels` array containing a page of results (as determined by the `page_size` query parameter).  It also includes other useful information, such as the total number of labels that match the query criteria, the number of pages of results, and the URLs of the first, last, next, and previous pages of results.\n',
  })
  .input(
    v.object({
      label_status: v.optional(LabelStatusSchema),
      service_code: v.optional(ServiceCodeSchema),
      carrier_id: v.optional(SeIdSchema),
      tracking_number: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      batch_id: v.optional(SeIdSchema),
      rate_id: v.optional(SeIdSchema),
      shipment_id: v.optional(SeIdSchema),
      warehouse_id: v.optional(SeIdSchema),
      created_at_start: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      created_at_end: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
      sort_dir: v.optional(v.optional(SortDirSchema, 'desc')),
      sort_by: v.optional(v.optional(v.picklist(['modified_at', 'created_at']), 'created_at')),
    }),
  )
  .output(ListLabelsResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Labels = os
  .route({
    method: 'POST',
    path: '/v1/labels',
    tags: ['labels'],
    summary: 'Purchase Label',
    description: 'Purchase and print a label for shipment',
    successDescription: 'The requested object creation was a success.',
  })
  .input(CreateLabelRequestBodySchema)
  .output(CreateLabelResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1LabelsExternalShipmentIdExternalShipmentId = os
  .route({
    method: 'GET',
    path: '/v1/labels/external_shipment_id/{external_shipment_id}',
    tags: ['labels'],
    summary: 'Get Label By External Shipment ID',
    description:
      'Find a label by using the external shipment id that was used during label creation\n',
    successDescription: 'The requested object creation was a success.',
  })
  .input(
    v.object({
      external_shipment_id: v.string(),
      label_download_type: v.optional(LabelDownloadTypeSchema),
    }),
  )
  .output(GetLabelByExternalShipmentIdResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1LabelsRatesRateId = os
  .route({
    method: 'POST',
    path: '/v1/labels/rates/{rate_id}',
    tags: ['labels'],
    summary: 'Purchase Label with Rate ID',
    description:
      'When retrieving rates for shipments using the `/rates` endpoint, the returned information contains a `rate_id` property that can be used\nto generate a label without having to refill in the shipment information repeatedly.\n',
    successDescription: 'The requested object creation was a success.',
  })
  .input(v.object({ rate_id: SeIdSchema }))
  .output(CreateLabelFromRateResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1LabelsShipmentShipmentId = os
  .route({
    method: 'POST',
    path: '/v1/labels/shipment/{shipment_id}',
    tags: ['labels'],
    summary: 'Purchase Label with Shipment ID',
    description:
      'Purchase a label using a shipment ID that has already been created with the desired address and\npackage info.\n',
    successDescription: 'The requested object creation was a success.',
  })
  .input(
    v.object({
      shipment_id: SeIdSchema,
      display_scheme: v.optional(
        v.pipe(
          v.optional(DisplaySchemeSchema, 'label'),
          v.description('The display format that the label should be shown in.'),
        ),
      ),
      label_download_type: v.optional(LabelDownloadTypeSchema),
      label_format: v.optional(v.optional(LabelFormatSchema, 'pdf')),
      label_layout: v.optional(v.optional(LabelLayoutSchema, '4x6')),
      validate_address: v.optional(ValidateAddressSchema),
    }),
  )
  .output(CreateLabelFromShipmentResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1LabelsLabelId = os
  .route({
    method: 'GET',
    path: '/v1/labels/{label_id}',
    tags: ['labels'],
    summary: 'Get Label By ID',
    description: 'Retrieve information for individual labels.',
    successDescription: 'The request was a success.',
  })
  .input(
    v.object({ label_id: SeIdSchema, label_download_type: v.optional(LabelDownloadTypeSchema) }),
  )
  .output(GetLabelByIdResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1LabelsLabelIdReturn = os
  .route({
    method: 'POST',
    path: '/v1/labels/{label_id}/return',
    tags: ['labels'],
    summary: 'Create a return label',
    description: 'Create a return label',
    successDescription: 'The request was a success.',
  })
  .input(
    v.object({
      label_id: SeIdSchema,
      charge_event: v.optional(
        v.pipe(LabelChargeEventSchema, v.description('The label charge event.\n')),
      ),
      display_scheme: v.optional(
        v.pipe(
          v.optional(DisplaySchemeSchema, 'label'),
          v.description('The display format that the label should be shown in.'),
        ),
      ),
      label_download_type: v.optional(
        v.pipe(v.optional(LabelDownloadTypeSchema, 'url'), v.metadata({ writeOnly: true })),
      ),
      label_format: v.optional(
        v.pipe(
          v.optional(LabelFormatSchema, 'pdf'),
          v.description(
            'The file format that you want the label to be in.  We recommend `pdf` format because it is supported by all carriers, whereas some carriers do not support the `png` or `zpl` formats.\n',
          ),
        ),
      ),
      label_image_id: v.optional(
        v.pipe(
          v.nullable(ImageIdSchema),
          v.description('The label image resource that was used to create a custom label image.'),
        ),
      ),
      label_layout: v.optional(
        v.pipe(
          v.optional(LabelLayoutSchema, '4x6'),
          v.description(
            'The layout (size) that you want the label to be in.  The `label_format` determines which sizes are allowed.  `4x6` is supported for all label formats, whereas `letter` (8.5" x 11") is only supported for `pdf` format.\n',
          ),
        ),
      ),
    }),
  )
  .output(CreateReturnLabelResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1LabelsLabelIdTrack = os
  .route({
    method: 'GET',
    path: '/v1/labels/{label_id}/track',
    tags: ['labels'],
    summary: 'Get Label Tracking Information',
    description: "Retrieve the label's tracking information",
    successDescription: 'The request was a success.',
  })
  .input(v.object({ label_id: SeIdSchema }))
  .output(GetTrackingLogFromLabelResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1LabelsLabelIdVoid = os
  .route({
    method: 'PUT',
    path: '/v1/labels/{label_id}/void',
    tags: ['labels'],
    summary: 'Void a Label By ID',
    description: 'Void a label by ID to get a refund.',
    successDescription: 'The request was a success.',
  })
  .input(v.object({ label_id: SeIdSchema }))
  .output(VoidLabelResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Manifests = os
  .route({
    method: 'GET',
    path: '/v1/manifests',
    tags: ['manifests'],
    summary: 'List Manifests',
    description:
      'Similar to querying shipments, we allow you to query manifests since there will likely be a large number over a long period of time.',
    successDescription: 'The request was a success.',
  })
  .input(
    v.object({
      warehouse_id: v.optional(SeIdSchema),
      ship_date_start: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      ship_date_end: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      created_at_start: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      created_at_end: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      carrier_id: v.optional(SeIdSchema),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
      label_ids: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^se(-[a-z0-9]+)+$/),
                  v.minCodePoints(1),
                  v.maxCodePoints(25),
                ),
                v.description(
                  'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
                ),
                v.metadata({ examples: ['se-28529731'] }),
              ),
            ),
          ),
          v.description('Array of label ids'),
        ),
      ),
    }),
  )
  .output(ListManifestsResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Manifests = os
  .route({
    method: 'POST',
    path: '/v1/manifests',
    tags: ['manifests'],
    summary: 'Create Manifest',
    description:
      "Each ShipEngine manifest is created for a specific warehouse, so you'll need to provide the warehouse_id\nrather than the ship_from address. You can create a warehouse for each location that you want to create manifests for.\n",
    successDescription: 'The request was a success.',
  })
  .input(CreateManifestRequestBodySchema)
  .output(CreateManifestResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ManifestsRequestsManifestRequestId = os
  .route({
    method: 'GET',
    path: '/v1/manifests/requests/{manifest_request_id}',
    tags: ['manifests'],
    summary: 'Get Manifest Request By Id',
    description: 'Get Manifest Request By Id',
    successDescription: 'The request was a success.',
  })
  .input(v.object({ manifest_request_id: SeIdSchema }))
  .output(CreateManifestResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ManifestsManifestId = os
  .route({
    method: 'GET',
    path: '/v1/manifests/{manifest_id}',
    tags: ['manifests'],
    summary: 'Get Manifest By Id',
    description: 'Get Manifest By Id',
    successDescription: 'The request was a success.',
  })
  .input(v.object({ manifest_id: SeIdSchema }))
  .output(GetManifestByIdResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Packages = os
  .route({
    method: 'GET',
    path: '/v1/packages',
    tags: ['package_types'],
    summary: 'List Custom Package Types',
    description: 'List the custom package types associated with the account',
    successDescription: 'The request was a success.',
  })
  .output(ListPackageTypesResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Packages = os
  .route({
    method: 'POST',
    path: '/v1/packages',
    tags: ['package_types'],
    summary: 'Create Custom Package Type',
    description: 'Create a custom package type to better assist in getting accurate rate estimates',
    successDescription: 'The request was a success.',
  })
  .input(CreatePackageTypeRequestBodySchema)
  .output(CreatePackageTypeResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1PackagesPackageId = os
  .route({
    method: 'GET',
    path: '/v1/packages/{package_id}',
    tags: ['package_types'],
    summary: 'Get Custom Package Type By ID',
    description: 'Get Custom Package Type by ID',
    successDescription: 'The request was a success.',
  })
  .input(v.object({ package_id: SeIdSchema }))
  .output(GetPackageTypeByIdResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1PackagesPackageId = os
  .route({
    method: 'PUT',
    path: '/v1/packages/{package_id}',
    tags: ['package_types'],
    summary: 'Update Custom Package Type By ID',
    description: 'Update the custom package type object by ID',
    successStatus: 204,
    successDescription: 'The request was successful.',
  })
  .input(v.object({ package_id: SeIdSchema }))
  .output(EmptyResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1PackagesPackageId = os
  .route({
    method: 'DELETE',
    path: '/v1/packages/{package_id}',
    tags: ['package_types'],
    summary: 'Delete A Custom Package By ID',
    description: 'Delete a custom package using the ID',
    successStatus: 204,
    successDescription: 'The request was successful.',
  })
  .input(v.object({ package_id: SeIdSchema }))
  .output(EmptyResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Pickups = os
  .route({
    method: 'GET',
    path: '/v1/pickups',
    tags: ['package_pickups'],
    summary: 'List Scheduled Pickups',
    description: 'List all pickups that have been scheduled for this carrier',
    successDescription: 'The request was a success.',
  })
  .input(
    v.object({
      carrier_id: v.optional(SeIdSchema),
      warehouse_id: v.optional(SeIdSchema),
      created_at_start: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      created_at_end: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
    }),
  )
  .output(GetPickupsResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Pickups = os
  .route({
    method: 'POST',
    path: '/v1/pickups',
    tags: ['package_pickups'],
    summary: 'Schedule a Pickup',
    description: 'Schedule a package pickup with a carrier',
    successDescription: 'The request was a success.',
  })
  .input(SchedulePickupRequestBodySchema)
  .output(SchedulePickupResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1PickupsPickupId = os
  .route({
    method: 'GET',
    path: '/v1/pickups/{pickup_id}',
    tags: ['package_pickups'],
    summary: 'Get Pickup By ID',
    description: 'Get Pickup By ID',
    successDescription: 'The request was a success.',
  })
  .input(v.object({ pickup_id: PickupResourceIdSchema }))
  .output(GetPickupByIdResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1PickupsPickupId = os
  .route({
    method: 'DELETE',
    path: '/v1/pickups/{pickup_id}',
    tags: ['package_pickups'],
    summary: 'Delete a Scheduled Pickup',
    description: 'Delete a previously-scheduled pickup by ID',
    successDescription:
      'Return the `pickup_id` of the scheduled pickup that was successfully deleted\n',
  })
  .input(v.object({ pickup_id: PickupResourceIdSchema }))
  .output(DeletePickupByIdResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Rates = os
  .route({
    method: 'POST',
    path: '/v1/rates',
    tags: ['rates'],
    summary: 'Get Shipping Rates',
    description:
      "It's not uncommon that you want to give your customer the choice between whether they want to ship the fastest, cheapest, or the most trusted route. Most companies don't solely ship things using a single shipping option;\nso we provide functionality to show you all your options!\n",
    successDescription: 'The request was a success.',
  })
  .input(CalculateRatesRequestBodySchema)
  .output(CalculateRatesResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1RatesBulk = os
  .route({
    method: 'POST',
    path: '/v1/rates/bulk',
    tags: ['rates'],
    summary: 'Get Bulk Rates',
    description: 'Get Bulk Shipment Rates',
    successDescription: 'The request was a success.',
  })
  .input(CompareBulkRatesRequestBodySchema)
  .output(CompareBulkRatesResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1RatesEstimate = os
  .route({
    method: 'POST',
    path: '/v1/rates/estimate',
    tags: ['rates'],
    summary: 'Estimate Rates',
    description: 'Get Rate Estimates',
    successDescription: 'The request was a success.',
  })
  .input(EstimateRatesRequestBodySchema)
  .output(EstimateRatesResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1RatesRateId = os
  .route({
    method: 'GET',
    path: '/v1/rates/{rate_id}',
    tags: ['rates'],
    summary: 'Get Rate By ID',
    description: 'Retrieve a previously queried rate by its ID',
    successDescription: 'The request was a success.',
  })
  .input(v.object({ rate_id: SeIdSchema }))
  .output(GetRateByIdResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ServicePointsList = os
  .route({
    method: 'POST',
    path: '/v1/service_points/list',
    tags: ['service_points'],
    summary: 'List Service Points',
    description: 'List carrier service points by location',
    successDescription: 'The request was a success.',
  })
  .input(GetServicePointsRequestSchema)
  .output(ListServicePointsResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ServicePointsCarrierCodeCountryCodeServicePointId = os
  .route({
    method: 'GET',
    path: '/v1/service_points/{carrier_code}/{country_code}/{service_point_id}',
    tags: ['service_points'],
    summary: 'Get Service Point By ID',
    description: 'Returns a carrier service point by using the service_point_id',
    successDescription: 'The request was a success.',
  })
  .input(
    v.object({
      carrier_code: v.pipe(v.string(), v.minCodePoints(1)),
      country_code: v.pipe(v.string(), v.codePoints(2)),
      service_point_id: v.string(),
    }),
  )
  .output(GetServicePointByIdResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Shipments = os
  .route({
    method: 'GET',
    path: '/v1/shipments',
    tags: ['shipments'],
    summary: 'List Shipments',
    description: 'Get list of Shipments',
    successDescription: 'The request was a success.',
  })
  .input(
    v.object({
      shipment_status: v.optional(ShipmentStatusSchema),
      batch_id: v.optional(SeIdSchema),
      tag: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      created_at_start: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      created_at_end: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      modified_at_start: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      modified_at_end: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
      sales_order_id: v.optional(v.string()),
      sort_dir: v.optional(v.optional(SortDirSchema, 'desc')),
      sort_by: v.optional(ShipmentsSortBySchema),
    }),
  )
  .output(ListShipmentsResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Shipments = os
  .route({
    method: 'POST',
    path: '/v1/shipments',
    tags: ['shipments'],
    summary: 'Create Shipments',
    description: 'Create one or multiple shipments.',
    successDescription: 'The requested object creation was a success.',
  })
  .input(CreateShipmentsRequestBodySchema)
  .output(CreateShipmentsResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ShipmentsExternalShipmentIdExternalShipmentId = os
  .route({
    method: 'GET',
    path: '/v1/shipments/external_shipment_id/{external_shipment_id}',
    tags: ['shipments'],
    summary: 'Get Shipment By External ID',
    description: 'Query Shipments created using your own custom ID convention using this endpint',
    successDescription: 'The request was a success.',
  })
  .input(v.object({ external_shipment_id: v.string() }))
  .output(GetShipmentByExternalIdResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ShipmentsRecognize = os
  .route({
    method: 'PUT',
    path: '/v1/shipments/recognize',
    tags: ['shipments'],
    summary: 'Parse shipping info',
    description:
      "The shipment-recognition API makes it easy for you to extract shipping data from unstructured text, including people's names, addresses, package weights and dimensions, insurance and delivery requirements, and more.\n\nData often enters your system as unstructured text (for example: emails, SMS messages, support tickets, or other documents). ShipEngine's shipment-recognition API helps you extract meaningful, structured data from this unstructured text. The parsed shipment data is returned in the same structure that's used for other ShipEngine APIs, so you can easily use the parsed data to create a shipping label.\n\n> **Note:** Shipment recognition is currently supported for the United States, Canada, Australia, New Zealand, the United Kingdom, and Ireland.\n",
    successDescription:
      'Returns the parsed shipment, as well as a confidence score and a list of all the shipping entities that were recognized in the text.\n',
  })
  .input(ParseShipmentRequestBodySchema)
  .output(ParseShipmentResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ShipmentsShipmentId = os
  .route({
    method: 'GET',
    path: '/v1/shipments/{shipment_id}',
    tags: ['shipments'],
    summary: 'Get Shipment By ID',
    description: 'Get an individual shipment based on its ID',
    successDescription: 'The request was a success.',
  })
  .input(v.object({ shipment_id: SeIdSchema }))
  .output(GetShipmentByIdResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ShipmentsShipmentId = os
  .route({
    method: 'PUT',
    path: '/v1/shipments/{shipment_id}',
    tags: ['shipments'],
    summary: 'Update Shipment By ID',
    description: 'Update a shipment object based on its ID',
    successDescription: 'The request was a success.',
  })
  .input(v.object({ shipment_id: SeIdSchema }))
  .output(UpdateShipmentResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ShipmentsShipmentIdCancel = os
  .route({
    method: 'PUT',
    path: '/v1/shipments/{shipment_id}/cancel',
    tags: ['shipments'],
    summary: 'Cancel a Shipment',
    description:
      'Mark a shipment cancelled, if it is no longer needed or being used by your organized. Any label associated with the shipment needs to be voided first\nAn example use case would be if a batch label creation job is going to run at a set time and only queries `pending` shipments. Marking a shipment as cancelled\nwould remove it from this process\n',
    successStatus: 204,
    successDescription: 'The request was successful.',
  })
  .input(v.object({ shipment_id: SeIdSchema }))
  .output(EmptyResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ShipmentsShipmentIdRates = os
  .route({
    method: 'GET',
    path: '/v1/shipments/{shipment_id}/rates',
    tags: ['shipments'],
    summary: 'Get Shipment Rates',
    description: 'Get Rates for the shipment information associated with the shipment ID',
    successDescription: 'The request was a success.',
  })
  .input(
    v.object({
      shipment_id: SeIdSchema,
      created_at_start: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  )
  .output(ListShipmentRatesResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ShipmentsShipmentIdTagsTagName = os
  .route({
    method: 'POST',
    path: '/v1/shipments/{shipment_id}/tags/{tag_name}',
    tags: ['shipments'],
    summary: 'Add Tag to Shipment',
    description: 'Add a tag to the shipment object',
    successDescription: 'The requested object creation was a success.',
  })
  .input(v.object({ shipment_id: SeIdSchema, tag_name: TagNameSchema }))
  .output(TagShipmentResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ShipmentsShipmentIdTagsTagName = os
  .route({
    method: 'DELETE',
    path: '/v1/shipments/{shipment_id}/tags/{tag_name}',
    tags: ['shipments'],
    summary: 'Remove Tag from Shipment',
    description: 'Remove an existing tag from the Shipment object',
    successStatus: 204,
    successDescription: 'The request was successful.',
  })
  .input(v.object({ shipment_id: SeIdSchema, tag_name: TagNameSchema }))
  .output(EmptyResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Tags = os
  .route({
    method: 'GET',
    path: '/v1/tags',
    tags: ['tags'],
    summary: 'Get Tags',
    description: 'Get a list of all tags associated with an account.',
    successDescription: 'The request was a success.',
  })
  .output(ListTagsResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TagsTagName = os
  .route({
    method: 'POST',
    path: '/v1/tags/{tag_name}',
    tags: ['tags'],
    summary: 'Create a New Tag',
    description: 'Create a new Tag for customizing how you track your shipments',
    successDescription: 'The request was a success.',
  })
  .input(v.object({ tag_name: TagNameSchema }))
  .output(CreateTagResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1TagsTagName = os
  .route({
    method: 'DELETE',
    path: '/v1/tags/{tag_name}',
    tags: ['tags'],
    summary: 'Delete Tag',
    description: 'Delete a tag that is no longer needed',
    successStatus: 204,
    successDescription: 'The request was successful.',
  })
  .input(v.object({ tag_name: TagNameSchema }))
  .output(EmptyResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1TagsTagNameNewTagName = os
  .route({
    method: 'PUT',
    path: '/v1/tags/{tag_name}/{new_tag_name}',
    tags: ['tags'],
    summary: 'Update Tag Name',
    description: 'Change a tag name while still keeping the relevant shipments attached to it',
    successStatus: 204,
    successDescription: 'The request was successful.',
  })
  .input(v.object({ tag_name: TagNameSchema, new_tag_name: TagNameSchema }))
  .output(EmptyResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TokensEphemeral = os
  .route({
    method: 'POST',
    path: '/v1/tokens/ephemeral',
    tags: ['tokens'],
    summary: 'Get Ephemeral Token',
    description:
      'This endpoint returns a token that can be passed to an application for authorized access.  The lifetime of this token is 10 seconds.',
  })
  .input(v.object({ redirect: v.optional(RedirectSchema) }))
  .output(TokensGetEphemeralTokenResponseBodyYamlSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Tracking = os
  .route({
    method: 'GET',
    path: '/v1/tracking',
    tags: ['tracking'],
    summary: 'Get Tracking Information',
    description: 'Retrieve package tracking information',
    successDescription: 'The request was a success.',
  })
  .input(
    v.object({
      carrier_code: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      tracking_number: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    }),
  )
  .output(GetTrackingLogResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TrackingStart = os
  .route({
    method: 'POST',
    path: '/v1/tracking/start',
    tags: ['tracking'],
    summary: 'Start Tracking a Package',
    description:
      'Allows you to subscribe to tracking updates for a package. You specify the carrier_code and tracking_number of the package,\nand receive notifications via webhooks whenever the shipping status changes.\n',
    successStatus: 204,
    successDescription: 'The request was successful.',
  })
  .input(
    v.object({
      carrier_code: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      tracking_number: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    }),
  )
  .output(EmptyResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TrackingStop = os
  .route({
    method: 'POST',
    path: '/v1/tracking/stop',
    tags: ['tracking'],
    summary: 'Stop Tracking a Package',
    description: 'Unsubscribe from tracking updates for a package.',
    successStatus: 204,
    successDescription: 'The request was successful.',
  })
  .input(
    v.object({
      carrier_code: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      tracking_number: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    }),
  )
  .output(EmptyResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Warehouses = os
  .route({
    method: 'GET',
    path: '/v1/warehouses',
    tags: ['warehouses'],
    summary: 'List Warehouses',
    description: 'Retrieve a list of warehouses associated with this account.',
    successDescription: 'The request was a success.',
  })
  .output(ListWarehousesResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Warehouses = os
  .route({
    method: 'POST',
    path: '/v1/warehouses',
    tags: ['warehouses'],
    summary: 'Create Warehouse',
    description:
      'Create a warehouse location that you can use to create shipping items by simply passing in the generated warehouse id.\nIf the return address is not supplied in the request body then it is assumed that the origin address is the return address as well\n',
    successDescription: 'The request was a success.',
  })
  .input(CreateWarehouseRequestBodySchema)
  .output(CreateWarehouseResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WarehousesWarehouseId = os
  .route({
    method: 'GET',
    path: '/v1/warehouses/{warehouse_id}',
    tags: ['warehouses'],
    summary: 'Get Warehouse By Id',
    description: 'Retrieve warehouse data based on the warehouse ID',
    successDescription: 'The request was a success.',
  })
  .input(v.object({ warehouse_id: SeIdSchema }))
  .output(GetWarehouseByIdResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1WarehousesWarehouseId = os
  .route({
    method: 'PUT',
    path: '/v1/warehouses/{warehouse_id}',
    tags: ['warehouses'],
    summary: 'Update Warehouse By Id',
    description: 'Update Warehouse object information',
    successStatus: 204,
    successDescription: 'The request was successful.',
  })
  .input(v.object({ warehouse_id: SeIdSchema }))
  .output(EmptyResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1WarehousesWarehouseId = os
  .route({
    method: 'DELETE',
    path: '/v1/warehouses/{warehouse_id}',
    tags: ['warehouses'],
    summary: 'Delete Warehouse By ID',
    description: 'Delete a warehouse by ID',
    successStatus: 204,
    successDescription: 'The request was successful.',
  })
  .input(v.object({ warehouse_id: SeIdSchema }))
  .output(EmptyResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1WarehousesWarehouseIdSettings = os
  .route({
    method: 'PUT',
    path: '/v1/warehouses/{warehouse_id}/settings',
    tags: ['warehouses'],
    summary: 'Update Warehouse Settings',
    description: 'Update Warehouse settings object information',
    successStatus: 204,
    successDescription: 'The request was successful.',
  })
  .input(
    v.object({
      warehouse_id: SeIdSchema,
      is_default: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description('The default property on the warehouse.'),
          v.metadata({ examples: [true] }),
        ),
      ),
    }),
  )
  .output(EmptyResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
