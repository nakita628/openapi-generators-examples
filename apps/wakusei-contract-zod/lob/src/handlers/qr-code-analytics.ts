import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getQrCodeAnalytics = os.getQrCodeAnalytics.handler(async ({ input }) => { throw new Error('Not implemented') })
