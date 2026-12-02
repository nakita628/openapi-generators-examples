import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getQuotations = os.getQuotations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQuotations = os.postQuotations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQuotationsTemplates = os.getQuotationsTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQuotationsId = os.getQuotationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putQuotationsId = os.putQuotationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putQuotationsIdCancel = os.putQuotationsIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putQuotationsIdUncancel = os.putQuotationsIdUncancel.handler(async ({ input }) => { throw new Error('Not implemented') })
