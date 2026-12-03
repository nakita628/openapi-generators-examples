import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEmails = os.getEmails.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEmails = os.postEmails.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEmailsId = os.getEmailsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putEmailsId = os.putEmailsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteEmailsId = os.deleteEmailsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchEmailsId = os.patchEmailsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEmailsIdResend = os.postEmailsIdResend.handler(async ({ input }) => { throw new Error('Not implemented') })
