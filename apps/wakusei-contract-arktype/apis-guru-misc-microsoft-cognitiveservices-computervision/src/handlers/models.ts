import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getModels = os.getModels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postModelsModelAnalyze = os.postModelsModelAnalyze.handler(async ({ input }) => { throw new Error('Not implemented') })
