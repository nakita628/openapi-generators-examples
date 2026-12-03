import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getArchives = os.getArchives.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postArchives = os.postArchives.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putArchivesArchiveId = os.putArchivesArchiveId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteArchivesArchiveId = os.deleteArchivesArchiveId.handler(async ({ input }) => { throw new Error('Not implemented') })
