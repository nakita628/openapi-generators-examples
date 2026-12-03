import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putVmCancelMigration = os.putVmCancelMigration.handler(async ({ input }) => { throw new Error('Not implemented') })
