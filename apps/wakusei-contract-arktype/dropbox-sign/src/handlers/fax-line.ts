import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putFaxLineAddUser = os.putFaxLineAddUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFaxLineAreaCodes = os.getFaxLineAreaCodes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFaxLineCreate = os.postFaxLineCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFaxLine = os.getFaxLine.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteFaxLine = os.deleteFaxLine.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFaxLineList = os.getFaxLineList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putFaxLineRemoveUser = os.putFaxLineRemoveUser.handler(async ({ input }) => { throw new Error('Not implemented') })
