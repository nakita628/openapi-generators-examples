import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getScenariosIdEvents = os.getScenariosIdEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postScenariosIdEvents = os.postScenariosIdEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
