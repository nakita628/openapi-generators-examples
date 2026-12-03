import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postStreamsNameDisable = os.postStreamsNameDisable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postStreamsNameEnable = os.postStreamsNameEnable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStreamsStatus = os.getStreamsStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
