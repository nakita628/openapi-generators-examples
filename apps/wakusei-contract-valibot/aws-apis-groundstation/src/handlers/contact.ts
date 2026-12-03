import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getContactContactId = os.getContactContactId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteContactContactId = os.deleteContactContactId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postContact = os.postContact.handler(async ({ input }) => { throw new Error('Not implemented') })
