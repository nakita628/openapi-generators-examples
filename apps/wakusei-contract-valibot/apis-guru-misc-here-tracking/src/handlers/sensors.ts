import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSensorsV3 = os.getSensorsV3.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSensorsV3 = os.postSensorsV3.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSensorsV3 = os.deleteSensorsV3.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSensorsV3Health = os.getSensorsV3Health.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSensorsV3Version = os.getSensorsV3Version.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSensorsV3SensorRuleId = os.getSensorsV3SensorRuleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSensorsV3SensorRuleId = os.putSensorsV3SensorRuleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSensorsV3SensorRuleId = os.deleteSensorsV3SensorRuleId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
