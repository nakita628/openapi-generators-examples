import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDetachVolume = os.getActionDetachVolume.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDetachVolume = os.postActionDetachVolume.handler(async ({ input }) => { throw new Error('Not implemented') })
