import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AccessSchema,
  AccountingSchema,
  AccountingYearSchema,
  BankSchema,
  BankStatementSchema,
  CollectiveDecisionSchema,
  CompanyEntitySchema,
  ContractSchema,
  ContractualDocumentSchema,
  ContractualRelationshipSchema,
  CorporateTaxDeclarationSchema,
  CustomerSchema,
  DocumentSchema,
  EmployeeSchema,
  ExpenseProofSchema,
  ExpenseReportSchema,
  FolderSchema,
  FollowUpSchema,
  GroupSchema,
  InsuranceSchema,
  InvoiceSchema,
  LegalSchema,
  LoanSchema,
  MessageSchema,
  OtherTaxSchema,
  PasswordSchema,
  PaySlipSchema,
  PayrollSchema,
  PersonSchema,
  PortfolioSchema,
  ProfessionalVehicleSchema,
  ProviderSchema,
  SectionSchema,
  SocialContractSchema,
  SocialDeclarationSchema,
  SocialRegimeSchema,
  SpaceSchema,
  SpacesInvoicingSchema,
  TaxContractSchema,
  TriggerSchema,
  VATDeclarationSchema,
} from '../components'

export const getSpaces = os
  .route({
    method: 'GET',
    path: '/spaces',
    description: 'Returns spaces of my group',
    successDescription: 'A list of Spaces',
  })
  .input(
    type({
      'Name?': type('string'),
      'Type?': type("'private' | 'enterprise' | 'company' | 'association'"),
      'RegistrationNumber?': type('string'),
    }),
  )
  .output(
    type(
      type({
        'Id?': 'string',
        'ModificationDate?': 'string',
        'Name?': 'string',
        'RegistrationNumber?': 'string',
        'Type?': "'private' | 'enterprise' | 'company' | 'association'",
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpaces = os
  .route({
    method: 'POST',
    path: '/spaces',
    description: 'Add a Space in my group',
    successStatus: 201,
    successDescription: 'Id of space created',
  })
  .input(
    type({
      'LegalStatut?': 'string',
      'Logo?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
      'Name?': 'string',
      'RegistrationNumber?': 'string',
      'TemplateSpaceId?': 'string',
      'Type?': "'enterprise' | 'company' | 'association'",
    }),
  )
  .output(type({ 'Id?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesAll = os
  .route({
    method: 'GET',
    path: '/spaces/all',
    description: 'Returns all spaces',
    successDescription: 'A list of Spaces',
  })
  .input(
    type({
      'Name?': type('string'),
      'Type?': type("'private' | 'enterprise' | 'company' | 'association'"),
    }),
  )
  .output(
    type(
      type({
        'Id?': 'string',
        'ModificationDate?': 'string',
        'Name?': 'string',
        'RegistrationNumber?': 'string',
        'Type?': "'private' | 'enterprise' | 'company' | 'association'",
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesId = os
  .route({
    method: 'GET',
    path: '/spaces/{id}',
    description: 'Returns a space',
    successDescription: 'A space',
  })
  .input(type({ id: type('string') }))
  .output(
    type({
      'Id?': 'string',
      'ModificationDate?': 'string',
      'Name?': 'string',
      'Type?': "'private' | 'enterprise' | 'company' | 'association'",
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesId = os
  .route({
    method: 'DELETE',
    path: '/spaces/{id}',
    description: 'Delete a Space (only space not delivered to customer)',
    successStatus: 204,
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesId = os
  .route({
    method: 'PATCH',
    path: '/spaces/{id}',
    description: 'Modify a Space (except private)',
    successStatus: 204,
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesIdAccountingYear = os
  .route({
    method: 'GET',
    path: '/spaces/{id}/accounting-year',
    description: 'Returns list of accounting years for the space {id}',
    successDescription: 'A list of accounting years',
  })
  .input(type({ id: type('string'), 'End?': type('string'), 'EffectiveDate?': type('string') }))
  .output(type(type(AccountingYearSchema).and(type({ 'Id?': 'string' }))).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesIdAccountingYear = os
  .route({
    method: 'POST',
    path: '/spaces/{id}/accounting-year',
    description: 'Create a accounting year for the space id',
    successStatus: 201,
    successDescription: 'Id of the accounting year created',
  })
  .input(type({ id: type('string') }))
  .output(type({ 'Id?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesIdCollectiveDecision = os
  .route({
    method: 'GET',
    path: '/spaces/{id}/collective-decision',
    description: 'Returns list of collective decisions for the space {id}',
    successDescription: 'A list of collective decisions',
  })
  .input(
    type({
      id: type('string'),
      'Date?': type('string'),
      'Event?': type('string'),
      'Range?': type('string'),
      'HasCompanyRegistrationCertificate?': type("'true' | 'false'"),
      'HasStatus?': type("'true' | 'false'"),
      'HasSireneRegister?': type("'true' | 'false'"),
      'HasMinutes?': type("'true' | 'false'"),
    }),
  )
  .output(type(type(CollectiveDecisionSchema).and(type({ 'Id?': 'string' }))).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesIdCollectiveDecision = os
  .route({
    method: 'POST',
    path: '/spaces/{id}/collective-decision',
    description: 'Create a colletive decision for the space id',
    successStatus: 201,
    successDescription: 'Id of the collective decision created',
  })
  .input(type({ id: type('string') }))
  .output(type({ 'Id?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesIdCompanyEntities = os
  .route({
    method: 'GET',
    path: '/spaces/{id}/company-entities',
    description: 'Returns list of company entities',
    successDescription: 'A list of company entities',
  })
  .input(
    type({
      id: type('string'),
      'Name?': type('string'),
      'LegalName?': type('string'),
      'RegistrationNumber?': type('string'),
    }),
  )
  .output(type(CompanyEntitySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesIdCompanyEntities = os
  .route({
    method: 'POST',
    path: '/spaces/{id}/company-entities',
    description: 'Add a Company Entity in a Space',
    successStatus: 201,
    successDescription: 'Id of company entity created',
  })
  .input(type({ id: type('string') }))
  .output(type({ 'Id?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesIdCompanyEntitiesAll = os
  .route({
    method: 'GET',
    path: '/spaces/{id}/company-entities/all',
    description: 'Returns list of company entities even company entities archived',
    successDescription: 'A list of company entities',
  })
  .input(
    type({ id: type('string'), 'Name?': type('string'), 'RegistrationNumber?': type('string') }),
  )
  .output(type(CompanyEntitySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesIdCompanyEntitiesCompanyId = os
  .route({
    method: 'GET',
    path: '/spaces/{id}/company-entities/{companyId}',
    description: 'Returns a compay entity',
    successDescription: 'A company entity',
  })
  .input(type({ id: type('string'), companyId: type('string') }))
  .output(CompanyEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesIdCompanyEntitiesCompanyId = os
  .route({
    method: 'PATCH',
    path: '/spaces/{id}/company-entities/{companyId}',
    description: 'Modify a company entity',
    successStatus: 204,
  })
  .input(type({ id: type('string'), companyId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesIdCompanyEntitiesPersonIdDetails = os
  .route({
    method: 'GET',
    path: '/spaces/{id}/company-entities/{personId}/details',
    description: 'Returns all details of a company entity',
    successDescription: 'A list of contact details of a person',
  })
  .input(type({ id: type('string'), personId: type('string') }))
  .output(
    type(
      type({
        'Address?': type({
          'City?': 'string',
          'Complement?': 'string',
          'Country?': 'string',
          'Street?': 'string',
          'ZipCode?': 'string',
        }),
        'Designation?': 'string',
        'Email?': 'string[]',
        'Phone?': 'string[]',
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesIdCompanyEntitiesPersonIdDetails = os
  .route({
    method: 'POST',
    path: '/spaces/{id}/company-entities/{personId}/details',
    description: 'Replace or Add a contact detail for a person',
    successStatus: 204,
  })
  .input(type({ id: type('string'), personId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesIdCompanyEntitiesPersonIdDetailsDesignation = os
  .route({
    method: 'DELETE',
    path: '/spaces/{id}/company-entities/{personId}/details/{designation}',
    description: 'delete a contact detail for a company entity',
    successStatus: 204,
  })
  .input(type({ id: type('string'), personId: type('string'), designation: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesIdDocumentsDownload = os
  .route({
    method: 'POST',
    path: '/spaces/{id}/documents/download',
    description: 'create an archive with documents',
    successStatus: 201,
    successDescription: 'Zip file base64 encoded',
  })
  .input(type({ id: type('string') }))
  .output(type({ 'ZipFile?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesIdFoldersFolderIdPersonsMemberId = os
  .route({
    method: 'GET',
    path: '/spaces/{id}/folders/{folderId}/persons/{memberId}',
    description: 'return the access of a person in a customer contract',
    successDescription: 'the access of a person to a customer contract folder',
  })
  .input(type({ id: type('string'), memberId: type('string'), folderId: type('string') }))
  .output(
    type(
      type({
        'Active?': 'string',
        'IsAdmin?': 'string',
        'MemberId?': 'string',
        'Name?': 'string',
        'Role?': 'string',
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesIdFoldersFolderIdPersonsMemberId = os
  .route({
    method: 'PATCH',
    path: '/spaces/{id}/folders/{folderId}/persons/{memberId}',
    description: 'Add/Modify/Delete a person in a customer contract (except manager)',
    successStatus: 204,
  })
  .input(type({ id: type('string'), memberId: type('string'), folderId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesIdFoldersFolderIdPersonsMemberIdActiveaccess = os
  .route({
    method: 'PATCH',
    path: '/spaces/{id}/folders/{folderId}/persons/{memberId}/activeaccess',
    description: 'open an access',
    successStatus: 204,
  })
  .input(type({ id: type('string'), memberId: type('string'), folderId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesIdFoldersFolderIdPersonsMemberIdUnactiveaccess = os
  .route({
    method: 'PATCH',
    path: '/spaces/{id}/folders/{folderId}/persons/{memberId}/unactiveaccess',
    description: 'close an access',
    successStatus: 204,
  })
  .input(type({ id: type('string'), memberId: type('string'), folderId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesIdFoldersFolderIdPersonsPersonIdGuestInSpace = os
  .route({
    method: 'POST',
    path: '/spaces/{id}/folders/{folderId}/persons/{personId}/guest-in-space',
    description: 'invite a owner in a space',
    successStatus: 204,
  })
  .input(
    type({
      folderId: type('string'),
      personId: type('string'),
      id: type('string'),
      'PersonId?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesIdGroups = os
  .route({
    method: 'GET',
    path: '/spaces/{id}/groups',
    description: 'Returns list of groups',
    successDescription: 'A list of groups',
  })
  .input(type({ id: type('string'), 'Name?': type('string') }))
  .output(type(GroupSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesIdGroups = os
  .route({
    method: 'POST',
    path: '/spaces/{id}/groups',
    description: 'Add a group in a Space',
    successStatus: 201,
    successDescription: 'Id of company entity created',
  })
  .input(type({ id: type('string') }))
  .output(type({ 'Id?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesIdGroupsAll = os
  .route({
    method: 'GET',
    path: '/spaces/{id}/groups/all',
    description: 'Returns list of groups even archived of the space',
    successDescription: 'A list of groups',
  })
  .input(type({ id: type('string'), 'Name?': type('string') }))
  .output(type(GroupSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesIdGroupsGroupId = os
  .route({
    method: 'GET',
    path: '/spaces/{id}/groups/{groupId}',
    description: 'Returns a group',
    successDescription: 'A company entity',
  })
  .input(type({ id: type('string'), groupId: type('string') }))
  .output(
    type(GroupSchema).and(
      type({
        'Accesses?': type({ 'Id?': 'string', 'Name?': 'string', 'Right?': "'read' | 'write'" }),
        'Persons?': type({ 'MemberId?': 'string' }),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesIdGroupsGroupId = os
  .route({
    method: 'PATCH',
    path: '/spaces/{id}/groups/{groupId}',
    description: 'Modify a group',
    successStatus: 204,
  })
  .input(type({ id: type('string'), groupId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesIdGroupsGroupIdFoldersFolderId = os
  .route({
    method: 'DELETE',
    path: '/spaces/{id}/groups/{groupId}/folders/{folderId}',
    description: 'delete access to a folder for a group',
    successStatus: 204,
  })
  .input(type({ id: type('string'), groupId: type('string'), folderId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesIdGroupsGroupIdFoldersFolderId = os
  .route({
    method: 'PATCH',
    path: '/spaces/{id}/groups/{groupId}/folders/{folderId}',
    description: 'Add access to a folder for a group',
    successStatus: 204,
  })
  .input(type({ id: type('string'), groupId: type('string'), folderId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesIdGroupsGroupIdPersonsMemberId = os
  .route({
    method: 'DELETE',
    path: '/spaces/{id}/groups/{groupId}/persons/{memberId}',
    description: 'Delete a person of a group',
    successStatus: 204,
  })
  .input(type({ id: type('string'), groupId: type('string'), memberId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesIdGroupsGroupIdPersonsMemberId = os
  .route({
    method: 'PATCH',
    path: '/spaces/{id}/groups/{groupId}/persons/{memberId}',
    description: 'Add a person to a group',
    successStatus: 204,
  })
  .input(type({ id: type('string'), groupId: type('string'), memberId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesIdLegal = os
  .route({
    method: 'GET',
    path: '/spaces/{id}/legal',
    description: 'Returns legal information of a space (except private)',
    successDescription: 'Legal informations of a space',
  })
  .input(type({ id: type('string') }))
  .output(LegalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesIdLegal = os
  .route({
    method: 'PATCH',
    path: '/spaces/{id}/legal',
    description: 'Modify legal information of a Space (except private)',
    successStatus: 204,
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesIdLogo = os
  .route({
    method: 'GET',
    path: '/spaces/{id}/logo',
    description: 'Returns a space with the logo',
    successDescription: 'A space',
  })
  .input(type({ id: type('string') }))
  .output(SpaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesIdPersons = os
  .route({
    method: 'GET',
    path: '/spaces/{id}/persons',
    description: 'Returns list of persons',
    successDescription: 'A list of persons',
  })
  .input(
    type({
      id: type('string'),
      'Function?': type('string'),
      'Range?': type('string'),
      'Name?': type('string'),
      'Validated?': type("'true' | 'false'"),
      'Email?': type('string'),
    }),
  )
  .output(type(PersonSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesIdPersons = os
  .route({
    method: 'POST',
    path: '/spaces/{id}/persons',
    description: 'Add a Person in a Space',
    successStatus: 201,
    successDescription: 'Id of person created',
  })
  .input(type({ id: type('string') }))
  .output(type({ 'Id?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesIdPersonsAll = os
  .route({
    method: 'GET',
    path: '/spaces/{id}/persons/all',
    description: 'Returns list of persons even persons archived',
    successDescription: 'A list of persons',
  })
  .input(
    type({
      id: type('string'),
      'Name?': type('string'),
      'Function?': type('string'),
      'Range?': type('string'),
      'Validated?': type("'true' | 'false'"),
      'Email?': type('string'),
    }),
  )
  .output(type(PersonSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesIdPersonsMemberIdPlayer = os
  .route({
    method: 'PATCH',
    path: '/spaces/{id}/persons/{memberId}/player',
    description: 'Modify the role of a person',
    successStatus: 204,
  })
  .input(
    type({
      id: type('string'),
      memberId: type('string'),
      'ClientManagement?': type("'no' | 'manager' | 'adn'"),
      'IsAdmin?': type('boolean'),
      Player: type("'guest' | 'owner' | 'manager' | 'assistant' | 'collaborator'"),
      'PlayerEnd?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesIdPersonsPersonId = os
  .route({
    method: 'GET',
    path: '/spaces/{id}/persons/{personId}',
    description: 'Returns a person',
    successDescription: 'A person',
  })
  .input(type({ id: type('string'), personId: type('string') }))
  .output(
    type(
      type(type(PersonSchema).and(type({ 'Id?': 'string' }))).and(
        type({ 'ModificationDate?': 'string' }),
      ),
    ).and(type({ 'MemberId?': 'string' })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesIdPersonsPersonId = os
  .route({
    method: 'DELETE',
    path: '/spaces/{id}/persons/{personId}',
    description: 'delete a person',
    successStatus: 204,
  })
  .input(type({ id: type('string'), personId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesIdPersonsPersonId = os
  .route({
    method: 'PATCH',
    path: '/spaces/{id}/persons/{personId}',
    description: 'Modify a person',
    successStatus: 204,
  })
  .input(type({ id: type('string'), personId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesIdPersonsPersonIdDetails = os
  .route({
    method: 'GET',
    path: '/spaces/{id}/persons/{personId}/details',
    description: 'Returns all details of a person',
    successDescription: 'A list of contact details of a person',
  })
  .input(type({ id: type('string'), personId: type('string') }))
  .output(
    type(
      type({
        'Address?': type({
          'City?': 'string',
          'Complement?': 'string',
          'Country?': 'string',
          'Street?': 'string',
          'ZipCode?': 'string',
        }),
        'Designation?': 'string',
        'Email?': 'string[]',
        'Phone?': 'string[]',
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesIdPersonsPersonIdDetails = os
  .route({
    method: 'POST',
    path: '/spaces/{id}/persons/{personId}/details',
    description: 'Replace or Add a contact detail for a person',
    successStatus: 204,
  })
  .input(type({ id: type('string'), personId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesIdPersonsPersonIdDetailsDesignation = os
  .route({
    method: 'DELETE',
    path: '/spaces/{id}/persons/{personId}/details/{designation}',
    description: 'delete a contact detail for a person',
    successStatus: 204,
  })
  .input(type({ id: type('string'), personId: type('string'), designation: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesIdPersonsPersonIdFolders = os
  .route({
    method: 'GET',
    path: '/spaces/{id}/persons/{personId}/folders',
    description: 'Returns list of folders with exceptionnal access of the person personId',
    successDescription: 'A list of folders',
  })
  .input(type({ id: type('string'), personId: type('string'), 'Range?': type('string') }))
  .output(type(FolderSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesIdPersonsPersonIdGroups = os
  .route({
    method: 'GET',
    path: '/spaces/{id}/persons/{personId}/groups',
    description: 'Returns list of groups of the person personId',
    successDescription: 'A list of groups',
  })
  .input(type({ id: type('string'), personId: type('string') }))
  .output(type(GroupSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesIdPersonsPersonIdPortfolios = os
  .route({
    method: 'GET',
    path: '/spaces/{id}/persons/{personId}/portfolios',
    description: 'Returns list of portfolios of the person personId',
    successDescription: 'A list of portfolios',
  })
  .input(type({ id: type('string'), personId: type('string') }))
  .output(type(type(PortfolioSchema).and(type({ 'Id?': 'string' }))).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesIdPersonsPersonIdPortfolios = os
  .route({
    method: 'POST',
    path: '/spaces/{id}/persons/{personId}/portfolios',
    description: 'Create a portfolio for the person personId',
    successStatus: 201,
    successDescription: 'Id of the portfolio created',
  })
  .input(type({ id: type('string'), personId: type('string') }))
  .output(type({ 'Id?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesIdPortfoliosPortfolioIdPersonsMemberId = os
  .route({
    method: 'PATCH',
    path: '/spaces/{id}/portfolios/{portfolioId}/persons/{memberId}',
    description: 'Add/Modify/Delete a person in a portfolio (except manager)',
    successStatus: 204,
  })
  .input(type({ id: type('string'), memberId: type('string'), portfolioId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesIdProfessionalVehicles = os
  .route({
    method: 'GET',
    path: '/spaces/{id}/professional-vehicles',
    description: 'Returns list of professionalvehicles for the space {id}',
    successDescription: 'A list of professional Vehicles',
  })
  .input(type({ id: type('string'), 'Designation?': type('string') }))
  .output(type(type(ProfessionalVehicleSchema).and(type({ 'Id?': 'string' }))).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesIdProfessionalVehicles = os
  .route({
    method: 'POST',
    path: '/spaces/{id}/professional-vehicles',
    description: 'Create a professional vehicle for the space',
    successStatus: 201,
    successDescription: 'Id of the professional vehicle created',
  })
  .input(type({ id: type('string') }))
  .output(type({ 'Id?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesIdSettingsNf203Logs = os
  .route({
    method: 'GET',
    path: '/spaces/{id}/settings/nf203/logs',
    description: 'Returns state of activation of logs',
    successDescription: 'State of activation of the logs',
  })
  .input(type({ id: type('string') }))
  .output(type({ 'Enabled?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesIdSettingsNf203Logs = os
  .route({
    method: 'POST',
    path: '/spaces/{id}/settings/nf203/logs',
    description: 'Enable/Disable logs',
    successStatus: 204,
    successDescription: 'Nothing',
  })
  .input(type({ id: type('string'), 'Enabled?': type('boolean') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesIdStatus = os
  .route({
    method: 'GET',
    path: '/spaces/{id}/status',
    description: 'Returns all status of the space',
    successDescription: 'A list of status of',
  })
  .input(type({ id: type('string') }))
  .output(type(type({ 'Code?': 'string', 'Comment?': 'string', 'Label?': 'string' })).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesIdStatus = os
  .route({
    method: 'POST',
    path: '/spaces/{id}/status',
    description: 'Replace or Add a status',
    successStatus: 204,
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesIdStatusCode = os
  .route({
    method: 'DELETE',
    path: '/spaces/{id}/status/{code}',
    description: 'delete a status of the space',
    successStatus: 204,
  })
  .input(type({ id: type('string'), code: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesIdTaxContracts = os
  .route({
    method: 'GET',
    path: '/spaces/{id}/tax-contracts',
    description: 'Returns list of tax contracts for the space {id}',
    successDescription: 'A list of tax contracts',
  })
  .input(type({ id: type('string') }))
  .output(type(type(TaxContractSchema).and(type({ 'Id?': 'string' }))).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesIdTaxContracts = os
  .route({
    method: 'POST',
    path: '/spaces/{id}/tax-contracts',
    description: 'Create a tax contract for the space',
    successStatus: 201,
    successDescription: 'Id of the tax contract created',
  })
  .input(type({ id: type('string') }))
  .output(type({ 'Id?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesIdTriggers = os
  .route({
    method: 'GET',
    path: '/spaces/{id}/triggers',
    description: 'Returns list of triggers for the space {id}',
    successDescription: 'A list of triggers',
  })
  .input(type({ id: type('string') }))
  .output(type(TriggerSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesIdTriggersName = os
  .route({
    method: 'POST',
    path: '/spaces/{id}/triggers/{name}',
    description: 'Creates a trigger for the space id',
    successStatus: 201,
    successDescription: 'nothing',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesIdTriggersName = os
  .route({
    method: 'DELETE',
    path: '/spaces/{id}/triggers/{name}',
    description: 'Deletes a trigger for the space id',
    successStatus: 204,
    successDescription: 'nothing',
  })
  .input(type({ id: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesSpaceIdCommonFoldersId = os
  .route({
    method: 'DELETE',
    path: '/spaces/{spaceId}/common-folders/{id}',
    description: 'Delete a common folder',
    successStatus: 204,
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdCommonFoldersId = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/common-folders/{id}',
    description: 'Modify a common folder',
    successStatus: 204,
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdCompanyEntitiesIdFollowUps = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/company-entities/{id}/follow-ups',
    description: 'Returns folder of the company entity',
    successDescription: 'A list of folders',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(type(FolderSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdCustomers = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/customers',
    description: 'Returns folder with Id and customer data',
    successDescription: 'A list of customer folders',
  })
  .input(
    type({
      spaceId: type('string'),
      'CustomerNumber?': type('string'),
      'WithContractingPartner?': type('string'),
    }),
  )
  .output(type(CustomerSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdCustomersAll = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/customers/all',
    description: 'Returns folder with Id and customer data (even archived)',
    successDescription: 'A list of customer folders',
  })
  .input(
    type({
      spaceId: type('string'),
      'CustomerNumber?': type('string'),
      'WithContractingPartner?': type('string'),
    }),
  )
  .output(type(CustomerSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdDocuments = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/documents',
    description: 'Returns documents of the folder',
    successDescription: 'A list of documents returned by the search',
  })
  .input(
    type({
      spaceId: type('string'),
      'FullText?': type('string'),
      'Range?': type('string'),
      'Class?': type('string'),
    }),
  )
  .output(
    type(
      type({
        'Author?': 'string',
        'Code?': 'string',
        'Comment?': 'string',
        'Date?': 'string',
        'Extension?': 'string',
        'Folders?': type(type({ 'Id?': 'string', 'Name?': 'string' })).array(),
        'Id?': 'string',
        'Title?': 'string',
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdDocumentsDocumentId = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/documents/{documentId}',
    description: 'modify a doc',
    successStatus: 204,
  })
  .input(
    type({
      spaceId: type('string'),
      documentId: type('string'),
      'Accounting?': type({
        'AccountedOn?': 'string',
        'Workbook?':
          "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
        'YearMonth?': 'string',
      }),
      'Author?': type('string'),
      'Code?': type('string'),
      'Comment?': type('string'),
      'Date?': type('string'),
      'Title?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdDocumentsDocumentIdExtend = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/documents/{documentId}/extend',
    description: 'read the data of a document',
    successDescription: 'A list of documents of the folder',
  })
  .input(type({ documentId: type('string'), spaceId: type('string') }))
  .output(type(type(DocumentSchema).and(type({ 'Extend?': type({}) }))).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdDocumentsDocumentIdExtend = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/documents/{documentId}/extend',
    description: 'Add a data to a document',
    successStatus: 201,
    successDescription: 'Id of document created',
  })
  .input(type({ documentId: type('string'), spaceId: type('string') }))
  .output(type({ 'Id?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdDocumentsDocumentIdFolders = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/documents/{documentId}/folders',
    description: 'Returns versions of the document',
    successDescription: 'document with folders',
  })
  .input(type({ documentId: type('string'), spaceId: type('string') }))
  .output(
    type({
      'Author?': 'string',
      'Class?': 'string[]',
      'Code?': 'string',
      'Comment?': 'string',
      'Date?': 'string',
      'Extension?': 'string',
      'FolderDate?': 'string',
      'Folders?': type(type({ 'Id?': 'string', 'Name?': 'string' })).array(),
      'Id?': 'string',
      'Title?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdDocumentsDocumentIdMailing = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/documents/{documentId}/mailing',
    description: 'send by mail a document',
    successDescription: 'A list of documents of the folder',
  })
  .input(
    type({
      documentId: type('string'),
      spaceId: type('string'),
      'Address?': type({
        'City?': 'string',
        'Complement?': 'string',
        'Country?': 'string',
        'Street?': 'string',
        'ZipCode?': 'string',
      }),
      'Name?': type('string'),
    }),
  )
  .output(type({ 'PageNb?': 'number', 'Price?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdDocumentsDocumentIdMailingprice = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/documents/{documentId}/mailingprice',
    description: 'returns the number of pages and the price of the pdf to send by mail',
    successDescription: 'A list of documents of the folder',
  })
  .input(type({ documentId: type('string'), spaceId: type('string') }))
  .output(type({ 'PageNb?': 'number', 'Price?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdDocumentsDocumentIdVersions = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/documents/{documentId}/versions',
    description: 'Returns versions of the document',
    successDescription: 'A list of documents of the folder',
  })
  .input(type({ documentId: type('string'), spaceId: type('string') }))
  .output(type(DocumentSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdDocumentsDocumentIdVersions = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/documents/{documentId}/versions',
    description: 'Add a version to a document and set it as current',
    successStatus: 201,
    successDescription: 'Id of document created',
  })
  .input(type({ documentId: type('string'), spaceId: type('string') }))
  .output(type({ 'Id?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdDocumentsDocumentIdVersionsCurrent = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/documents/{documentId}/versions/current',
    description: 'Returns current version of the document',
    successDescription: 'current version of the document',
  })
  .input(type({ documentId: type('string'), spaceId: type('string') }))
  .output(
    type({
      'Author?': 'string',
      'Class?': 'string[]',
      'Code?': 'string',
      'Comment?': 'string',
      'Date?': 'string',
      'Extension?': 'string',
      'Id?': 'string',
      'Title?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdDocumentsIdAccess = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/documents/{id}/access',
    description: 'Returns accesses of one document',
    successDescription: 'accesses of one document (without folder date)',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(
    type({
      'Access?': type(
        type({
          'DownloadedOn?': 'string',
          'FirstName?': 'string',
          'Name?': 'string',
          'SeenOn?': 'string',
        }),
      ).array(),
      'Author?': 'string',
      'Class?': 'string[]',
      'Code?': 'string',
      'Comment?': 'string',
      'Date?': 'string',
      'Extension?': 'string',
      'Id?': 'string',
      'Title?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdDocumentsIdAccounting = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/documents/{id}/accounting',
    description: 'Returns the document with the accounting property',
    successDescription: 'document with accounting property',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(
    type({
      'Accounting?': type({
        'AccountedOn?': 'string',
        'Workbook?':
          "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
        'YearMonth?': 'string',
      }),
      'Author?': 'string',
      'Class?': 'string[]',
      'Code?': 'string',
      'Comment?': 'string',
      'Date?': 'string',
      'Extension?': 'string',
      'Id?': 'string',
      'Title?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdDocumentsIdDownload = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/documents/{id}/download',
    description: 'Returns content of one document',
    successDescription: 'content of one document (without folder date)',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(
    type({
      'Author?': 'string',
      'Class?': 'string[]',
      'Code?': 'string',
      'Comment?': 'string',
      'Date?': 'string',
      'Extension?': 'string',
      'File?': type({ 'Content64Encoded?': 'string' }),
      'Id?': 'string',
      'Title?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdEmployees = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/employees',
    description: 'Returns folders with Id and employee data',
    successDescription: 'A list of employees folders',
  })
  .input(
    type({
      spaceId: type('string'),
      'SSNumber?': type('string'),
      'EmployeeNumber?': type('string'),
      'WithContractingPartner?': type('string'),
    }),
  )
  .output(type(EmployeeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdEmployeesAll = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/employees/all',
    description: 'Returns folders with Id and employee data (even archived)',
    successDescription: 'A list of employees folders',
  })
  .input(
    type({
      spaceId: type('string'),
      'SSNumber?': type('string'),
      'EmployeeNumber?': type('string'),
      'WithContractingPartner?': type('string'),
    }),
  )
  .output(type(EmployeeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdEmployers = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/employers',
    description: 'Returns folders with Id and employer data',
    successDescription: 'A list of employees folders',
  })
  .input(
    type({
      spaceId: type('string'),
      'EmployeeNumber?': type('string'),
      'WithContractingPartner?': type('string'),
    }),
  )
  .output(type(EmployeeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdEmployersAll = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/employers/all',
    description: 'Returns folders with Id and employer data (even archived)',
    successDescription: 'A list of employees folders',
  })
  .input(
    type({
      spaceId: type('string'),
      'EmployeeNumber?': type('string'),
      'WithContractingPartner?': type('string'),
    }),
  )
  .output(type(EmployeeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdExtend = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/extend',
    description: 'read the data of a space',
    successDescription: 'A space',
  })
  .input(type({ spaceId: type('string') }))
  .output(
    type({
      'Extend?': type({}),
      'Id?': 'string',
      'ModificationDate?': 'string',
      'Name?': 'string',
      'Type?': "'private' | 'enterprise' | 'company' | 'association'",
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdExtend = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/extend',
    description: 'Add a data to a space',
    successStatus: 201,
    successDescription: 'Id of document created',
  })
  .input(type({ spaceId: type('string') }))
  .output(type({ 'Id?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFolders = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders',
    description: 'Returns folders of the space',
    successDescription: 'A list of folders',
  })
  .input(
    type({
      spaceId: type('string'),
      'Name?': type('string'),
      'Keywords?': type('string'),
      'RootFolders?': type("'all'"),
      'Range?': type('string'),
      'Class?': type('string'),
    }),
  )
  .output(type(FolderSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersAll = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/all',
    description: 'Returns folders of the space (even archived)',
    successDescription: 'A list of folders',
  })
  .input(
    type({
      spaceId: type('string'),
      'Name?': type('string'),
      'Range?': type('string'),
      'Keywords?': type('string'),
      'Class?': type('string'),
    }),
  )
  .output(type(FolderSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesSpaceIdFoldersFolderIdBankStatementsDocumentId = os
  .route({
    method: 'DELETE',
    path: '/spaces/{spaceId}/folders/{folderId}/bank-statements/{documentId}',
    description: 'delete a bank statement',
    successStatus: 204,
  })
  .input(type({ spaceId: type('string'), folderId: type('string'), documentId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdFoldersFolderIdBankStatementsDocumentId = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/folders/{folderId}/bank-statements/{documentId}',
    description: 'modify a bank statement',
    successStatus: 204,
  })
  .input(
    type({
      spaceId: type('string'),
      folderId: type('string'),
      documentId: type('string'),
      'Balance?': type('number'),
      'Number?': type('number'),
      'StatementDate?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesSpaceIdFoldersFolderIdContractualDocumentsDocumentId = os
  .route({
    method: 'DELETE',
    path: '/spaces/{spaceId}/folders/{folderId}/contractual-documents/{documentId}',
    description: 'delete a contractual document',
    successStatus: 204,
  })
  .input(type({ spaceId: type('string'), folderId: type('string'), documentId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdFoldersFolderIdContractualDocumentsDocumentId = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/folders/{folderId}/contractual-documents/{documentId}',
    description: 'modify a contractual document',
    successStatus: 204,
  })
  .input(
    type({
      spaceId: type('string'),
      folderId: type('string'),
      documentId: type('string'),
      'Amount?': type('string'),
      'Designation?': type('string'),
      'Reference?': type('string'),
      'StartDate?': type('string'),
      'Type?': type(
        "'contract' | 'engagement-letter' | 'amendment' | 'purchase-order' | 'delivery-order' | 'quotation' | 'other'",
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesSpaceIdFoldersFolderIdCorporateTaxDeclarationsDocumentId = os
  .route({
    method: 'DELETE',
    path: '/spaces/{spaceId}/folders/{folderId}/corporate-tax-declarations/{documentId}',
    description: 'delete a corporate tax declaration',
    successStatus: 204,
  })
  .input(type({ spaceId: type('string'), folderId: type('string'), documentId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdFoldersFolderIdCorporateTaxDeclarationsDocumentId = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/folders/{folderId}/corporate-tax-declarations/{documentId}',
    description: 'modify a coporate tax declaration',
    successStatus: 204,
  })
  .input(
    type({
      spaceId: type('string'),
      folderId: type('string'),
      documentId: type('string'),
      'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      'DeclarationDate?': type('string'),
      'Order?': type(
        "'1st advance' | '2nd advance' | '3rd advance' | '4th advance' | 'regularization'",
      ),
      'Rate?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      'TaxBase?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesSpaceIdFoldersFolderIdExpenseProofsDocumentId = os
  .route({
    method: 'DELETE',
    path: '/spaces/{spaceId}/folders/{folderId}/expense-proofs/{documentId}',
    description: 'delete an expense proof',
    successStatus: 204,
  })
  .input(type({ spaceId: type('string'), folderId: type('string'), documentId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdFoldersFolderIdExpenseProofsDocumentId = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/folders/{folderId}/expense-proofs/{documentId}',
    description: 'modify an expense report',
    successStatus: 204,
  })
  .input(
    type({
      spaceId: type('string'),
      folderId: type('string'),
      documentId: type('string'),
      'Account?': type("'CAB' | 'IKM' | 'PRK' | 'TXI' | 'VOY' | 'PTT' | 'FHR' | 'DIV' | 'RES'"),
      'ArchivalDate?': type('string'),
      'BeforeVAT?': type('number'),
      'ExpenseDate?': type('string'),
      'ExpenseReportId?': type('string'),
      'Provider?': type('string'),
      'Reason?': type('string'),
      'Status?': type("'R' | 'V' | 'W'"),
      'VAT?': type('number'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesSpaceIdFoldersFolderIdExpenseReportsDocumentId = os
  .route({
    method: 'DELETE',
    path: '/spaces/{spaceId}/folders/{folderId}/expense-reports/{documentId}',
    description: 'delete an expense report',
    successStatus: 204,
  })
  .input(type({ spaceId: type('string'), folderId: type('string'), documentId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdFoldersFolderIdExpenseReportsDocumentId = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/folders/{folderId}/expense-reports/{documentId}',
    description: 'modify an expense report',
    successStatus: 204,
  })
  .input(
    type({
      spaceId: type('string'),
      folderId: type('string'),
      documentId: type('string'),
      'BeforeVAT?': type('number'),
      'ExpenseDate?': type('string'),
      'InclVAT?': type('number'),
      'ProcessingDate?': type('string'),
      'VAT?': type('number'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesSpaceIdFoldersFolderIdInvoicesDocumentId = os
  .route({
    method: 'DELETE',
    path: '/spaces/{spaceId}/folders/{folderId}/invoices/{documentId}',
    description: 'delete an invoice document',
    successStatus: 204,
  })
  .input(type({ spaceId: type('string'), folderId: type('string'), documentId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdFoldersFolderIdInvoicesDocumentId = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/folders/{folderId}/invoices/{documentId}',
    description: 'modify a invoice',
    successStatus: 204,
  })
  .input(
    type({
      spaceId: type('string'),
      folderId: type('string'),
      documentId: type('string'),
      'BeforeVAT?': type('number'),
      'DueDate?': type('string'),
      'InclVAT?': type('number'),
      'InvoiceDate?': type('string'),
      'Number?': type('string'),
      'PaymentDate?': type('string'),
      'Type?': type(
        "'commercial-invoice' | 'credit-note' | 'amending-invoice' | 'self-billing' | 'credit-self-billing' | 'down-payment-invoice' | 'informations-invoice'",
      ),
      'VAT?': type('number'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersFolderIdNominativeSocialDeclarationsDocumentId = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{folderId}/nominative-social-declarations/{documentId}',
    description: 'get a nominative social declaration',
    successDescription: 'A nominative social declaration of the folder social',
  })
  .input(type({ spaceId: type('string'), folderId: type('string'), documentId: type('string') }))
  .output(type(PayrollSchema).and(type({ 'PayrollId?': 'string' })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesSpaceIdFoldersFolderIdOtherTaxesDocumentId = os
  .route({
    method: 'DELETE',
    path: '/spaces/{spaceId}/folders/{folderId}/other-taxes/{documentId}',
    description: 'delete a tax declaration',
    successStatus: 204,
  })
  .input(type({ spaceId: type('string'), folderId: type('string'), documentId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdFoldersFolderIdOtherTaxesDocumentId = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/folders/{folderId}/other-taxes/{documentId}',
    description: 'modify an other tax declaration',
    successStatus: 204,
  })
  .input(
    type({
      spaceId: type('string'),
      folderId: type('string'),
      documentId: type('string'),
      'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      'DeclarationDate?': type('string'),
      'Reference?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesSpaceIdFoldersFolderIdPayrollsDocumentId = os
  .route({
    method: 'DELETE',
    path: '/spaces/{spaceId}/folders/{folderId}/payrolls/{documentId}',
    description: 'delete a payroll',
    successStatus: 204,
  })
  .input(type({ spaceId: type('string'), folderId: type('string'), documentId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdFoldersFolderIdPayrollsDocumentId = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/folders/{folderId}/payrolls/{documentId}',
    description: 'modify a payroll',
    successStatus: 204,
  })
  .input(
    type({
      spaceId: type('string'),
      folderId: type('string'),
      documentId: type('string'),
      'Begin?': type('string'),
      'EmployeeContributions?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38),
      'EmployerContributions?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38),
      'End?': type('string'),
      'NetAmount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      'TotalGrossAmount?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdFoldersFolderIdPayrollsDocumentIdRefresh = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/folders/{folderId}/payrolls/{documentId}/refresh',
    description: 'recalculate a payroll',
    successStatus: 201,
    successDescription: 'Id of the payroll generated',
  })
  .input(type({ spaceId: type('string'), folderId: type('string'), documentId: type('string') }))
  .output(type({ 'Id?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesSpaceIdFoldersFolderIdPayslipsDocumentId = os
  .route({
    method: 'DELETE',
    path: '/spaces/{spaceId}/folders/{folderId}/payslips/{documentId}',
    description: 'delete a payslip',
    successStatus: 204,
  })
  .input(type({ spaceId: type('string'), folderId: type('string'), documentId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdFoldersFolderIdPayslipsDocumentId = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/folders/{folderId}/payslips/{documentId}',
    description: 'modify a payslip',
    successStatus: 204,
  })
  .input(
    type({
      spaceId: type('string'),
      folderId: type('string'),
      documentId: type('string'),
      'Begin?': type('string'),
      'EmployeeContributions?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38),
      'EmployerContributions?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38),
      'End?': type('string'),
      'FixedGrossAmount?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38),
      'NetAmount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      'TotalGrossAmount?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38),
      'Vacation?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      'VariableGrossAmount?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesSpaceIdFoldersFolderIdSocialContractsDocumentId = os
  .route({
    method: 'DELETE',
    path: '/spaces/{spaceId}/folders/{folderId}/social-contracts/{documentId}',
    description: 'delete a social contract',
    successStatus: 204,
  })
  .input(type({ spaceId: type('string'), folderId: type('string'), documentId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdFoldersFolderIdSocialContractsDocumentId = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/folders/{folderId}/social-contracts/{documentId}',
    description: 'modify a social contract',
    successStatus: 204,
  })
  .input(
    type({
      spaceId: type('string'),
      folderId: type('string'),
      documentId: type('string'),
      'ContractDate?': type('string'),
      'ContractDuration?': type('string'),
      'ContractualChange?': type('string'),
      'Position?': type('string'),
      'WageDevelopments?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesSpaceIdFoldersFolderIdSocialDeclarationsDocumentId = os
  .route({
    method: 'DELETE',
    path: '/spaces/{spaceId}/folders/{folderId}/social-declarations/{documentId}',
    description: 'delete a social declaration',
    successStatus: 204,
  })
  .input(type({ spaceId: type('string'), folderId: type('string'), documentId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdFoldersFolderIdSocialDeclarationsDocumentId = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/folders/{folderId}/social-declarations/{documentId}',
    description: 'modify a social declaration',
    successStatus: 204,
  })
  .input(
    type({
      spaceId: type('string'),
      folderId: type('string'),
      documentId: type('string'),
      'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      'DeclarationDate?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesSpaceIdFoldersFolderIdVatDeclarationsDocumentId = os
  .route({
    method: 'DELETE',
    path: '/spaces/{spaceId}/folders/{folderId}/vat-declarations/{documentId}',
    description: 'delete a VAT declaration',
    successStatus: 204,
  })
  .input(type({ spaceId: type('string'), folderId: type('string'), documentId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdFoldersFolderIdVatDeclarationsDocumentId = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/folders/{folderId}/vat-declarations/{documentId}',
    description: 'modify a vat declaration',
    successStatus: 204,
  })
  .input(
    type({
      spaceId: type('string'),
      folderId: type('string'),
      documentId: type('string'),
      'Begin?': type('string'),
      'CollectedVAT?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      'CreditVAT?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      'DeductibleVAT?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38),
      'End?': type('string'),
      'ExemptTurnover?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38),
      'Number?': type('string'),
      'PayableVAT?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      'TaxableTurnover?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersId = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}',
    description: 'Returns folder with Id',
    successDescription: 'A folder',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(
    type(type(FolderSchema).and(type({ 'Id?': 'string' }))).and(
      type({ 'ModificationDate?': 'string' }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdFoldersId = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/folders/{id}',
    description: 'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate)',
    successStatus: 204,
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesSpaceIdFoldersIdAccountingYear = os
  .route({
    method: 'DELETE',
    path: '/spaces/{spaceId}/folders/{id}/accounting-year',
    description: 'delete an AccountingYear',
    successStatus: 204,
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdFoldersIdAccountingYear = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/folders/{id}/accounting-year',
    description:
      'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and AccountingYear data',
    successStatus: 204,
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdAccountings = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/accountings',
    description:
      'Returns accountings documents of the folder (results and taxation or accountingyear)',
    successDescription: 'A list of accountings document of the folder',
  })
  .input(
    type({
      id: type('string'),
      spaceId: type('string'),
      'Date?': type('string'),
      'FolderDate?': type('string'),
      'Title?': type('string'),
      'Workbook?': type('string'),
      'Class?': type('string'),
      'AccountedOn?': type('string'),
      'WithFolders?': type('string'),
      'Range?': type('string'),
    }),
  )
  .output(type(AccountingSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdAccountingsJournal = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/accountings-journal',
    description: 'journal of accountings document delivered to a customer',
    successDescription: 'A list of accountings document (journal)',
  })
  .input(
    type({
      id: type('string'),
      spaceId: type('string'),
      'DeliveryDate?': type('string'),
      'AccountingDate?': type('string'),
      'Number?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Workbook?': type('string'),
      'YearMonth?': type('string'),
      'Class?': type('string'),
      'Code?': type('string'),
      'TargetFolderName?': type('string'),
    }),
  )
  .output(
    type(
      type({
        'AccountingDate?': 'string',
        'AccountingDocumentId?': 'string',
        'Class?': 'string',
        'Code?': 'string',
        'DeliveryDate?': 'string',
        'Id?': 'string',
        'Number?': 'number.integer',
        'TargetFolder?': type({ 'Id?': 'string', 'Name?': 'string' }),
        'Workbook?':
          "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
        'YearMonth?': 'string',
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdBank = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/bank',
    description: 'Returns folder with Id and bank data',
    successDescription: 'A bank folder',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(BankSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesSpaceIdFoldersIdBank = os
  .route({
    method: 'DELETE',
    path: '/spaces/{spaceId}/folders/{id}/bank',
    description:
      'Delete a Folder (except Name, Class, ModificationDate and ArchivalDate) and Bank data',
    successStatus: 204,
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdFoldersIdBank = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/folders/{id}/bank',
    description:
      'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Bank data',
    successStatus: 204,
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdBankStatements = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/bank-statements',
    description: 'Returns bank statements of the folder bank',
    successDescription: 'A list of bank statements of the folder bank',
  })
  .input(
    type({
      id: type('string'),
      spaceId: type('string'),
      'Date?': type('string'),
      'Number?': type('string'),
      'Range?': type('string'),
    }),
  )
  .output(type(BankStatementSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdFoldersIdBankStatements = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/folders/{id}/bank-statements',
    description: 'Add a bank statement in a folder bank',
    successStatus: 201,
    successDescription: 'Id of document created',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(type({ 'Id?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdFoldersIdCollectiveDecision = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/folders/{id}/collective-decision',
    description:
      'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Collective Decision data',
    successStatus: 204,
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdCommonFolders = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/common-folders',
    description: 'Returns common folders of a folder',
    successDescription: 'A list of folders',
  })
  .input(
    type({
      id: type('string'),
      spaceId: type('string'),
      'Name?': type('string'),
      'Keywords?': type('string'),
    }),
  )
  .output(type(FolderSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdFoldersIdCommonFolders = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/folders/{id}/common-folders',
    description: 'Add a common folder in another folder',
    successStatus: 201,
    successDescription: 'Id of folder created',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(type({ 'Id?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdCommonFoldersAll = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/common-folders/all',
    description: 'Returns common folders (even archived) of a folder',
    successDescription: 'A list of folders',
  })
  .input(
    type({
      id: type('string'),
      spaceId: type('string'),
      'Name?': type('string'),
      'Keywords?': type('string'),
    }),
  )
  .output(type(FolderSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdContractingPartner = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/contracting-partner',
    description: 'Returns all contracting partners of a contract',
    successDescription: 'A list of contracting partners',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(
    type(
      type({ 'Class?': "'CompanyEntity' | 'Person'", 'Id?': 'string', 'Role?': 'string' }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdContractingPartnerSpace = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/contracting-partner/space',
    description: 'Returns collector space of a contract',
    successDescription: 'A list of contracting partners',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(
    type(
      type({ 'Class?': "'CompanyEntity' | 'Person'", 'Id?': 'string', 'Role?': 'string' }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdContractualDocuments = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/contractual-documents',
    description: 'Returns documents of the folder',
    successDescription: 'A list of documents of the folder',
  })
  .input(
    type({
      id: type('string'),
      spaceId: type('string'),
      'Date?': type('string'),
      'FolderDate?': type('string'),
      'Type?': type(
        "'contract' | 'engagement-letter' | 'amendment' | 'purchase-order' | 'delivery-order' | 'quotation' | 'other'",
      ),
      'Range?': type('string'),
    }),
  )
  .output(type(ContractualDocumentSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdFoldersIdContractualDocuments = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/folders/{id}/contractual-documents',
    description: 'Add a document in a folder',
    successStatus: 201,
    successDescription: 'Id of document created',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(type({ 'Id?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdContractualRelationship = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/contractual-relationship',
    description: 'Returns folder with Id and contractual-relationship data',
    successDescription: 'A contractual relationship folder',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(ContractualRelationshipSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdCoporateTaxDeclarations = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/coporate-tax-declarations',
    description: 'Returns corporate tax declarations',
    successDescription: 'A list of Corporate Tax declarations',
  })
  .input(
    type({
      id: type('string'),
      spaceId: type('string'),
      'Date?': type('string'),
      'Range?': type('string'),
    }),
  )
  .output(type(CorporateTaxDeclarationSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdFoldersIdCoporateTaxDeclarations = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/folders/{id}/coporate-tax-declarations',
    description: 'Add a corporate tax declaration',
    successStatus: 201,
    successDescription: 'Id of document created',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(type({ 'Id?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdCustomer = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/customer',
    description: 'Returns folder with Id and customer data',
    successDescription: 'A customer folder',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(
    type(CustomerSchema).and(
      type({
        'Actors?': type(
          type({
            'Active?': 'string',
            'IsAdmin?': 'string',
            'MemberId?': 'string',
            'Name?': 'string',
            'Role?': 'string',
          }),
        ).array(),
        'ClientSpaceId?': 'string',
        'PortfolioId?': 'string',
        'SecondaryPortfolioIds?': 'string[]',
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesSpaceIdFoldersIdCustomer = os
  .route({
    method: 'DELETE',
    path: '/spaces/{spaceId}/folders/{id}/customer',
    description: 'delete a customer',
    successStatus: 204,
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdFoldersIdCustomer = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/folders/{id}/customer',
    description:
      'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Customer data',
    successStatus: 204,
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdDeliveriesJournal = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/deliveries-journal',
    description: 'journal of documents delivered to a customer',
    successDescription: 'A list of document (journal)',
  })
  .input(
    type({
      id: type('string'),
      spaceId: type('string'),
      'DeliveryDate?': type('string'),
      'AccountingDate?': type('string'),
      'Number?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Class?': type('string'),
      'TargetFolderName?': type('string'),
    }),
  )
  .output(
    type(
      type({
        'Author?': 'string',
        'Class?': 'string',
        'DeleteDate?': 'string',
        'DeliveryDate?': 'string',
        'Id?': 'string',
        'Number?': 'number.integer',
        'TargetFolder?': type({ 'Id?': 'string', 'Name?': 'string' }),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdDocuments = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/documents',
    description: 'Returns documents of the folder',
    successDescription: 'A list of documents of the folder',
  })
  .input(
    type({
      id: type('string'),
      spaceId: type('string'),
      'Date?': type('string'),
      'Title?': type('string'),
      'FolderDate?': type('string'),
      'Class?': type('string'),
      'Range?': type('string'),
    }),
  )
  .output(type(DocumentSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdFoldersIdDocuments = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/folders/{id}/documents',
    description: 'Add a document in a folder',
    successStatus: 201,
    successDescription: 'Id of document created',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(type({ 'Id?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdFoldersIdDocumentsDocumentIdDetach = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/folders/{id}/documents/{documentId}/detach',
    description: 'Detach a doc of a folder',
    successStatus: 204,
  })
  .input(type({ id: type('string'), spaceId: type('string'), documentId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdEmployee = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/employee',
    description: 'Returns folder with Id and employee data',
    successDescription: 'An employee folder',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(EmployeeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesSpaceIdFoldersIdEmployee = os
  .route({
    method: 'DELETE',
    path: '/spaces/{spaceId}/folders/{id}/employee',
    description:
      'Delete a Folder (except Name, Class, ModificationDate and ArchivalDate) and Employee data',
    successStatus: 204,
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdFoldersIdEmployee = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/folders/{id}/employee',
    description:
      'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Employee data',
    successStatus: 204,
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdExpenseProofs = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/expense-proofs',
    description: 'Returns expense proofs of the folder (social, followup or exchange)',
    successDescription:
      'A list of expense proof of the folder (if the folder is social the PersonId is also returned)',
  })
  .input(
    type({
      id: type('string'),
      spaceId: type('string'),
      'Date?': type('string'),
      'FolderDate?': type('string'),
      'Status?': type("'R' | 'W' | 'V'"),
      'NoExpenseReport?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'Range?': type('string'),
    }),
  )
  .output(type(ExpenseProofSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdFoldersIdExpenseProofs = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/folders/{id}/expense-proofs',
    description: 'Add a expense proof in a folder followup or exchange',
    successStatus: 201,
    successDescription: 'Id of expense proof created',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(type({ 'Id?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdExpenseReports = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/expense-reports',
    description: 'Returns expense reports of the folder (social or followup)',
    successDescription:
      'A list of expense reports of the folder (if the folder is social the PersonId is also returned)',
  })
  .input(
    type({
      id: type('string'),
      spaceId: type('string'),
      'Date?': type('string'),
      'FolderDate?': type('string'),
      'WithExtend?': type("'true' | 'false'"),
      'Range?': type('string'),
      'ProcessingDate?': type('string'),
      'ExpenseDate?': type('unknown'),
      'SortOrder?': type("'asc' | 'desc'"),
      'SortName?': type("'ExpenseDate' | 'InclVAT' | 'Title'"),
    }),
  )
  .output(type(ExpenseReportSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdFoldersIdExpenseReports = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/folders/{id}/expense-reports',
    description: 'Add a expense report in a folder followup',
    successStatus: 201,
    successDescription: 'Id of expense report created',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(type({ 'Id?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdExpenseReportsExpenseReportIdExpenseProofs = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/expense-reports/{expenseReportId}/expense-proofs',
    description: 'Returns expense proofs linked to the expenseReportId',
    successDescription:
      'A list of expense proof of the folder (if the folder is social the PersonId is also returned)',
  })
  .input(
    type({
      id: type('string'),
      spaceId: type('string'),
      expenseReportId: type('string'),
      'Date?': type('string'),
      'Status?': type("'R' | 'W' | 'V'"),
      'FolderDate?': type('string'),
    }),
  )
  .output(type(ExpenseProofSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdInsurance = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/insurance',
    description: 'Returns folder with Id and insurance data',
    successDescription: 'An insurance folder',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(InsuranceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesSpaceIdFoldersIdInsurance = os
  .route({
    method: 'DELETE',
    path: '/spaces/{spaceId}/folders/{id}/insurance',
    description:
      'Delete a Folder (except Name, Class, ModificationDate and ArchivalDate) and Insurance data',
    successStatus: 204,
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdFoldersIdInsurance = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/folders/{id}/insurance',
    description:
      'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Insurance data',
    successStatus: 204,
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdInvoices = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/invoices',
    description:
      'Returns invoices of the folder (customer, provider, accountingyear or root folders customers or providers)',
    successDescription:
      'A list of invoices of the folder  (if the folder is the root folder (Customers of Providers) the FolderId, the Designation and the Contracting  of the contract are also returned)',
  })
  .input(
    type({
      id: type('string'),
      spaceId: type('string'),
      'Title?': type('string'),
      'Date?': type('string'),
      'Number?': type('string'),
      'InclVAT?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'BeforeVAT?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'DueDate?': type('string'),
      'PaymentDate?': type('string'),
      'InvoiceDate?': type('string'),
      'FolderDate?': type('string'),
      'AccountedOn?': type('string'),
      'WithExtend?': type('string'),
      'Extend?': type('string'),
      'Range?': type('string'),
      'SortOrder?': type("'asc' | 'desc'"),
      'SortName?': type(
        "'DueDate' | 'PaymentDate' | 'InvoiceDate' | 'InclVAT' | 'Contracting' | 'Title'",
      ),
    }),
  )
  .output(type(InvoiceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdFoldersIdInvoices = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/folders/{id}/invoices',
    description: 'Add a invoice in a folder of a customer or a provider',
    successStatus: 201,
    successDescription: 'Id of invoice created',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(type({ 'Id?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdLegalEntity = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/legal-entity',
    description: 'Returns legal entity of a follow up folder',
    successDescription: 'legal entity of the folder',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(type({ 'Class?': "'CompanyEntity' | 'Person'", 'Id?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdLoan = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/loan',
    description: 'Returns folder with Id and loan data',
    successDescription: 'A loan folder',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(LoanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesSpaceIdFoldersIdLoan = os
  .route({
    method: 'DELETE',
    path: '/spaces/{spaceId}/folders/{id}/loan',
    description:
      'Delete a Folder (except Name, Class, ModificationDate and ArchivalDate) and Loan data',
    successStatus: 204,
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdFoldersIdLoan = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/folders/{id}/loan',
    description:
      'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Loan data',
    successStatus: 204,
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdMessages = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/messages',
    description: 'Returns messages of the folder',
    successDescription: 'A list of messages',
  })
  .input(
    type({
      spaceId: type('string'),
      id: type('string'),
      'Text?': type('string'),
      'Range?': type('string'),
      'MessageDate?': type('string'),
    }),
  )
  .output(type(MessageSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdFoldersIdMessages = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/folders/{id}/messages',
    description: 'Write a message in the journal of a folder',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdMessagesMessageId = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/messages/{messageId}',
    description: 'Returns message with Id',
    successDescription: 'A message',
  })
  .input(type({ id: type('string'), spaceId: type('string'), messageId: type('string') }))
  .output(
    type(type(MessageSchema).and(type({ 'Id?': 'string' }))).and(
      type({ 'ModificationDate?': 'string' }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdFoldersIdMessagesMessageId = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/folders/{id}/messages/{messageId}',
    description: 'Modify a Message',
    successStatus: 204,
  })
  .input(type({ id: type('string'), spaceId: type('string'), messageId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdNominativeSocialDeclarations = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/nominative-social-declarations',
    description: 'Returns nominative social declarations of the folder social',
    successDescription: 'A list of nominative social declarations of the folder social',
  })
  .input(
    type({
      id: type('string'),
      spaceId: type('string'),
      'Date?': type('string'),
      'Range?': type('string'),
    }),
  )
  .output(type(type(PayrollSchema).and(type({ 'PayrollId?': 'string' }))).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdOtherTaxes = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/other-taxes',
    description: 'Returns other taxes declarations',
    successDescription: 'A list of other taxes declarations',
  })
  .input(
    type({
      id: type('string'),
      spaceId: type('string'),
      'Date?': type('string'),
      'Range?': type('string'),
    }),
  )
  .output(type(OtherTaxSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdFoldersIdOtherTaxes = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/folders/{id}/other-taxes',
    description: 'Add a tax declaration',
    successStatus: 201,
    successDescription: 'Id of document created',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(type({ 'Id?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdPasswords = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/passwords',
    description: 'Returns identifiers/passwords of the folder',
    successDescription: 'A list of passwords',
  })
  .input(type({ spaceId: type('string'), id: type('string') }))
  .output(type(type(PasswordSchema).and(type({ 'Id?': 'string' }))).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdFoldersIdPasswords = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/folders/{id}/passwords',
    description: 'Write a identifier/password in aa folder',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdPasswordsPasswordId = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/passwords/{passwordId}',
    description: 'Returns password with Id',
    successDescription: 'A password',
  })
  .input(type({ id: type('string'), spaceId: type('string'), passwordId: type('string') }))
  .output(type(PasswordSchema).and(type({ 'Id?': 'string' })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesSpaceIdFoldersIdPasswordsPasswordId = os
  .route({
    method: 'DELETE',
    path: '/spaces/{spaceId}/folders/{id}/passwords/{passwordId}',
    description: 'delete a password',
    successStatus: 204,
  })
  .input(type({ id: type('string'), spaceId: type('string'), passwordId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdFoldersIdPasswordsPasswordId = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/folders/{id}/passwords/{passwordId}',
    description: 'Modify a Password',
    successStatus: 204,
  })
  .input(type({ id: type('string'), spaceId: type('string'), passwordId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdPayrolls = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/payrolls',
    description: 'Returns payrolls of the folder social',
    successDescription: 'A list of payrolls of the folder social',
  })
  .input(
    type({
      id: type('string'),
      spaceId: type('string'),
      'Date?': type('string'),
      'Begin?': type('string'),
      'End?': type('string'),
      'Range?': type('string'),
    }),
  )
  .output(type(PayrollSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdFoldersIdPayrolls = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/folders/{id}/payrolls',
    description: 'Add a payroll in a folder social',
    successStatus: 201,
    successDescription: 'Id of document created',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(type({ 'Id?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdFoldersIdPayrollsPayrollIdNominativeSocialDeclaration = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/folders/{id}/payrolls/{payrollId}/nominative-social-declaration',
    description: 'Add a nominative social declaration in a folder social',
    successStatus: 201,
    successDescription: 'Id of document created',
  })
  .input(type({ id: type('string'), spaceId: type('string'), payrollId: type('string') }))
  .output(type({ 'Id?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesSpaceIdFoldersIdPayrollsPayrollIdNominativeSocialDeclaration = os
  .route({
    method: 'DELETE',
    path: '/spaces/{spaceId}/folders/{id}/payrolls/{payrollId}/nominative-social-declaration',
    description: 'delete a nominative social declaration in a folder social',
    successStatus: 204,
  })
  .input(type({ id: type('string'), spaceId: type('string'), payrollId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdPayslips = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/payslips',
    description: 'Returns payslips of the folder employee',
    successDescription: 'A list of payslips of the folder employee',
  })
  .input(
    type({
      id: type('string'),
      spaceId: type('string'),
      'Date?': type('string'),
      'Range?': type('string'),
    }),
  )
  .output(type(PaySlipSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdFoldersIdPayslips = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/folders/{id}/payslips',
    description: 'Add a payslip in a folder employee',
    successStatus: 201,
    successDescription: 'Id of document created',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(type({ 'Id?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesSpaceIdFoldersIdPortfolioPortfolioId = os
  .route({
    method: 'DELETE',
    path: '/spaces/{spaceId}/folders/{id}/portfolio/{portfolioId}',
    description: 'delete a secondary portfolio of a customer contract',
    successStatus: 204,
  })
  .input(type({ id: type('string'), spaceId: type('string'), portfolioId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesSpaceIdFoldersIdProfessionalVehicle = os
  .route({
    method: 'DELETE',
    path: '/spaces/{spaceId}/folders/{id}/professional-vehicle',
    description: 'delete a Professional Vehicle',
    successStatus: 204,
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdFoldersIdProfessionalVehicle = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/folders/{id}/professional-vehicle',
    description:
      'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Professional Vehicle data',
    successStatus: 204,
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdProvider = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/provider',
    description: 'Returns folder with Id and provider data',
    successDescription: 'A provider folder',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(ProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesSpaceIdFoldersIdProvider = os
  .route({
    method: 'DELETE',
    path: '/spaces/{spaceId}/folders/{id}/provider',
    description: 'delete a provider',
    successStatus: 204,
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdFoldersIdProvider = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/folders/{id}/provider',
    description:
      'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Provider data',
    successStatus: 204,
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdRequiredDocuments = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/required-documents',
    description: 'list of the required documents for a person',
    successDescription: 'A list of required documents',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(
    type(
      type({
        'Comment?': 'string',
        'Date?': 'string',
        'DocIds?': 'string[]',
        'Id?': 'string',
        'Name?': 'string',
        'Status?': "'waiting' | 'validated' | 'ended'",
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentid = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/folders/{id}/required-documents/{requireddocumentid}',
    description: 'Add a required document to a line',
    successStatus: 201,
    successDescription: 'Id of document created',
  })
  .input(type({ id: type('string'), spaceId: type('string'), requireddocumentid: type('string') }))
  .output(type({ 'Id?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentid = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/folders/{id}/required-documents/{requireddocumentid}',
    description: 'Modify the status of a requireddocument',
    successStatus: 204,
  })
  .input(type({ id: type('string'), spaceId: type('string'), requireddocumentid: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentidDocumentsDocumentId = os
  .route({
    method: 'DELETE',
    path: '/spaces/{spaceId}/folders/{id}/required-documents/{requireddocumentid}/documents/{documentId}',
    description: 'delete a document from a required document',
    successStatus: 204,
  })
  .input(
    type({
      id: type('string'),
      spaceId: type('string'),
      requireddocumentid: type('string'),
      documentId: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdSections = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/sections',
    description: 'Returns sections of the folder',
    successDescription: 'A list of sections of the folder',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(type(type(SectionSchema).and(type({ 'Type?': 'string' }))).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdSocialContracts = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/social-contracts',
    description: 'Returns social contracts of the folder employee',
    successDescription: 'A list of social contracts of the folder employee',
  })
  .input(
    type({
      id: type('string'),
      spaceId: type('string'),
      'Date?': type('string'),
      'Range?': type('string'),
    }),
  )
  .output(type(SocialContractSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdFoldersIdSocialContracts = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/folders/{id}/social-contracts',
    description: 'Add a social contract in a folder employee',
    successStatus: 201,
    successDescription: 'Id of document created',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(type({ 'Id?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdSocialDeclarations = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/social-declarations',
    description: 'Returns social declarations',
    successDescription: 'A list of social declarations',
  })
  .input(
    type({
      id: type('string'),
      spaceId: type('string'),
      'Date?': type('string'),
      'Range?': type('string'),
    }),
  )
  .output(type(SocialDeclarationSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdFoldersIdSocialDeclarations = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/folders/{id}/social-declarations',
    description: 'Add a social declaration',
    successStatus: 201,
    successDescription: 'Id of document created',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(type({ 'Id?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdSocialRegimes = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/social-regimes',
    description: 'Returns folder with Id and social regime data',
    successDescription: 'A social regime folder',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(SocialRegimeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesSpaceIdFoldersIdSocialRegimes = os
  .route({
    method: 'DELETE',
    path: '/spaces/{spaceId}/folders/{id}/social-regimes',
    description: 'delete a social regime',
    successStatus: 204,
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdFoldersIdSocialRegimes = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/folders/{id}/social-regimes',
    description:
      'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Social Regime data',
    successStatus: 204,
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdSumInvoices = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/sum-invoices',
    description:
      'Returns sum of invoices of the folder (customer, provider, accountingyear or root folders customers or providers)',
    successDescription: 'Sum of the invoices of the folder',
  })
  .input(
    type({
      id: type('string'),
      spaceId: type('string'),
      'Number?': type('string'),
      'InclVat?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'BeforeVAT?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'DueDate?': type('string'),
      'PaymentDate?': type('string'),
      'InvoiceDate?': type('string'),
    }),
  )
  .output(type({ 'BeforeVAT?': 'number', 'InclVAT?': 'number', 'VAT?': 'number' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesSpaceIdFoldersIdTaxContract = os
  .route({
    method: 'DELETE',
    path: '/spaces/{spaceId}/folders/{id}/tax-contract',
    description:
      'Delete a Folder (except Name, Class, ModificationDate and ArchivalDate) and tax contract data',
    successStatus: 204,
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdFoldersIdTaxContract = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/folders/{id}/tax-contract',
    description:
      'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Tax Contract data',
    successStatus: 204,
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdVatDeclarations = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/vat-declarations',
    description: 'Returns vat declarations',
    successDescription: 'A list of VAT declarations',
  })
  .input(
    type({
      id: type('string'),
      spaceId: type('string'),
      'Date?': type('string'),
      'Range?': type('string'),
    }),
  )
  .output(type(VATDeclarationSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdFoldersIdVatDeclarations = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/folders/{id}/vat-declarations',
    description: 'Add a vat declaration',
    successStatus: 201,
    successDescription: 'Id of document created',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(type({ 'Id?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdDocumentClass = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/{documentClass}',
    description: 'Returns document of documentClass (without specific data) of the folder',
    successDescription: 'A list of documents of the folder',
  })
  .input(type({ id: type('string'), spaceId: type('string'), documentClass: type('string') }))
  .output(type(DocumentSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdFoldersIdDocumentClass = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/folders/{id}/{documentClass}',
    description: 'Add a document in a folder',
    successStatus: 201,
    successDescription: 'Id of document created',
  })
  .input(type({ id: type('string'), spaceId: type('string'), documentClass: type('string') }))
  .output(type({ 'Id?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesSpaceIdFoldersIdDocumentClass = os
  .route({
    method: 'DELETE',
    path: '/spaces/{spaceId}/folders/{id}/{documentClass}',
    description: 'delete a class document',
    successStatus: 204,
  })
  .input(type({ spaceId: type('string'), id: type('string'), documentClass: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdLegalEntitiesIdBanks = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/legal-entities/{id}/banks',
    description: 'Returns list of bank folders for a legal-entity',
    successDescription: 'A list of bank folders',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(type(BankSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdLegalEntitiesIdBanks = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/legal-entities/{id}/banks',
    description: 'Add a folder for a bank',
    successStatus: 201,
    successDescription: 'Id of folder created',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(type({ 'Id?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdLegalEntitiesIdBanksAll = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/legal-entities/{id}/banks/all',
    description: 'Returns folder of the banks even archived',
    successDescription: 'A list of bank folders',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(type(BankSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdLegalEntitiesIdContracts = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/legal-entities/{id}/contracts',
    description: 'Returns all contract folders of the legal entity',
    successDescription: 'A list of contracts folders',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(type(ContractSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdLegalEntitiesIdContractualRelationships = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/legal-entities/{id}/contractual-relationships',
    description: 'Returns folder of the others contract with legal entity',
    successDescription: 'A list of other contract folders',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(type(ContractualRelationshipSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdLegalEntitiesIdContractualRelationshipsAll = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/legal-entities/{id}/contractual-relationships/all',
    description: 'Returns folder of the others contract with legal entity (even archived)',
    successDescription: 'A list of other contract folders',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(type(ContractualRelationshipSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdLegalEntitiesIdCustomers = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/legal-entities/{id}/customers',
    description: 'Returns folder of the customer',
    successDescription: 'A list of customer folders',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(type(CustomerSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdLegalEntitiesIdCustomers = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/legal-entities/{id}/customers',
    description: 'Add a folder for a customer',
    successStatus: 201,
    successDescription: 'Id of folder created',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(type({ 'Id?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdLegalEntitiesIdCustomersAll = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/legal-entities/{id}/customers/all',
    description: 'Returns folder of the customers (even archived)',
    successDescription: 'A list of customer folders',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(type(CustomerSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdLegalEntitiesIdInsurances = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/legal-entities/{id}/insurances',
    description: 'Returns list of insurance folders for a legal-entity',
    successDescription: 'A list of insurance folders',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(type(InsuranceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdLegalEntitiesIdInsurances = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/legal-entities/{id}/insurances',
    description: 'Add a folder for a insurance',
    successStatus: 201,
    successDescription: 'Id of folder created',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(type({ 'Id?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdLegalEntitiesIdInsurancesAll = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/legal-entities/{id}/insurances/all',
    description: 'Returns folder of the insurances even archived',
    successDescription: 'A list of insurance folders',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(type(InsuranceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdLegalEntitiesIdLoans = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/legal-entities/{id}/loans',
    description: 'Returns folder of the loan',
    successDescription: 'A list of loan folders',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(type(LoanSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdLegalEntitiesIdLoans = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/legal-entities/{id}/loans',
    description: 'Add a folder for a loan',
    successStatus: 201,
    successDescription: 'Id of folder created',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(type({ 'Id?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdLegalEntitiesIdLoansAll = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/legal-entities/{id}/loans/all',
    description: 'Returns folder of the loans even archived',
    successDescription: 'A list of loan folders',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(type(LoanSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdLegalEntitiesIdProviders = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/legal-entities/{id}/providers',
    description: 'Returns list of providers folders for a legal-entity',
    successDescription: 'A list of provider folders',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(type(ProviderSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdLegalEntitiesIdProviders = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/legal-entities/{id}/providers',
    description: 'Add a folder for a provider',
    successStatus: 201,
    successDescription: 'Id of folder created',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(type({ 'Id?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdLegalEntitiesIdProvidersAll = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/legal-entities/{id}/providers/all',
    description: 'Returns folder of the providers even archived',
    successDescription: 'A list of provider folders',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(type(ProviderSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdLegalEntitiesIdSocialRegimes = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/legal-entities/{id}/social-regimes',
    description: 'Returns list of social regimes folders for a legal-entity',
    successDescription: 'A list of social regime folders',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(type(SocialRegimeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdLegalEntitiesIdSocialRegimes = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/legal-entities/{id}/social-regimes',
    description: 'Add a folder for a social regime',
    successStatus: 201,
    successDescription: 'Id of folder created',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(type({ 'Id?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdLegalEntitiesIdSocialRegimesAll = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/legal-entities/{id}/social-regimes/all',
    description: 'Returns folder of the social regimes even archived',
    successDescription: 'A list of social regime folders',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(type(SocialRegimeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdLoans = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/loans',
    description: 'Returns list of all loan folders of the space',
    successDescription: 'A list of loan folders',
  })
  .input(type({ spaceId: type('string') }))
  .output(type(LoanSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdLoansAll = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/loans/all',
    description: 'Returns list of all loan folders even archived of the space',
    successDescription: 'A list of loan folders',
  })
  .input(type({ spaceId: type('string') }))
  .output(type(LoanSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdPersonsIdCallForDocument = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/persons/{id}/call-for-document',
    description: 'invite a person to collect documents',
    successStatus: 201,
    successDescription: 'Id of the folder of the person invited',
  })
  .input(
    type({
      id: type('string'),
      spaceId: type('string'),
      'Categories?': type('string[]'),
      'ClientManagement?': type("'no' | 'manager' | 'adn'"),
      'Comment?': type('string'),
      'Contact?': type('string'),
      'IsAdmin?': type('boolean'),
      'Message?': type('string'),
      'Player?': type("'guest' | 'owner' | 'manager' | 'assistant' | 'collaborator'"),
      'PlayerEnd?': type('string'),
      'Signature?': type('string'),
      'Subject?': type('string'),
    }),
  )
  .output(type({ 'Id?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdPersonsIdCallForDocument = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/persons/{id}/call-for-document',
    description: 'modify the invitation of a person to collect documents',
    successStatus: 204,
  })
  .input(
    type({
      id: type('string'),
      spaceId: type('string'),
      'Categories?': type('string[]'),
      'ClientManagement?': type("'no' | 'manager' | 'adn'"),
      'IsAdmin?': type('boolean'),
      'Player?': type("'guest' | 'owner' | 'manager' | 'assistant' | 'collaborator'"),
      'PlayerEnd?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdPersonsIdEmployees = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/persons/{id}/employees',
    description: 'Returns folder of the employee',
    successDescription: 'A list of employees folders',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(type(EmployeeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdPersonsIdEmployees = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/persons/{id}/employees',
    description: 'Add a folder for a employee',
    successStatus: 201,
    successDescription: 'Id of folder created',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(type({ 'Id?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdPersonsIdEmployeesAll = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/persons/{id}/employees/all',
    description: 'Returns folder of all employees (even archived)',
    successDescription: 'A list of employees folders',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(type(EmployeeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdPersonsIdExchange = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/persons/{id}/exchange',
    description: 'Returns folder exchange of the person',
    successDescription: 'A folder',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(
    type(type(FolderSchema).and(type({ 'Id?': 'string' }))).and(
      type({ 'ModificationDate?': 'string' }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdPersonsIdFollowUps = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/persons/{id}/follow-ups',
    description: 'Returns folder of the person',
    successDescription: 'the folder of a person',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .output(FollowUpSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdPersonsIdGuestInSpace = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/persons/{id}/guest-in-space',
    description: 'invite a person in a space',
    successStatus: 204,
  })
  .input(
    type({
      id: type('string'),
      spaceId: type('string'),
      'ClientManagement?': type("'no' | 'manager' | 'adn'"),
      'Comment?': type('string'),
      'Contact?': type('string'),
      'Folders?': type(type({ 'Id?': 'string', 'Right?': "'read' | 'write'" })).array(),
      'GroupIds?': type('string[]'),
      'IsAdmin?': type('boolean'),
      'MemberId?': type('string'),
      'Message?': type('string'),
      'Player?': type("'guest' | 'owner' | 'manager' | 'assistant' | 'collaborator'"),
      'PlayerEnd?': type('string'),
      'Signature?': type('string'),
      'Subject?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesSpaceIdPersonsIdGuestInSpace = os
  .route({
    method: 'DELETE',
    path: '/spaces/{spaceId}/persons/{id}/guest-in-space',
    description: 'delete the invitation of a person in a space',
    successStatus: 204,
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdPersonsIdGuestInSpace = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/persons/{id}/guest-in-space',
    description: 'invite a person in a space',
    successStatus: 204,
  })
  .input(
    type({
      id: type('string'),
      spaceId: type('string'),
      'ClientManagement?': type("'no' | 'manager' | 'adn'"),
      'Folders?': type(type({ 'Id?': 'string', 'Right?': "'read' | 'write'" })).array(),
      'GroupIds?': type('string[]'),
      'IsAdmin?': type('boolean'),
      'Player?': type("'guest' | 'owner' | 'manager' | 'assistant' | 'collaborator'"),
      'PlayerEnd?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdPersonsIdInvitation = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/persons/{id}/invitation',
    description: 'Returns invitation of a person',
    successDescription: 'Automatically created',
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdPersonsIdInvitation = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/persons/{id}/invitation',
    description: 'create an invitation in a space for a person',
    successStatus: 201,
    successDescription: 'Id of invitation created',
  })
  .input(
    type({
      id: type('string'),
      spaceId: type('string'),
      'ClientManagement?': type("'no' | 'manager' | 'adn'"),
      'EmployeeAccess?': type('boolean'),
      'Folders?': type(type({ 'Id?': 'string', 'Right?': "'read' | 'write'" })).array(),
      'GroupIds?': type('string[]'),
      'IsAdmin?': type('boolean'),
      'Player?': type("'guest' | 'owner' | 'manager' | 'assistant' | 'collaborator'"),
      'PlayerEnd?': type('string'),
    }),
  )
  .output(type({ 'Id?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesSpaceIdPersonsIdInvitation = os
  .route({
    method: 'DELETE',
    path: '/spaces/{spaceId}/persons/{id}/invitation',
    description: 'delete the invitation of a person in a space',
    successStatus: 204,
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdPersonsIdInvitation = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/persons/{id}/invitation',
    description: 'modify an invitation',
    successStatus: 204,
  })
  .input(
    type({
      id: type('string'),
      spaceId: type('string'),
      'ClientManagement?': type("'no' | 'manager' | 'adn'"),
      'EmployeeAccess?': type('boolean'),
      'Folders?': type(type({ 'Id?': 'string', 'Right?': "'read' | 'write'" })).array(),
      'GroupIds?': type('string[]'),
      'IsAdmin?': type('boolean'),
      'Player?': type("'guest' | 'owner' | 'manager' | 'assistant' | 'collaborator'"),
      'PlayerEnd?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdPersonsIdInvitationInvitationIdSend = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/persons/{id}/invitation/{invitationId}/send',
    description: 'send the invitation of a person in a space',
    successStatus: 201,
    successDescription: 'Id of document created',
  })
  .input(
    type({
      id: type('string'),
      invitationId: type('string'),
      spaceId: type('string'),
      'Contact?': type('string'),
      'Message?': type('string'),
      'Signature?': type('string'),
      'Subject?': type('string'),
    }),
  )
  .output(type({ 'Id?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdPersonsMemberIdFoldersId = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/persons/{memberId}/folders/{id}',
    description: 'Returns folderId with the access of the person',
    successDescription: 'An access to a folder',
  })
  .input(type({ id: type('string'), spaceId: type('string'), memberId: type('string') }))
  .output(type(AccessSchema).and(FolderSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdPersonsMemberIdFoldersId = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/persons/{memberId}/folders/{id}',
    description: 'Modify an access',
    successStatus: 204,
  })
  .input(type({ id: type('string'), spaceId: type('string'), memberId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdProviders = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/providers',
    description: 'Returns folder with Id and provider data',
    successDescription: 'A list of provider folders',
  })
  .input(type({ spaceId: type('string'), 'WithContractingPartner?': type('string') }))
  .output(type(ProviderSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdProvidersAll = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/providers/all',
    description: 'Returns folder with Id and provider data (even archived)',
    successDescription: 'A list of provider folders',
  })
  .input(type({ spaceId: type('string'), 'WithContractingPartner?': type('string') }))
  .output(type(ProviderSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdSearch = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/search',
    description: 'Research text inside documents, folders or messages',
    successDescription: 'result object of search',
  })
  .input(
    type({
      spaceId: type('string'),
      'Query?': type('string'),
      'Range?': type('string'),
      'QueryContext?': type({
        'Class?': "'Folder' | 'Document' | 'Message'",
        'Filters?': type({
          'DocumentClass?': 'string',
          'ExcludedFolders?': type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
          'IncludedFolders?': type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        }),
      }),
    }),
  )
  .output(
    type({
      'Count?': type(
        type({ 'Class?': "'Document' | 'Message' | 'Folder'", 'Count?': 'number.integer' }),
      ).array(),
      'Results?': type(
        type({
          'Class?': "'Document' | 'Message' | 'Folder'",
          'Extract?': type({ 'Text?': 'string', 'Where?': 'string' }),
          'Id?': 'string',
          'Label?': 'string',
          'Location?': 'string[]',
          'Score?': 'number',
          'Specific?': type({ 'Extension?': 'string' }),
        }),
      ).array(),
      'TotalCount?': 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdSocialRegimes = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/social-regimes',
    description: 'Returns folder with Id and social regime data',
    successDescription: 'A list of social regime folders',
  })
  .input(type({ spaceId: type('string'), 'WithContractingPartner?': type('string') }))
  .output(type(SocialRegimeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdSocialRegimesAll = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/social-regimes/all',
    description: 'Returns folder with Id and social regime data (even archived)',
    successDescription: 'A list of social regime folders',
  })
  .input(type({ spaceId: type('string'), 'WithContractingPartner?': type('string') }))
  .output(type(SocialRegimeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdSpacesInvoicings = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/spaces-invoicings',
    description: 'Returns CSV Invoicings of the spaces for the account of the spaceId',
    successDescription: 'A list of csv invoicings',
  })
  .input(type({ spaceId: type('string'), 'Date?': type('string') }))
  .output(type(SpacesInvoicingSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
