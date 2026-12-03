import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(ParseAddressRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ParseAddressResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AddressesValidate: t.procedure
    .input(Schema.toStandardSchemaV1(ValidateAddressRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ValidateAddressResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Batches: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(BatchStatusSchema),
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          page_size: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(25)),
          ),
          sort_dir: SortDirSchema.pipe(Schema.withDecodingDefault(Effect.succeed('desc'))),
          batch_number: Schema.optionalKey(Schema.String),
          sort_by: Schema.optionalKey(BatchesSortBySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListBatchesResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Batches: t.procedure
    .input(Schema.toStandardSchemaV1(CreateBatchRequestBodySchema))
    .output(Schema.toStandardSchemaV1(CreateBatchResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BatchesExternalBatchIdExternalBatchId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ external_batch_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetBatchByExternalIdResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BatchesBatchId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ batch_id: SeIdSchema })))
    .output(Schema.toStandardSchemaV1(GetBatchByIdResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1BatchesBatchId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ batch_id: SeIdSchema })))
    .output(Schema.toStandardSchemaV1(EmptyResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BatchesBatchId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ batch_id: SeIdSchema })))
    .output(Schema.toStandardSchemaV1(EmptyResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BatchesBatchIdAdd: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ batch_id: SeIdSchema, body: AddToBatchRequestBodySchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptyResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BatchesBatchIdErrors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          batch_id: SeIdSchema,
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          pagesize: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListBatchErrorsResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BatchesBatchIdProcessLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          batch_id: SeIdSchema,
          display_scheme: DisplaySchemeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('label')),
          ).annotate({ description: 'The display format that the label should be shown in.' }),
          label_format: LabelFormatSchema.pipe(Schema.withDecodingDefault(Effect.succeed('pdf'))),
          label_layout: LabelLayoutSchema.pipe(Schema.withDecodingDefault(Effect.succeed('4x6'))),
          ship_date: Schema.optionalKey(
            DateTimeSchema.annotate({
              description: 'The Ship date the batch is being processed for',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptyResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BatchesBatchIdRemove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ batch_id: SeIdSchema, body: RemoveFromBatchRequestBodySchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptyResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Carriers: t.procedure
    .output(Schema.toStandardSchemaV1(GetCarriersResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CarriersCarrierId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ carrier_id: SeIdSchema })))
    .output(Schema.toStandardSchemaV1(GetCarrierByIdResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CarriersCarrierIdAddFunds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ carrier_id: SeIdSchema, body: AddFundsToCarrierRequestBodySchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AddFundsToCarrierResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CarriersCarrierIdOptions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ carrier_id: SeIdSchema })))
    .output(Schema.toStandardSchemaV1(GetCarrierOptionsResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CarriersCarrierIdPackages: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ carrier_id: SeIdSchema })))
    .output(Schema.toStandardSchemaV1(ListCarrierPackageTypesResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CarriersCarrierIdServices: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ carrier_id: SeIdSchema })))
    .output(Schema.toStandardSchemaV1(ListCarrierServicesResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsCarriersCarrierName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ carrier_name: CarrierNameSchema, body: ConnectCarrierRequestBodySchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConnectCarrierResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConnectionsCarriersCarrierNameCarrierId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ carrier_name: CarrierNameSchema, carrier_id: SeIdSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptyResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConnectionsCarriersCarrierNameCarrierIdSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ carrier_name: CarrierNameWithSettingsSchema, carrier_id: SeIdSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetCarrierSettingsResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ConnectionsCarriersCarrierNameCarrierIdSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          carrier_name: CarrierNameWithSettingsSchema,
          carrier_id: SeIdSchema,
          body: UpdateCarrierSettingsRequestBodySchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptyResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsInsuranceShipsurance: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectInsurerRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ConnectInsurerResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConnectionsInsuranceShipsurance: t.procedure
    .output(Schema.toStandardSchemaV1(DisconnectInsurerResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DownloadsDirSubdirFilename: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subdir: Schema.String,
          filename: Schema.String,
          dir: Schema.String,
          download: Schema.optionalKey(Schema.String),
          rotation: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EnvironmentWebhooks: t.procedure
    .output(Schema.toStandardSchemaV1(ListWebhooksResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1EnvironmentWebhooks: t.procedure
    .input(Schema.toStandardSchemaV1(CreateWebhookRequestBodySchema))
    .output(Schema.toStandardSchemaV1(CreateWebhookResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EnvironmentWebhooksWebhookId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: SeIdSchema })))
    .output(Schema.toStandardSchemaV1(GetWebhookByIdResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1EnvironmentWebhooksWebhookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhook_id: SeIdSchema,
          url: Schema.optionalKey(
            UrlSchema.annotate({
              description: 'The url that the wehbook sends the request',
              jsonSchemaExamples: ['https://[YOUR ENDPOINT ID].x.requestbin.com'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptyResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1EnvironmentWebhooksWebhookId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: SeIdSchema })))
    .output(Schema.toStandardSchemaV1(EmptyResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1InsuranceShipsuranceAddFunds: t.procedure
    .input(Schema.toStandardSchemaV1(AddFundsToInsuranceRequestBodySchema))
    .output(Schema.toStandardSchemaV1(AddFundsToInsuranceResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InsuranceShipsuranceBalance: t.procedure
    .output(Schema.toStandardSchemaV1(GetInsuranceBalanceResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Labels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          label_status: Schema.optionalKey(LabelStatusSchema),
          service_code: Schema.optionalKey(ServiceCodeSchema),
          carrier_id: Schema.optionalKey(SeIdSchema),
          tracking_number: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          batch_id: Schema.optionalKey(SeIdSchema),
          rate_id: Schema.optionalKey(SeIdSchema),
          shipment_id: Schema.optionalKey(SeIdSchema),
          warehouse_id: Schema.optionalKey(SeIdSchema),
          created_at_start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          created_at_end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          page_size: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(25)),
          ),
          sort_dir: SortDirSchema.pipe(Schema.withDecodingDefault(Effect.succeed('desc'))),
          sort_by: Schema.Literals(['modified_at', 'created_at']).pipe(
            Schema.withDecodingDefault(Effect.succeed('created_at')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListLabelsResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Labels: t.procedure
    .input(Schema.toStandardSchemaV1(CreateLabelRequestBodySchema))
    .output(Schema.toStandardSchemaV1(CreateLabelResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LabelsExternalShipmentIdExternalShipmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_shipment_id: Schema.String,
          label_download_type: Schema.optionalKey(LabelDownloadTypeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetLabelByExternalShipmentIdResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1LabelsRatesRateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ rate_id: SeIdSchema, body: CreateLabelFromRateRequestBodySchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateLabelFromRateResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1LabelsShipmentShipmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shipment_id: SeIdSchema,
          display_scheme: DisplaySchemeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('label')),
          ).annotate({ description: 'The display format that the label should be shown in.' }),
          label_download_type: Schema.optionalKey(LabelDownloadTypeSchema),
          label_format: LabelFormatSchema.pipe(Schema.withDecodingDefault(Effect.succeed('pdf'))),
          label_layout: LabelLayoutSchema.pipe(Schema.withDecodingDefault(Effect.succeed('4x6'))),
          validate_address: Schema.optionalKey(ValidateAddressSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateLabelFromShipmentResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LabelsLabelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          label_id: SeIdSchema,
          label_download_type: Schema.optionalKey(LabelDownloadTypeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetLabelByIdResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1LabelsLabelIdReturn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          label_id: SeIdSchema,
          charge_event: Schema.optionalKey(
            LabelChargeEventSchema.annotate({ description: 'The label charge event.\n' }),
          ),
          display_scheme: DisplaySchemeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('label')),
          ).annotate({ description: 'The display format that the label should be shown in.' }),
          label_download_type: LabelDownloadTypeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('url')),
          ).annotate({ writeOnly: true }),
          label_format: LabelFormatSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('pdf')),
          ).annotate({
            description:
              'The file format that you want the label to be in.  We recommend `pdf` format because it is supported by all carriers, whereas some carriers do not support the `png` or `zpl` formats.\n',
          }),
          label_image_id: Schema.optionalKey(
            Schema.NullOr(ImageIdSchema).annotate({
              description: 'The label image resource that was used to create a custom label image.',
            }),
          ),
          label_layout: LabelLayoutSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('4x6')),
          ).annotate({
            description:
              'The layout (size) that you want the label to be in.  The `label_format` determines which sizes are allowed.  `4x6` is supported for all label formats, whereas `letter` (8.5" x 11") is only supported for `pdf` format.\n',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateReturnLabelResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LabelsLabelIdTrack: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ label_id: SeIdSchema })))
    .output(Schema.toStandardSchemaV1(GetTrackingLogFromLabelResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1LabelsLabelIdVoid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ label_id: SeIdSchema })))
    .output(Schema.toStandardSchemaV1(VoidLabelResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Manifests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          warehouse_id: Schema.optionalKey(SeIdSchema),
          ship_date_start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          ship_date_end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          created_at_start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          created_at_end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          carrier_id: Schema.optionalKey(SeIdSchema),
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          page_size: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(25)),
          ),
          label_ids: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^se(-[a-z0-9]+)+$/),
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 25, {
                  expected: 'a string of at most 25 characters',
                }),
              ).annotate({
                description:
                  'A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.',
                jsonSchemaExamples: ['se-28529731'],
              }),
            ).annotate({ description: 'Array of label ids' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListManifestsResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Manifests: t.procedure
    .input(Schema.toStandardSchemaV1(CreateManifestRequestBodySchema))
    .output(Schema.toStandardSchemaV1(CreateManifestResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ManifestsRequestsManifestRequestId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ manifest_request_id: SeIdSchema })))
    .output(Schema.toStandardSchemaV1(CreateManifestResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ManifestsManifestId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ manifest_id: SeIdSchema })))
    .output(Schema.toStandardSchemaV1(GetManifestByIdResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Packages: t.procedure
    .output(Schema.toStandardSchemaV1(ListPackageTypesResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Packages: t.procedure
    .input(Schema.toStandardSchemaV1(CreatePackageTypeRequestBodySchema))
    .output(Schema.toStandardSchemaV1(CreatePackageTypeResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PackagesPackageId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ package_id: SeIdSchema })))
    .output(Schema.toStandardSchemaV1(GetPackageTypeByIdResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PackagesPackageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ package_id: SeIdSchema, body: UpdatePackageTypeRequestBodySchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptyResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PackagesPackageId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ package_id: SeIdSchema })))
    .output(Schema.toStandardSchemaV1(EmptyResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Pickups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          carrier_id: Schema.optionalKey(SeIdSchema),
          warehouse_id: Schema.optionalKey(SeIdSchema),
          created_at_start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          created_at_end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          page_size: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(25)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetPickupsResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Pickups: t.procedure
    .input(Schema.toStandardSchemaV1(SchedulePickupRequestBodySchema))
    .output(Schema.toStandardSchemaV1(SchedulePickupResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PickupsPickupId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pickup_id: PickupResourceIdSchema })))
    .output(Schema.toStandardSchemaV1(GetPickupByIdResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PickupsPickupId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pickup_id: PickupResourceIdSchema })))
    .output(Schema.toStandardSchemaV1(DeletePickupByIdResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Rates: t.procedure
    .input(Schema.toStandardSchemaV1(CalculateRatesRequestBodySchema))
    .output(Schema.toStandardSchemaV1(CalculateRatesResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RatesBulk: t.procedure
    .input(Schema.toStandardSchemaV1(CompareBulkRatesRequestBodySchema))
    .output(Schema.toStandardSchemaV1(CompareBulkRatesResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RatesEstimate: t.procedure
    .input(Schema.toStandardSchemaV1(EstimateRatesRequestBodySchema))
    .output(Schema.toStandardSchemaV1(EstimateRatesResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RatesRateId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ rate_id: SeIdSchema })))
    .output(Schema.toStandardSchemaV1(GetRateByIdResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ServicePointsList: t.procedure
    .input(Schema.toStandardSchemaV1(GetServicePointsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListServicePointsResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ServicePointsCarrierCodeCountryCodeServicePointId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          carrier_code: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          country_code: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 2, {
              expected: 'a string of 2 characters',
            }),
          ),
          service_point_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetServicePointByIdResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Shipments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shipment_status: Schema.optionalKey(ShipmentStatusSchema),
          batch_id: Schema.optionalKey(SeIdSchema),
          tag: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          created_at_start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          created_at_end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          modified_at_start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          modified_at_end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          page_size: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(25)),
          ),
          sales_order_id: Schema.optionalKey(Schema.String),
          sort_dir: SortDirSchema.pipe(Schema.withDecodingDefault(Effect.succeed('desc'))),
          sort_by: Schema.optionalKey(ShipmentsSortBySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListShipmentsResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Shipments: t.procedure
    .input(Schema.toStandardSchemaV1(CreateShipmentsRequestBodySchema))
    .output(Schema.toStandardSchemaV1(CreateShipmentsResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ShipmentsExternalShipmentIdExternalShipmentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ external_shipment_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetShipmentByExternalIdResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ShipmentsRecognize: t.procedure
    .input(Schema.toStandardSchemaV1(ParseShipmentRequestBodySchema))
    .output(Schema.toStandardSchemaV1(ParseShipmentResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ShipmentsShipmentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ shipment_id: SeIdSchema })))
    .output(Schema.toStandardSchemaV1(GetShipmentByIdResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ShipmentsShipmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ shipment_id: SeIdSchema, body: UpdateShipmentRequestBodySchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateShipmentResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ShipmentsShipmentIdCancel: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ shipment_id: SeIdSchema })))
    .output(Schema.toStandardSchemaV1(EmptyResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ShipmentsShipmentIdRates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shipment_id: SeIdSchema,
          created_at_start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListShipmentRatesResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ShipmentsShipmentIdTagsTagName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ shipment_id: SeIdSchema, tag_name: TagNameSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagShipmentResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ShipmentsShipmentIdTagsTagName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ shipment_id: SeIdSchema, tag_name: TagNameSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptyResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Tags: t.procedure.output(Schema.toStandardSchemaV1(ListTagsResponseBodySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1TagsTagName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ tag_name: TagNameSchema })))
    .output(Schema.toStandardSchemaV1(CreateTagResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TagsTagName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ tag_name: TagNameSchema })))
    .output(Schema.toStandardSchemaV1(EmptyResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1TagsTagNameNewTagName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tag_name: TagNameSchema, new_tag_name: TagNameSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptyResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TokensEphemeral: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ redirect: Schema.optionalKey(RedirectSchema) })),
    )
    .output(Schema.toStandardSchemaV1(TokensGetEphemeralTokenResponseBodyYamlSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Tracking: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          carrier_code: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          tracking_number: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetTrackingLogResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TrackingStart: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          carrier_code: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          tracking_number: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptyResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TrackingStop: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          carrier_code: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          tracking_number: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptyResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Warehouses: t.procedure
    .output(Schema.toStandardSchemaV1(ListWarehousesResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Warehouses: t.procedure
    .input(Schema.toStandardSchemaV1(CreateWarehouseRequestBodySchema))
    .output(Schema.toStandardSchemaV1(CreateWarehouseResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WarehousesWarehouseId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ warehouse_id: SeIdSchema })))
    .output(Schema.toStandardSchemaV1(GetWarehouseByIdResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WarehousesWarehouseId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ warehouse_id: SeIdSchema, body: UpdateWarehouseRequestBodySchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptyResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1WarehousesWarehouseId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ warehouse_id: SeIdSchema })))
    .output(Schema.toStandardSchemaV1(EmptyResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WarehousesWarehouseIdSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          warehouse_id: SeIdSchema,
          is_default: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'The default property on the warehouse.',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptyResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
