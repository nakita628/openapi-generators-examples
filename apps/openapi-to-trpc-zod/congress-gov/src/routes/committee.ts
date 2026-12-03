import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        fromDateTime: z.string().exactOptional(),
        toDateTime: z.string().exactOptional(),
      }),
    )
    .output(CommitteesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeChamber: t.procedure
    .input(
      z.object({
        chamber: z.enum(['house', 'senate', 'joint']),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        fromDateTime: z.string().exactOptional(),
        toDateTime: z.string().exactOptional(),
      }),
    )
    .output(CommitteesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeCongress: t.procedure
    .input(
      z.object({
        congress: z.int32().min(1).max(119),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        fromDateTime: z.string().exactOptional(),
        toDateTime: z.string().exactOptional(),
      }),
    )
    .output(CommitteesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeCongressChamber: t.procedure
    .input(
      z.object({
        congress: z.int32().min(1).max(119),
        chamber: z.enum(['house', 'senate', 'joint']),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        fromDateTime: z.string().exactOptional(),
        toDateTime: z.string().exactOptional(),
      }),
    )
    .output(CommitteesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeChamberCommitteeCode: t.procedure
    .input(
      z.object({
        chamber: z.enum(['house', 'senate', 'joint']),
        committeeCode: z.string(),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
      }),
    )
    .output(CommitteeDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeCongressChamberCommitteeCode: t.procedure
    .input(
      z.object({
        congress: z.int32().min(1).max(119),
        chamber: z.enum(['house', 'senate', 'joint']),
        committeeCode: z.string(),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
      }),
    )
    .output(CommitteeDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeChamberCommitteeCodeBills: t.procedure
    .input(
      z.object({
        chamber: z.enum(['house', 'senate', 'joint']),
        committeeCode: z.string(),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        fromDateTime: z.string().exactOptional(),
        toDateTime: z.string().exactOptional(),
      }),
    )
    .output(CommitteeBillsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeChamberCommitteeCodeReports: t.procedure
    .input(
      z.object({
        chamber: z.enum(['house', 'senate', 'joint']),
        committeeCode: z.string(),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        fromDateTime: z.string().exactOptional(),
        toDateTime: z.string().exactOptional(),
      }),
    )
    .output(CommitteeReportsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeChamberCommitteeCodeNominations: t.procedure
    .input(
      z.object({
        chamber: z.enum(['house', 'senate', 'joint']),
        committeeCode: z.string(),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(CommitteeNominationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeChamberCommitteeCodeHouseCommunication: t.procedure
    .input(
      z.object({
        chamber: z.string().default('house'),
        committeeCode: z.string(),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(CommitteeHouseCommunicationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeChamberCommitteeCodeSenateCommunication: t.procedure
    .input(
      z.object({
        chamber: z.string().default('senate'),
        committeeCode: z.string(),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(CommitteeSenateCommunicationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
