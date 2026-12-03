import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ActionsSchema,
  AmendmentsSchema,
  BillDetailSchema,
  BillSchema,
  BillSummariesSchema,
  CoSponsorSchema,
  CommitteeSchema,
  RelatedBillsSchema,
  SubjectsSchema,
  TextSchema,
  TitlesSchema,
} from '../components'

const t = initTRPC.create()

export const billRouter = t.router({
  getBill: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
      }),
    )
    .output(BillSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillCongress: t.procedure
    .input(
      v.object({
        congress: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
      }),
    )
    .output(BillSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillCongressBillType: t.procedure
    .input(
      v.object({
        congress: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        billType: v.picklist(['hr', 's', 'hjres', 'sjres', 'hconres', 'sconres', 'hres', 'sres']),
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
      }),
    )
    .output(BillSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillCongressBillTypeBillNumber: t.procedure
    .input(
      v.object({
        congress: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        billType: v.picklist(['hr', 's', 'hjres', 'sjres', 'hconres', 'sconres', 'hres', 'sres']),
        billNumber: v.pipe(v.number(), v.integer(), v.minValue(1)),
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
      }),
    )
    .output(BillDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillCongressBillTypeBillNumberActions: t.procedure
    .input(
      v.object({
        congress: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        billType: v.picklist(['hr', 's', 'hjres', 'sjres', 'hconres', 'sconres', 'hres', 'sres']),
        billNumber: v.pipe(v.number(), v.integer(), v.minValue(1)),
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
      }),
    )
    .output(ActionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillCongressBillTypeBillNumberAmendments: t.procedure
    .input(
      v.object({
        congress: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        billType: v.picklist(['hr', 's', 'hjres', 'sjres', 'hconres', 'sconres', 'hres', 'sres']),
        billNumber: v.pipe(v.number(), v.integer(), v.minValue(1)),
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
      }),
    )
    .output(AmendmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillCongressBillTypeBillNumberCommittees: t.procedure
    .input(
      v.object({
        congress: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        billType: v.picklist(['hr', 's', 'hjres', 'sjres', 'hconres', 'sconres', 'hres', 'sres']),
        billNumber: v.pipe(v.number(), v.integer(), v.minValue(1)),
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(CommitteeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillCongressBillTypeBillNumberCosponsors: t.procedure
    .input(
      v.object({
        congress: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        billType: v.picklist(['hr', 's', 'hjres', 'sjres', 'hconres', 'sconres', 'hres', 'sres']),
        billNumber: v.pipe(v.number(), v.integer(), v.minValue(1)),
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
        sort: v.optional(v.string()),
      }),
    )
    .output(CoSponsorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillCongressBillTypeBillNumberRelatedbills: t.procedure
    .input(
      v.object({
        congress: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        billType: v.picklist(['hr', 's', 'hjres', 'sjres', 'hconres', 'sconres', 'hres', 'sres']),
        billNumber: v.pipe(v.number(), v.integer(), v.minValue(1)),
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(RelatedBillsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillCongressBillTypeBillNumberSubjects: t.procedure
    .input(
      v.object({
        congress: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        billType: v.picklist(['hr', 's', 'hjres', 'sjres', 'hconres', 'sconres', 'hres', 'sres']),
        billNumber: v.pipe(v.number(), v.integer(), v.minValue(1)),
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
      }),
    )
    .output(SubjectsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillCongressBillTypeBillNumberSummaries: t.procedure
    .input(
      v.object({
        congress: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        billType: v.picklist(['hr', 's', 'hjres', 'sjres', 'hconres', 'sconres', 'hres', 'sres']),
        billNumber: v.pipe(v.number(), v.integer(), v.minValue(1)),
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(BillSummariesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillCongressBillTypeBillNumberText: t.procedure
    .input(
      v.object({
        congress: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        billType: v.picklist(['hr', 's', 'hjres', 'sjres', 'hconres', 'sconres', 'hres', 'sres']),
        billNumber: v.pipe(v.number(), v.integer(), v.minValue(1)),
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(TextSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillCongressBillTypeBillNumberTitles: t.procedure
    .input(
      v.object({
        congress: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        billType: v.picklist(['hr', 's', 'hjres', 'sjres', 'hconres', 'sconres', 'hres', 'sres']),
        billNumber: v.pipe(v.number(), v.integer(), v.minValue(1)),
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
      }),
    )
    .output(TitlesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
