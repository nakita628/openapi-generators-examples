import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSelfMailersSfmId = os.getSelfMailersSfmId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSelfMailersSfmId = os.deleteSelfMailersSfmId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSelfMailers = os.getSelfMailers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSelfMailers = os.postSelfMailers.handler(async ({ input }) => { throw new Error('Not implemented') })
