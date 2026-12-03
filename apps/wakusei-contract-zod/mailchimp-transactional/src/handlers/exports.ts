import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postExportsInfo = os.postExportsInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postExportsList = os.postExportsList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postExportsRejects = os.postExportsRejects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postExportsWhitelist = os.postExportsWhitelist.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postExportsAllowlist = os.postExportsAllowlist.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postExportsActivity = os.postExportsActivity.handler(async ({ input }) => { throw new Error('Not implemented') })
