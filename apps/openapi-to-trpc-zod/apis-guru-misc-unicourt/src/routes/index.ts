import { initTRPC } from '@trpc/server'
import { attorneyRouter } from './attorney'
import { billingCycleUsageRouter } from './billing-cycle-usage'
import { billingCyclesRouter } from './billing-cycles'
import { callbacksRouter } from './callbacks'
import { caseRouter } from './case'
import { caseCountAnalyticsByAreaOfLawRouter } from './case-count-analytics-by-area-of-law'
import { caseCountAnalyticsByCaseClassRouter } from './case-count-analytics-by-case-class'
import { caseCountAnalyticsByCaseFiledDateRouter } from './case-count-analytics-by-case-filed-date'
import { caseCountAnalyticsByCaseTypeRouter } from './case-count-analytics-by-case-type'
import { caseCountAnalyticsByCaseTypeGroupRouter } from './case-count-analytics-by-case-type-group'
import { caseCountAnalyticsByCourtRouter } from './case-count-analytics-by-court'
import { caseCountAnalyticsByCourtLocationRouter } from './case-count-analytics-by-court-location'
import { caseCountAnalyticsByCourtSystemRouter } from './case-count-analytics-by-court-system'
import { caseCountAnalyticsByCourtTypeRouter } from './case-count-analytics-by-court-type'
import { caseCountAnalyticsByJurisdictionGeoRouter } from './case-count-analytics-by-jurisdiction-geo'
import { caseCountAnalyticsByNormAttorneyRouter } from './case-count-analytics-by-norm-attorney'
import { caseCountAnalyticsByNormJudgeRouter } from './case-count-analytics-by-norm-judge'
import { caseCountAnalyticsByNormLawFirmRouter } from './case-count-analytics-by-norm-law-firm'
import { caseCountAnalyticsByNormPartyRouter } from './case-count-analytics-by-norm-party'
import { caseCountAnalyticsByPartyRoleRouter } from './case-count-analytics-by-party-role'
import { caseCountAnalyticsByPartyRoleGroupRouter } from './case-count-analytics-by-party-role-group'
import { caseDocumentRouter } from './case-document'
import { caseDocumentDownloadRouter } from './case-document-download'
import { caseDocumentOrderRouter } from './case-document-order'
import { caseExportRouter } from './case-export'
import { caseSearchRouter } from './case-search'
import { caseTrackRouter } from './case-track'
import { caseTracksRouter } from './case-tracks'
import { caseUpdateRouter } from './case-update'
import { caseUpdatesRouter } from './case-updates'
import { courtCoverageRouter } from './court-coverage'
import { dailyUsageRouter } from './daily-usage'
import { generateNewTokenRouter } from './generate-new-token'
import { invalidateAllTokensRouter } from './invalidate-all-tokens'
import { invalidateTokenRouter } from './invalidate-token'
import { judgeRouter } from './judge'
import { listAllTokenIdsRouter } from './list-all-token-ids'
import { masterDataRouter } from './master-data'
import { normAttorneyRouter } from './norm-attorney'
import { normAttorneySearchRouter } from './norm-attorney-search'
import { normJudgeRouter } from './norm-judge'
import { normJudgeSearchRouter } from './norm-judge-search'
import { normLawFirmRouter } from './norm-law-firm'
import { normLawFirmSearchRouter } from './norm-law-firm-search'
import { normPartyRouter } from './norm-party'
import { normPartySearchRouter } from './norm-party-search'
import { pacerRouter } from './pacer'
import { pacerCaseLocatorRouter } from './pacer-case-locator'
import { pacerCredentialRouter } from './pacer-credential'
import { partyRouter } from './party'

const t = initTRPC.create()

export const appRouter = t.router({
  attorney: attorneyRouter,
  billingCycleUsage: billingCycleUsageRouter,
  billingCycles: billingCyclesRouter,
  callbacks: callbacksRouter,
  case: caseRouter,
  caseCountAnalyticsByAreaOfLaw: caseCountAnalyticsByAreaOfLawRouter,
  caseCountAnalyticsByCaseClass: caseCountAnalyticsByCaseClassRouter,
  caseCountAnalyticsByCaseFiledDate: caseCountAnalyticsByCaseFiledDateRouter,
  caseCountAnalyticsByCaseType: caseCountAnalyticsByCaseTypeRouter,
  caseCountAnalyticsByCaseTypeGroup: caseCountAnalyticsByCaseTypeGroupRouter,
  caseCountAnalyticsByCourt: caseCountAnalyticsByCourtRouter,
  caseCountAnalyticsByCourtLocation: caseCountAnalyticsByCourtLocationRouter,
  caseCountAnalyticsByCourtSystem: caseCountAnalyticsByCourtSystemRouter,
  caseCountAnalyticsByCourtType: caseCountAnalyticsByCourtTypeRouter,
  caseCountAnalyticsByJurisdictionGeo: caseCountAnalyticsByJurisdictionGeoRouter,
  caseCountAnalyticsByNormAttorney: caseCountAnalyticsByNormAttorneyRouter,
  caseCountAnalyticsByNormJudge: caseCountAnalyticsByNormJudgeRouter,
  caseCountAnalyticsByNormLawFirm: caseCountAnalyticsByNormLawFirmRouter,
  caseCountAnalyticsByNormParty: caseCountAnalyticsByNormPartyRouter,
  caseCountAnalyticsByPartyRole: caseCountAnalyticsByPartyRoleRouter,
  caseCountAnalyticsByPartyRoleGroup: caseCountAnalyticsByPartyRoleGroupRouter,
  caseDocument: caseDocumentRouter,
  caseDocumentDownload: caseDocumentDownloadRouter,
  caseDocumentOrder: caseDocumentOrderRouter,
  caseExport: caseExportRouter,
  caseSearch: caseSearchRouter,
  caseTrack: caseTrackRouter,
  caseTracks: caseTracksRouter,
  caseUpdate: caseUpdateRouter,
  caseUpdates: caseUpdatesRouter,
  courtCoverage: courtCoverageRouter,
  dailyUsage: dailyUsageRouter,
  generateNewToken: generateNewTokenRouter,
  invalidateAllTokens: invalidateAllTokensRouter,
  invalidateToken: invalidateTokenRouter,
  judge: judgeRouter,
  listAllTokenIds: listAllTokenIdsRouter,
  masterData: masterDataRouter,
  normAttorney: normAttorneyRouter,
  normAttorneySearch: normAttorneySearchRouter,
  normJudge: normJudgeRouter,
  normJudgeSearch: normJudgeSearchRouter,
  normLawFirm: normLawFirmRouter,
  normLawFirmSearch: normLawFirmSearchRouter,
  normParty: normPartyRouter,
  normPartySearch: normPartySearchRouter,
  pacer: pacerRouter,
  pacerCaseLocator: pacerCaseLocatorRouter,
  pacerCredential: pacerCredentialRouter,
  party: partyRouter,
})
