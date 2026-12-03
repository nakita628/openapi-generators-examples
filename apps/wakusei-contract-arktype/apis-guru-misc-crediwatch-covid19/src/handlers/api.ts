import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApiV1StatusCall = os.getApiV1StatusCall.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1StatusSku = os.getApiV1StatusSku.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1VerifyName = os.getApiV1VerifyName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1VerifyPhone = os.getApiV1VerifyPhone.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1VerifySku = os.getApiV1VerifySku.handler(async ({ input }) => { throw new Error('Not implemented') })
