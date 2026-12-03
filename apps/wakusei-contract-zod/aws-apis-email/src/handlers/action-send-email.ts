import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionSendEmail = os.getActionSendEmail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionSendEmail = os.postActionSendEmail.handler(async ({ input }) => { throw new Error('Not implemented') })
