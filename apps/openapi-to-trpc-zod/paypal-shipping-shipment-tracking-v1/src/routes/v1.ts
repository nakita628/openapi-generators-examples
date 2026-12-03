import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        transaction_id: z.string(),
        tracking_number: z.string().exactOptional(),
        account_id: z
          .string()
          .regex(/^[2-9A-HJ-NP-Z]{13}$/)
          .length(13)
          .exactOptional(),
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
      z.object({
        id: z
          .string()
          .regex(/^[a-zA-Z0-9-_]*$/)
          .min(1)
          .max(100),
        account_id: z
          .string()
          .regex(/^[2-9A-HJ-NP-Z]{13}$/)
          .length(13)
          .exactOptional(),
      }),
    )
    .output(TrackerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ShippingTrackersId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[a-zA-Z0-9-_]*$/)
          .min(1)
          .max(100),
        transaction_id: z
          .string()
          .regex(/^[a-zA-Z0-9]*$/)
          .min(1)
          .max(50)
          .meta({ description: 'The PayPal transaction ID.' }),
        tracking_number: z
          .string()
          .regex(/^.*$/)
          .min(1)
          .max(64)
          .meta({
            description:
              'The tracking number for the shipment. Carrier information, `carrier` is required if tracking_number is provided.',
          })
          .exactOptional(),
        tracking_number_type: TrackingNumberTypeSchema.meta({
          description: 'The type of tracking number.',
        }).exactOptional(),
        status: TrackingStatusSchema,
        shipment_date: DateNoTimeSchema.meta({
          description:
            'The date when the shipment occurred, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
        }).exactOptional(),
        carrier: CarrierSchema.exactOptional(),
        carrier_name_other: z
          .string()
          .regex(/^.*$/)
          .min(1)
          .max(64)
          .meta({
            description:
              'The name of the carrier for the shipment. Provide this value only if the carrier parameter is OTHER.',
          })
          .exactOptional(),
        postage_payment_id: z
          .string()
          .regex(/^.*$/)
          .min(1)
          .max(64)
          .meta({ description: 'The postage payment ID.', readOnly: true })
          .exactOptional(),
        notify_buyer: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If true , sends an email notification to the buyer of the PayPal transaction. The email contains the tracking information that was uploaded through the API.',
          })
          .exactOptional(),
        quantity: z
          .int()
          .min(1)
          .max(22)
          .meta({ description: 'The quantity of items shipped.', readOnly: true })
          .exactOptional(),
        tracking_number_validated: z
          .boolean()
          .meta({
            description: 'Indicates whether the carrier validated the tracking number.',
            readOnly: true,
          })
          .exactOptional(),
        last_updated_time: DateTimeSchema.meta({
          description:
            'The date and time when the tracking information was last updated, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
        }).exactOptional(),
        shipment_direction: z
          .enum(['FORWARD', 'RETURN'])
          .meta({
            description:
              'To denote whether the shipment is sent forward to the receiver or returned back.',
          })
          .exactOptional(),
        shipment_uploader: z
          .enum(['MERCHANT', 'CONSUMER', 'PARTNER'])
          .meta({
            description: 'To denote which party uploaded the shipment tracking info.',
            readOnly: true,
          })
          .exactOptional(),
        account_id: z
          .string()
          .regex(/^[2-9A-HJ-NP-Z]{13}$/)
          .length(13)
          .meta({
            description: 'Encrypted PayPal Account ID of the buyer or seller.',
            readOnly: true,
          })
          .exactOptional(),
        tracking_url: z
          .url()
          .regex(/^.*$/)
          .min(1)
          .max(250)
          .meta({ description: 'Tracking Link of the shipment.' })
          .exactOptional(),
        links: LinkDescriptionListSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
