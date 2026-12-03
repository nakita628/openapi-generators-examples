import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AmendmentActionsSchema,
  AmendmentAmendmentsSchema,
  AmendmentCosponsorsSchema,
  AmendmentNumberSchema,
  AmendmentSchema,
  AmendmentTextSchema,
} from '../components'

const t = initTRPC.create()

export const amendmentRouter = t.router({
  getAmendment: t.procedure
    .input(
      z.object({
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        fromDateTime: z.string().exactOptional(),
        toDateTime: z.string().exactOptional(),
      }),
    )
    .output(AmendmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAmendmentCongress: t.procedure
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
    .output(AmendmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAmendmentCongressAmendmentType: t.procedure
    .input(
      z.object({
        congress: z.int32().min(1).max(119),
        amendmentType: z.string(),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        fromDateTime: z.string().exactOptional(),
        toDateTime: z.string().exactOptional(),
      }),
    )
    .output(AmendmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAmendmentCongressAmendmentTypeAmendmentNumber: t.procedure
    .input(
      z.object({
        congress: z.int32().min(1).max(119),
        amendmentType: z.string(),
        amendmentNumber: z.string(),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        fromDateTime: z.string().exactOptional(),
        toDateTime: z.string().exactOptional(),
      }),
    )
    .output(AmendmentNumberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAmendmentCongressAmendmentTypeAmendmentNumberActions: t.procedure
    .input(
      z.object({
        congress: z.int32().min(1).max(119),
        amendmentType: z.string(),
        amendmentNumber: z.string(),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(AmendmentActionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAmendmentCongressAmendmentTypeAmendmentNumberCosponsors: t.procedure
    .input(
      z.object({
        congress: z.int32().min(1).max(119),
        amendmentType: z.string(),
        amendmentNumber: z.string(),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(AmendmentCosponsorsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAmendmentCongressAmendmentTypeAmendmentNumberAmendments: t.procedure
    .input(
      z.object({
        congress: z.int32().min(1).max(119),
        amendmentType: z.string(),
        amendmentNumber: z.string(),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(AmendmentAmendmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAmendmentCongressAmendmentTypeAmendmentNumberText: t.procedure
    .input(
      z.object({
        congress: z.int32().min(1).max(119),
        amendmentType: z.string(),
        amendmentNumber: z.string(),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(AmendmentTextSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
