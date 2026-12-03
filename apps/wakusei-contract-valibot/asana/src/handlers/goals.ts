import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGoalsGoalGidCustomFieldSettings = os.getGoalsGoalGidCustomFieldSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postGoalsGoalGidAddSupportingRelationship =
  os.postGoalsGoalGidAddSupportingRelationship.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGoalsGoalGidRemoveSupportingRelationship =
  os.postGoalsGoalGidRemoveSupportingRelationship.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGoalsGoalGid = os.getGoalsGoalGid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putGoalsGoalGid = os.putGoalsGoalGid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteGoalsGoalGid = os.deleteGoalsGoalGid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGoals = os.getGoals.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGoals = os.postGoals.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGoalsGoalGidSetMetric = os.postGoalsGoalGidSetMetric.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postGoalsGoalGidSetMetricCurrentValue =
  os.postGoalsGoalGidSetMetricCurrentValue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGoalsGoalGidAddFollowers = os.postGoalsGoalGidAddFollowers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postGoalsGoalGidRemoveFollowers = os.postGoalsGoalGidRemoveFollowers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getGoalsGoalGidParentGoals = os.getGoalsGoalGidParentGoals.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postGoalsGoalGidAddCustomFieldSetting =
  os.postGoalsGoalGidAddCustomFieldSetting.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGoalsGoalGidRemoveCustomFieldSetting =
  os.postGoalsGoalGidRemoveCustomFieldSetting.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGoalsGoalGidStories = os.getGoalsGoalGidStories.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGoalsGoalGidStories = os.postGoalsGoalGidStories.handler(async ({ input }) => { throw new Error('Not implemented') })
