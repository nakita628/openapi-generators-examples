import { os } from '@orpc/server'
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

export const postV1ShippingTrackersBatch = os
  .route({
    method: 'POST',
    path: '/v1/shipping/trackers-batch',
    tags: ['trackers-batch'],
    summary: 'Add tracking information for multiple PayPal transactions',
    description:
      '<blockquote><strong>Deprecation notice:</strong> Adding tracking details for an order through <code>/v1/shipping/trackers-batch</code> is deprecated as its a legacy way of integration. Use the new <a href="/docs/tracking/orders-api/integrate/">Orders v2 API</a> to share tracking details with PayPal.</blockquote>Adds tracking information, with or without tracking numbers, for multiple PayPal transactions. Accepts up to 20 tracking IDs. For more information, see <a href="/docs/tracking/tracking-api/integrate/#link-addtrackinginformationwithtrackingnumbers">Add tracking information with tracking numbers</a> and <a href="/docs/tracking/tracking-api/integrate/#link-addtrackinginformationwithouttrackingnumbers">Add tracking information without tracking numbers</a>.',
    successDescription:
      'A successful request returns the HTTP 200 OK status code and a JSON response body that shows tracking information.',
  })
  .input(TrackerCollectionSchema)
  .output(BatchTrackerCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ShippingTrackers = os
  .route({
    method: 'GET',
    path: '/v1/shipping/trackers',
    tags: ['trackers'],
    summary: 'List tracking information',
    description:
      'Lists tracking information that meet search criteria. The tracking ID is required but the tracking number is optional.',
    successDescription:
      'A successful request returns the HTTP 200 OK status code and a JSON response body that lists tracking information that meets search criteria.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ShippingTrackers = os
  .route({
    method: 'POST',
    path: '/v1/shipping/trackers',
    tags: ['trackers'],
    summary: 'Add tracking information for PayPal transaction',
    description: 'Adds tracking information for a PayPal transaction.',
    successDescription:
      'A successful request returns the HTTP 200 OK status code and a JSON response body that shows tracking information.',
  })
  .input(TrackerCollectionSchema)
  .output(TrackerIdentifierCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ShippingTrackersId = os
  .route({
    method: 'GET',
    path: '/v1/shipping/trackers/{id}',
    tags: ['trackers'],
    summary: 'Show tracking information',
    description: 'Shows tracking information, by tracker ID, for a PayPal transaction.',
    successDescription:
      'A successful request returns the HTTP `200 OK` status code and a JSON response body that shows tracking information.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ShippingTrackersId = os
  .route({
    method: 'PUT',
    path: '/v1/shipping/trackers/{id}',
    tags: ['trackers'],
    summary: 'Update or cancel tracking information for PayPal transaction',
    description:
      'Updates or cancels the tracking information for a PayPal transaction, by ID. To cancel tracking information, call this method and set the status to CANCELLED. For more information, see <a href="/docs/tracking/tracking-api/integrate/#link-updateorcanceltrackinginformation">Update or cancel tracking information</a>.',
    successStatus: 204,
    successDescription:
      'A successful request returns the HTTP 204 OK status code with no JSON response body.',
  })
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
      tracking_number_type: TrackingNumberTypeSchema.exactOptional(),
      status: TrackingStatusSchema,
      shipment_date: DateNoTimeSchema.exactOptional(),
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
      last_updated_time: DateTimeSchema.exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
