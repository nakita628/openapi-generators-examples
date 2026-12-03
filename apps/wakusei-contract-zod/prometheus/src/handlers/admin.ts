import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAdminTsdbDeleteSeries = os.postAdminTsdbDeleteSeries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAdminTsdbDeleteSeries = os.putAdminTsdbDeleteSeries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdminTsdbCleanTombstones = os.postAdminTsdbCleanTombstones.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAdminTsdbCleanTombstones = os.putAdminTsdbCleanTombstones.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAdminTsdbSnapshot = os.postAdminTsdbSnapshot.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAdminTsdbSnapshot = os.putAdminTsdbSnapshot.handler(async ({ input }) => { throw new Error('Not implemented') })
