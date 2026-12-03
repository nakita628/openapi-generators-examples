import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getContacts = os.getContacts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContactsId = os.getContactsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContactsIdDistrict = os.getContactsIdDistrict.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContactsIdStudent = os.getContactsIdStudent.handler(async ({ input }) => { throw new Error('Not implemented') })
