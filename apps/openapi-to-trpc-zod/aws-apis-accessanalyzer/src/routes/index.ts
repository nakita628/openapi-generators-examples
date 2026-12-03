import { initTRPC } from '@trpc/server'
import { archiveRuleRouter } from './archive-rule'
import { policyRouter } from './policy'
import { accessPreviewRouter } from './access-preview'
import { analyzerRouter } from './analyzer'
import { analyzedResourceAnalyzerArnResourceArnRouter } from './analyzed-resource-analyzer-arn-resource-arn'
import { findingRouter } from './finding'
import { accessPreviewAnalyzerArnRouter } from './access-preview-analyzer-arn'
import { analyzedResourceRouter } from './analyzed-resource'
import { tagsRouter } from './tags'
import { resourceRouter } from './resource'

const t = initTRPC.create()

export const appRouter = t.router({
  archiveRule: archiveRuleRouter,
  policy: policyRouter,
  accessPreview: accessPreviewRouter,
  analyzer: analyzerRouter,
  analyzedResourceAnalyzerArnResourceArn: analyzedResourceAnalyzerArnResourceArnRouter,
  finding: findingRouter,
  accessPreviewAnalyzerArn: accessPreviewAnalyzerArnRouter,
  analyzedResource: analyzedResourceRouter,
  tags: tagsRouter,
  resource: resourceRouter,
})
