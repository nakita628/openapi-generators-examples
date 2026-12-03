import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postSubaccountsList = os.postSubaccountsList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSubaccountsAdd = os.postSubaccountsAdd.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSubaccountsInfo = os.postSubaccountsInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSubaccountsUpdate = os.postSubaccountsUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSubaccountsDelete = os.postSubaccountsDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSubaccountsPause = os.postSubaccountsPause.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSubaccountsResume = os.postSubaccountsResume.handler(async ({ input }) => { throw new Error('Not implemented') })
