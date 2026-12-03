import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionSendRawEmail = os.getActionSendRawEmail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionSendRawEmail = os.postActionSendRawEmail.handler(async ({ input }) => { throw new Error('Not implemented') })
