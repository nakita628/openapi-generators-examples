import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getExperimentsId = os.getExperimentsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteExperimentsId = os.deleteExperimentsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getExperiments = os.getExperiments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postExperiments = os.postExperiments.handler(async ({ input }) => { throw new Error('Not implemented') })
