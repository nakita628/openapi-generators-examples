import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BgpDynamicNeighborListSchema,
  BgpDynamicNeighborSchema,
  FindMetalGatewayById200ResponseSchema,
  IPAssignmentListSchema,
  IPAssignmentSchema,
} from '../components'

const t = initTRPC.create()

export const metalGatewaysRouter = t.router({
  getMetalGatewaysId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          include: Schema.optionalKey(Schema.Array(Schema.String)),
          exclude: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FindMetalGatewayById200ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMetalGatewaysId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          include: Schema.optionalKey(Schema.Array(Schema.String)),
          exclude: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FindMetalGatewayById200ResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetalGatewaysIdBgpDynamicNeighbors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          include: Schema.optionalKey(Schema.Array(Schema.String)),
          exclude: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BgpDynamicNeighborListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetalGatewaysIdBgpDynamicNeighbors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          include: Schema.optionalKey(Schema.Array(Schema.String)),
          exclude: Schema.optionalKey(Schema.Array(Schema.String)),
          bgp_neighbor_range: Schema.String.annotate({
            description: 'Network range of the dynamic BGP neighbor in CIDR format',
            jsonSchemaExamples: ['192.168.1.0/25'],
          }),
          bgp_neighbor_asn: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The ASN of the dynamic BGP neighbor',
            jsonSchemaExamples: [12345],
          }),
          tags: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BgpDynamicNeighborSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetalGatewaysIdIps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          include: Schema.optionalKey(Schema.Array(Schema.String)),
          exclude: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IPAssignmentListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetalGatewaysIdIps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          include: Schema.optionalKey(Schema.Array(Schema.String)),
          exclude: Schema.optionalKey(Schema.Array(Schema.String)),
          address: Schema.String.annotate({
            description:
              "An IP address (or IP Address range) contained within one of the project's IP Reservations",
            jsonSchemaExamples: ['147.75.234.8/31'],
          }),
          next_hop: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
            ),
          ).annotate({
            description: "An IP address contained within the Metal Gateways' IP Reservation range.",
            jsonSchemaExamples: ['192.168.12.13'],
          }),
          customdata: Schema.optionalKey(
            Schema.Unknown.annotate({ description: 'Optional User-defined JSON object value.' }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Optional list of User-defined tags. Can be used by users to provide additional details or context regarding the purpose or usage of this resource.',
              jsonSchemaExamples: [['NY', 'prod', 'public']],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IPAssignmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
