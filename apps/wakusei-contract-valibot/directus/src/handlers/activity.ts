import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActivity = os.getActivity.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getActivityId = os.getActivityId.handler(async ({ input }) => { throw new Error('Not implemented') })
