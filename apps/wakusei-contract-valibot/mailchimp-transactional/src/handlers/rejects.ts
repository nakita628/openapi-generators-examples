import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postRejectsAdd = os.postRejectsAdd.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRejectsAddSms = os.postRejectsAddSms.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRejectsList = os.postRejectsList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRejectsListSms = os.postRejectsListSms.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRejectsDelete = os.postRejectsDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRejectsDeleteSms = os.postRejectsDeleteSms.handler(async ({ input }) => { throw new Error('Not implemented') })
