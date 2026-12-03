import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOrderInfoJson = os.getOrderInfoJson.handler(async ({ input }) => { throw new Error('Not implemented') })
