import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAccount = os.getAccount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountArticles = os.getAccountArticles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountArticles = os.postAccountArticles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountArticlesExport = os.getAccountArticlesExport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountArticlesExport = os.postAccountArticlesExport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAccountArticlesSearch = os.postAccountArticlesSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountArticlesArticleId = os.getAccountArticlesArticleId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAccountArticlesArticleId = os.putAccountArticlesArticleId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAccountArticlesArticleId = os.deleteAccountArticlesArticleId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountArticlesArticleIdAuthors = os.getAccountArticlesArticleIdAuthors.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAccountArticlesArticleIdAuthors = os.postAccountArticlesArticleIdAuthors.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAccountArticlesArticleIdAuthors = os.putAccountArticlesArticleIdAuthors.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAccountArticlesArticleIdAuthorsAuthorId =
  os.deleteAccountArticlesArticleIdAuthorsAuthorId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountArticlesArticleIdCategories =
  os.getAccountArticlesArticleIdCategories.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountArticlesArticleIdCategories =
  os.postAccountArticlesArticleIdCategories.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAccountArticlesArticleIdCategories =
  os.putAccountArticlesArticleIdCategories.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAccountArticlesArticleIdCategoriesCategoryId =
  os.deleteAccountArticlesArticleIdCategoriesCategoryId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountArticlesArticleIdConfidentiality =
  os.getAccountArticlesArticleIdConfidentiality.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAccountArticlesArticleIdConfidentiality =
  os.putAccountArticlesArticleIdConfidentiality.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAccountArticlesArticleIdConfidentiality =
  os.deleteAccountArticlesArticleIdConfidentiality.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountArticlesArticleIdEmbargo = os.getAccountArticlesArticleIdEmbargo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAccountArticlesArticleIdEmbargo = os.putAccountArticlesArticleIdEmbargo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAccountArticlesArticleIdEmbargo =
  os.deleteAccountArticlesArticleIdEmbargo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountArticlesArticleIdFiles = os.getAccountArticlesArticleIdFiles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAccountArticlesArticleIdFiles = os.postAccountArticlesArticleIdFiles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountArticlesArticleIdFilesFileId =
  os.getAccountArticlesArticleIdFilesFileId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountArticlesArticleIdFilesFileId =
  os.postAccountArticlesArticleIdFilesFileId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAccountArticlesArticleIdFilesFileId =
  os.deleteAccountArticlesArticleIdFilesFileId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountArticlesArticleIdPrivateLinks =
  os.getAccountArticlesArticleIdPrivateLinks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountArticlesArticleIdPrivateLinks =
  os.postAccountArticlesArticleIdPrivateLinks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAccountArticlesArticleIdPrivateLinksLinkId =
  os.putAccountArticlesArticleIdPrivateLinksLinkId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAccountArticlesArticleIdPrivateLinksLinkId =
  os.deleteAccountArticlesArticleIdPrivateLinksLinkId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountArticlesArticleIdPublish = os.postAccountArticlesArticleIdPublish.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAccountArticlesArticleIdReserveDoi =
  os.postAccountArticlesArticleIdReserveDoi.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountArticlesArticleIdReserveHandle =
  os.postAccountArticlesArticleIdReserveHandle.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountArticlesArticleIdResource = os.postAccountArticlesArticleIdResource.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAccountArticlesArticleIdVersionsVersionId =
  os.putAccountArticlesArticleIdVersionsVersionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAccountArticlesArticleIdVersionsVersionIdUpdateThumb =
  os.putAccountArticlesArticleIdVersionsVersionIdUpdateThumb.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountAuthorsSearch = os.postAccountAuthorsSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountAuthorsAuthorId = os.getAccountAuthorsAuthorId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountCategories = os.getAccountCategories.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountCollections = os.getAccountCollections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountCollections = os.postAccountCollections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountCollectionsSearch = os.postAccountCollectionsSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountCollectionsCollectionId = os.getAccountCollectionsCollectionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAccountCollectionsCollectionId = os.putAccountCollectionsCollectionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAccountCollectionsCollectionId = os.deleteAccountCollectionsCollectionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountCollectionsCollectionIdArticles =
  os.getAccountCollectionsCollectionIdArticles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountCollectionsCollectionIdArticles =
  os.postAccountCollectionsCollectionIdArticles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAccountCollectionsCollectionIdArticles =
  os.putAccountCollectionsCollectionIdArticles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAccountCollectionsCollectionIdArticlesArticleId =
  os.deleteAccountCollectionsCollectionIdArticlesArticleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountCollectionsCollectionIdAuthors =
  os.getAccountCollectionsCollectionIdAuthors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountCollectionsCollectionIdAuthors =
  os.postAccountCollectionsCollectionIdAuthors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAccountCollectionsCollectionIdAuthors =
  os.putAccountCollectionsCollectionIdAuthors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAccountCollectionsCollectionIdAuthorsAuthorId =
  os.deleteAccountCollectionsCollectionIdAuthorsAuthorId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountCollectionsCollectionIdCategories =
  os.getAccountCollectionsCollectionIdCategories.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountCollectionsCollectionIdCategories =
  os.postAccountCollectionsCollectionIdCategories.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAccountCollectionsCollectionIdCategories =
  os.putAccountCollectionsCollectionIdCategories.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAccountCollectionsCollectionIdCategoriesCategoryId =
  os.deleteAccountCollectionsCollectionIdCategoriesCategoryId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountCollectionsCollectionIdPrivateLinks =
  os.getAccountCollectionsCollectionIdPrivateLinks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountCollectionsCollectionIdPrivateLinks =
  os.postAccountCollectionsCollectionIdPrivateLinks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAccountCollectionsCollectionIdPrivateLinksLinkId =
  os.putAccountCollectionsCollectionIdPrivateLinksLinkId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAccountCollectionsCollectionIdPrivateLinksLinkId =
  os.deleteAccountCollectionsCollectionIdPrivateLinksLinkId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountCollectionsCollectionIdPublish =
  os.postAccountCollectionsCollectionIdPublish.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountCollectionsCollectionIdReserveDoi =
  os.postAccountCollectionsCollectionIdReserveDoi.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountCollectionsCollectionIdReserveHandle =
  os.postAccountCollectionsCollectionIdReserveHandle.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountCollectionsCollectionIdResource =
  os.postAccountCollectionsCollectionIdResource.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountFundingSearch = os.postAccountFundingSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountInstitution = os.getAccountInstitution.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountInstitutionAccounts = os.getAccountInstitutionAccounts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAccountInstitutionAccounts = os.postAccountInstitutionAccounts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAccountInstitutionAccountsSearch = os.postAccountInstitutionAccountsSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAccountInstitutionAccountsAccountId =
  os.putAccountInstitutionAccountsAccountId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountInstitutionArticles = os.getAccountInstitutionArticles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountInstitutionCustomFields = os.getAccountInstitutionCustomFields.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAccountInstitutionCustomFieldsCustomFieldIdItemsUpload =
  os.postAccountInstitutionCustomFieldsCustomFieldIdItemsUpload.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountInstitutionEmbargoOptions = os.getAccountInstitutionEmbargoOptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountInstitutionGroups = os.getAccountInstitutionGroups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountInstitutionGroupsGroupIdEmbargoOptions =
  os.getAccountInstitutionGroupsGroupIdEmbargoOptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountInstitutionReviewCurationId =
  os.getAccountInstitutionReviewCurationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountInstitutionReviewCurationIdComments =
  os.getAccountInstitutionReviewCurationIdComments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountInstitutionReviewCurationIdComments =
  os.postAccountInstitutionReviewCurationIdComments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountInstitutionReviews = os.getAccountInstitutionReviews.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountInstitutionRoles = os.getAccountInstitutionRoles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountInstitutionRolesAccountId = os.getAccountInstitutionRolesAccountId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAccountInstitutionRolesAccountId = os.postAccountInstitutionRolesAccountId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAccountInstitutionRolesAccountIdGroupIdRoleId =
  os.deleteAccountInstitutionRolesAccountIdGroupIdRoleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountInstitutionUsersAccountId = os.getAccountInstitutionUsersAccountId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountLicenses = os.getAccountLicenses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountProjects = os.getAccountProjects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountProjects = os.postAccountProjects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountProjectsSearch = os.postAccountProjectsSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountProjectsProjectId = os.getAccountProjectsProjectId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAccountProjectsProjectId = os.putAccountProjectsProjectId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAccountProjectsProjectId = os.deleteAccountProjectsProjectId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountProjectsProjectIdArticles = os.getAccountProjectsProjectIdArticles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAccountProjectsProjectIdArticles = os.postAccountProjectsProjectIdArticles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountProjectsProjectIdArticlesArticleId =
  os.getAccountProjectsProjectIdArticlesArticleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAccountProjectsProjectIdArticlesArticleId =
  os.deleteAccountProjectsProjectIdArticlesArticleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountProjectsProjectIdArticlesArticleIdFiles =
  os.getAccountProjectsProjectIdArticlesArticleIdFiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountProjectsProjectIdArticlesArticleIdFilesFileId =
  os.getAccountProjectsProjectIdArticlesArticleIdFilesFileId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccountProjectsProjectIdCollaborators =
  os.getAccountProjectsProjectIdCollaborators.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountProjectsProjectIdCollaborators =
  os.postAccountProjectsProjectIdCollaborators.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAccountProjectsProjectIdCollaboratorsUserId =
  os.deleteAccountProjectsProjectIdCollaboratorsUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountProjectsProjectIdLeave = os.postAccountProjectsProjectIdLeave.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountProjectsProjectIdNotes = os.getAccountProjectsProjectIdNotes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAccountProjectsProjectIdNotes = os.postAccountProjectsProjectIdNotes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccountProjectsProjectIdNotesNoteId =
  os.getAccountProjectsProjectIdNotesNoteId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAccountProjectsProjectIdNotesNoteId =
  os.putAccountProjectsProjectIdNotesNoteId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAccountProjectsProjectIdNotesNoteId =
  os.deleteAccountProjectsProjectIdNotesNoteId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountProjectsProjectIdPublish = os.postAccountProjectsProjectIdPublish.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
