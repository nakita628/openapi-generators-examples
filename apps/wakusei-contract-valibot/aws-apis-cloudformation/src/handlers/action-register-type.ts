import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRegisterType = os.getActionRegisterType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionRegisterType = os.postActionRegisterType.handler(async ({ input }) => { throw new Error('Not implemented') })
