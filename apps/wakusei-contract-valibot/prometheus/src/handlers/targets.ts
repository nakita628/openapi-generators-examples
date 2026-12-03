import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTargets = os.getTargets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTargetsMetadata = os.getTargetsMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTargetsRelabelSteps = os.getTargetsRelabelSteps.handler(async ({ input }) => { throw new Error('Not implemented') })
