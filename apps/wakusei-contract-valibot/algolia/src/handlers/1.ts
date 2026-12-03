import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const post1IndexesIndexNameQuery = os.post1IndexesIndexNameQuery.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const post1IndexesQueries = os.post1IndexesQueries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const post1IndexesIndexNameFacetsFacetNameQuery =
  os.post1IndexesIndexNameFacetsFacetNameQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const post1IndexesIndexNameBrowse = os.post1IndexesIndexNameBrowse.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const post1IndexesIndexName = os.post1IndexesIndexName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const delete1IndexesIndexName = os.delete1IndexesIndexName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const get1IndexesIndexNameObjectID = os.get1IndexesIndexNameObjectID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const put1IndexesIndexNameObjectID = os.put1IndexesIndexNameObjectID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const delete1IndexesIndexNameObjectID = os.delete1IndexesIndexNameObjectID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const post1IndexesIndexNameDeleteByQuery = os.post1IndexesIndexNameDeleteByQuery.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const post1IndexesIndexNameClear = os.post1IndexesIndexNameClear.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const post1IndexesIndexNameObjectIDPartial = os.post1IndexesIndexNameObjectIDPartial.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const post1IndexesIndexNameBatch = os.post1IndexesIndexNameBatch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const post1IndexesBatch = os.post1IndexesBatch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const post1IndexesObjects = os.post1IndexesObjects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const get1IndexesIndexNameSettings = os.get1IndexesIndexNameSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const put1IndexesIndexNameSettings = os.put1IndexesIndexNameSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const get1IndexesIndexNameSynonymsObjectID = os.get1IndexesIndexNameSynonymsObjectID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const put1IndexesIndexNameSynonymsObjectID = os.put1IndexesIndexNameSynonymsObjectID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const delete1IndexesIndexNameSynonymsObjectID =
  os.delete1IndexesIndexNameSynonymsObjectID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const post1IndexesIndexNameSynonymsBatch = os.post1IndexesIndexNameSynonymsBatch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const post1IndexesIndexNameSynonymsClear = os.post1IndexesIndexNameSynonymsClear.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const post1IndexesIndexNameSynonymsSearch = os.post1IndexesIndexNameSynonymsSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const get1Keys = os.get1Keys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const post1Keys = os.post1Keys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const get1KeysKey = os.get1KeysKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const put1KeysKey = os.put1KeysKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const delete1KeysKey = os.delete1KeysKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const post1KeysKeyRestore = os.post1KeysKeyRestore.handler(async ({ input }) => { throw new Error('Not implemented') })
export const get1IndexesIndexNameRulesObjectID = os.get1IndexesIndexNameRulesObjectID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const put1IndexesIndexNameRulesObjectID = os.put1IndexesIndexNameRulesObjectID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const delete1IndexesIndexNameRulesObjectID = os.delete1IndexesIndexNameRulesObjectID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const post1IndexesIndexNameRulesBatch = os.post1IndexesIndexNameRulesBatch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const post1IndexesIndexNameRulesClear = os.post1IndexesIndexNameRulesClear.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const post1IndexesIndexNameRulesSearch = os.post1IndexesIndexNameRulesSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const post1DictionariesDictionaryNameBatch = os.post1DictionariesDictionaryNameBatch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const post1DictionariesDictionaryNameSearch =
  os.post1DictionariesDictionaryNameSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const get1DictionariesSettings = os.get1DictionariesSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const put1DictionariesSettings = os.put1DictionariesSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const get1DictionariesLanguages = os.get1DictionariesLanguages.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const get1ClustersMapping = os.get1ClustersMapping.handler(async ({ input }) => { throw new Error('Not implemented') })
export const post1ClustersMapping = os.post1ClustersMapping.handler(async ({ input }) => { throw new Error('Not implemented') })
export const post1ClustersMappingBatch = os.post1ClustersMappingBatch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const get1ClustersMappingTop = os.get1ClustersMappingTop.handler(async ({ input }) => { throw new Error('Not implemented') })
export const get1ClustersMappingUserID = os.get1ClustersMappingUserID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const delete1ClustersMappingUserID = os.delete1ClustersMappingUserID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const get1Clusters = os.get1Clusters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const post1ClustersMappingSearch = os.post1ClustersMappingSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const get1ClustersMappingPending = os.get1ClustersMappingPending.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const get1SecuritySources = os.get1SecuritySources.handler(async ({ input }) => { throw new Error('Not implemented') })
export const put1SecuritySources = os.put1SecuritySources.handler(async ({ input }) => { throw new Error('Not implemented') })
export const post1SecuritySourcesAppend = os.post1SecuritySourcesAppend.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const delete1SecuritySourcesSource = os.delete1SecuritySourcesSource.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const get1Logs = os.get1Logs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const get1TaskTaskID = os.get1TaskTaskID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const get1IndexesIndexNameTaskTaskID = os.get1IndexesIndexNameTaskTaskID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const post1IndexesIndexNameOperation = os.post1IndexesIndexNameOperation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const get1Indexes = os.get1Indexes.handler(async ({ input }) => { throw new Error('Not implemented') })
