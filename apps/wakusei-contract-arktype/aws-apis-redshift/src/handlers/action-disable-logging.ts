import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDisableLogging = os.getActionDisableLogging.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDisableLogging = os.postActionDisableLogging.handler(async ({ input }) => { throw new Error('Not implemented') })
