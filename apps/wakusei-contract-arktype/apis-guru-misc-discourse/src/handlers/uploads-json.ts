import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postUploadsJson = os.postUploadsJson.handler(async ({ input }) => { throw new Error('Not implemented') })
