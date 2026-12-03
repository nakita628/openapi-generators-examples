import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  BillIncludeSchema,
  BillListSchema,
  BillSchema,
  BillSortOptionSchema,
  CommitteeClassificationSchema,
  CommitteeIncludeSchema,
  CommitteeListSchema,
  CommitteeSchema,
  EventIncludeSchema,
  EventListSchema,
  EventSchema,
  JurisdictionClassificationSchema,
  JurisdictionIncludeSchema,
  JurisdictionListSchema,
  JurisdictionSchema,
  OrgClassificationSchema,
  PersonIncludeSchema,
  PersonListSchema,
} from './components'

export const contract = {
  getBills: oc
    .route({
      method: 'GET',
      path: '/bills',
      tags: ['bills'],
      summary: 'Bills Search',
      description:
        'Search for bills matching given criteria.\n\nMust either specify a jurisdiction or a full text query (q).  Additional parameters will\nfuther restrict bills returned.',
      successDescription: 'Successful Response',
    })
    .input(
      type({
        'jurisdiction?': type('string').describe('Filter by jurisdiction name or ID.'),
        'session?': type('string').describe('Filter by session identifier.'),
        'chamber?': type('string').describe('Filter by chamber of origination.'),
        'identifier?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe('Filter to only include bills with this identifier.'),
        'classification?': type('string').describe(
          'Filter by classification, e.g. bill or resolution',
        ),
        'subject?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe('Filter by one or more subjects.'),
        'updated_since?': type('string').describe(
          'Filter to only include bills with updates since a given date.',
        ),
        'created_since?': type('string').describe(
          'Filter to only include bills created since a given date.',
        ),
        'action_since?': type('string').describe(
          'Filter to only include bills with an action since a given date.',
        ),
        'sort?': BillSortOptionSchema.describe('Desired sort order for bill results.'),
        'sponsor?': type('string').describe(
          'Filter to only include bills sponsored by a given name or person ID.',
        ),
        'sponsor_classification?': type('string').describe(
          'Filter matched sponsors to only include particular types of sponsorships.',
        ),
        'q?': type('string').describe('Filter by full text search term.'),
        'include?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(BillIncludeSchema).array(),
          )
          .describe('Additional information to include in response.'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'apikey?': type('string'),
      }),
    )
    .output(BillListSchema),
  getBillsOcdBillOpenstatesBillId: oc
    .route({
      method: 'GET',
      path: '/bills/ocd-bill/{openstates_bill_id}',
      tags: ['bills'],
      summary: 'Bill Detail By Id',
      description: 'Obtain bill information by internal ID in the format ocd-bill/*uuid*.',
      successDescription: 'Successful Response',
    })
    .input(
      type({
        openstates_bill_id: type('string'),
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(BillIncludeSchema).array(),
        ),
        'apikey?': type('string'),
      }),
    )
    .output(BillSchema),
  getBillsJurisdictionSessionBillId: oc
    .route({
      method: 'GET',
      path: '/bills/{jurisdiction}/{session}/{bill_id}',
      tags: ['bills'],
      summary: 'Bill Detail',
      description: 'Obtain bill information based on (state, session, bill_id).',
      successDescription: 'Successful Response',
    })
    .input(
      type({
        jurisdiction: type('string'),
        session: type('string'),
        bill_id: type('string'),
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(BillIncludeSchema).array(),
        ),
        'apikey?': type('string'),
      }),
    )
    .output(BillSchema),
  getCommittees: oc
    .route({
      method: 'GET',
      path: '/committees',
      tags: ['committees'],
      summary: 'Committee List',
      successDescription: 'Successful Response',
    })
    .input(
      type({
        'jurisdiction?': type('string').describe('Filter by jurisdiction name or ID.'),
        'classification?': CommitteeClassificationSchema,
        'parent?': type('string').describe('ocd-organization ID of parent committee.'),
        'chamber?': OrgClassificationSchema.describe(
          'Chamber of committee, generally upper or lower.',
        ),
        'include?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(CommitteeIncludeSchema).array(),
          )
          .describe('Additional includes for the Committee response.'),
        'apikey?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CommitteeListSchema),
  getCommitteesCommitteeId: oc
    .route({
      method: 'GET',
      path: '/committees/{committee_id}',
      tags: ['committees'],
      summary: 'Committee Detail',
      description: 'Get details on a single committee by ID.',
      successDescription: 'Successful Response',
    })
    .input(
      type({
        committee_id: type('string'),
        'include?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(CommitteeIncludeSchema).array(),
          )
          .describe('Additional includes for the Committee response.'),
        'apikey?': type('string'),
      }),
    )
    .output(CommitteeSchema),
  getEvents: oc
    .route({
      method: 'GET',
      path: '/events',
      tags: ['events'],
      summary: 'Event List',
      successDescription: 'Successful Response',
    })
    .input(
      type({
        'jurisdiction?': type('string').describe('Filter by jurisdiction name or ID.'),
        'deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Return events marked as deleted?'),
        'before?': type('string').describe(
          'Limit results to those starting before a given datetime.',
        ),
        'after?': type('string').describe(
          'Limit results to those starting before a given datetime.',
        ),
        'require_bills?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Limit results to events with associated bills.'),
        'include?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(EventIncludeSchema).array(),
          )
          .describe('Additional includes for the Event response.'),
        'apikey?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(EventListSchema),
  getEventsEventId: oc
    .route({
      method: 'GET',
      path: '/events/{event_id}',
      tags: ['events'],
      summary: 'Event Detail',
      description: 'Get details on a single event by ID.',
      successDescription: 'Successful Response',
    })
    .input(
      type({
        event_id: type('string'),
        'include?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(EventIncludeSchema).array(),
          )
          .describe('Additional includes for the Event response.'),
        'apikey?': type('string'),
      }),
    )
    .output(EventSchema),
  getJurisdictions: oc
    .route({
      method: 'GET',
      path: '/jurisdictions',
      tags: ['jurisdictions'],
      summary: 'Jurisdiction List',
      description:
        'Get list of supported Jurisdictions, a Jurisdiction is a state or municipality.',
      successDescription: 'Successful Response',
    })
    .input(
      type({
        'classification?': JurisdictionClassificationSchema.describe(
          'Filter returned jurisdictions by type.',
        ),
        'include?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(JurisdictionIncludeSchema).array(),
          )
          .describe('Additional information to include in response.'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'apikey?': type('string'),
      }),
    )
    .output(JurisdictionListSchema),
  getJurisdictionsJurisdictionId: oc
    .route({
      method: 'GET',
      path: '/jurisdictions/{jurisdiction_id}',
      tags: ['jurisdictions'],
      summary: 'Jurisdiction Detail',
      description: 'Get details on a single Jurisdiction (e.g. state or municipality).',
      successDescription: 'Successful Response',
    })
    .input(
      type({
        jurisdiction_id: type('string'),
        'include?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(JurisdictionIncludeSchema).array(),
          )
          .describe('Additional includes for the Jurisdiction response.'),
        'apikey?': type('string'),
      }),
    )
    .output(JurisdictionSchema),
  getMetrics: oc
    .route({
      method: 'GET',
      path: '/metrics',
      summary: 'Metrics',
      description: 'Endpoint that serves Prometheus metrics.',
      successDescription: 'Successful Response',
    })
    .output(type('unknown')),
  getPeople: oc
    .route({
      method: 'GET',
      path: '/people',
      tags: ['people'],
      summary: 'People Search',
      description:
        'Get list of people matching selected criteria.\n\nMust provide either **jurisdiction**, **name**, or one or more **id** parameters.',
      successDescription: 'Successful Response',
    })
    .input(
      type({
        'jurisdiction?': type('string').describe('Filter by jurisdiction name or id.'),
        'name?': type('string').describe('Filter by name, case-insensitive match.'),
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe('Filter by id, can be specified multiple times for multiple people.'),
        'org_classification?': OrgClassificationSchema.describe('Filter by current role.'),
        'district?': type('string').describe('Filter by district name.'),
        'include?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(PersonIncludeSchema).array(),
          )
          .describe('Additional information to include in response.'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'apikey?': type('string'),
      }),
    )
    .output(PersonListSchema),
  getPeopleGeo: oc
    .route({
      method: 'GET',
      path: '/people.geo',
      tags: ['people'],
      summary: 'People Geo',
      description:
        'Get list of people currently representing a given location.\n\n**Note:** Currently limited to state legislators and US Congress.  Governors & mayors are not included.',
      successDescription: 'Successful Response',
    })
    .input(
      type({
        lat: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Latitude of point.'),
        lng: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Longitude of point.'),
        'include?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(PersonIncludeSchema).array(),
          )
          .describe('Additional information to include in the response.'),
        'apikey?': type('string'),
      }),
    )
    .output(PersonListSchema),
}
