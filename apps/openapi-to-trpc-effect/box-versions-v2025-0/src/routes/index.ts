import { initTRPC } from '@trpc/server'
import { docgenTemplatesRouter } from './docgen-templates'
import { docgenJobsRouter } from './docgen-jobs'
import { docgenTemplateJobsRouter } from './docgen-template-jobs'
import { docgenBatchJobsRouter } from './docgen-batch-jobs'
import { docgenBatchesRouter } from './docgen-batches'
import { enterpriseConfigurationsRouter } from './enterprise-configurations'
import { hubsRouter } from './hubs'
import { enterpriseHubsRouter } from './enterprise-hubs'
import { hubCollaborationsRouter } from './hub-collaborations'
import { hubItemsRouter } from './hub-items'
import { hubDocumentPagesRouter } from './hub-document-pages'
import { hubDocumentBlocksRouter } from './hub-document-blocks'
import { shieldListsRouter } from './shield-lists'
import { archivesRouter } from './archives'
import { externalUsersRouter } from './external-users'

const t = initTRPC.create()

export const appRouter = t.router({
  docgenTemplates: docgenTemplatesRouter,
  docgenJobs: docgenJobsRouter,
  docgenTemplateJobs: docgenTemplateJobsRouter,
  docgenBatchJobs: docgenBatchJobsRouter,
  docgenBatches: docgenBatchesRouter,
  enterpriseConfigurations: enterpriseConfigurationsRouter,
  hubs: hubsRouter,
  enterpriseHubs: enterpriseHubsRouter,
  hubCollaborations: hubCollaborationsRouter,
  hubItems: hubItemsRouter,
  hubDocumentPages: hubDocumentPagesRouter,
  hubDocumentBlocks: hubDocumentBlocksRouter,
  shieldLists: shieldListsRouter,
  archives: archivesRouter,
  externalUsers: externalUsersRouter,
})
