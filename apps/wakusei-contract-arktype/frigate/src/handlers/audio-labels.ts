import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAudioLabels = os.getAudioLabels.handler(async ({ input }) => { throw new Error('Not implemented') })
