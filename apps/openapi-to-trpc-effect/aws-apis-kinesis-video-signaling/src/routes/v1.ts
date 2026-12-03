import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetIceServerConfigResponseSchema,
  SendAlexaOfferToMasterResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1GetIceServerConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ChannelARN: Schema.String.check(
            Schema.isPattern(
              /arn:aws:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ).annotate({
            description:
              'The ARN of the signaling channel to be used for the peer-to-peer connection between configured peers. ',
          }),
          ClientId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[a-zA-Z0-9_.-]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({
              description:
                'Unique identifier for the viewer. Must be unique within the signaling channel.',
            }),
          ),
          Service: Schema.optionalKey(
            Schema.Literal('TURN').annotate({
              description:
                'Specifies the desired service. Currently, <code>TURN</code> is the only valid value.',
            }),
          ),
          Username: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[a-zA-Z0-9_.-]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({
              description: 'An optional user ID to be associated with the credentials.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetIceServerConfigResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SendAlexaOfferToMaster: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ChannelARN: Schema.String.check(
            Schema.isPattern(
              /arn:aws:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ).annotate({
            description:
              'The ARN of the signaling channel by which Alexa and the master peer communicate.',
          }),
          SenderClientId: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9_.-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'The unique identifier for the sender client.' }),
          MessagePayload: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9+\/=]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 10000, {
              expected: 'a string of at most 10000 characters',
            }),
          ).annotate({ description: 'The base64-encoded SDP offer content.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SendAlexaOfferToMasterResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
