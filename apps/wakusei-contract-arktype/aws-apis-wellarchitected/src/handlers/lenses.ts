import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLensesLensAliasShares = os.getLensesLensAliasShares.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLensesLensAliasShares = os.postLensesLensAliasShares.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postLensesLensAliasVersions = os.postLensesLensAliasVersions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteLensesLensAliasClientRequestTokenLensStatus =
  os.deleteLensesLensAliasClientRequestTokenLensStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteLensesLensAliasSharesShareIdClientRequestToken =
  os.deleteLensesLensAliasSharesShareIdClientRequestToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLensesLensAliasExport = os.getLensesLensAliasExport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLensesLensAlias = os.getLensesLensAlias.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLensesLensAliasVersionDifference = os.getLensesLensAliasVersionDifference.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getLenses = os.getLenses.handler(async ({ input }) => { throw new Error('Not implemented') })
