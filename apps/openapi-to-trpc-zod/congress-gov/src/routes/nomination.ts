import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  NominationActionsSchema,
  NominationCommitteesSchema,
  NominationHearingSchema,
  NominationNomineeSchema,
  NominationSchema,
  NominationsSchema,
} from '../components'

const t = initTRPC.create()

export const nominationRouter = t.router({
  getNomination: t.procedure
    .input(
      z.object({
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        fromDateTime: z.string().exactOptional(),
        toDateTime: z.string().exactOptional(),
      }),
    )
    .output(NominationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNominationCongress: t.procedure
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
    .output(NominationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNominationCongressNominationNumber: t.procedure
    .input(
      z.object({
        congress: z.int32().min(1).max(119),
        nominationNumber: z.int(),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
      }),
    )
    .output(NominationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNominationCongressNominationNumberOrdinal: t.procedure
    .input(
      z.object({
        congress: z.int32().min(1).max(119),
        nominationNumber: z.int(),
        ordinal: z.int(),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(NominationNomineeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNominationCongressNominationNumberActions: t.procedure
    .input(
      z.object({
        congress: z.int32().min(1).max(119),
        nominationNumber: z.int(),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(NominationActionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNominationCongressNominationNumberCommittees: t.procedure
    .input(
      z.object({
        congress: z.int32().min(1).max(119),
        nominationNumber: z.int(),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(NominationCommitteesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNominationCongressNominationNumberHearings: t.procedure
    .input(
      z.object({
        congress: z.int32().min(1).max(119),
        nominationNumber: z.int(),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(NominationHearingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
