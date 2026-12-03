import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSetPublicStatus = os.getSetPublicStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSetPublicStatus = os.postSetPublicStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
