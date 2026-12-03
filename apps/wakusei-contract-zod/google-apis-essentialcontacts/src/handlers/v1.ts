import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Name = os.getV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1Name = os.deleteV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1Name = os.patchV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentContacts = os.getV1ParentContacts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentContacts = os.postV1ParentContacts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentContactsCompute = os.getV1ParentContactsCompute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ResourceContactsSendTestMessage =
  os.postV1ResourceContactsSendTestMessage.handler(async ({ input }) => { throw new Error('Not implemented') })
