import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getIndexPhpSTokenPreview = os.getIndexPhpSTokenPreview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIndexPhpAppsFilesSharingPublicpreviewToken =
  os.getIndexPhpAppsFilesSharingPublicpreviewToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIndexPhpAppsFilesSharingShareinfo =
  os.postIndexPhpAppsFilesSharingShareinfo.handler(async ({ input }) => { throw new Error('Not implemented') })
