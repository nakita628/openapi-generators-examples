import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFeatureTypes = os.getFeatureTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
