import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionEnableVolumeIO = os.getActionEnableVolumeIO.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionEnableVolumeIO = os.postActionEnableVolumeIO.handler(async ({ input }) => { throw new Error('Not implemented') })
