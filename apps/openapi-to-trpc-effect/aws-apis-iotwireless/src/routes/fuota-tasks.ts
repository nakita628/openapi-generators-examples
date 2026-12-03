import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AssociateMulticastGroupWithFuotaTaskResponseSchema,
  AssociateWirelessDeviceWithFuotaTaskResponseSchema,
  CreateFuotaTaskResponseSchema,
  DeleteFuotaTaskResponseSchema,
  DisassociateMulticastGroupFromFuotaTaskResponseSchema,
  DisassociateWirelessDeviceFromFuotaTaskResponseSchema,
  GetFuotaTaskResponseSchema,
  ListFuotaTasksResponseSchema,
  ListMulticastGroupsByFuotaTaskResponseSchema,
  StartFuotaTaskResponseSchema,
  StartTimeSchema,
  SupportedRfRegionSchema,
  TagSchema,
  UpdateFuotaTaskResponseSchema,
} from '../components'

const t = initTRPC.create()

export const fuotaTasksRouter = t.router({
  putFuotaTasksIdMulticastGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'The ID of a FUOTA task.' }),
          MulticastGroupId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'The ID of the multicast group.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociateMulticastGroupWithFuotaTaskResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFuotaTasksIdWirelessDevice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'The ID of a FUOTA task.' }),
          WirelessDeviceId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'The ID of the wireless device.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociateWirelessDeviceWithFuotaTaskResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFuotaTasks: t.procedure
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
    .output(Schema.toStandardSchemaV1(ListFuotaTasksResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFuotaTasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'The name of a FUOTA task.' }),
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
          LoRaWAN: Schema.optionalKey(
            Schema.Struct({ RfRegion: Schema.optionalKey(SupportedRfRegionSchema) }).annotate({
              description: 'The LoRaWAN information used with a FUOTA task.',
            }),
          ),
          FirmwareUpdateImage: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 4096, {
              expected: 'a string of at most 4096 characters',
            }),
          ).annotate({
            description:
              'The S3 URI points to a firmware update image that is to be used with a FUOTA task.',
          }),
          FirmwareUpdateRole: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ).annotate({
            description: 'The firmware update role that is to be used with a FUOTA task.',
          }),
          Tags: Schema.optionalKey(
            Schema.Array(TagSchema)
              .check(Schema.isMinLength(0), Schema.isMaxLength(200))
              .annotate({
                description:
                  'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
              }),
          ),
          RedundancyPercent: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({
              description:
                'The percentage of added redundant fragments. For example, if firmware file is 100 bytes and fragment size is 10 bytes, with <code>RedundancyPercent</code> set to 50(%), the final number of encoded fragments is (100 / 10) + (100 / 10 * 50%) = 15.',
            }),
          ),
          FragmentSizeBytes: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description:
                'The size of each fragment in bytes. Currently only supported in fuota tasks with multicast groups.',
            }),
          ),
          FragmentIntervalMS: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description:
                "The interval of sending fragments in milliseconds. Currently the interval will be rounded to the nearest second. Note that this interval only controls the timing when the cloud sends the fragments down. The actual delay of receiving fragments at device side depends on the device's class and the communication delay with the cloud.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateFuotaTaskResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFuotaTasksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'The ID of a FUOTA task.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetFuotaTaskResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFuotaTasksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'The ID of a FUOTA task.' }),
          LoRaWAN: Schema.optionalKey(
            Schema.Struct({ StartTime: Schema.optionalKey(StartTimeSchema) }).annotate({
              description: 'The LoRaWAN information used to start a FUOTA task.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StartFuotaTaskResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFuotaTasksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'The ID of a FUOTA task.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteFuotaTaskResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFuotaTasksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'The ID of a FUOTA task.' }),
          Name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'The name of a FUOTA task.' }),
          ),
          Description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({ description: 'The description of the new resource.' }),
          ),
          LoRaWAN: Schema.optionalKey(
            Schema.Struct({ RfRegion: Schema.optionalKey(SupportedRfRegionSchema) }).annotate({
              description: 'The LoRaWAN information used with a FUOTA task.',
            }),
          ),
          FirmwareUpdateImage: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ).annotate({
              description:
                'The S3 URI points to a firmware update image that is to be used with a FUOTA task.',
            }),
          ),
          FirmwareUpdateRole: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({
              description: 'The firmware update role that is to be used with a FUOTA task.',
            }),
          ),
          RedundancyPercent: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({
              description:
                'The percentage of added redundant fragments. For example, if firmware file is 100 bytes and fragment size is 10 bytes, with <code>RedundancyPercent</code> set to 50(%), the final number of encoded fragments is (100 / 10) + (100 / 10 * 50%) = 15.',
            }),
          ),
          FragmentSizeBytes: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description:
                'The size of each fragment in bytes. Currently only supported in fuota tasks with multicast groups.',
            }),
          ),
          FragmentIntervalMS: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description:
                "The interval of sending fragments in milliseconds. Currently the interval will be rounded to the nearest second. Note that this interval only controls the timing when the cloud sends the fragments down. The actual delay of receiving fragments at device side depends on the device's class and the communication delay with the cloud.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateFuotaTaskResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFuotaTasksIdMulticastGroupsMulticastGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'The ID of a FUOTA task.' }),
          MulticastGroupId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'The ID of the multicast group.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DisassociateMulticastGroupFromFuotaTaskResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFuotaTasksIdWirelessDevicesWirelessDeviceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'The ID of a FUOTA task.' }),
          WirelessDeviceId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'The ID of the wireless device.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DisassociateWirelessDeviceFromFuotaTaskResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFuotaTasksIdMulticastGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'The ID of a FUOTA task.' }),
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
    .output(Schema.toStandardSchemaV1(ListMulticastGroupsByFuotaTaskResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
