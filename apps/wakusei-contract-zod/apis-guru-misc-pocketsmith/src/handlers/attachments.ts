import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAttachmentsId = os.getAttachmentsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAttachmentsId = os.putAttachmentsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAttachmentsId = os.deleteAttachmentsId.handler(async ({ input }) => { throw new Error('Not implemented') })
