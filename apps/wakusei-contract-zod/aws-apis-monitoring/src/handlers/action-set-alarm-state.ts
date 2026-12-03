import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionSetAlarmState = os.getActionSetAlarmState.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionSetAlarmState = os.postActionSetAlarmState.handler(async ({ input }) => { throw new Error('Not implemented') })
