import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postIntakeV2Events = os.postIntakeV2Events.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIntakeV2RumEvents = os.postIntakeV2RumEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIntakeV3RumEvents = os.postIntakeV3RumEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
