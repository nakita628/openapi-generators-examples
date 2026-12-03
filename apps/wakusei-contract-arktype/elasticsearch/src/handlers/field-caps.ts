import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFieldCaps = os.getFieldCaps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFieldCaps = os.postFieldCaps.handler(async ({ input }) => { throw new Error('Not implemented') })
