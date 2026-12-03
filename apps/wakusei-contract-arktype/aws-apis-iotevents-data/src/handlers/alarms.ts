import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAlarmsAcknowledge = os.postAlarmsAcknowledge.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAlarmsDisable = os.postAlarmsDisable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAlarmsEnable = os.postAlarmsEnable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAlarmsReset = os.postAlarmsReset.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAlarmsSnooze = os.postAlarmsSnooze.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAlarmsAlarmModelNameKeyValues = os.getAlarmsAlarmModelNameKeyValues.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAlarmsAlarmModelName = os.getAlarmsAlarmModelName.handler(async ({ input }) => { throw new Error('Not implemented') })
