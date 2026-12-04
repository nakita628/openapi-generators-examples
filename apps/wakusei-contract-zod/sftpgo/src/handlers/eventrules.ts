import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEventrules = os.getEventrules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEventrules = os.postEventrules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEventrulesName = os.getEventrulesName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putEventrulesName = os.putEventrulesName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteEventrulesName = os.deleteEventrulesName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEventrulesRunName = os.postEventrulesRunName.handler(async ({ input }) => { throw new Error('Not implemented') })
