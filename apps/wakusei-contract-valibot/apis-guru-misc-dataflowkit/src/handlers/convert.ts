import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postConvertUrlPdf = os.postConvertUrlPdf.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postConvertUrlScreenshot = os.postConvertUrlScreenshot.handler(async ({ input }) => { throw new Error('Not implemented') })
