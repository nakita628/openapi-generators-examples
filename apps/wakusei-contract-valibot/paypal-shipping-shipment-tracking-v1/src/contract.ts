import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  postV1ShippingTrackersBatch: oc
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
    .output(BatchTrackerCollectionSchema),
  getV1ShippingTrackers: oc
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
      v.object({
        transaction_id: v.string(),
        tracking_number: v.optional(v.string()),
        account_id: v.optional(
          v.pipe(v.string(), v.regex(/^[2-9A-HJ-NP-Z]{13}$/), v.codePoints(13)),
        ),
      }),
    )
    .output(TrackerSchema),
  postV1ShippingTrackers: oc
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
    .output(TrackerIdentifierCollectionSchema),
  getV1ShippingTrackersId: oc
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
    .output(TrackerSchema),
  putV1ShippingTrackersId: oc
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
        tracking_number_type: v.optional(TrackingNumberTypeSchema),
        status: TrackingStatusSchema,
        shipment_date: v.optional(DateNoTimeSchema),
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
        notify_buyer: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'If true , sends an email notification to the buyer of the PayPal transaction. The email contains the tracking information that was uploaded through the API.',
            ),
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
        last_updated_time: v.optional(DateTimeSchema),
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
    ),
}
