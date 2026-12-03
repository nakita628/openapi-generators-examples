import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPeople = os.getPeople.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPeople = os.postPeople.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPeople = os.putPeople.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePeople = os.deletePeople.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPeopleMerge = os.postPeopleMerge.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPeopleUsers = os.getPeopleUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPeopleUsers = os.putPeopleUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePeopleUsers = os.deletePeopleUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPeopleId = os.getPeopleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPeopleId = os.putPeopleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePeopleId = os.deletePeopleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPeopleIdMerge = os.postPeopleIdMerge.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPeopleIdReassign = os.putPeopleIdReassign.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPeopleIdStatistics = os.getPeopleIdStatistics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPeopleIdThumbnail = os.getPeopleIdThumbnail.handler(async ({ input }) => { throw new Error('Not implemented') })
