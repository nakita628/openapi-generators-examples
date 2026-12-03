import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPlusModels = os.getPlusModels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPlusValidate = os.postPlusValidate.handler(async ({ input }) => { throw new Error('Not implemented') })
