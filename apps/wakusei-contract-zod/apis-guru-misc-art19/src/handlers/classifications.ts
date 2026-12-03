import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getClassifications = os.getClassifications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getClassificationsId = os.getClassificationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
