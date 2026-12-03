import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAttachVolume = os.getActionAttachVolume.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionAttachVolume = os.postActionAttachVolume.handler(async ({ input }) => { throw new Error('Not implemented') })
