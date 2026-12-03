import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        jurisdiction: v.optional(
          v.pipe(v.string(), v.description('Filter by jurisdiction name or ID.')),
        ),
        session: v.optional(v.pipe(v.string(), v.description('Filter by session identifier.'))),
        chamber: v.optional(v.pipe(v.string(), v.description('Filter by chamber of origination.'))),
        identifier: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
              [],
            ),
            v.description('Filter to only include bills with this identifier.'),
          ),
        ),
        classification: v.optional(
          v.pipe(v.string(), v.description('Filter by classification, e.g. bill or resolution')),
        ),
        subject: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
              [],
            ),
            v.description('Filter by one or more subjects.'),
          ),
        ),
        updated_since: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter to only include bills with updates since a given date.'),
          ),
        ),
        created_since: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter to only include bills created since a given date.'),
          ),
        ),
        action_since: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter to only include bills with an action since a given date.'),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.optional(BillSortOptionSchema, 'updated_desc'),
            v.description('Desired sort order for bill results.'),
          ),
        ),
        sponsor: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter to only include bills sponsored by a given name or person ID.'),
          ),
        ),
        sponsor_classification: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Filter matched sponsors to only include particular types of sponsorships.',
            ),
          ),
        ),
        q: v.optional(v.pipe(v.string(), v.description('Filter by full text search term.'))),
        include: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(BillIncludeSchema),
              ),
              [],
            ),
            v.description('Additional information to include in response.'),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        apikey: v.optional(v.string()),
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
      v.object({
        openstates_bill_id: v.string(),
        include: v.optional(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(BillIncludeSchema),
            ),
            [],
          ),
        ),
        apikey: v.optional(v.string()),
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
      v.object({
        jurisdiction: v.string(),
        session: v.string(),
        bill_id: v.string(),
        include: v.optional(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(BillIncludeSchema),
            ),
            [],
          ),
        ),
        apikey: v.optional(v.string()),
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
      v.object({
        jurisdiction: v.optional(
          v.pipe(v.string(), v.description('Filter by jurisdiction name or ID.')),
        ),
        classification: v.optional(CommitteeClassificationSchema),
        parent: v.optional(
          v.pipe(v.string(), v.description('ocd-organization ID of parent committee.')),
        ),
        chamber: v.optional(
          v.pipe(
            OrgClassificationSchema,
            v.description('Chamber of committee, generally upper or lower.'),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommitteeIncludeSchema),
              ),
              [],
            ),
            v.description('Additional includes for the Committee response.'),
          ),
        ),
        apikey: v.optional(v.string()),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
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
      v.object({
        committee_id: v.string(),
        include: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(CommitteeIncludeSchema),
              ),
              [],
            ),
            v.description('Additional includes for the Committee response.'),
          ),
        ),
        apikey: v.optional(v.string()),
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
      v.object({
        jurisdiction: v.optional(
          v.pipe(v.string(), v.description('Filter by jurisdiction name or ID.')),
        ),
        deleted: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Return events marked as deleted?'),
          ),
        ),
        before: v.optional(
          v.pipe(
            v.string(),
            v.description('Limit results to those starting before a given datetime.'),
          ),
        ),
        after: v.optional(
          v.pipe(
            v.string(),
            v.description('Limit results to those starting before a given datetime.'),
          ),
        ),
        require_bills: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Limit results to events with associated bills.'),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(EventIncludeSchema),
              ),
              [],
            ),
            v.description('Additional includes for the Event response.'),
          ),
        ),
        apikey: v.optional(v.string()),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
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
      v.object({
        event_id: v.string(),
        include: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(EventIncludeSchema),
              ),
              [],
            ),
            v.description('Additional includes for the Event response.'),
          ),
        ),
        apikey: v.optional(v.string()),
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
      v.object({
        classification: v.optional(
          v.pipe(
            JurisdictionClassificationSchema,
            v.description('Filter returned jurisdictions by type.'),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(JurisdictionIncludeSchema),
              ),
              [],
            ),
            v.description('Additional information to include in response.'),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '52',
            ),
            v.metadata({ default: 52 }),
          ),
        ),
        apikey: v.optional(v.string()),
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
      v.object({
        jurisdiction_id: v.string(),
        include: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(JurisdictionIncludeSchema),
              ),
              [],
            ),
            v.description('Additional includes for the Jurisdiction response.'),
          ),
        ),
        apikey: v.optional(v.string()),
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
    .output(v.any()),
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
      v.object({
        jurisdiction: v.optional(
          v.pipe(v.string(), v.description('Filter by jurisdiction name or id.')),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('Filter by name, case-insensitive match.')),
        ),
        id: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
              [],
            ),
            v.description('Filter by id, can be specified multiple times for multiple people.'),
          ),
        ),
        org_classification: v.optional(
          v.pipe(OrgClassificationSchema, v.description('Filter by current role.')),
        ),
        district: v.optional(v.pipe(v.string(), v.description('Filter by district name.'))),
        include: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(PersonIncludeSchema),
              ),
              [],
            ),
            v.description('Additional information to include in response.'),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        apikey: v.optional(v.string()),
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
      v.object({
        lat: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.description('Latitude of point.'),
        ),
        lng: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.description('Longitude of point.'),
        ),
        include: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(PersonIncludeSchema),
              ),
              [],
            ),
            v.description('Additional information to include in the response.'),
          ),
        ),
        apikey: v.optional(v.string()),
      }),
    )
    .output(PersonListSchema),
}
