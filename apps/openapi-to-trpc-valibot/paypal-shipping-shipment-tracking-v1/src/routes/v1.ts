import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(TrackerCollectionSchema)
    .output(BatchTrackerCollectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ShippingTrackers: t.procedure
    .input(
      v.object({
        transaction_id: v.string(),
        tracking_number: v.optional(v.string()),
        account_id: v.optional(
          v.pipe(v.string(), v.regex(/^[2-9A-HJ-NP-Z]{13}$/), v.codePoints(13)),
        ),
      }),
    )
    .output(TrackerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ShippingTrackers: t.procedure
    .input(TrackerCollectionSchema)
    .output(TrackerIdentifierCollectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ShippingTrackersId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9-_]*$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        account_id: v.optional(
          v.pipe(v.string(), v.regex(/^[2-9A-HJ-NP-Z]{13}$/), v.codePoints(13)),
        ),
      }),
    )
    .output(TrackerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ShippingTrackersId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9-_]*$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        transaction_id: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]*$/), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description('The PayPal transaction ID.'),
        ),
        tracking_number: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description(
              'The tracking number for the shipment. Carrier information, `carrier` is required if tracking_number is provided.',
            ),
          ),
        ),
        tracking_number_type: v.optional(
          v.pipe(TrackingNumberTypeSchema, v.description('The type of tracking number.')),
        ),
        status: TrackingStatusSchema,
        shipment_date: v.optional(
          v.pipe(
            DateNoTimeSchema,
            v.description(
              'The date when the shipment occurred, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
            ),
          ),
        ),
        carrier: v.optional(CarrierSchema),
        carrier_name_other: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description(
              'The name of the carrier for the shipment. Provide this value only if the carrier parameter is OTHER.',
            ),
          ),
        ),
        postage_payment_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('The postage payment ID.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        notify_buyer: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If true , sends an email notification to the buyer of the PayPal transaction. The email contains the tracking information that was uploaded through the API.',
          ),
        ),
        quantity: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(22)),
            v.description('The quantity of items shipped.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        tracking_number_validated: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates whether the carrier validated the tracking number.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        last_updated_time: v.optional(
          v.pipe(
            DateTimeSchema,
            v.description(
              'The date and time when the tracking information was last updated, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
            ),
          ),
        ),
        shipment_direction: v.optional(
          v.pipe(
            v.picklist(['FORWARD', 'RETURN']),
            v.description(
              'To denote whether the shipment is sent forward to the receiver or returned back.',
            ),
          ),
        ),
        shipment_uploader: v.optional(
          v.pipe(
            v.picklist(['MERCHANT', 'CONSUMER', 'PARTNER']),
            v.description('To denote which party uploaded the shipment tracking info.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        account_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[2-9A-HJ-NP-Z]{13}$/), v.codePoints(13)),
            v.description('Encrypted PayPal Account ID of the buyer or seller.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        tracking_url: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(250)),
            v.description('Tracking Link of the shipment.'),
          ),
        ),
        links: v.optional(LinkDescriptionListSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
