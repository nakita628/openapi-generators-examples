import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFaxFaxId = os.getFaxFaxId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteFaxFaxId = os.deleteFaxFaxId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFaxFilesFaxId = os.getFaxFilesFaxId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFaxList = os.getFaxList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFaxSend = os.postFaxSend.handler(async ({ input }) => { throw new Error('Not implemented') })
