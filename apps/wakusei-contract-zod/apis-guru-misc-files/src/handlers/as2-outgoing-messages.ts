import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAs2OutgoingMessages = os.getAs2OutgoingMessages.handler(async ({ input }) => { throw new Error('Not implemented') })
