import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSendClientsMessage = os.getSendClientsMessage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSendClientsMessage = os.postSendClientsMessage.handler(async ({ input }) => { throw new Error('Not implemented') })
