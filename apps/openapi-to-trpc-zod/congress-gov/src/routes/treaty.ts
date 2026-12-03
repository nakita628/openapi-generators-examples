import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  TreatyActionsSchema,
  TreatyCommitteesSchema,
  TreatyDetailSchema,
  TreatySchema,
} from '../components'

const t = initTRPC.create()

export const treatyRouter = t.router({
  getTreaty: t.procedure
    .input(
      z.object({
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        fromDateTime: z.string().exactOptional(),
        toDateTime: z.string().exactOptional(),
      }),
    )
    .output(TreatySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTreatyCongress: t.procedure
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
    .output(TreatySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTreatyCongressTreatyNumber: t.procedure
    .input(
      z.object({
        congress: z.int32().min(1).max(119),
        treatyNumber: z.int(),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
      }),
    )
    .output(TreatyDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTreatyCongressTreatyNumberTreatySuffix: t.procedure
    .input(
      z.object({
        congress: z.int32().min(1).max(119),
        treatyNumber: z.int(),
        treatySuffix: z.string(),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
      }),
    )
    .output(TreatyDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTreatyCongressTreatyNumberActions: t.procedure
    .input(
      z.object({
        congress: z.int32().min(1).max(119),
        treatyNumber: z.int(),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(TreatyActionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTreatyCongressTreatyNumberTreatySuffixActions: t.procedure
    .input(
      z.object({
        congress: z.int32().min(1).max(119),
        treatyNumber: z.int(),
        treatySuffix: z.string(),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(TreatyActionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTreatyCongressTreatyNumberCommittees: t.procedure
    .input(
      z.object({
        congress: z.int32().min(1).max(119),
        treatyNumber: z.int(),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(TreatyCommitteesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
