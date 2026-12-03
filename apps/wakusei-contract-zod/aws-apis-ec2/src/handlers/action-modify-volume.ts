import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyVolume = os.getActionModifyVolume.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionModifyVolume = os.postActionModifyVolume.handler(async ({ input }) => { throw new Error('Not implemented') })
