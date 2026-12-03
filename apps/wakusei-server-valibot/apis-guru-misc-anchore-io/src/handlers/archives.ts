import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AddAnalysisArchiveResultSchema,
  AnalysisArchiveRulesSchema,
  AnalysisArchiveTransitionRuleSchema,
  ArchiveSummarySchema,
  ArchivedAnalysesSchema,
  ArchivedAnalysisSchema,
  ImageAnalysisReferencesSchema,
} from '../components'

export const getArchives = os
  .route({
    method: 'GET',
    path: '/archives',
    tags: ['Archives'],
    successDescription: 'Archive summary listing',
  })
  .output(ArchiveSummarySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getArchivesImages = os
  .route({
    method: 'GET',
    path: '/archives/images',
    tags: ['Archives'],
    successDescription:
      'Image analysis archive listing for the requesting account (not the whole system)',
  })
  .output(ArchivedAnalysesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postArchivesImages = os
  .route({
    method: 'POST',
    path: '/archives/images',
    tags: ['Archives'],
    successDescription: 'Archive statuses',
  })
  .input(ImageAnalysisReferencesSchema)
  .output(AddAnalysisArchiveResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getArchivesImagesImageDigest = os
  .route({
    method: 'GET',
    path: '/archives/images/{imageDigest}',
    tags: ['Archives'],
    description:
      'Returns the archive metadata record identifying the image and tags for the analysis in the archive.',
    successDescription: 'Archived Image',
  })
  .input(v.object({ imageDigest: v.string() }))
  .output(ArchivedAnalysisSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteArchivesImagesImageDigest = os
  .route({
    method: 'DELETE',
    path: '/archives/images/{imageDigest}',
    tags: ['Archives'],
    description: 'Performs a synchronous archive deletion',
    successDescription: 'ArchivdImageAnalysis successfully deleted',
  })
  .input(
    v.object({
      imageDigest: v.string(),
      force: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getArchivesRules = os
  .route({
    method: 'GET',
    path: '/archives/rules',
    tags: ['Archives'],
    successDescription: 'Archive transition rules',
  })
  .input(
    v.object({
      system_global: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(AnalysisArchiveRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postArchivesRules = os
  .route({
    method: 'POST',
    path: '/archives/rules',
    tags: ['Archives'],
    successDescription: 'Archive transition rule',
  })
  .input(AnalysisArchiveTransitionRuleSchema)
  .output(AnalysisArchiveTransitionRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getArchivesRulesRuleId = os
  .route({
    method: 'GET',
    path: '/archives/rules/{ruleId}',
    tags: ['Archives'],
    successDescription: 'Archive transition rule',
  })
  .input(v.object({ ruleId: v.string() }))
  .output(AnalysisArchiveTransitionRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteArchivesRulesRuleId = os
  .route({
    method: 'DELETE',
    path: '/archives/rules/{ruleId}',
    tags: ['Archives'],
    successDescription: 'Analysis archive rule succesfuly deleted',
  })
  .input(v.object({ ruleId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
