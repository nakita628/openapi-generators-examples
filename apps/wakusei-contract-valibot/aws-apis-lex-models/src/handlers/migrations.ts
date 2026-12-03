import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMigrationsMigrationId = os.getMigrationsMigrationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMigrations = os.getMigrations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMigrations = os.postMigrations.handler(async ({ input }) => { throw new Error('Not implemented') })
