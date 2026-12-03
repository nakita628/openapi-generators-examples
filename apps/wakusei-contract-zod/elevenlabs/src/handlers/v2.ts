import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV2Voices = os.getV2Voices.handler(async ({ input }) => { throw new Error('Not implemented') })
