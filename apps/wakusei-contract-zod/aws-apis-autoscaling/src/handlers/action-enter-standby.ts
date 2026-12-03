import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionEnterStandby = os.getActionEnterStandby.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionEnterStandby = os.postActionEnterStandby.handler(async ({ input }) => { throw new Error('Not implemented') })
