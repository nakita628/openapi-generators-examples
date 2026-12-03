import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSetting = os.getSetting.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSetting = os.postSetting.handler(async ({ input }) => { throw new Error('Not implemented') })
