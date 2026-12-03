import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGroupsChildObjectsId = os.getGroupsChildObjectsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGroupsDetailsId = os.getGroupsDetailsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGroupsOpenOfficeXmlId = os.getGroupsOpenOfficeXmlId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putGroupsOpenOfficeXmlId = os.putGroupsOpenOfficeXmlId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGroupsSvgId = os.getGroupsSvgId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGroupsId = os.getGroupsId.handler(async ({ input }) => { throw new Error('Not implemented') })
