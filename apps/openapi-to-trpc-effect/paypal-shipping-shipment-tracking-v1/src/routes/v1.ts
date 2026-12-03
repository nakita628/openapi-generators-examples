import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  BatchTrackerCollectionSchema,
  CarrierSchema,
  DateNoTimeSchema,
  DateTimeSchema,
  LinkDescriptionListSchema,
  TrackerCollectionSchema,
  TrackerIdentifierCollectionSchema,
  TrackerSchema,
  TrackingNumberTypeSchema,
  TrackingStatusSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1ShippingTrackersBatch: t.procedure
    .input(Schema.toStandardSchemaV1(TrackerCollectionSchema))
    .output(Schema.toStandardSchemaV1(BatchTrackerCollectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ShippingTrackers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_id: Schema.String,
          tracking_number: Schema.optionalKey(Schema.String),
          account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[2-9A-HJ-NP-Z]{13}$/),
              Schema.makeFilter((input) => [...input].length === 13, {
                expected: 'a string of 13 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TrackerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ShippingTrackers: t.procedure
    .input(Schema.toStandardSchemaV1(TrackerCollectionSchema))
    .output(Schema.toStandardSchemaV1(TrackerIdentifierCollectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ShippingTrackersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9-_]*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[2-9A-HJ-NP-Z]{13}$/),
              Schema.makeFilter((input) => [...input].length === 13, {
                expected: 'a string of 13 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TrackerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ShippingTrackersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9-_]*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          transaction_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9]*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({ description: 'The PayPal transaction ID.' }),
          tracking_number: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^.*$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({
              description:
                'The tracking number for the shipment. Carrier information, `carrier` is required if tracking_number is provided.',
            }),
          ),
          tracking_number_type: Schema.optionalKey(
            TrackingNumberTypeSchema.annotate({ description: 'The type of tracking number.' }),
          ),
          status: TrackingStatusSchema,
          shipment_date: Schema.optionalKey(
            DateNoTimeSchema.annotate({
              description:
                'The date when the shipment occurred, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
            }),
          ),
          carrier: Schema.optionalKey(CarrierSchema),
          carrier_name_other: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^.*$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({
              description:
                'The name of the carrier for the shipment. Provide this value only if the carrier parameter is OTHER.',
            }),
          ),
          postage_payment_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^.*$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'The postage payment ID.', readOnly: true }),
          ),
          notify_buyer: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If true , sends an email notification to the buyer of the PayPal transaction. The email contains the tracking information that was uploaded through the API.',
          }),
          quantity: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(22),
            ).annotate({ description: 'The quantity of items shipped.', readOnly: true }),
          ),
          tracking_number_validated: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether the carrier validated the tracking number.',
              readOnly: true,
            }),
          ),
          last_updated_time: Schema.optionalKey(
            DateTimeSchema.annotate({
              description:
                'The date and time when the tracking information was last updated, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
            }),
          ),
          shipment_direction: Schema.optionalKey(
            Schema.Literals(['FORWARD', 'RETURN']).annotate({
              description:
                'To denote whether the shipment is sent forward to the receiver or returned back.',
            }),
          ),
          shipment_uploader: Schema.optionalKey(
            Schema.Literals(['MERCHANT', 'CONSUMER', 'PARTNER']).annotate({
              description: 'To denote which party uploaded the shipment tracking info.',
              readOnly: true,
            }),
          ),
          account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[2-9A-HJ-NP-Z]{13}$/),
              Schema.makeFilter((input) => [...input].length === 13, {
                expected: 'a string of 13 characters',
              }),
            ).annotate({
              description: 'Encrypted PayPal Account ID of the buyer or seller.',
              readOnly: true,
            }),
          ),
          tracking_url: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => URL.canParse(input)),
              Schema.isPattern(/^.*$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 250, {
                expected: 'a string of at most 250 characters',
              }),
            ).annotate({ description: 'Tracking Link of the shipment.' }),
          ),
          links: Schema.optionalKey(LinkDescriptionListSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
