import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV2beta1Name = os.getV2beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2beta1NameOperations = os.getV2beta1NameOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
