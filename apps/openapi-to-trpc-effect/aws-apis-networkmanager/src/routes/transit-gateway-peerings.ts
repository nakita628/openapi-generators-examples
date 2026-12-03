import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateTransitGatewayPeeringResponseSchema,
  GetTransitGatewayPeeringResponseSchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const transitGatewayPeeringsRouter = t.router({
  postTransitGatewayPeerings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CoreNetworkId: Schema.String.check(
            Schema.isPattern(/^core-network-([0-9a-f]{8,17})$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({ description: 'The ID of a core network.' }),
          TransitGatewayArn: Schema.String.check(
            Schema.isPattern(/[\s\S]*/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 500, {
              expected: 'a string of at most 500 characters',
            }),
          ).annotate({ description: 'The ARN of the transit gateway for the peering request.' }),
          Tags: Schema.optionalKey(
            Schema.Array(TagSchema).annotate({
              description: 'The list of key-value tags associated with the request.',
            }),
          ),
          ClientToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\s\S]*/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'The client token associated with the request.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateTransitGatewayPeeringResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransitGatewayPeeringsPeeringId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          peeringId: Schema.String.check(
            Schema.isPattern(/^peering-([0-9a-f]{8,17})$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetTransitGatewayPeeringResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
