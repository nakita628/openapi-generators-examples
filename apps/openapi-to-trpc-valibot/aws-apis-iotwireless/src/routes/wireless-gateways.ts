import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AssociateWirelessGatewayWithCertificateResponseSchema,
  AssociateWirelessGatewayWithThingResponseSchema,
  BeaconingSchema,
  CreateWirelessGatewayResponseSchema,
  CreateWirelessGatewayTaskResponseSchema,
  DeleteWirelessGatewayResponseSchema,
  DeleteWirelessGatewayTaskResponseSchema,
  DisassociateWirelessGatewayFromCertificateResponseSchema,
  DisassociateWirelessGatewayFromThingResponseSchema,
  GatewayEuiSchema,
  GatewayMaxEirpSchema,
  GetWirelessGatewayCertificateResponseSchema,
  GetWirelessGatewayFirmwareInformationResponseSchema,
  GetWirelessGatewayResponseSchema,
  GetWirelessGatewayStatisticsResponseSchema,
  GetWirelessGatewayTaskResponseSchema,
  JoinEuiFiltersSchema,
  JoinEuiRangeSchema,
  ListWirelessGatewaysResponseSchema,
  NetIdFiltersSchema,
  NetIdSchema,
  RfRegionSchema,
  SubBandsSchema,
  TagSchema,
  UpdateWirelessGatewayResponseSchema,
} from '../components'

const t = initTRPC.create()

export const wirelessGatewaysRouter = t.router({
  getWirelessGatewaysIdCertificate: t.procedure
    .input(v.object({ Id: v.pipe(v.string(), v.maxCodePoints(256)) }))
    .output(GetWirelessGatewayCertificateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWirelessGatewaysIdCertificate: t.procedure
    .input(
      v.object({
        Id: v.pipe(v.string(), v.maxCodePoints(256)),
        IotCertificateId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4096)),
          v.description('The ID of the certificate to associate with the wireless gateway.'),
        ),
      }),
    )
    .output(AssociateWirelessGatewayWithCertificateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWirelessGatewaysIdCertificate: t.procedure
    .input(v.object({ Id: v.pipe(v.string(), v.maxCodePoints(256)) }))
    .output(DisassociateWirelessGatewayFromCertificateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWirelessGatewaysIdThing: t.procedure
    .input(
      v.object({
        Id: v.pipe(v.string(), v.maxCodePoints(256)),
        ThingArn: v.pipe(
          v.string(),
          v.description('The ARN of the thing to associate with the wireless gateway.'),
        ),
      }),
    )
    .output(AssociateWirelessGatewayWithThingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWirelessGatewaysIdThing: t.procedure
    .input(v.object({ Id: v.pipe(v.string(), v.maxCodePoints(256)) }))
    .output(DisassociateWirelessGatewayFromThingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWirelessGateways: t.procedure
    .input(
      v.partial(
        v.object({
          nextToken: v.pipe(v.string(), v.maxCodePoints(4096)),
          maxResults: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(250)),
            v.description('The maximum number of results to return in this operation.'),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .output(ListWirelessGatewaysResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWirelessGateways: t.procedure
    .input(
      v.object({
        Name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description('The name of the new resource.'),
          ),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description('The description of the new resource.'),
          ),
        ),
        LoRaWAN: v.pipe(
          v.partial(
            v.object({
              GatewayEui: v.intersect([
                GatewayEuiSchema,
                v.pipe(v.any(), v.description("The gateway's EUI value.")),
              ]),
              RfRegion: v.intersect([
                RfRegionSchema,
                v.pipe(v.any(), v.description('The frequency band (RFRegion) value.')),
              ]),
              JoinEuiFilters: JoinEuiFiltersSchema,
              NetIdFilters: NetIdFiltersSchema,
              SubBands: SubBandsSchema,
              Beaconing: v.intersect([
                BeaconingSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Beaconing object information, which consists of the data rate and frequency parameters.',
                  ),
                ),
              ]),
              MaxEirp: v.intersect([
                GatewayMaxEirpSchema,
                v.pipe(v.any(), v.description('The MaxEIRP value.')),
              ]),
            }),
          ),
          v.description('LoRaWANGateway object.'),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
            v.description(
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
            ),
          ),
        ),
        ClientRequestToken: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9-_]+$/),
              v.minCodePoints(1),
              v.maxCodePoints(64),
            ),
            v.description(
              'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
            ),
          ),
        ),
      }),
    )
    .output(CreateWirelessGatewayResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWirelessGatewaysIdTasks: t.procedure
    .input(v.object({ Id: v.pipe(v.string(), v.maxCodePoints(256)) }))
    .output(GetWirelessGatewayTaskResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWirelessGatewaysIdTasks: t.procedure
    .input(
      v.object({
        Id: v.pipe(v.string(), v.maxCodePoints(256)),
        WirelessGatewayTaskDefinitionId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/),
            v.maxCodePoints(36),
          ),
          v.description('The ID of the WirelessGatewayTaskDefinition.'),
        ),
      }),
    )
    .output(CreateWirelessGatewayTaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWirelessGatewaysIdTasks: t.procedure
    .input(v.object({ Id: v.pipe(v.string(), v.maxCodePoints(256)) }))
    .output(DeleteWirelessGatewayTaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWirelessGatewaysId: t.procedure
    .input(v.object({ Id: v.pipe(v.string(), v.maxCodePoints(256)) }))
    .output(DeleteWirelessGatewayResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWirelessGatewaysId: t.procedure
    .input(
      v.object({
        Id: v.pipe(v.string(), v.maxCodePoints(256)),
        Name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description('The new name of the resource.'),
          ),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description('The description of the new resource.'),
          ),
        ),
        JoinEuiFilters: v.optional(
          v.pipe(
            v.pipe(v.array(JoinEuiRangeSchema), v.minLength(0), v.maxLength(3)),
            v.description('A list of JoinEuiRange used by LoRa gateways to filter LoRa frames.'),
          ),
        ),
        NetIdFilters: v.optional(
          v.pipe(
            v.pipe(v.array(NetIdSchema), v.minLength(0), v.maxLength(10)),
            v.description(
              'A list of NetId values that are used by LoRa gateways to filter the uplink frames.',
            ),
          ),
        ),
        MaxEirp: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
              v.minValue(0),
              v.maxValue(30),
            ),
            v.description('The MaxEIRP value.'),
          ),
        ),
      }),
    )
    .output(UpdateWirelessGatewayResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWirelessGatewaysIdentifierIdentifierType: t.procedure
    .input(
      v.object({
        Identifier: v.pipe(v.string(), v.maxCodePoints(256)),
        identifierType: v.picklist(['GatewayEui', 'WirelessGatewayId', 'ThingName']),
      }),
    )
    .output(GetWirelessGatewayResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWirelessGatewaysIdFirmwareInformation: t.procedure
    .input(v.object({ Id: v.pipe(v.string(), v.maxCodePoints(256)) }))
    .output(GetWirelessGatewayFirmwareInformationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWirelessGatewaysIdStatistics: t.procedure
    .input(v.object({ Id: v.pipe(v.string(), v.maxCodePoints(256)) }))
    .output(GetWirelessGatewayStatisticsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
