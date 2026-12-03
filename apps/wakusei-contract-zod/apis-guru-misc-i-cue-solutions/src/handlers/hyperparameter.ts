import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getHyperparameter = os.getHyperparameter.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postHyperparameter = os.postHyperparameter.handler(async ({ input }) => { throw new Error('Not implemented') })
