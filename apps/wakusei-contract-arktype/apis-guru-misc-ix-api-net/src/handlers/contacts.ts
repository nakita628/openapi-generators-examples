import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getContacts = os.getContacts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postContacts = os.postContacts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContactsId = os.getContactsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putContactsId = os.putContactsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteContactsId = os.deleteContactsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchContactsId = os.patchContactsId.handler(async ({ input }) => { throw new Error('Not implemented') })
