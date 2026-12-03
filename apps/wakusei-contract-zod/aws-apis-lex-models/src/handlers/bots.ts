import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postBotsNameVersions = os.postBotsNameVersions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteBotsName = os.deleteBotsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBotsBotNameAliasesName = os.getBotsBotNameAliasesName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putBotsBotNameAliasesName = os.putBotsBotNameAliasesName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteBotsBotNameAliasesName = os.deleteBotsBotNameAliasesName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBotsBotNameAliasesAliasNameChannelsName =
  os.getBotsBotNameAliasesAliasNameChannelsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteBotsBotNameAliasesAliasNameChannelsName =
  os.deleteBotsBotNameAliasesAliasNameChannelsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteBotsNameVersionsVersion = os.deleteBotsNameVersionsVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteBotsBotNameUtterancesUserId = os.deleteBotsBotNameUtterancesUserId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBotsNameVersionsVersionoralias = os.getBotsNameVersionsVersionoralias.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBotsBotNameAliases = os.getBotsBotNameAliases.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBotsBotNameAliasesAliasNameChannels =
  os.getBotsBotNameAliasesAliasNameChannels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBotsNameVersions = os.getBotsNameVersions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBots = os.getBots.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBotsBotnameUtterancesViewAggregationBotVersionsStatusType =
  os.getBotsBotnameUtterancesViewAggregationBotVersionsStatusType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putBotsNameVersionsLATEST = os.putBotsNameVersionsLATEST.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
