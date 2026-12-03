import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAlarmModels = os.getAlarmModels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAlarmModels = os.postAlarmModels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAlarmModelsAlarmModelName = os.getAlarmModelsAlarmModelName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAlarmModelsAlarmModelName = os.postAlarmModelsAlarmModelName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAlarmModelsAlarmModelName = os.deleteAlarmModelsAlarmModelName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAlarmModelsAlarmModelNameVersions = os.getAlarmModelsAlarmModelNameVersions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
