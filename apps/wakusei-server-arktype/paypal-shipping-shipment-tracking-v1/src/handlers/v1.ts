import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      transaction_id: type('string'),
      'tracking_number?': type('string'),
      'account_id?': type('string')
        .and(/^[2-9A-HJ-NP-Z]{13}$/)
        .narrow((data, ctx) => [...data].length === 13 || ctx.mustBe('exactly 13 characters')),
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
    type({
      id: type('string')
        .and(/^[a-zA-Z0-9-_]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'account_id?': type('string')
        .and(/^[2-9A-HJ-NP-Z]{13}$/)
        .narrow((data, ctx) => [...data].length === 13 || ctx.mustBe('exactly 13 characters')),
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
    type({
      id: type('string')
        .and(/^[a-zA-Z0-9-_]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      transaction_id: type('string')
        .and(/^[a-zA-Z0-9]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('The PayPal transaction ID.'),
      'tracking_number?': type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'The tracking number for the shipment. Carrier information, `carrier` is required if tracking_number is provided.',
        ),
      'tracking_number_type?': TrackingNumberTypeSchema,
      status: TrackingStatusSchema,
      'shipment_date?': DateNoTimeSchema,
      'carrier?': CarrierSchema,
      'carrier_name_other?': type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'The name of the carrier for the shipment. Provide this value only if the carrier parameter is OTHER.',
        ),
      'postage_payment_id?': type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The postage payment ID.'),
      'notify_buyer?': type('boolean').describe(
        'If true , sends an email notification to the buyer of the PayPal transaction. The email contains the tracking information that was uploaded through the API.',
      ),
      'quantity?': type('number.integer >= 1 & number.integer <= 22').describe(
        'The quantity of items shipped.',
      ),
      'tracking_number_validated?': type('boolean').describe(
        'Indicates whether the carrier validated the tracking number.',
      ),
      'last_updated_time?': DateTimeSchema,
      'shipment_direction?': type("'FORWARD' | 'RETURN'").describe(
        'To denote whether the shipment is sent forward to the receiver or returned back.',
      ),
      'shipment_uploader?': type("'MERCHANT' | 'CONSUMER' | 'PARTNER'").describe(
        'To denote which party uploaded the shipment tracking info.',
      ),
      'account_id?': type('string')
        .and(/^[2-9A-HJ-NP-Z]{13}$/)
        .narrow((data, ctx) => [...data].length === 13 || ctx.mustBe('exactly 13 characters'))
        .describe('Encrypted PayPal Account ID of the buyer or seller.'),
      'tracking_url?': type('string.url')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
        .describe('Tracking Link of the shipment.'),
      'links?': LinkDescriptionListSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
