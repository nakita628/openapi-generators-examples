import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFfprobe = os.getFfprobe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFfprobeSnapshot = os.getFfprobeSnapshot.handler(async ({ input }) => { throw new Error('Not implemented') })
