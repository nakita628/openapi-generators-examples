import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CommitteePrintDetailSchema,
  CommitteePrintDetailTextSchema,
  CommitteePrintSchema,
} from '../components'

const t = initTRPC.create()

export const committeePrintRouter = t.router({
  getCommitteePrint: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
      }),
    )
    .output(CommitteePrintSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteePrintCongress: t.procedure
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
    .output(CommitteePrintSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteePrintCongressChamber: t.procedure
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
    .output(CommitteePrintSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteePrintCongressChamberJacketNumber: t.procedure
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
        jacketNumber: v.pipe(v.number(), v.integer()),
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
      }),
    )
    .output(CommitteePrintDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteePrintCongressChamberJacketNumberText: t.procedure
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
        jacketNumber: v.pipe(v.number(), v.integer()),
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(CommitteePrintDetailTextSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
