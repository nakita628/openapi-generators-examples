import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGetPublicStatus = os.getGetPublicStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGetPublicStatus = os.postGetPublicStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
