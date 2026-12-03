import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEmails = os.getEmails.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEmailsId = os.getEmailsId.handler(async ({ input }) => { throw new Error('Not implemented') })
