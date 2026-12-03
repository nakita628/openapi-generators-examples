import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getStages = os.getStages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStagesStage = os.getStagesStage.handler(async ({ input }) => { throw new Error('Not implemented') })
