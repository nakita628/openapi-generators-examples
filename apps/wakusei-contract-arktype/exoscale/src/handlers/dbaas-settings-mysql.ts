import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDbaasSettingsMysql = os.getDbaasSettingsMysql.handler(async ({ input }) => { throw new Error('Not implemented') })
