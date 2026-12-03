import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getExtensions = os.getExtensions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postExtensions = os.postExtensions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getExtensionsId = os.getExtensionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putExtensionsId = os.putExtensionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteExtensionsId = os.deleteExtensionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postExtensionsIdEnable = os.postExtensionsIdEnable.handler(async ({ input }) => { throw new Error('Not implemented') })
