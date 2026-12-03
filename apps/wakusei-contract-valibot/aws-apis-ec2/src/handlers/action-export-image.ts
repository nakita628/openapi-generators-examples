import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionExportImage = os.getActionExportImage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionExportImage = os.postActionExportImage.handler(async ({ input }) => { throw new Error('Not implemented') })
