import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Accounts = os.getV1Accounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Accounts = os.postV1Accounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Name = os.getV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1Name = os.deleteV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1Name = os.patchV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameAccept = os.postV1NameAccept.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameDecline = os.postV1NameDecline.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameTransfer = os.postV1NameTransfer.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentAdmins = os.getV1ParentAdmins.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentAdmins = os.postV1ParentAdmins.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentInvitations = os.getV1ParentInvitations.handler(async ({ input }) => { throw new Error('Not implemented') })
