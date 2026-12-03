import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEntraDirectories = os.getEntraDirectories.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEntraDirectoriesId = os.getEntraDirectoriesId.handler(async ({ input }) => { throw new Error('Not implemented') })
