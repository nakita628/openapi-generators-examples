import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  AssociateWirelessDeviceWithMulticastGroupResponseSchema,
  CancelMulticastGroupSessionResponseSchema,
  CreateMulticastGroupResponseSchema,
  DeleteMulticastGroupResponseSchema,
  DisassociateWirelessDeviceFromMulticastGroupResponseSchema,
  DlClassSchema,
  DlDrSchema,
  DlFreqSchema,
  GetMulticastGroupResponseSchema,
  GetMulticastGroupSessionResponseSchema,
  ListMulticastGroupsResponseSchema,
  LoRaWANMulticastMetadataSchema,
  PingSlotPeriodSchema,
  SendDataToMulticastGroupResponseSchema,
  SessionStartTimeTimestampSchema,
  SessionTimeoutSchema,
  StartBulkAssociateWirelessDeviceWithMulticastGroupResponseSchema,
  StartBulkDisassociateWirelessDeviceFromMulticastGroupResponseSchema,
  StartMulticastGroupSessionResponseSchema,
  SupportedRfRegionSchema,
  TagSchema,
  UpdateMulticastGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const multicastGroupsRouter = t.router({
  putMulticastGroupsIdWirelessDevice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'The ID of the multicast group.' }),
          WirelessDeviceId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'The ID of the wireless device.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociateWirelessDeviceWithMulticastGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMulticastGroupsIdSession: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'The ID of the multicast group.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetMulticastGroupSessionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMulticastGroupsIdSession: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'The ID of the multicast group.' }),
          LoRaWAN: Schema.Struct({
            DlDr: Schema.optionalKey(DlDrSchema),
            DlFreq: Schema.optionalKey(DlFreqSchema),
            SessionStartTime: Schema.optionalKey(SessionStartTimeTimestampSchema),
            SessionTimeout: Schema.optionalKey(SessionTimeoutSchema),
            PingSlotPeriod: Schema.optionalKey(
              (() => {
                const M0 = PingSlotPeriodSchema
                const M1 = Schema.Unknown.annotate({ description: 'The PingSlotPeriod value.' })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
          }).annotate({ description: 'The LoRaWAN information used with the multicast session.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StartMulticastGroupSessionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMulticastGroupsIdSession: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'The ID of the multicast group.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CancelMulticastGroupSessionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMulticastGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nextToken: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(250),
            ).annotate({
              description: 'The maximum number of results to return in this operation.',
            }),
          ),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListMulticastGroupsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMulticastGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'The name of the multicast group.' }),
          ),
          Description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({ description: 'The description of the new resource.' }),
          ),
          ClientRequestToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9-_]+$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({
              description:
                'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
            }),
          ),
          LoRaWAN: Schema.Struct({
            RfRegion: Schema.optionalKey(SupportedRfRegionSchema),
            DlClass: Schema.optionalKey(DlClassSchema),
          }).annotate({
            description: 'The LoRaWAN information that is to be used with the multicast group.',
          }),
          Tags: Schema.optionalKey(
            Schema.Array(TagSchema)
              .check(Schema.isMinLength(0), Schema.isMaxLength(200))
              .annotate({
                description:
                  'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateMulticastGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMulticastGroupsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'The ID of the multicast group.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetMulticastGroupResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMulticastGroupsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'The ID of the multicast group.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteMulticastGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMulticastGroupsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'The ID of the multicast group.' }),
          Name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'The name of the multicast group.' }),
          ),
          Description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({ description: 'The description of the new resource.' }),
          ),
          LoRaWAN: Schema.optionalKey(
            Schema.Struct({
              RfRegion: Schema.optionalKey(SupportedRfRegionSchema),
              DlClass: Schema.optionalKey(DlClassSchema),
            }).annotate({
              description: 'The LoRaWAN information that is to be used with the multicast group.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateMulticastGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMulticastGroupsIdWirelessDevicesWirelessDeviceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'The ID of the multicast group.' }),
          WirelessDeviceId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'The ID of the wireless device.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DisassociateWirelessDeviceFromMulticastGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMulticastGroupsIdData: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'The ID of the multicast group.' }),
          PayloadData: Schema.String.check(
            Schema.isPattern(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/),
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ).annotate({
            description: 'The binary to be sent to the end device, encoded in base64.',
          }),
          WirelessMetadata: Schema.Struct({
            LoRaWAN: Schema.optionalKey(LoRaWANMulticastMetadataSchema),
          }).annotate({ description: 'Wireless metadata that is to be sent to multicast group.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SendDataToMulticastGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMulticastGroupsIdBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'The ID of the multicast group.' }),
          QueryString: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ).annotate({
              description:
                'Query string used to search for wireless devices as part of the bulk associate and disassociate process.',
            }),
          ),
          Tags: Schema.optionalKey(
            Schema.Array(TagSchema)
              .check(Schema.isMinLength(0), Schema.isMaxLength(200))
              .annotate({
                description:
                  'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
              }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        StartBulkDisassociateWirelessDeviceFromMulticastGroupResponseSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMulticastGroupsIdBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'The ID of the multicast group.' }),
          QueryString: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ).annotate({
              description:
                'Query string used to search for wireless devices as part of the bulk associate and disassociate process.',
            }),
          ),
          Tags: Schema.optionalKey(
            Schema.Array(TagSchema)
              .check(Schema.isMinLength(0), Schema.isMaxLength(200))
              .annotate({
                description:
                  'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
              }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(StartBulkAssociateWirelessDeviceWithMulticastGroupResponseSchema),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
