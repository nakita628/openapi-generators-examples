import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAs2IncomingMessages = os.getAs2IncomingMessages.handler(async ({ input }) => { throw new Error('Not implemented') })
