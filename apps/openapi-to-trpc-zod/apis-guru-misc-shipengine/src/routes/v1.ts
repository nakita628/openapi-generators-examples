import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AddFundsToCarrierRequestBodySchema,
  AddFundsToCarrierResponseBodySchema,
  AddFundsToInsuranceRequestBodySchema,
  AddFundsToInsuranceResponseBodySchema,
  AddToBatchRequestBodySchema,
  BatchStatusSchema,
  BatchesSortBySchema,
  CalculateRatesRequestBodySchema,
  CalculateRatesResponseBodySchema,
  CarrierNameSchema,
  CarrierNameWithSettingsSchema,
  CompareBulkRatesRequestBodySchema,
  CompareBulkRatesResponseBodySchema,
  ConnectCarrierRequestBodySchema,
  ConnectCarrierResponseBodySchema,
  ConnectInsurerRequestBodySchema,
  ConnectInsurerResponseBodySchema,
  CreateBatchRequestBodySchema,
  CreateBatchResponseBodySchema,
  CreateLabelFromRateRequestBodySchema,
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
  RemoveFromBatchRequestBodySchema,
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
  UpdateCarrierSettingsRequestBodySchema,
  UpdatePackageTypeRequestBodySchema,
  UpdateShipmentRequestBodySchema,
  UpdateShipmentResponseBodySchema,
  UpdateWarehouseRequestBodySchema,
  UrlSchema,
  ValidateAddressRequestBodySchema,
  ValidateAddressResponseBodySchema,
  ValidateAddressSchema,
  VoidLabelResponseBodySchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  putV1AddressesRecognize: t.procedure
    .input(ParseAddressRequestBodySchema)
    .output(ParseAddressResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AddressesValidate: t.procedure
    .input(ValidateAddressRequestBodySchema)
    .output(ValidateAddressResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Batches: t.procedure
    .input(
      z.object({
        status: BatchStatusSchema.exactOptional(),
        page: z.int32().min(1).default(1).exactOptional(),
        page_size: z.int32().min(1).default(25).exactOptional(),
        sort_dir: SortDirSchema.default('desc').exactOptional(),
        batch_number: z.string().exactOptional(),
        sort_by: BatchesSortBySchema.exactOptional(),
      }),
    )
    .output(ListBatchesResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Batches: t.procedure
    .input(CreateBatchRequestBodySchema)
    .output(CreateBatchResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BatchesExternalBatchIdExternalBatchId: t.procedure
    .input(z.object({ external_batch_id: z.string() }))
    .output(GetBatchByExternalIdResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BatchesBatchId: t.procedure
    .input(z.object({ batch_id: SeIdSchema }))
    .output(GetBatchByIdResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1BatchesBatchId: t.procedure
    .input(z.object({ batch_id: SeIdSchema }))
    .output(EmptyResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BatchesBatchId: t.procedure
    .input(z.object({ batch_id: SeIdSchema }))
    .output(EmptyResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BatchesBatchIdAdd: t.procedure
    .input(z.object({ batch_id: SeIdSchema, body: AddToBatchRequestBodySchema }))
    .output(EmptyResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BatchesBatchIdErrors: t.procedure
    .input(
      z.object({
        batch_id: SeIdSchema,
        page: z.int32().min(1).default(1).exactOptional(),
        pagesize: z.int32().min(1).exactOptional(),
      }),
    )
    .output(ListBatchErrorsResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BatchesBatchIdProcessLabels: t.procedure
    .input(
      z.object({
        batch_id: SeIdSchema,
        display_scheme: DisplaySchemeSchema.default('label')
          .meta({ description: 'The display format that the label should be shown in.' })
          .exactOptional(),
        label_format: LabelFormatSchema.default('pdf').exactOptional(),
        label_layout: LabelLayoutSchema.default('4x6').exactOptional(),
        ship_date: DateTimeSchema.meta({
          description: 'The Ship date the batch is being processed for',
        }).exactOptional(),
      }),
    )
    .output(EmptyResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BatchesBatchIdRemove: t.procedure
    .input(z.object({ batch_id: SeIdSchema, body: RemoveFromBatchRequestBodySchema }))
    .output(EmptyResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Carriers: t.procedure.output(GetCarriersResponseBodySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1CarriersCarrierId: t.procedure
    .input(z.object({ carrier_id: SeIdSchema }))
    .output(GetCarrierByIdResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CarriersCarrierIdAddFunds: t.procedure
    .input(z.object({ carrier_id: SeIdSchema, body: AddFundsToCarrierRequestBodySchema }))
    .output(AddFundsToCarrierResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CarriersCarrierIdOptions: t.procedure
    .input(z.object({ carrier_id: SeIdSchema }))
    .output(GetCarrierOptionsResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CarriersCarrierIdPackages: t.procedure
    .input(z.object({ carrier_id: SeIdSchema }))
    .output(ListCarrierPackageTypesResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CarriersCarrierIdServices: t.procedure
    .input(z.object({ carrier_id: SeIdSchema }))
    .output(ListCarrierServicesResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsCarriersCarrierName: t.procedure
    .input(z.object({ carrier_name: CarrierNameSchema, body: ConnectCarrierRequestBodySchema }))
    .output(ConnectCarrierResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConnectionsCarriersCarrierNameCarrierId: t.procedure
    .input(z.object({ carrier_name: CarrierNameSchema, carrier_id: SeIdSchema }))
    .output(EmptyResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConnectionsCarriersCarrierNameCarrierIdSettings: t.procedure
    .input(z.object({ carrier_name: CarrierNameWithSettingsSchema, carrier_id: SeIdSchema }))
    .output(GetCarrierSettingsResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ConnectionsCarriersCarrierNameCarrierIdSettings: t.procedure
    .input(
      z.object({
        carrier_name: CarrierNameWithSettingsSchema,
        carrier_id: SeIdSchema,
        body: UpdateCarrierSettingsRequestBodySchema,
      }),
    )
    .output(EmptyResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsInsuranceShipsurance: t.procedure
    .input(ConnectInsurerRequestBodySchema)
    .output(ConnectInsurerResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConnectionsInsuranceShipsurance: t.procedure
    .output(DisconnectInsurerResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DownloadsDirSubdirFilename: t.procedure
    .input(
      z.object({
        subdir: z.string(),
        filename: z.string(),
        dir: z.string(),
        download: z.string().exactOptional(),
        rotation: z.int32().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EnvironmentWebhooks: t.procedure.output(ListWebhooksResponseBodySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1EnvironmentWebhooks: t.procedure
    .input(CreateWebhookRequestBodySchema)
    .output(CreateWebhookResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EnvironmentWebhooksWebhookId: t.procedure
    .input(z.object({ webhook_id: SeIdSchema }))
    .output(GetWebhookByIdResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1EnvironmentWebhooksWebhookId: t.procedure
    .input(
      z.object({
        webhook_id: SeIdSchema,
        url: UrlSchema.meta({
          description: 'The url that the wehbook sends the request',
          examples: ['https://[YOUR ENDPOINT ID].x.requestbin.com'],
        }).exactOptional(),
      }),
    )
    .output(EmptyResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1EnvironmentWebhooksWebhookId: t.procedure
    .input(z.object({ webhook_id: SeIdSchema }))
    .output(EmptyResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1InsuranceShipsuranceAddFunds: t.procedure
    .input(AddFundsToInsuranceRequestBodySchema)
    .output(AddFundsToInsuranceResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InsuranceShipsuranceBalance: t.procedure
    .output(GetInsuranceBalanceResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Labels: t.procedure
    .input(
      z.object({
        label_status: LabelStatusSchema.exactOptional(),
        service_code: ServiceCodeSchema.exactOptional(),
        carrier_id: SeIdSchema.exactOptional(),
        tracking_number: z.string().min(1).exactOptional(),
        batch_id: SeIdSchema.exactOptional(),
        rate_id: SeIdSchema.exactOptional(),
        shipment_id: SeIdSchema.exactOptional(),
        warehouse_id: SeIdSchema.exactOptional(),
        created_at_start: z.iso.datetime({ offset: true }).exactOptional(),
        created_at_end: z.iso.datetime({ offset: true }).exactOptional(),
        page: z.int32().min(1).default(1).exactOptional(),
        page_size: z.int32().min(1).default(25).exactOptional(),
        sort_dir: SortDirSchema.default('desc').exactOptional(),
        sort_by: z.enum(['modified_at', 'created_at']).default('created_at').exactOptional(),
      }),
    )
    .output(ListLabelsResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Labels: t.procedure
    .input(CreateLabelRequestBodySchema)
    .output(CreateLabelResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LabelsExternalShipmentIdExternalShipmentId: t.procedure
    .input(
      z.object({
        external_shipment_id: z.string(),
        label_download_type: LabelDownloadTypeSchema.exactOptional(),
      }),
    )
    .output(GetLabelByExternalShipmentIdResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1LabelsRatesRateId: t.procedure
    .input(z.object({ rate_id: SeIdSchema, body: CreateLabelFromRateRequestBodySchema }))
    .output(CreateLabelFromRateResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1LabelsShipmentShipmentId: t.procedure
    .input(
      z.object({
        shipment_id: SeIdSchema,
        display_scheme: DisplaySchemeSchema.default('label')
          .meta({ description: 'The display format that the label should be shown in.' })
          .exactOptional(),
        label_download_type: LabelDownloadTypeSchema.exactOptional(),
        label_format: LabelFormatSchema.default('pdf').exactOptional(),
        label_layout: LabelLayoutSchema.default('4x6').exactOptional(),
        validate_address: ValidateAddressSchema.exactOptional(),
      }),
    )
    .output(CreateLabelFromShipmentResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LabelsLabelId: t.procedure
    .input(
      z.object({
        label_id: SeIdSchema,
        label_download_type: LabelDownloadTypeSchema.exactOptional(),
      }),
    )
    .output(GetLabelByIdResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1LabelsLabelIdReturn: t.procedure
    .input(
      z.object({
        label_id: SeIdSchema,
        charge_event: LabelChargeEventSchema.meta({
          description: 'The label charge event.\n',
        }).exactOptional(),
        display_scheme: DisplaySchemeSchema.default('label')
          .meta({ description: 'The display format that the label should be shown in.' })
          .exactOptional(),
        label_download_type: LabelDownloadTypeSchema.default('url')
          .meta({ writeOnly: true })
          .exactOptional(),
        label_format: LabelFormatSchema.default('pdf')
          .meta({
            description:
              'The file format that you want the label to be in.  We recommend `pdf` format because it is supported by all carriers, whereas some carriers do not support the `png` or `zpl` formats.\n',
          })
          .exactOptional(),
        label_image_id: ImageIdSchema.nullable()
          .meta({
            description: 'The label image resource that was used to create a custom label image.',
          })
          .exactOptional(),
        label_layout: LabelLayoutSchema.default('4x6')
          .meta({
            description:
              'The layout (size) that you want the label to be in.  The `label_format` determines which sizes are allowed.  `4x6` is supported for all label formats, whereas `letter` (8.5" x 11") is only supported for `pdf` format.\n',
          })
          .exactOptional(),
      }),
    )
    .output(CreateReturnLabelResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LabelsLabelIdTrack: t.procedure
    .input(z.object({ label_id: SeIdSchema }))
    .output(GetTrackingLogFromLabelResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1LabelsLabelIdVoid: t.procedure
    .input(z.object({ label_id: SeIdSchema }))
    .output(VoidLabelResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Manifests: t.procedure
    .input(
      z.object({
        warehouse_id: SeIdSchema.exactOptional(),
        ship_date_start: z.iso.datetime({ offset: true }).exactOptional(),
        ship_date_end: z.iso.datetime({ offset: true }).exactOptional(),
        created_at_start: z.iso.datetime({ offset: true }).exactOptional(),
        created_at_end: z.iso.datetime({ offset: true }).exactOptional(),
        carrier_id: SeIdSchema.exactOptional(),
        page: z.int32().min(1).default(1).exactOptional(),
        page_size: z.int32().min(1).default(25).exactOptional(),
        label_ids: z
          .array(
            z
              .string()
              .regex(/^se(-[a-z0-9]+)+$/)
              .min(1)
              .max(25)
              .meta({
                description:
                  'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
                examples: ['se-28529731'],
              }),
          )
          .meta({ description: 'Array of label ids' })
          .exactOptional(),
      }),
    )
    .output(ListManifestsResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Manifests: t.procedure
    .input(CreateManifestRequestBodySchema)
    .output(CreateManifestResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ManifestsRequestsManifestRequestId: t.procedure
    .input(z.object({ manifest_request_id: SeIdSchema }))
    .output(CreateManifestResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ManifestsManifestId: t.procedure
    .input(z.object({ manifest_id: SeIdSchema }))
    .output(GetManifestByIdResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Packages: t.procedure.output(ListPackageTypesResponseBodySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1Packages: t.procedure
    .input(CreatePackageTypeRequestBodySchema)
    .output(CreatePackageTypeResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PackagesPackageId: t.procedure
    .input(z.object({ package_id: SeIdSchema }))
    .output(GetPackageTypeByIdResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PackagesPackageId: t.procedure
    .input(z.object({ package_id: SeIdSchema, body: UpdatePackageTypeRequestBodySchema }))
    .output(EmptyResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PackagesPackageId: t.procedure
    .input(z.object({ package_id: SeIdSchema }))
    .output(EmptyResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Pickups: t.procedure
    .input(
      z.object({
        carrier_id: SeIdSchema.exactOptional(),
        warehouse_id: SeIdSchema.exactOptional(),
        created_at_start: z.iso.datetime({ offset: true }).exactOptional(),
        created_at_end: z.iso.datetime({ offset: true }).exactOptional(),
        page: z.int32().min(1).default(1).exactOptional(),
        page_size: z.int32().min(1).default(25).exactOptional(),
      }),
    )
    .output(GetPickupsResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Pickups: t.procedure
    .input(SchedulePickupRequestBodySchema)
    .output(SchedulePickupResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PickupsPickupId: t.procedure
    .input(z.object({ pickup_id: PickupResourceIdSchema }))
    .output(GetPickupByIdResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PickupsPickupId: t.procedure
    .input(z.object({ pickup_id: PickupResourceIdSchema }))
    .output(DeletePickupByIdResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Rates: t.procedure
    .input(CalculateRatesRequestBodySchema)
    .output(CalculateRatesResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RatesBulk: t.procedure
    .input(CompareBulkRatesRequestBodySchema)
    .output(CompareBulkRatesResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RatesEstimate: t.procedure
    .input(EstimateRatesRequestBodySchema)
    .output(EstimateRatesResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RatesRateId: t.procedure
    .input(z.object({ rate_id: SeIdSchema }))
    .output(GetRateByIdResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ServicePointsList: t.procedure
    .input(GetServicePointsRequestSchema)
    .output(ListServicePointsResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ServicePointsCarrierCodeCountryCodeServicePointId: t.procedure
    .input(
      z.object({
        carrier_code: z.string().min(1),
        country_code: z.string().length(2),
        service_point_id: z.string(),
      }),
    )
    .output(GetServicePointByIdResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Shipments: t.procedure
    .input(
      z.object({
        shipment_status: ShipmentStatusSchema.exactOptional(),
        batch_id: SeIdSchema.exactOptional(),
        tag: z.string().min(1).exactOptional(),
        created_at_start: z.iso.datetime({ offset: true }).exactOptional(),
        created_at_end: z.iso.datetime({ offset: true }).exactOptional(),
        modified_at_start: z.iso.datetime({ offset: true }).exactOptional(),
        modified_at_end: z.iso.datetime({ offset: true }).exactOptional(),
        page: z.int32().min(1).default(1).exactOptional(),
        page_size: z.int32().min(1).default(25).exactOptional(),
        sales_order_id: z.string().exactOptional(),
        sort_dir: SortDirSchema.default('desc').exactOptional(),
        sort_by: ShipmentsSortBySchema.exactOptional(),
      }),
    )
    .output(ListShipmentsResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Shipments: t.procedure
    .input(CreateShipmentsRequestBodySchema)
    .output(CreateShipmentsResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ShipmentsExternalShipmentIdExternalShipmentId: t.procedure
    .input(z.object({ external_shipment_id: z.string() }))
    .output(GetShipmentByExternalIdResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ShipmentsRecognize: t.procedure
    .input(ParseShipmentRequestBodySchema)
    .output(ParseShipmentResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ShipmentsShipmentId: t.procedure
    .input(z.object({ shipment_id: SeIdSchema }))
    .output(GetShipmentByIdResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ShipmentsShipmentId: t.procedure
    .input(z.object({ shipment_id: SeIdSchema, body: UpdateShipmentRequestBodySchema }))
    .output(UpdateShipmentResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ShipmentsShipmentIdCancel: t.procedure
    .input(z.object({ shipment_id: SeIdSchema }))
    .output(EmptyResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ShipmentsShipmentIdRates: t.procedure
    .input(
      z.object({
        shipment_id: SeIdSchema,
        created_at_start: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(ListShipmentRatesResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ShipmentsShipmentIdTagsTagName: t.procedure
    .input(z.object({ shipment_id: SeIdSchema, tag_name: TagNameSchema }))
    .output(TagShipmentResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ShipmentsShipmentIdTagsTagName: t.procedure
    .input(z.object({ shipment_id: SeIdSchema, tag_name: TagNameSchema }))
    .output(EmptyResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Tags: t.procedure.output(ListTagsResponseBodySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1TagsTagName: t.procedure
    .input(z.object({ tag_name: TagNameSchema }))
    .output(CreateTagResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TagsTagName: t.procedure
    .input(z.object({ tag_name: TagNameSchema }))
    .output(EmptyResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1TagsTagNameNewTagName: t.procedure
    .input(z.object({ tag_name: TagNameSchema, new_tag_name: TagNameSchema }))
    .output(EmptyResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TokensEphemeral: t.procedure
    .input(z.object({ redirect: RedirectSchema.exactOptional() }))
    .output(TokensGetEphemeralTokenResponseBodyYamlSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Tracking: t.procedure
    .input(
      z.object({
        carrier_code: z.string().min(1).exactOptional(),
        tracking_number: z.string().min(1).exactOptional(),
      }),
    )
    .output(GetTrackingLogResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TrackingStart: t.procedure
    .input(
      z.object({
        carrier_code: z.string().min(1).exactOptional(),
        tracking_number: z.string().min(1).exactOptional(),
      }),
    )
    .output(EmptyResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TrackingStop: t.procedure
    .input(
      z.object({
        carrier_code: z.string().min(1).exactOptional(),
        tracking_number: z.string().min(1).exactOptional(),
      }),
    )
    .output(EmptyResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Warehouses: t.procedure.output(ListWarehousesResponseBodySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1Warehouses: t.procedure
    .input(CreateWarehouseRequestBodySchema)
    .output(CreateWarehouseResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WarehousesWarehouseId: t.procedure
    .input(z.object({ warehouse_id: SeIdSchema }))
    .output(GetWarehouseByIdResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WarehousesWarehouseId: t.procedure
    .input(z.object({ warehouse_id: SeIdSchema, body: UpdateWarehouseRequestBodySchema }))
    .output(EmptyResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1WarehousesWarehouseId: t.procedure
    .input(z.object({ warehouse_id: SeIdSchema }))
    .output(EmptyResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WarehousesWarehouseIdSettings: t.procedure
    .input(
      z.object({
        warehouse_id: SeIdSchema,
        is_default: z
          .boolean()
          .nullable()
          .meta({ description: 'The default property on the warehouse.', examples: [true] })
          .exactOptional(),
      }),
    )
    .output(EmptyResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
