import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Nutrition = os.getV1Nutrition.handler(async ({ input }) => { throw new Error('Not implemented') })
