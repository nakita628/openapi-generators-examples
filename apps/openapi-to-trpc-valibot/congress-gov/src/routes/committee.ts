import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CommitteeBillsSchema,
  CommitteeDetailSchema,
  CommitteeHouseCommunicationSchema,
  CommitteeNominationsSchema,
  CommitteeReportsSchema,
  CommitteeSenateCommunicationSchema,
  CommitteesSchema,
} from '../components'

const t = initTRPC.create()

export const committeeRouter = t.router({
  getCommittee: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
      }),
    )
    .output(CommitteesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeChamber: t.procedure
    .input(
      v.object({
        chamber: v.picklist(['house', 'senate', 'joint']),
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
      }),
    )
    .output(CommitteesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeCongress: t.procedure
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
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
      }),
    )
    .output(CommitteesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeCongressChamber: t.procedure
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
        chamber: v.picklist(['house', 'senate', 'joint']),
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
      }),
    )
    .output(CommitteesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeChamberCommitteeCode: t.procedure
    .input(
      v.object({
        chamber: v.picklist(['house', 'senate', 'joint']),
        committeeCode: v.string(),
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
      }),
    )
    .output(CommitteeDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeCongressChamberCommitteeCode: t.procedure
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
        chamber: v.picklist(['house', 'senate', 'joint']),
        committeeCode: v.string(),
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
      }),
    )
    .output(CommitteeDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeChamberCommitteeCodeBills: t.procedure
    .input(
      v.object({
        chamber: v.picklist(['house', 'senate', 'joint']),
        committeeCode: v.string(),
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
      }),
    )
    .output(CommitteeBillsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeChamberCommitteeCodeReports: t.procedure
    .input(
      v.object({
        chamber: v.picklist(['house', 'senate', 'joint']),
        committeeCode: v.string(),
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
      }),
    )
    .output(CommitteeReportsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeChamberCommitteeCodeNominations: t.procedure
    .input(
      v.object({
        chamber: v.picklist(['house', 'senate', 'joint']),
        committeeCode: v.string(),
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(CommitteeNominationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeChamberCommitteeCodeHouseCommunication: t.procedure
    .input(
      v.object({
        chamber: v.optional(v.string(), 'house'),
        committeeCode: v.string(),
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(CommitteeHouseCommunicationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeChamberCommitteeCodeSenateCommunication: t.procedure
    .input(
      v.object({
        chamber: v.optional(v.string(), 'senate'),
        committeeCode: v.string(),
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(CommitteeSenateCommunicationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
