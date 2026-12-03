import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDistanceOutputFormat = os.getDistanceOutputFormat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDistanceOutputFormat = os.postDistanceOutputFormat.handler(async ({ input }) => { throw new Error('Not implemented') })
