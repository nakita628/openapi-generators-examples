import { initTRPC } from '@trpc/server'
import { apiKeyRouter } from './api-key'
import { accountRouter } from './account'
import { apiAppRouter } from './api-app'
import { bulkSendJobRouter } from './bulk-send-job'
import { documentRouter } from './document'
import { embeddedRouter } from './embedded'
import { faxRouter } from './fax'
import { faxLineRouter } from './fax-line'
import { oauthRouter } from './oauth'
import { reportRouter } from './report'
import { signatureRequestRouter } from './signature-request'
import { teamRouter } from './team'
import { templateRouter } from './template'
import { unclaimedDraftRouter } from './unclaimed-draft'

const t = initTRPC.create()

export const appRouter = t.router({
  apiKey: apiKeyRouter,
  account: accountRouter,
  apiApp: apiAppRouter,
  bulkSendJob: bulkSendJobRouter,
  document: documentRouter,
  embedded: embeddedRouter,
  fax: faxRouter,
  faxLine: faxLineRouter,
  oauth: oauthRouter,
  report: reportRouter,
  signatureRequest: signatureRequestRouter,
  team: teamRouter,
  template: templateRouter,
  unclaimedDraft: unclaimedDraftRouter,
})
