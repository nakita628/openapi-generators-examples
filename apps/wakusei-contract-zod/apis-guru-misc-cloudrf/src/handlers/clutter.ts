import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postClutterAdd = os.postClutterAdd.handler(async ({ input }) => { throw new Error('Not implemented') })
