import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV2Features = os.getV2Features.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2Features = os.postV2Features.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2FeaturesId = os.getV2FeaturesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2FeaturesId = os.postV2FeaturesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2FeaturesId = os.deleteV2FeaturesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2FeaturesIdToggle = os.postV2FeaturesIdToggle.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2FeaturesIdRevert = os.postV2FeaturesIdRevert.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2FeatureKeys = os.getV2FeatureKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2StaleFeatures = os.getV2StaleFeatures.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2FeatureRevisions = os.getV2FeatureRevisions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2FeaturesIdRevisions = os.getV2FeaturesIdRevisions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2FeaturesIdRevisions = os.postV2FeaturesIdRevisions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2FeaturesIdRevisionsLatest = os.getV2FeaturesIdRevisionsLatest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2FeaturesIdRevisionsVersion = os.getV2FeaturesIdRevisionsVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2FeaturesIdRevisionsVersionDiff = os.getV2FeaturesIdRevisionsVersionDiff.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV2FeaturesIdRevisionsVersionMetadata =
  os.putV2FeaturesIdRevisionsVersionMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV2FeaturesIdRevisionsVersionDefaultValue =
  os.putV2FeaturesIdRevisionsVersionDefaultValue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV2FeaturesIdRevisionsVersionPrerequisites =
  os.putV2FeaturesIdRevisionsVersionPrerequisites.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV2FeaturesIdRevisionsVersionHoldout =
  os.putV2FeaturesIdRevisionsVersionHoldout.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV2FeaturesIdRevisionsVersionArchive =
  os.putV2FeaturesIdRevisionsVersionArchive.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2FeaturesIdRevisionsVersionToggle =
  os.postV2FeaturesIdRevisionsVersionToggle.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2FeaturesIdRevisionsVersionRules =
  os.postV2FeaturesIdRevisionsVersionRules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV2FeaturesIdRevisionsVersionRulesRuleId =
  os.putV2FeaturesIdRevisionsVersionRulesRuleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2FeaturesIdRevisionsVersionRulesRuleId =
  os.deleteV2FeaturesIdRevisionsVersionRulesRuleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2FeaturesIdRevisionsVersionRulesReorder =
  os.postV2FeaturesIdRevisionsVersionRulesReorder.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV2FeaturesIdRevisionsVersionRulesRuleIdRampSchedule =
  os.putV2FeaturesIdRevisionsVersionRulesRuleIdRampSchedule.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2FeaturesIdRevisionsVersionRulesRuleIdRampSchedule =
  os.deleteV2FeaturesIdRevisionsVersionRulesRuleIdRampSchedule.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2FeaturesIdRevisionsVersionRequestReview =
  os.postV2FeaturesIdRevisionsVersionRequestReview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2FeaturesIdRevisionsVersionSchedulePublish =
  os.postV2FeaturesIdRevisionsVersionSchedulePublish.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2FeaturesIdRevisionsVersionSubmitReview =
  os.postV2FeaturesIdRevisionsVersionSubmitReview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2FeaturesIdRevisionsVersionRecallReview =
  os.postV2FeaturesIdRevisionsVersionRecallReview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2FeaturesIdRevisionsVersionUndoReview =
  os.postV2FeaturesIdRevisionsVersionUndoReview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2FeaturesIdRevisionsVersionLog = os.getV2FeaturesIdRevisionsVersionLog.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV2FeaturesIdRevisionsVersionLogLogId =
  os.putV2FeaturesIdRevisionsVersionLogLogId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2FeaturesIdRevisionsVersionLogLogId =
  os.deleteV2FeaturesIdRevisionsVersionLogLogId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2FeaturesIdRevisionsVersionMergeStatus =
  os.getV2FeaturesIdRevisionsVersionMergeStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2FeaturesIdRevisionsVersionRebasePreview =
  os.postV2FeaturesIdRevisionsVersionRebasePreview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2FeaturesIdRevisionsVersionRebase =
  os.postV2FeaturesIdRevisionsVersionRebase.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2FeaturesIdRevisionsVersionPublish =
  os.postV2FeaturesIdRevisionsVersionPublish.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2FeaturesIdRevisionsVersionDiscard =
  os.postV2FeaturesIdRevisionsVersionDiscard.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2FeaturesIdRevisionsVersionReopen =
  os.postV2FeaturesIdRevisionsVersionReopen.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2FeaturesIdRevisionsVersionRevert =
  os.postV2FeaturesIdRevisionsVersionRevert.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2Dashboards = os.postV2Dashboards.handler(async ({ input }) => { throw new Error('Not implemented') })
