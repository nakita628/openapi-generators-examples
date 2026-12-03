import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getVarz = os.getVarz.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVarzSetting = os.getVarzSetting.handler(async ({ input }) => { throw new Error('Not implemented') })
