import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  ActionsSchema,
  AmendmentActions2Schema,
  AmendmentAmendmentsSchema,
  AmendmentCosponsorsSchema,
  AmendmentNumberSchema,
  AmendmentSchema,
  AmendmentTextSchema,
  AmendmentsSchema,
  BillDetailSchema,
  BillSchema,
  BillSummariesSchema,
  BoundCongressionalRecord2Schema,
  CoSponsorSchema,
  CommitteeBillsSchema,
  CommitteeDetailSchema,
  CommitteeHouseCommunicationSchema,
  CommitteeMeetingDetailSchema,
  CommitteeMeetingSchema,
  CommitteeNominations2Schema,
  CommitteePrintDetailSchema,
  CommitteePrintDetailTextSchema,
  CommitteePrintSchema,
  CommitteeReports2Schema,
  CommitteeReportsNumberSchema,
  CommitteeReportsTextSchema,
  CommitteeSchema,
  CommitteeSenateCommunicationSchema,
  CommitteesSchema,
  CongressesSchema,
  CongressionalRecordSchema,
  CrsReportDetailSchema,
  CrsReportSchema,
  DailyCongressionalRecord2Schema,
  DailyCongressionalRecordArticlesSchema,
  DailyCongressionalRecordIssueSchema,
  HearingDetailSchema,
  HearingsSchema,
  HouseCommunicationTypeNumberSchema,
  HouseCommunicationsSchema,
  HouseRequirement2Schema,
  HouseRequirementsSchema,
  HouseVoteMembersSchema,
  HouseVoteNumberSchema,
  HouseVoteSchema,
  LawNumberSchema,
  LawSchema,
  MatchCommunications2Schema,
  MemberSchema,
  MemberSponsoredLegislationSchema,
  MembersSchema,
  Nomination2Schema,
  NominationActionsSchema,
  NominationCommitteesSchema,
  NominationHearing2Schema,
  NominationNomineeSchema,
  NominationsSchema,
  RelatedBillsSchema,
  SenateCommunicationTypeNumberSchema,
  SenateCommunicationsSchema,
  SubjectsSchema,
  SummariesSchema,
  TextSchema,
  TitlesSchema,
  Treaty2Schema,
  TreatyActionsSchema,
  TreatyCommitteesSchema,
  TreatyDetailSchema,
} from './components'

export const contract = {
  getBill: oc
    .route({
      method: 'GET',
      path: '/bill',
      tags: ['bill'],
      summary: 'Returns a list of bills sorted by date of latest action',
      description: 'Returns a list of bills sorted by date of latest action',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
      }),
    )
    .output(BillSchema),
  getBillCongress: oc
    .route({
      method: 'GET',
      path: '/bill/{congress}',
      tags: ['bill'],
      summary:
        'Returns a list of bills filtered by the specified congress, sorted by date of latest action',
      description:
        'Returns a list of bills filtered by the specified congress, sorted by date of latest action',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
      }),
    )
    .output(BillSchema),
  getBillCongressBillType: oc
    .route({
      method: 'GET',
      path: '/bill/{congress}/{billType}',
      tags: ['bill'],
      summary:
        'Returns a list of bills filtered by the specified congress and bill type, sorted by date of latest action.',
      description:
        'Returns a list of bills filtered by the specified congress and bill type, sorted by date of latest action.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        billType: v.picklist(['hr', 's', 'hjres', 'sjres', 'hconres', 'sconres', 'hres', 'sres']),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
      }),
    )
    .output(BillSchema),
  getBillCongressBillTypeBillNumber: oc
    .route({
      method: 'GET',
      path: '/bill/{congress}/{billType}/{billNumber}',
      tags: ['bill'],
      summary: 'Returns detailed information for a specified bill.',
      description: 'Returns detailed information for a specified bill.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        billType: v.picklist(['hr', 's', 'hjres', 'sjres', 'hconres', 'sconres', 'hres', 'sres']),
        billNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
      }),
    )
    .output(BillDetailSchema),
  getBillCongressBillTypeBillNumberActions: oc
    .route({
      method: 'GET',
      path: '/bill/{congress}/{billType}/{billNumber}/actions',
      tags: ['bill'],
      summary: 'Returns the list of actions on a specified bill.',
      description: 'Returns the list of actions on a specified bill.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        billType: v.picklist(['hr', 's', 'hjres', 'sjres', 'hconres', 'sconres', 'hres', 'sres']),
        billNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
      }),
    )
    .output(ActionsSchema),
  getBillCongressBillTypeBillNumberAmendments: oc
    .route({
      method: 'GET',
      path: '/bill/{congress}/{billType}/{billNumber}/amendments',
      tags: ['bill'],
      summary: 'Returns the list of amendments to a specified bill.',
      description: 'Returns the list of amendments to a specified bill.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        billType: v.picklist(['hr', 's', 'hjres', 'sjres', 'hconres', 'sconres', 'hres', 'sres']),
        billNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
      }),
    )
    .output(AmendmentsSchema),
  getBillCongressBillTypeBillNumberCommittees: oc
    .route({
      method: 'GET',
      path: '/bill/{congress}/{billType}/{billNumber}/committees',
      tags: ['bill'],
      summary: 'Returns the list of committees associated with a specified bill.',
      description: 'Returns the list of committees associated with a specified bill.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        billType: v.picklist(['hr', 's', 'hjres', 'sjres', 'hconres', 'sconres', 'hres', 'sres']),
        billNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(CommitteeSchema),
  getBillCongressBillTypeBillNumberCosponsors: oc
    .route({
      method: 'GET',
      path: '/bill/{congress}/{billType}/{billNumber}/cosponsors',
      tags: ['bill'],
      summary: 'Returns the list of cosponsors on a specified bill.',
      description: 'Returns the list of cosponsors on a specified bill.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        billType: v.picklist(['hr', 's', 'hjres', 'sjres', 'hconres', 'sconres', 'hres', 'sres']),
        billNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
        sort: v.optional(v.string()),
      }),
    )
    .output(CoSponsorSchema),
  getBillCongressBillTypeBillNumberRelatedbills: oc
    .route({
      method: 'GET',
      path: '/bill/{congress}/{billType}/{billNumber}/relatedbills',
      tags: ['bill'],
      summary: 'Returns the list of related bills to a specified bill.',
      description: 'Returns the list of related bills to a specified bill.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        billType: v.picklist(['hr', 's', 'hjres', 'sjres', 'hconres', 'sconres', 'hres', 'sres']),
        billNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(RelatedBillsSchema),
  getBillCongressBillTypeBillNumberSubjects: oc
    .route({
      method: 'GET',
      path: '/bill/{congress}/{billType}/{billNumber}/subjects',
      tags: ['bill'],
      summary: 'Returns the list of legislative subjects on a specified bill.',
      description: 'Returns the list of legislative subjects on a specified bill.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        billType: v.picklist(['hr', 's', 'hjres', 'sjres', 'hconres', 'sconres', 'hres', 'sres']),
        billNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
      }),
    )
    .output(SubjectsSchema),
  getBillCongressBillTypeBillNumberSummaries: oc
    .route({
      method: 'GET',
      path: '/bill/{congress}/{billType}/{billNumber}/summaries',
      tags: ['bill'],
      summary: 'Returns the list of summaries for a specified bill.',
      description: 'Returns the list of summaries for a specified bill.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        billType: v.picklist(['hr', 's', 'hjres', 'sjres', 'hconres', 'sconres', 'hres', 'sres']),
        billNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(BillSummariesSchema),
  getBillCongressBillTypeBillNumberText: oc
    .route({
      method: 'GET',
      path: '/bill/{congress}/{billType}/{billNumber}/text',
      tags: ['bill'],
      summary: 'Returns the list of text versions for a specified bill.',
      description: 'Returns the list of text versions for a specified bill.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        billType: v.picklist(['hr', 's', 'hjres', 'sjres', 'hconres', 'sconres', 'hres', 'sres']),
        billNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(TextSchema),
  getBillCongressBillTypeBillNumberTitles: oc
    .route({
      method: 'GET',
      path: '/bill/{congress}/{billType}/{billNumber}/titles',
      tags: ['bill'],
      summary: 'Returns the list of titles for a specified bill.',
      description: 'Returns the list of titles for a specified bill.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        billType: v.picklist(['hr', 's', 'hjres', 'sjres', 'hconres', 'sconres', 'hres', 'sres']),
        billNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
      }),
    )
    .output(TitlesSchema),
  getLawCongress: oc
    .route({
      method: 'GET',
      path: '/law/{congress}',
      tags: ['bill'],
      summary: 'Returns a list of laws filtered by the specified congress.',
      description: 'Returns a list of laws filtered by the specified congress.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(LawSchema),
  getLawCongressLawType: oc
    .route({
      method: 'GET',
      path: '/law/{congress}/{lawType}',
      tags: ['bill'],
      summary:
        'Returns a list of laws filtered by specified congress and law type (public or private).',
      description:
        'Returns a list of laws filtered by specified congress and law type (public or private).',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        lawType: v.string(),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(LawSchema),
  getLawCongressLawTypeLawNumber: oc
    .route({
      method: 'GET',
      path: '/law/{congress}/{lawType}/{lawNumber}',
      tags: ['bill'],
      summary:
        'Returns a law filtered by specified congress, law type (public or private), and law number.',
      description:
        'Returns a law filtered by specified congress, law type (public or private), and law number.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        lawType: v.string(),
        lawNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(LawNumberSchema),
  getAmendment: oc
    .route({
      method: 'GET',
      path: '/amendment',
      tags: ['amendments'],
      summary: 'Returns a list of amendments sorted by date of latest action.',
      description: 'Returns a list of amendments sorted by date of latest action.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
      }),
    )
    .output(AmendmentSchema),
  getAmendmentCongress: oc
    .route({
      method: 'GET',
      path: '/amendment/{congress}',
      tags: ['amendments'],
      summary:
        'Returns a list of amendments filtered by the specified congress, sorted by date of latest action.',
      description:
        'Returns a list of amendments filtered by the specified congress, sorted by date of latest action.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
      }),
    )
    .output(AmendmentSchema),
  getAmendmentCongressAmendmentType: oc
    .route({
      method: 'GET',
      path: '/amendment/{congress}/{amendmentType}',
      tags: ['amendments'],
      summary:
        'Returns a list of amendments filtered by the specified congress and amendment type, sorted by date of latest action.',
      description:
        'Returns a list of amendments filtered by the specified congress and amendment type, sorted by date of latest action.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        amendmentType: v.string(),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
      }),
    )
    .output(AmendmentSchema),
  getAmendmentCongressAmendmentTypeAmendmentNumber: oc
    .route({
      method: 'GET',
      path: '/amendment/{congress}/{amendmentType}/{amendmentNumber}',
      tags: ['amendments'],
      summary: 'Returns detailed information for a specified amendment.',
      description: 'Returns detailed information for a specified amendment.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        amendmentType: v.string(),
        amendmentNumber: v.string(),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
      }),
    )
    .output(AmendmentNumberSchema),
  getAmendmentCongressAmendmentTypeAmendmentNumberActions: oc
    .route({
      method: 'GET',
      path: '/amendment/{congress}/{amendmentType}/{amendmentNumber}/actions',
      tags: ['amendments'],
      summary: 'Returns the list of actions on a specified amendment.',
      description: 'Returns the list of actions on a specified amendment.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        amendmentType: v.string(),
        amendmentNumber: v.string(),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(AmendmentActions2Schema),
  getAmendmentCongressAmendmentTypeAmendmentNumberCosponsors: oc
    .route({
      method: 'GET',
      path: '/amendment/{congress}/{amendmentType}/{amendmentNumber}/cosponsors',
      tags: ['amendments'],
      summary: 'Returns the list of cosponsors on a specified amendment.',
      description: 'Returns the list of cosponsors on a specified amendment.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        amendmentType: v.string(),
        amendmentNumber: v.string(),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(AmendmentCosponsorsSchema),
  getAmendmentCongressAmendmentTypeAmendmentNumberAmendments: oc
    .route({
      method: 'GET',
      path: '/amendment/{congress}/{amendmentType}/{amendmentNumber}/amendments',
      tags: ['amendments'],
      summary: 'Returns the list of amendments to a specified amendment.',
      description: 'Returns the list of amendments to a specified amendment.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        amendmentType: v.string(),
        amendmentNumber: v.string(),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(AmendmentAmendmentsSchema),
  getAmendmentCongressAmendmentTypeAmendmentNumberText: oc
    .route({
      method: 'GET',
      path: '/amendment/{congress}/{amendmentType}/{amendmentNumber}/text',
      tags: ['amendments'],
      summary:
        'Returns the list of text versions for a specified amendment from the 117th Congress onwards.',
      description:
        'Returns the list of text versions for a specified amendment from the 117th Congress onwards.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        amendmentType: v.string(),
        amendmentNumber: v.string(),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(AmendmentTextSchema),
  getSummaries: oc
    .route({
      method: 'GET',
      path: '/summaries',
      tags: ['summaries'],
      summary: 'Returns a list of summaries sorted by date of last update.',
      description: 'Returns a list of summaries sorted by date of last update.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
        sort: v.optional(v.string()),
      }),
    )
    .output(SummariesSchema),
  getSummariesCongress: oc
    .route({
      method: 'GET',
      path: '/summaries/{congress}',
      tags: ['summaries'],
      summary: 'Returns a list of summaries filtered by congress, sorted by date of last update.',
      description:
        'Returns a list of summaries filtered by congress, sorted by date of last update.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
        sort: v.optional(v.string()),
      }),
    )
    .output(SummariesSchema),
  getSummariesCongressBillType: oc
    .route({
      method: 'GET',
      path: '/summaries/{congress}/{billType}',
      tags: ['summaries'],
      summary:
        'Returns a list of summaries filtered by congress and by bill type, sorted by date of last update.',
      description:
        'Returns a list of summaries filtered by congress and by bill type, sorted by date of last update.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        billType: v.picklist(['hr', 's', 'hjres', 'sjres', 'hconres', 'sconres', 'hres', 'sres']),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
        sort: v.optional(v.string()),
      }),
    )
    .output(SummariesSchema),
  getCongress: oc
    .route({
      method: 'GET',
      path: '/congress',
      tags: ['congress'],
      summary: 'Returns a list of congresses and congressional sessions.',
      description: 'Returns a list of congresses and congressional sessions.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(CongressesSchema),
  getCongressCongress: oc
    .route({
      method: 'GET',
      path: '/congress/{congress}',
      tags: ['congress'],
      summary: 'Returns a list of congresses and congressional sessions.',
      description: 'Returns a list of congresses and congressional sessions.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(CongressesSchema),
  getCongressCurrent: oc
    .route({
      method: 'GET',
      path: '/congress/current',
      tags: ['congress'],
      summary: 'Returns a list of congresses and congressional sessions.',
      description: 'Returns a list of congresses and congressional sessions.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(CongressesSchema),
  getMember: oc
    .route({
      method: 'GET',
      path: '/member',
      tags: ['member'],
      summary: 'Returns a list of congressional members.',
      description: 'Returns a list of congressional members.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
        currentMember: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(MembersSchema),
  getMemberBioguideId: oc
    .route({
      method: 'GET',
      path: '/member/{bioguideId}',
      tags: ['member'],
      summary: 'Returns detailed information for a specified congressional member.',
      description: 'Returns detailed information for a specified congressional member.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        bioguideId: v.string(),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
      }),
    )
    .output(MemberSchema),
  getMemberBioguideIdSponsoredLegislation: oc
    .route({
      method: 'GET',
      path: '/member/{bioguideId}/sponsored-legislation',
      tags: ['member'],
      summary: 'Returns the list of legislation sponsored by a specified congressional member.',
      description: 'Returns the list of legislation sponsored by a specified congressional member.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        bioguideId: v.string(),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(MemberSponsoredLegislationSchema),
  getMemberBioguideIdCosponsoredLegislation: oc
    .route({
      method: 'GET',
      path: '/member/{bioguideId}/cosponsored-legislation',
      tags: ['member'],
      summary: 'Returns the list of legislation cosponsored by a specified congressional member.',
      description:
        'Returns the list of legislation cosponsored by a specified congressional member.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        bioguideId: v.string(),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(MemberSponsoredLegislationSchema),
  getMemberCongressCongress: oc
    .route({
      method: 'GET',
      path: '/member/congress/{congress}',
      tags: ['member'],
      summary: 'Returns the list of members specified by Congress.',
      description: 'Returns the list of members specified by Congress.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        currentMember: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(MembersSchema),
  getMemberStateCode: oc
    .route({
      method: 'GET',
      path: '/member/{stateCode}',
      tags: ['member'],
      summary: 'Returns a list of members filtered by state.',
      description: 'Returns a list of members filtered by state.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        stateCode: v.string(),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        currentMember: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(MembersSchema),
  getMemberStateCodeDistrict: oc
    .route({
      method: 'GET',
      path: '/member/{stateCode}/{district}',
      tags: ['member'],
      summary: 'Returns a list of members filtered by state and district.',
      description: 'Returns a list of members filtered by state and district.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        stateCode: v.string(),
        district: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        currentMember: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(MembersSchema),
  getMemberCongressCongressStateCodeDistrict: oc
    .route({
      method: 'GET',
      path: '/member/congress/{congress}/{stateCode}/{district}',
      tags: ['member'],
      summary: 'Returns a list of members filtered by congress, state and district.',
      description: 'Returns a list of members filtered by congress, state and district.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        stateCode: v.string(),
        district: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        currentMember: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(MembersSchema),
  getHouseVote: oc
    .route({
      method: 'GET',
      path: '/house-vote',
      tags: ['house-vote'],
      summary:
        'Returns House of Representatives roll call vote data from the API. This endpoint is currently in beta.',
      description:
        'Returns House of Representatives roll call vote data from the API. This endpoint is currently in beta.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(HouseVoteSchema),
  getHouseVoteCongress: oc
    .route({
      method: 'GET',
      path: '/house-vote/{congress}',
      tags: ['house-vote'],
      summary:
        'Returns House of Representatives roll call vote data from the API filtered by the specified Congress. This endpoint is currently in beta.',
      description:
        'Returns House of Representatives roll call vote data from the API filtered by the specified Congress. This endpoint is currently in beta.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(HouseVoteSchema),
  getHouseVoteCongressSession: oc
    .route({
      method: 'GET',
      path: '/house-vote/{congress}/{session}',
      tags: ['house-vote'],
      summary:
        'Returns House of Representatives roll call vote data from the API filtered by the specified Congress and session. This endpoint is currently in beta.',
      description:
        'Returns House of Representatives roll call vote data from the API filtered by the specified Congress and session. This endpoint is currently in beta.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        session: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2)]),
        ),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(HouseVoteSchema),
  getHouseVoteCongressSessionVoteNumber: oc
    .route({
      method: 'GET',
      path: '/house-vote/{congress}/{session}/{voteNumber}',
      tags: ['house-vote'],
      summary:
        'Returns detailed information for a specified House of Representatives roll call vote. This endpoint is currently in beta.',
      description:
        'Returns detailed information for a specified House of Representatives roll call vote. This endpoint is currently in beta.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        session: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2)]),
        ),
        voteNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(HouseVoteNumberSchema),
  getHouseVoteCongressSessionVoteNumberMembers: oc
    .route({
      method: 'GET',
      path: '/house-vote/{congress}/{session}/{voteNumber}/members',
      tags: ['house-vote'],
      summary:
        'Returns detailed information for how members voted on a specified House of Representatives roll call vote. This endpoint is currently in beta.',
      description:
        'Returns detailed information for how members voted on a specified House of Representatives roll call vote. This endpoint is currently in beta.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        session: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2)]),
        ),
        voteNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(HouseVoteMembersSchema),
  getCommittee: oc
    .route({
      method: 'GET',
      path: '/committee',
      tags: ['committee'],
      summary: 'Returns a list of congressional committees.',
      description: 'Returns a list of congressional committees.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
      }),
    )
    .output(CommitteesSchema),
  getCommitteeChamber: oc
    .route({
      method: 'GET',
      path: '/committee/{chamber}',
      tags: ['committee'],
      summary: 'Returns a list of congressional committees filtered by the specified chamber.',
      description: 'Returns a list of congressional committees filtered by the specified chamber.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        chamber: v.picklist(['house', 'senate', 'joint']),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
      }),
    )
    .output(CommitteesSchema),
  getCommitteeCongress: oc
    .route({
      method: 'GET',
      path: '/committee/{congress}',
      tags: ['committee'],
      summary: 'Returns a list of congressional committees filtered by the specified congress.',
      description: 'Returns a list of congressional committees filtered by the specified congress.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
      }),
    )
    .output(CommitteesSchema),
  getCommitteeCongressChamber: oc
    .route({
      method: 'GET',
      path: '/committee/{congress}/{chamber}',
      tags: ['committee'],
      summary:
        'Returns a list of congressional committees filtered by the specified congress and chamber.',
      description:
        'Returns a list of congressional committees filtered by the specified congress and chamber.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        chamber: v.picklist(['house', 'senate', 'joint']),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
      }),
    )
    .output(CommitteesSchema),
  getCommitteeChamberCommitteeCode: oc
    .route({
      method: 'GET',
      path: '/committee/{chamber}/{committeeCode}',
      tags: ['committee'],
      summary: 'Returns detailed information for a specified congressional committee.',
      description: 'Returns detailed information for a specified congressional committee.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        chamber: v.picklist(['house', 'senate', 'joint']),
        committeeCode: v.string(),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
      }),
    )
    .output(CommitteeDetailSchema),
  getCommitteeCongressChamberCommitteeCode: oc
    .route({
      method: 'GET',
      path: '/committee/{congress}/{chamber}/{committeeCode}',
      tags: ['committee'],
      summary:
        'Returns detailed information for a specified congressional committee filtered by the specified Congress.',
      description:
        'Returns detailed information for a specified congressional committee filtered by the specified Congress.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        chamber: v.picklist(['house', 'senate', 'joint']),
        committeeCode: v.string(),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
      }),
    )
    .output(CommitteeDetailSchema),
  getCommitteeChamberCommitteeCodeBills: oc
    .route({
      method: 'GET',
      path: '/committee/{chamber}/{committeeCode}/bills',
      tags: ['committee'],
      summary:
        'Returns the list of legislation associated with the specified congressional committee.',
      description:
        'Returns the list of legislation associated with the specified congressional committee.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        chamber: v.picklist(['house', 'senate', 'joint']),
        committeeCode: v.string(),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
      }),
    )
    .output(CommitteeBillsSchema),
  getCommitteeChamberCommitteeCodeReports: oc
    .route({
      method: 'GET',
      path: '/committee/{chamber}/{committeeCode}/reports',
      tags: ['committee'],
      summary:
        'Returns the list of committee reports associated with a specified congressional committee.',
      description:
        'Returns the list of committee reports associated with a specified congressional committee.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        chamber: v.picklist(['house', 'senate', 'joint']),
        committeeCode: v.string(),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
      }),
    )
    .output(CommitteeReports2Schema),
  getCommitteeChamberCommitteeCodeNominations: oc
    .route({
      method: 'GET',
      path: '/committee/{chamber}/{committeeCode}/nominations',
      tags: ['committee'],
      summary:
        'Returns the list of nominations associated with a specified congressional committee.',
      description:
        'Returns the list of nominations associated with a specified congressional committee.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        chamber: v.picklist(['house', 'senate', 'joint']),
        committeeCode: v.string(),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(CommitteeNominations2Schema),
  getCommitteeChamberCommitteeCodeHouseCommunication: oc
    .route({
      method: 'GET',
      path: '/committee/{chamber}/{committeeCode}/house-communication',
      tags: ['committee'],
      summary:
        'Returns the list of House communications associated with a specified congressional committee.',
      description:
        'Returns the list of House communications associated with a specified congressional committee.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        chamber: v.optional(v.string(), 'house'),
        committeeCode: v.string(),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(CommitteeHouseCommunicationSchema),
  getCommitteeChamberCommitteeCodeSenateCommunication: oc
    .route({
      method: 'GET',
      path: '/committee/{chamber}/{committeeCode}/senate-communication',
      tags: ['committee'],
      summary:
        'Returns the list of Senate communications associated with a specified congressional committee.',
      description:
        'Returns the list of Senate communications associated with a specified congressional committee.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        chamber: v.optional(v.string(), 'senate'),
        committeeCode: v.string(),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(CommitteeSenateCommunicationSchema),
  getCommitteeReport: oc
    .route({
      method: 'GET',
      path: '/committee-report',
      tags: ['committee-report'],
      summary: 'Returns the list of committee reports.',
      description: 'Returns the list of committee reports.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        conference: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
      }),
    )
    .output(CommitteeReports2Schema),
  getCommitteeReportCongress: oc
    .route({
      method: 'GET',
      path: '/committee-report/{congress}',
      tags: ['committee-report'],
      summary: 'Returns the list of committee reports filtered by specified congress.',
      description: 'Returns the list of committee reports filtered by specified congress.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        conference: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
      }),
    )
    .output(CommitteeReports2Schema),
  getCommitteeReportCongressReportType: oc
    .route({
      method: 'GET',
      path: '/committee-report/{congress}/{reportType}',
      tags: ['committee-report'],
      summary:
        'Returns the list of committee reports filtered by specified congress and report type.',
      description:
        'Returns the list of committee reports filtered by specified congress and report type.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        reportType: v.picklist(['hrpt', 'srpt', 'erpt']),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        conference: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
      }),
    )
    .output(CommitteeReports2Schema),
  getCommitteeReportCongressReportTypeReportNumber: oc
    .route({
      method: 'GET',
      path: '/committee-report/{congress}/{reportType}/{reportNumber}',
      tags: ['committee-report'],
      summary: 'Returns detailed information for a specified committee report.',
      description: 'Returns detailed information for a specified committee report.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        reportType: v.picklist(['hrpt', 'srpt', 'erpt']),
        reportNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
      }),
    )
    .output(CommitteeReportsNumberSchema),
  getCommitteeReportCongressReportTypeReportNumberText: oc
    .route({
      method: 'GET',
      path: '/committee-report/{congress}/{reportType}/{reportNumber}/text',
      tags: ['committee-report'],
      summary: 'Returns the list of texts for a specified committee report.',
      description: 'Returns the list of texts for a specified committee report.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        reportType: v.picklist(['hrpt', 'srpt', 'erpt']),
        reportNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(CommitteeReportsTextSchema),
  getCommitteePrint: oc
    .route({
      method: 'GET',
      path: '/committee-print',
      tags: ['committee-print'],
      summary: 'Returns a list of committee prints.',
      description: 'Returns a list of committee prints.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
      }),
    )
    .output(CommitteePrintSchema),
  getCommitteePrintCongress: oc
    .route({
      method: 'GET',
      path: '/committee-print/{congress}',
      tags: ['committee-print'],
      summary: 'Returns a list of committee prints filtered by the specified congress.',
      description: 'Returns a list of committee prints filtered by the specified congress.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
      }),
    )
    .output(CommitteePrintSchema),
  getCommitteePrintCongressChamber: oc
    .route({
      method: 'GET',
      path: '/committee-print/{congress}/{chamber}',
      tags: ['committee-print'],
      summary: 'Returns a list of committee prints filtered by the specified congress and chamber.',
      description:
        'Returns a list of committee prints filtered by the specified congress and chamber.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        chamber: v.picklist(['house', 'senate', 'joint']),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
      }),
    )
    .output(CommitteePrintSchema),
  getCommitteePrintCongressChamberJacketNumber: oc
    .route({
      method: 'GET',
      path: '/committee-print/{congress}/{chamber}/{jacketNumber}',
      tags: ['committee-print'],
      summary: 'Returns detailed information for a specified committee print.',
      description: 'Returns detailed information for a specified committee print.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        chamber: v.picklist(['house', 'senate', 'joint']),
        jacketNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
      }),
    )
    .output(CommitteePrintDetailSchema),
  getCommitteePrintCongressChamberJacketNumberText: oc
    .route({
      method: 'GET',
      path: '/committee-print/{congress}/{chamber}/{jacketNumber}/text',
      tags: ['committee-print'],
      summary: 'Returns the list of texts for a specified committee print.',
      description: 'Returns the list of texts for a specified committee print.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        chamber: v.picklist(['house', 'senate', 'joint']),
        jacketNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(CommitteePrintDetailTextSchema),
  getCommitteeMeeting: oc
    .route({
      method: 'GET',
      path: '/committee-meeting',
      tags: ['committee-meeting'],
      summary: 'Returns a list of committee meetings.',
      description: 'Returns a list of committee meetings.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
      }),
    )
    .output(CommitteeMeetingSchema),
  getCommitteeMeetingCongress: oc
    .route({
      method: 'GET',
      path: '/committee-meeting/{congress}',
      tags: ['committee-meeting'],
      summary: 'Returns a list of committee meetings filtered by the specified congress.',
      description: 'Returns a list of committee meetings filtered by the specified congress.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
      }),
    )
    .output(CommitteeMeetingSchema),
  getCommitteeMeetingCongressChamber: oc
    .route({
      method: 'GET',
      path: '/committee-meeting/{congress}/{chamber}',
      tags: ['committee-meeting'],
      summary:
        'Returns a list of committee meetings filtered by the specified congress and chamber.',
      description:
        'Returns a list of committee meetings filtered by the specified congress and chamber.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        chamber: v.picklist(['house', 'senate', 'joint']),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
      }),
    )
    .output(CommitteeMeetingSchema),
  getCommitteeMeetingCongressChamberEventId: oc
    .route({
      method: 'GET',
      path: '/committee-meeting/{congress}/{chamber}/{eventId}',
      tags: ['committee-meeting'],
      summary: 'Returns detailed information for a specified committee meeting.',
      description: 'Returns detailed information for a specified committee meeting.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        chamber: v.picklist(['house', 'senate', 'joint']),
        eventId: v.string(),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
      }),
    )
    .output(CommitteeMeetingDetailSchema),
  getHearing: oc
    .route({
      method: 'GET',
      path: '/hearing',
      tags: ['hearing'],
      summary: 'Returns a list of hearings.',
      description: 'Returns a list of hearings.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(HearingsSchema),
  getHearingCongress: oc
    .route({
      method: 'GET',
      path: '/hearing/{congress}',
      tags: ['hearing'],
      summary: 'Returns a list of hearings filtered by specified congress.',
      description: 'Returns a list of hearings filtered by specified congress.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(HearingsSchema),
  getHearingCongressChamber: oc
    .route({
      method: 'GET',
      path: '/hearing/{congress}/{chamber}',
      tags: ['hearing'],
      summary: 'Returns a list of hearings filtered by specified congress and chamber.',
      description: 'Returns a list of hearings filtered by specified congress and chamber.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        chamber: v.picklist(['house', 'senate', 'joint']),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(HearingsSchema),
  getHearingCongressChamberJacketNumber: oc
    .route({
      method: 'GET',
      path: '/hearing/{congress}/{chamber}/{jacketNumber}',
      tags: ['hearing'],
      summary: 'Returns detailed information for a specified hearing.',
      description: 'Returns detailed information for a specified hearing.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        chamber: v.picklist(['house', 'senate', 'joint']),
        jacketNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(HearingDetailSchema),
  getCongressionalRecord: oc
    .route({
      method: 'GET',
      path: '/congressional-record',
      tags: ['congressional-record'],
      summary: 'Returns a list of congressional record issues sorted by most recent.',
      description: 'Returns a list of congressional record issues sorted by most recent.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        y: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        m: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        d: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(CongressionalRecordSchema),
  getDailyCongressionalRecord: oc
    .route({
      method: 'GET',
      path: '/daily-congressional-record',
      tags: ['daily-congressional-record'],
      summary: 'Returns a list of daily congressional record issues sorted by most recent.',
      description: 'Returns a list of daily congressional record issues sorted by most recent.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(DailyCongressionalRecord2Schema),
  getDailyCongressionalRecordVolumeNumber: oc
    .route({
      method: 'GET',
      path: '/daily-congressional-record/{volumeNumber}',
      tags: ['daily-congressional-record'],
      summary:
        'Returns a list of daily Congressional Records filtered by the specified volume number.',
      description:
        'Returns a list of daily Congressional Records filtered by the specified volume number.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        volumeNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(DailyCongressionalRecord2Schema),
  getDailyCongressionalRecordVolumeNumberIssueNumber: oc
    .route({
      method: 'GET',
      path: '/daily-congressional-record/{volumeNumber}/{issueNumber}',
      tags: ['daily-congressional-record'],
      summary:
        'Returns a list of daily Congressional Records filtered by the specified volume number and specified issue number.',
      description:
        'Returns a list of daily Congressional Records filtered by the specified volume number and specified issue number.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        volumeNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        issueNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(DailyCongressionalRecordIssueSchema),
  getDailyCongressionalRecordVolumeNumberIssueNumberArticles: oc
    .route({
      method: 'GET',
      path: '/daily-congressional-record/{volumeNumber}/{issueNumber}/articles',
      tags: ['daily-congressional-record'],
      summary:
        'Returns a list of daily Congressional Record articles filtered by the specified volume number and specified issue number.',
      description:
        'Returns a list of daily Congressional Record articles filtered by the specified volume number and specified issue number.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        volumeNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        issueNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(DailyCongressionalRecordArticlesSchema),
  getBoundCongressionalRecord: oc
    .route({
      method: 'GET',
      path: '/bound-congressional-record',
      tags: ['bound-congressional-record'],
      summary: 'Returns a list of bound congressional records issues sorted by most recent.',
      description: 'Returns a list of bound congressional record issues sorted by most recent.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(BoundCongressionalRecord2Schema),
  getBoundCongressionalRecordYear: oc
    .route({
      method: 'GET',
      path: '/bound-congressional-record/{year}',
      tags: ['bound-congressional-record'],
      summary: 'Returns a list of bound congressional records issues sorted by most recent.',
      description: 'Returns a list of bound congressional record issues sorted by most recent.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(BoundCongressionalRecord2Schema),
  getBoundCongressionalRecordYearMonth: oc
    .route({
      method: 'GET',
      path: '/bound-congressional-record/{year}/{month}',
      tags: ['bound-congressional-record'],
      summary: 'Returns a list of bound congressional records issues sorted by most recent.',
      description: 'Returns a list of bound congressional record issues sorted by most recent.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        month: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(BoundCongressionalRecord2Schema),
  getBoundCongressionalRecordYearMonthDay: oc
    .route({
      method: 'GET',
      path: '/bound-congressional-record/{year}/{month}/{day}',
      tags: ['bound-congressional-record'],
      summary: 'Returns a list of bound congressional records issues sorted by most recent.',
      description: 'Returns a list of bound congressional record issues sorted by most recent.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        month: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        day: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(BoundCongressionalRecord2Schema),
  getHouseCommunication: oc
    .route({
      method: 'GET',
      path: '/house-communication',
      tags: ['house-communication'],
      summary: 'Returns a list of House communications.',
      description: 'Returns a list of House communications.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(HouseCommunicationsSchema),
  getHouseCommunicationCongress: oc
    .route({
      method: 'GET',
      path: '/house-communication/{congress}',
      tags: ['house-communication'],
      summary: 'Returns a list of House communications filtered by the specified congress.',
      description: 'Returns a list of House communications filtered by the specified congress.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(HouseCommunicationsSchema),
  getHouseCommunicationCongressCommunicationType: oc
    .route({
      method: 'GET',
      path: '/house-communication/{congress}/{communicationType}',
      tags: ['house-communication'],
      summary:
        'Returns a list of House communications filtered by the specified congress and communication type..',
      description:
        'Returns a list of House communications filtered by the specified congress and communication type.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        communicationType: v.picklist(['ec', 'ml', 'pm', 'pt']),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(HouseCommunicationsSchema),
  getHouseCommunicationCongressCommunicationTypeCommunicationNumber: oc
    .route({
      method: 'GET',
      path: '/house-communication/{congress}/{communicationType}/{communicationNumber}',
      tags: ['house-communication'],
      summary:
        'Returns a list of House communications filtered by the specified congress and communication type..',
      description:
        'Returns a list of House communications filtered by the specified congress and communication type.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        communicationType: v.picklist(['ec', 'ml', 'pm', 'pt']),
        communicationNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
      }),
    )
    .output(HouseCommunicationTypeNumberSchema),
  getHouseRequirement: oc
    .route({
      method: 'GET',
      path: '/house-requirement',
      tags: ['house-requirement'],
      summary: 'Returns a list of House requirements.',
      description: 'Returns a list of House requirements.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(HouseRequirementsSchema),
  getHouseRequirementRequirementNumber: oc
    .route({
      method: 'GET',
      path: '/house-requirement/{requirementNumber}',
      tags: ['house-requirement'],
      summary: 'Returns detailed information for a specified House requirement.',
      description: 'Returns detailed information for a specified House requirement.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        requirementNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
      }),
    )
    .output(HouseRequirement2Schema),
  getHouseRequirementRequirementNumberMatchingCommunications: oc
    .route({
      method: 'GET',
      path: '/house-requirement/{requirementNumber}/matching-communications',
      tags: ['house-requirement'],
      summary: 'Returns a list of matching communications to a House requirement.',
      description: 'Returns a list of matching communications to a House requirement.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        requirementNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(MatchCommunications2Schema),
  getSenateCommunication: oc
    .route({
      method: 'GET',
      path: '/senate-communication',
      tags: ['senate-communication'],
      summary: 'Returns a list of Senate communications.',
      description: 'Returns a list of Senate communications.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(SenateCommunicationsSchema),
  getSenateCommunicationCongress: oc
    .route({
      method: 'GET',
      path: '/senate-communication/{congress}',
      tags: ['senate-communication'],
      summary: 'Returns a list of Senate communications filtered by the specified congress.',
      description: 'Returns a list of Senate communications filtered by the specified congress.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(SenateCommunicationsSchema),
  getSenateCommunicationCongressCommunicationType: oc
    .route({
      method: 'GET',
      path: '/senate-communication/{congress}/{communicationType}',
      tags: ['senate-communication'],
      summary:
        'Returns a list of Senate communications filtered by the specified congress and communication type..',
      description:
        'Returns a list of Senate communications filtered by the specified congress and communication type.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        communicationType: v.picklist(['ec', 'pm', 'pom']),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(SenateCommunicationsSchema),
  getSenateCommunicationCongressCommunicationTypeCommunicationNumber: oc
    .route({
      method: 'GET',
      path: '/senate-communication/{congress}/{communicationType}/{communicationNumber}',
      tags: ['senate-communication'],
      summary:
        'Returns a list of Senate communications filtered by the specified congress and communication type..',
      description:
        'Returns a list of Senate communications filtered by the specified congress and communication type.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        communicationType: v.picklist(['ec', 'pm', 'pom']),
        communicationNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
      }),
    )
    .output(SenateCommunicationTypeNumberSchema),
  getNomination: oc
    .route({
      method: 'GET',
      path: '/nomination',
      tags: ['nomination'],
      summary: 'Returns a list of nominations sorted by date received from the President.',
      description: 'Returns a list of nominations sorted by date received from the President.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
      }),
    )
    .output(NominationsSchema),
  getNominationCongress: oc
    .route({
      method: 'GET',
      path: '/nomination/{congress}',
      tags: ['nomination'],
      summary:
        'Returns a list of nominations filtered by the specified congress and sorted by date received from the President.',
      description:
        'Returns a list of nominations filtered by the specified congress and sorted by date received from the President.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
      }),
    )
    .output(NominationsSchema),
  getNominationCongressNominationNumber: oc
    .route({
      method: 'GET',
      path: '/nomination/{congress}/{nominationNumber}',
      tags: ['nomination'],
      summary: 'Returns detailed information for a specified nomination.',
      description: 'Returns detailed information for a specified nomination.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        nominationNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
      }),
    )
    .output(Nomination2Schema),
  getNominationCongressNominationNumberOrdinal: oc
    .route({
      method: 'GET',
      path: '/nomination/{congress}/{nominationNumber}/{ordinal}',
      tags: ['nomination'],
      summary: 'Returns the list of nominees for a position within the nomination.',
      description: 'Returns the list of nominees for a position within the nomination.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        nominationNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        ordinal: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(NominationNomineeSchema),
  getNominationCongressNominationNumberActions: oc
    .route({
      method: 'GET',
      path: '/nomination/{congress}/{nominationNumber}/actions',
      tags: ['nomination'],
      summary: 'Returns the list of actions on a specified nomination.',
      description: 'Returns the list of actions on a specified nomination.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        nominationNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(NominationActionsSchema),
  getNominationCongressNominationNumberCommittees: oc
    .route({
      method: 'GET',
      path: '/nomination/{congress}/{nominationNumber}/committees',
      tags: ['nomination'],
      summary: 'Returns the list of committees associated with a specified nomination.',
      description: 'Returns the list of committees associated with a specified nomination.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        nominationNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(NominationCommitteesSchema),
  getNominationCongressNominationNumberHearings: oc
    .route({
      method: 'GET',
      path: '/nomination/{congress}/{nominationNumber}/hearings',
      tags: ['nomination'],
      summary: 'Returns the list of printed hearings associated with a specified nomination.',
      description: 'Returns the list of printed associated with a specified nomination.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        nominationNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(NominationHearing2Schema),
  getCrsreport: oc
    .route({
      method: 'GET',
      path: '/crsreport',
      tags: ['crsreport'],
      summary: 'Returns a list of Congressional Research Service (CRS) reports',
      description: 'Returns a list of Congressional Research Service (CRS) reports',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
      }),
    )
    .output(CrsReportSchema),
  getCrsreportReportNumber: oc
    .route({
      method: 'GET',
      path: '/crsreport/{reportNumber}',
      tags: ['crsreport'],
      summary: 'Returns a specific Congressional Research Service (CRS) report',
      description: 'Returns a specific Congressional Research Service (CRS) report',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        reportNumber: v.string(),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
      }),
    )
    .output(CrsReportDetailSchema),
  getTreaty: oc
    .route({
      method: 'GET',
      path: '/treaty',
      tags: ['treaty'],
      summary: 'Returns a list of treaties sorted by date of last update.',
      description: 'Returns a list of treaties sorted by date of last update.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
      }),
    )
    .output(Treaty2Schema),
  getTreatyCongress: oc
    .route({
      method: 'GET',
      path: '/treaty/{congress}',
      tags: ['treaty'],
      summary:
        'Returns a list of treaties for the specified congress, sorted by date of last update.',
      description:
        'Returns a list of treaties for the specified congress, sorted by date of last update.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
      }),
    )
    .output(Treaty2Schema),
  getTreatyCongressTreatyNumber: oc
    .route({
      method: 'GET',
      path: '/treaty/{congress}/{treatyNumber}',
      tags: ['treaty'],
      summary: 'Returns detailed information for a specified treaty.',
      description: 'Returns detailed information for a specified treaty.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        treatyNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
      }),
    )
    .output(TreatyDetailSchema),
  getTreatyCongressTreatyNumberTreatySuffix: oc
    .route({
      method: 'GET',
      path: '/treaty/{congress}/{treatyNumber}/{treatySuffix}',
      tags: ['treaty'],
      summary: 'Returns detailed information for a specified partitioned treaty.',
      description: 'Returns detailed information for a specified partitioned treaty.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        treatyNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        treatySuffix: v.string(),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
      }),
    )
    .output(TreatyDetailSchema),
  getTreatyCongressTreatyNumberActions: oc
    .route({
      method: 'GET',
      path: '/treaty/{congress}/{treatyNumber}/actions',
      tags: ['treaty'],
      summary: 'Returns the list of actions on a specified treaty.',
      description: 'Returns the list of actions on a specified treaty.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        treatyNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(TreatyActionsSchema),
  getTreatyCongressTreatyNumberTreatySuffixActions: oc
    .route({
      method: 'GET',
      path: '/treaty/{congress}/{treatyNumber}/{treatySuffix}/actions',
      tags: ['treaty'],
      summary: 'Returns the list of actions on a specified partitioned treaty.',
      description: 'Returns the list of actions on a specified partitioned treaty.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        treatyNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        treatySuffix: v.string(),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(TreatyActionsSchema),
  getTreatyCongressTreatyNumberCommittees: oc
    .route({
      method: 'GET',
      path: '/treaty/{congress}/{treatyNumber}/committees',
      tags: ['treaty'],
      summary: 'Returns the list of committees associated with a specified treaty.',
      description: 'Returns the list of committees associated with a specified treaty.',
      successDescription: 'Successful operation',
    })
    .input(
      v.object({
        congress: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        treatyNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(TreatyCommitteesSchema),
}
