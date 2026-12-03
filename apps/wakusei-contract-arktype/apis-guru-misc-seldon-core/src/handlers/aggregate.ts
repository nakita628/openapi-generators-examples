import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAggregate = os.getAggregate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAggregate = os.postAggregate.handler(async ({ input }) => { throw new Error('Not implemented') })
