import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteAlarms = os.getActionDeleteAlarms.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeleteAlarms = os.postActionDeleteAlarms.handler(async ({ input }) => { throw new Error('Not implemented') })
