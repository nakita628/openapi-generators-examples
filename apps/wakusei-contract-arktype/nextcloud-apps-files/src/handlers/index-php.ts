import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getIndexPhpAppsFilesApiV1ThumbnailXYFile =
  os.getIndexPhpAppsFilesApiV1ThumbnailXYFile.handler(async ({ input }) => { throw new Error('Not implemented') })
