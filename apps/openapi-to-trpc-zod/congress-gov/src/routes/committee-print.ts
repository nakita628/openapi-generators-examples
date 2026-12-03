import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CommitteePrintDetailSchema,
  CommitteePrintDetailTextSchema,
  CommitteePrintSchema,
} from '../components'

const t = initTRPC.create()

export const committeePrintRouter = t.router({
  getCommitteePrint: t.procedure
    .input(
      z.object({
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        fromDateTime: z.string().exactOptional(),
        toDateTime: z.string().exactOptional(),
      }),
    )
    .output(CommitteePrintSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteePrintCongress: t.procedure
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
    .output(CommitteePrintSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteePrintCongressChamber: t.procedure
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
    .output(CommitteePrintSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteePrintCongressChamberJacketNumber: t.procedure
    .input(
      z.object({
        congress: z.int32().min(1).max(119),
        chamber: z.enum(['house', 'senate', 'joint']),
        jacketNumber: z.int(),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
      }),
    )
    .output(CommitteePrintDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteePrintCongressChamberJacketNumberText: t.procedure
    .input(
      z.object({
        congress: z.int32().min(1).max(119),
        chamber: z.enum(['house', 'senate', 'joint']),
        jacketNumber: z.int(),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(CommitteePrintDetailTextSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
