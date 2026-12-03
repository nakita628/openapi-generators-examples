import { initTRPC } from '@trpc/server'
import { legalHoldsRouter } from './legal-holds'
import { backupRouter } from './backup'
import { backupVaultsRouter } from './backup-vaults'
import { auditRouter } from './audit'
import { backupJobsRouter } from './backup-jobs'
import { copyJobsRouter } from './copy-jobs'
import { globalSettingsRouter } from './global-settings'
import { resourcesRouter } from './resources'
import { accountSettingsRouter } from './account-settings'
import { restoreJobsRouter } from './restore-jobs'
import { supportedResourceTypesRouter } from './supported-resource-types'
import { tagsRouter } from './tags'
import { untagRouter } from './untag'

const t = initTRPC.create()

export const appRouter = t.router({
  legalHolds: legalHoldsRouter,
  backup: backupRouter,
  backupVaults: backupVaultsRouter,
  audit: auditRouter,
  backupJobs: backupJobsRouter,
  copyJobs: copyJobsRouter,
  globalSettings: globalSettingsRouter,
  resources: resourcesRouter,
  accountSettings: accountSettingsRouter,
  restoreJobs: restoreJobsRouter,
  supportedResourceTypes: supportedResourceTypesRouter,
  tags: tagsRouter,
  untag: untagRouter,
})
