import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteVolume = os.getActionDeleteVolume.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeleteVolume = os.postActionDeleteVolume.handler(async ({ input }) => { throw new Error('Not implemented') })
