import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeletePeeringResponseSchema, ListPeeringsResponseSchema } from '../components'

const t = initTRPC.create()

export const peeringsRouter = t.router({
  deletePeeringsPeeringId: t.procedure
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
    .output(Schema.toStandardSchemaV1(DeletePeeringResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPeerings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          coreNetworkId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^core-network-([0-9a-f]{8,17})$/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ),
          ),
          peeringType: Schema.optionalKey(Schema.Literal('TRANSIT_GATEWAY')),
          edgeLocation: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\s\S]*/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 63, {
                expected: 'a string of at most 63 characters',
              }),
            ),
          ),
          state: Schema.optionalKey(
            Schema.Literals(['CREATING', 'FAILED', 'AVAILABLE', 'DELETING']),
          ),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            ),
          ),
          nextToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\s\S]*/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListPeeringsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
