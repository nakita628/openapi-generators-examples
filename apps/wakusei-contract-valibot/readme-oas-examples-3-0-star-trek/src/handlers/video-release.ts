import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getVideoRelease = os.getVideoRelease.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVideoReleaseSearch = os.getVideoReleaseSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postVideoReleaseSearch = os.postVideoReleaseSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
