import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CommitteeMeetingDetailSchema, CommitteeMeetingSchema } from '../components'

const t = initTRPC.create()

export const committeeMeetingRouter = t.router({
  getCommitteeMeeting: t.procedure
    .input(
      z.object({
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        fromDateTime: z.string().exactOptional(),
        toDateTime: z.string().exactOptional(),
      }),
    )
    .output(CommitteeMeetingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeMeetingCongress: t.procedure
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
    .output(CommitteeMeetingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeMeetingCongressChamber: t.procedure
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
    .output(CommitteeMeetingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeMeetingCongressChamberEventId: t.procedure
    .input(
      z.object({
        congress: z.int32().min(1).max(119),
        chamber: z.enum(['house', 'senate', 'joint']),
        eventId: z.string(),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
      }),
    )
    .output(CommitteeMeetingDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
