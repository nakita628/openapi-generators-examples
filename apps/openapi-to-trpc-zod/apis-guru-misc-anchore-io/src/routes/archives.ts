import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AddAnalysisArchiveResultSchema,
  AnalysisArchiveRulesSchema,
  AnalysisArchiveTransitionRuleSchema,
  ArchiveSummarySchema,
  ArchivedAnalysesSchema,
  ArchivedAnalysisSchema,
  ImageAnalysisReferencesSchema,
} from '../components'

const t = initTRPC.create()

export const archivesRouter = t.router({
  getArchives: t.procedure.output(ArchiveSummarySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getArchivesImages: t.procedure.output(ArchivedAnalysesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postArchivesImages: t.procedure
    .input(ImageAnalysisReferencesSchema)
    .output(AddAnalysisArchiveResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArchivesImagesImageDigest: t.procedure
    .input(z.object({ imageDigest: z.string() }))
    .output(ArchivedAnalysisSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteArchivesImagesImageDigest: t.procedure
    .input(z.object({ imageDigest: z.string(), force: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArchivesRules: t.procedure
    .input(z.object({ system_global: z.boolean().exactOptional() }))
    .output(AnalysisArchiveRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postArchivesRules: t.procedure
    .input(AnalysisArchiveTransitionRuleSchema)
    .output(AnalysisArchiveTransitionRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArchivesRulesRuleId: t.procedure
    .input(z.object({ ruleId: z.string() }))
    .output(AnalysisArchiveTransitionRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteArchivesRulesRuleId: t.procedure.input(z.object({ ruleId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
