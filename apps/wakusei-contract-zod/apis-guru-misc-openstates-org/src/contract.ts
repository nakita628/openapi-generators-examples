import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        jurisdiction: z
          .string()
          .meta({ description: 'Filter by jurisdiction name or ID.' })
          .exactOptional(),
        session: z.string().meta({ description: 'Filter by session identifier.' }).exactOptional(),
        chamber: z
          .string()
          .meta({ description: 'Filter by chamber of origination.' })
          .exactOptional(),
        identifier: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .meta({ description: 'Filter to only include bills with this identifier.' })
          .exactOptional(),
        classification: z
          .string()
          .meta({ description: 'Filter by classification, e.g. bill or resolution' })
          .exactOptional(),
        subject: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .meta({ description: 'Filter by one or more subjects.' })
          .exactOptional(),
        updated_since: z
          .string()
          .meta({ description: 'Filter to only include bills with updates since a given date.' })
          .exactOptional(),
        created_since: z
          .string()
          .meta({ description: 'Filter to only include bills created since a given date.' })
          .exactOptional(),
        action_since: z
          .string()
          .meta({ description: 'Filter to only include bills with an action since a given date.' })
          .exactOptional(),
        sort: BillSortOptionSchema.default('updated_desc')
          .meta({ description: 'Desired sort order for bill results.' })
          .exactOptional(),
        sponsor: z
          .string()
          .meta({
            description: 'Filter to only include bills sponsored by a given name or person ID.',
          })
          .exactOptional(),
        sponsor_classification: z
          .string()
          .meta({
            description:
              'Filter matched sponsors to only include particular types of sponsorships.',
          })
          .exactOptional(),
        q: z.string().meta({ description: 'Filter by full text search term.' }).exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(BillIncludeSchema),
          )
          .default([])
          .meta({ description: 'Additional information to include in response.' })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        apikey: z.string().exactOptional(),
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
      z.object({
        openstates_bill_id: z.string(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(BillIncludeSchema),
          )
          .default([])
          .exactOptional(),
        apikey: z.string().exactOptional(),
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
      z.object({
        jurisdiction: z.string(),
        session: z.string(),
        bill_id: z.string(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(BillIncludeSchema),
          )
          .default([])
          .exactOptional(),
        apikey: z.string().exactOptional(),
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
      z.object({
        jurisdiction: z
          .string()
          .meta({ description: 'Filter by jurisdiction name or ID.' })
          .exactOptional(),
        classification: CommitteeClassificationSchema.exactOptional(),
        parent: z
          .string()
          .meta({ description: 'ocd-organization ID of parent committee.' })
          .exactOptional(),
        chamber: OrgClassificationSchema.meta({
          description: 'Chamber of committee, generally upper or lower.',
        }).exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CommitteeIncludeSchema),
          )
          .default([])
          .meta({ description: 'Additional includes for the Committee response.' })
          .exactOptional(),
        apikey: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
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
      z.object({
        committee_id: z.string(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CommitteeIncludeSchema),
          )
          .default([])
          .meta({ description: 'Additional includes for the Committee response.' })
          .exactOptional(),
        apikey: z.string().exactOptional(),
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
      z.object({
        jurisdiction: z
          .string()
          .meta({ description: 'Filter by jurisdiction name or ID.' })
          .exactOptional(),
        deleted: z
          .stringbool()
          .default(false)
          .meta({ description: 'Return events marked as deleted?' })
          .exactOptional(),
        before: z
          .string()
          .meta({ description: 'Limit results to those starting before a given datetime.' })
          .exactOptional(),
        after: z
          .string()
          .meta({ description: 'Limit results to those starting before a given datetime.' })
          .exactOptional(),
        require_bills: z
          .stringbool()
          .default(false)
          .meta({ description: 'Limit results to events with associated bills.' })
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(EventIncludeSchema),
          )
          .default([])
          .meta({ description: 'Additional includes for the Event response.' })
          .exactOptional(),
        apikey: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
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
      z.object({
        event_id: z.string(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(EventIncludeSchema),
          )
          .default([])
          .meta({ description: 'Additional includes for the Event response.' })
          .exactOptional(),
        apikey: z.string().exactOptional(),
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
      z.object({
        classification: JurisdictionClassificationSchema.meta({
          description: 'Filter returned jurisdictions by type.',
        }).exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(JurisdictionIncludeSchema),
          )
          .default([])
          .meta({ description: 'Additional information to include in response.' })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(52)
          .exactOptional(),
        apikey: z.string().exactOptional(),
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
      z.object({
        jurisdiction_id: z.string(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(JurisdictionIncludeSchema),
          )
          .default([])
          .meta({ description: 'Additional includes for the Jurisdiction response.' })
          .exactOptional(),
        apikey: z.string().exactOptional(),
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
    .output(z.any()),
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
      z.object({
        jurisdiction: z
          .string()
          .meta({ description: 'Filter by jurisdiction name or id.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Filter by name, case-insensitive match.' })
          .exactOptional(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .meta({
            description: 'Filter by id, can be specified multiple times for multiple people.',
          })
          .exactOptional(),
        org_classification: OrgClassificationSchema.meta({
          description: 'Filter by current role.',
        }).exactOptional(),
        district: z.string().meta({ description: 'Filter by district name.' }).exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(PersonIncludeSchema),
          )
          .default([])
          .meta({ description: 'Additional information to include in response.' })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        apikey: z.string().exactOptional(),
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
      z.object({
        lat: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Latitude of point.' }),
        lng: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Longitude of point.' }),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(PersonIncludeSchema),
          )
          .default([])
          .meta({ description: 'Additional information to include in the response.' })
          .exactOptional(),
        apikey: z.string().exactOptional(),
      }),
    )
    .output(PersonListSchema),
}
