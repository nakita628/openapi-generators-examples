import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPresences = os.getPresences.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPresencesId = os.getPresencesId.handler(async ({ input }) => { throw new Error('Not implemented') })
