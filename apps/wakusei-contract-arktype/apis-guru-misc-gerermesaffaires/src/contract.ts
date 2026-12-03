import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AccessSchema,
  AccountingSchema,
  AccountingYearSchema,
  BankSchema,
  BankStatementSchema,
  BusinessGroupSchema,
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
  SessionSchema,
  SocialContractSchema,
  SocialDeclarationSchema,
  SocialRegimeSchema,
  SpaceSchema,
  SpacesInvoicingSchema,
  TaxContractSchema,
  TriggerSchema,
  VATDeclarationSchema,
} from './components'

export const contract = {
  getBoxMenus: oc
    .route({
      method: 'GET',
      path: '/box/menus',
      description: 'Returns predefined folders and workbooks of the Box for all the spaces',
      successDescription: 'menus tree of the hub/box',
    })
    .output(
      type({
        'Menus?': type(type({ 'Class?': 'string', 'Id?': 'string', 'Name?': 'string' })).array(),
        'SpaceId?': 'string',
        'SpaceName?': 'string',
      }),
    ),
  getBusinessGroups: oc
    .route({
      method: 'GET',
      path: '/business-groups',
      description: 'Returns a list of groups custom ordered by name',
      successDescription: 'A list of groups',
    })
    .input(type({ 'Name?': type('string') }))
    .output(type(BusinessGroupSchema).array()),
  postBusinessGroups: oc
    .route({
      method: 'POST',
      path: '/business-groups',
      description: 'Adds a group (only for managers and ADN collaborators)',
      successStatus: 201,
      successDescription: 'Id of group created',
    })
    .input(type({ 'Name?': 'string' }))
    .output(type({ 'Id?': 'string' })),
  patchBusinessGroups: oc
    .route({
      method: 'PATCH',
      path: '/business-groups',
      description: 'Modifies an object',
      successStatus: 204,
    })
    .input(type({ 'Name?': 'string' })),
  getBusinessGroupsAll: oc
    .route({
      method: 'GET',
      path: '/business-groups/all',
      description: 'Returns list of groups custom for managers',
      successDescription: 'A list of groups',
    })
    .input(type({ 'Name?': type('string') }))
    .output(type(BusinessGroupSchema).array()),
  getBusinessGroupsId: oc
    .route({
      method: 'GET',
      path: '/business-groups/{id}',
      description: 'Returns a group',
      successDescription: 'A group',
    })
    .input(type({ id: type('string') }))
    .output(
      type(type(BusinessGroupSchema).and(type({ 'Id?': 'string' }))).and(
        type({ 'ModificationDate?': 'string' }),
      ),
    ),
  getBusinessGroupsIdSpaces: oc
    .route({
      method: 'GET',
      path: '/business-groups/{id}/spaces',
      description: 'Returns spaces of the business group with id',
      successDescription: 'A list of Spaces',
    })
    .input(
      type({
        id: type('string'),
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
    ),
  deleteBusinessGroupsIdSpacesSpaceId: oc
    .route({
      method: 'DELETE',
      path: '/business-groups/{id}/spaces/{spaceId}',
      description: 'Remove a customer space from partner',
      successStatus: 204,
    })
    .input(type({ id: type('string'), spaceId: type('string') })),
  postBusinessGroupsIdSpacesSpaceIdLegalEntitiesPersonIdCustomersFolderIdGuestInSpace: oc
    .route({
      method: 'POST',
      path: '/business-groups/{id}/spaces/{spaceId}/legal-entities/{personId}/customers/{folderId}/guest-in-space',
      description: 'send an invitation to manager the private space of personId',
      successStatus: 201,
      successDescription: 'Id of space created',
    })
    .input(
      type({
        id: type('string'),
        spaceId: type('string'),
        personId: type('string'),
        folderId: type('string'),
      }),
    )
    .output(type({ 'Id?': 'string' })),
  postBusinessGroupsIdSpacesSpaceIdLegalEntitiesPersonIdCustomersFolderIdSpaces: oc
    .route({
      method: 'POST',
      path: '/business-groups/{id}/spaces/{spaceId}/legal-entities/{personId}/customers/{folderId}/spaces',
      description: 'Add a Space in a group',
      successStatus: 201,
      successDescription: 'Id of space created',
    })
    .input(
      type({
        id: type('string'),
        spaceId: type('string'),
        personId: type('string'),
        folderId: type('string'),
      }),
    )
    .output(type({ 'Id?': 'string' })),
  getHubBusinessGroupsIdMenus: oc
    .route({
      method: 'GET',
      path: '/hub/business-groups/{Id}/menus',
      description:
        'Returns predefined folders and workbooks of the Hub for all the spaces of the business group',
      successDescription: 'menus tree of the hub/box',
    })
    .input(type({ Id: type('string') }))
    .output(
      type({
        'Menus?': type(type({ 'Class?': 'string', 'Id?': 'string', 'Name?': 'string' })).array(),
        'SpaceId?': 'string',
        'SpaceName?': 'string',
      }),
    ),
  postHubDocuments: oc
    .route({
      method: 'POST',
      path: '/hub/documents',
      description:
        'Add a document (this document is analyzed to be saved in the correct folder and correct space)',
      successStatus: 201,
      successDescription: 'Id of documents created',
    })
    .input(
      type({
        'Accounting?': type({
          'AccountedOn?': 'string',
          'Workbook?':
            "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
          'YearMonth?': 'string',
        }),
        'AddContractAllowed?': 'boolean',
        'Author?': 'string',
        'Comment?': 'string',
        'Date?': 'string',
        File: type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
        Title: 'string',
      }),
    )
    .output(type({ 'Id?': 'string' })),
  getHubMenus: oc
    .route({
      method: 'GET',
      path: '/hub/menus',
      description: 'Returns predefined folders and workbooks of the Hub for all the spaces',
      successDescription: 'menus tree of the hub/box',
    })
    .output(
      type({
        'Menus?': type(type({ 'Class?': 'string', 'Id?': 'string', 'Name?': 'string' })).array(),
        'SpaceId?': 'string',
        'SpaceName?': 'string',
      }),
    ),
  getHubMenusAll: oc
    .route({
      method: 'GET',
      path: '/hub/menus/all',
      description:
        'Returns predefined folders and workbooks of the Hub for all the spaces and customer spaces',
      successDescription: 'menus tree of the hub',
    })
    .output(
      type({
        'BusinessGroup?': type({ 'Id?': 'string', 'Name?': 'string' }),
        'Menus?': type(type({ 'Class?': 'string', 'Id?': 'string', 'Name?': 'string' })).array(),
        'SpaceId?': 'string',
        'SpaceName?': 'string',
      }),
    ),
  postHubPayslips: oc
    .route({
      method: 'POST',
      path: '/hub/payslips',
      description:
        'Add a payslip (this document is analyzed to be saved in the correct folder and correct space)',
      successStatus: 201,
      successDescription: 'Id of documents created',
    })
    .input(
      type({
        'Accounting?': type({
          'AccountedOn?': 'string',
          'Workbook?':
            "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
          'YearMonth?': 'string',
        }),
        'AddContractAllowed?': 'boolean',
        'Author?': 'string',
        'Comment?': 'string',
        'Date?': 'string',
        File: type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
        Title: 'string',
      }),
    )
    .output(type({ 'Id?': 'string' })),
  postHubSpacesSpaceIdDocuments: oc
    .route({
      method: 'POST',
      path: '/hub/spaces/{spaceId}/documents',
      description:
        'Add a document in a space (this document is analyzed to be saved in the correct folder)',
      successStatus: 201,
      successDescription: 'Id of documents created',
    })
    .input(
      type({
        spaceId: type('string'),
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
        File: type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
        Title: type('string'),
      }),
    )
    .output(type({ 'Id?': 'string' })),
  getHubSpacesSpaceIdMenus: oc
    .route({
      method: 'GET',
      path: '/hub/spaces/{spaceId}/menus',
      description: 'Returns predefined folders and workbooks of the Hub for the space',
      successDescription: 'menus of the hub',
    })
    .input(type({ spaceId: type('string') }))
    .output(
      type({
        'Folders?': type(type({ 'Id?': 'string', 'Name?': 'string' })).array(),
        'Workbooks?': 'string[]',
      }),
    ),
  postHubSpacesSpaceIdPayslips: oc
    .route({
      method: 'POST',
      path: '/hub/spaces/{spaceId}/payslips',
      description:
        'Add a payslip in a space (this document is analyzed to be saved in the correct folder)',
      successStatus: 201,
      successDescription: 'Id of documents created',
    })
    .input(
      type({
        spaceId: type('string'),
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
        File: type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
        Title: type('string'),
      }),
    )
    .output(type({ 'Id?': 'string' })),
  getMenus: oc
    .route({
      method: 'GET',
      path: '/menus',
      description: 'Returns predefined entries',
      successDescription: 'menu tree of the hub/box',
    })
    .output(
      type({
        'Label?': 'string',
        'MenuId?': 'string',
        'Pictogram?': 'string',
        'SubMenus?': type(
          type({ 'Label?': 'string', 'MenuId?': 'string', 'Pictogram?': 'string' }),
        ).array(),
      }),
    ),
  postMenusMenuIdDocuments: oc
    .route({
      method: 'POST',
      path: '/menus/{menuId}/documents',
      description: 'add a document to the target menuId',
      successStatus: 201,
      successDescription: 'Report of upload',
    })
    .input(
      type({
        menuId: type('string'),
        'Author?': type('string'),
        'Comment?': type('string'),
        'Date?': type('string'),
        File: type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
        Title: type('string'),
      }),
    )
    .output(type({ 'Report?': type({}) })),
  getProfile: oc
    .route({
      method: 'GET',
      path: '/profile',
      description: 'Returns status of member',
      successDescription: 'the status of the member',
    })
    .input(type({ 'Contract?': type('string') }))
    .output(
      type({
        'Birth?': type({
          'City?': 'string',
          'Country?': 'string',
          'Date?': 'string',
          'ZipCode?': 'string',
        }),
        'BirthName?': 'string',
        'FirstName?': 'string',
        'Name?': 'string',
        'PrivateSpaceId?': 'string',
        'Sex?': "'male' | 'female'",
        'Status?': "'validated' | 'not validated'",
      }),
    ),
  postProfile: oc
    .route({
      method: 'POST',
      path: '/profile',
      description: 'create infos of profile',
      successStatus: 204,
    })
    .input(
      type({
        'Birth?': type({
          'City?': 'string',
          'Country?': 'string',
          'Date?': 'string',
          'ZipCode?': 'string',
        }),
        'BirthName?': 'string',
        'Email?': 'string',
        'FirstName?': 'string',
        'IDFile?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
        'Name?': 'string',
        'Sex?': "'male' | 'female'",
      }),
    ),
  patchProfile: oc
    .route({
      method: 'PATCH',
      path: '/profile',
      description: 'modify infos of profile',
      successStatus: 204,
    })
    .input(
      type({
        'Birth?': type({
          'City?': 'string',
          'Country?': 'string',
          'Date?': 'string',
          'ZipCode?': 'string',
        }),
        'BirthName?': 'string',
        'Email?': 'string',
        'FirstName?': 'string',
        'IDFile?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
        'Name?': 'string',
        'Sex?': "'male' | 'female'",
      }),
    ),
  patchProfileEmail: oc
    .route({
      method: 'PATCH',
      path: '/profile/email',
      description: 'modify email of profile',
      successStatus: 204,
    })
    .input(
      type(type({ 'Email?': 'string' })).or(
        type({ 'Email?': 'string', 'EmailCode?': 'string', 'SMSCode?': 'string' }),
      ),
    ),
  getProfileIdFile: oc
    .route({
      method: 'GET',
      path: '/profile/id-file',
      description: 'Returns status of member',
      successDescription: 'the status of the member',
    })
    .input(type({ 'Contract?': type('string') }))
    .output(
      type({
        'Birth?': type({
          'City?': 'string',
          'Country?': 'string',
          'Date?': 'string',
          'ZipCode?': 'string',
        }),
        'BirthName?': 'string',
        'FirstName?': 'string',
        'IDFile?': type({ 'Content64Encoded?': 'string' }),
        'Name?': 'string',
        'PrivateSpaceId?': 'string',
        'Sex?': "'male' | 'female'",
        'Status?': "'validated' | 'not validated'",
      }),
    ),
  patchProfileMobile: oc
    .route({
      method: 'PATCH',
      path: '/profile/mobile',
      description: 'modify mobile of profile',
      successStatus: 204,
    })
    .input(
      type(type({ 'Mobile?': 'string' })).or(
        type({ 'Mobile?': 'string', 'Password?': 'string', 'SMSCode?': 'string' }),
      ),
    ),
  getRegistration: oc
    .route({
      method: 'GET',
      path: '/registration',
      description:
        'Returns the method to get the validation code or the link to register after invitation',
      successDescription: 'the method to get the validation code or the registration link',
    })
    .input(type({ Code: type('string') }))
    .output(type(type({ 'Message?': 'string' })).or(type({ 'url?': 'string' }))),
  postRegistration: oc
    .route({
      method: 'POST',
      path: '/registration',
      description: 'complete the invitation',
      successStatus: 201,
      successDescription: 'Id of the private space and the contract folder',
    })
    .input(type({ 'Code?': 'string', 'Secret?': 'string' }))
    .output(type({ 'Private?': type({ 'FolderId?': 'string', 'SpaceId?': 'string' }) })),
  getSession: oc
    .route({
      method: 'GET',
      path: '/session',
      description: 'Returns member id of user logged',
      successDescription: 'A session',
    })
    .output(SessionSchema),
  getSpaces: oc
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
    ),
  postSpaces: oc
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
    .output(type({ 'Id?': 'string' })),
  getSpacesAll: oc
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
    ),
  getSpacesId: oc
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
    ),
  deleteSpacesId: oc
    .route({
      method: 'DELETE',
      path: '/spaces/{id}',
      description: 'Delete a Space (only space not delivered to customer)',
      successStatus: 204,
    })
    .input(type({ id: type('string') })),
  patchSpacesId: oc
    .route({
      method: 'PATCH',
      path: '/spaces/{id}',
      description: 'Modify a Space (except private)',
      successStatus: 204,
    })
    .input(type({ id: type('string') })),
  getSpacesIdAccountingYear: oc
    .route({
      method: 'GET',
      path: '/spaces/{id}/accounting-year',
      description: 'Returns list of accounting years for the space {id}',
      successDescription: 'A list of accounting years',
    })
    .input(type({ id: type('string'), 'End?': type('string'), 'EffectiveDate?': type('string') }))
    .output(type(type(AccountingYearSchema).and(type({ 'Id?': 'string' }))).array()),
  postSpacesIdAccountingYear: oc
    .route({
      method: 'POST',
      path: '/spaces/{id}/accounting-year',
      description: 'Create a accounting year for the space id',
      successStatus: 201,
      successDescription: 'Id of the accounting year created',
    })
    .input(type({ id: type('string') }))
    .output(type({ 'Id?': 'string' })),
  getSpacesIdCollectiveDecision: oc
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
    .output(type(type(CollectiveDecisionSchema).and(type({ 'Id?': 'string' }))).array()),
  postSpacesIdCollectiveDecision: oc
    .route({
      method: 'POST',
      path: '/spaces/{id}/collective-decision',
      description: 'Create a colletive decision for the space id',
      successStatus: 201,
      successDescription: 'Id of the collective decision created',
    })
    .input(type({ id: type('string') }))
    .output(type({ 'Id?': 'string' })),
  getSpacesIdCompanyEntities: oc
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
    .output(type(CompanyEntitySchema).array()),
  postSpacesIdCompanyEntities: oc
    .route({
      method: 'POST',
      path: '/spaces/{id}/company-entities',
      description: 'Add a Company Entity in a Space',
      successStatus: 201,
      successDescription: 'Id of company entity created',
    })
    .input(type({ id: type('string') }))
    .output(type({ 'Id?': 'string' })),
  getSpacesIdCompanyEntitiesAll: oc
    .route({
      method: 'GET',
      path: '/spaces/{id}/company-entities/all',
      description: 'Returns list of company entities even company entities archived',
      successDescription: 'A list of company entities',
    })
    .input(
      type({ id: type('string'), 'Name?': type('string'), 'RegistrationNumber?': type('string') }),
    )
    .output(type(CompanyEntitySchema).array()),
  getSpacesIdCompanyEntitiesCompanyId: oc
    .route({
      method: 'GET',
      path: '/spaces/{id}/company-entities/{companyId}',
      description: 'Returns a compay entity',
      successDescription: 'A company entity',
    })
    .input(type({ id: type('string'), companyId: type('string') }))
    .output(CompanyEntitySchema),
  patchSpacesIdCompanyEntitiesCompanyId: oc
    .route({
      method: 'PATCH',
      path: '/spaces/{id}/company-entities/{companyId}',
      description: 'Modify a company entity',
      successStatus: 204,
    })
    .input(type({ id: type('string'), companyId: type('string') })),
  getSpacesIdCompanyEntitiesPersonIdDetails: oc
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
    ),
  postSpacesIdCompanyEntitiesPersonIdDetails: oc
    .route({
      method: 'POST',
      path: '/spaces/{id}/company-entities/{personId}/details',
      description: 'Replace or Add a contact detail for a person',
      successStatus: 204,
    })
    .input(type({ id: type('string'), personId: type('string') })),
  deleteSpacesIdCompanyEntitiesPersonIdDetailsDesignation: oc
    .route({
      method: 'DELETE',
      path: '/spaces/{id}/company-entities/{personId}/details/{designation}',
      description: 'delete a contact detail for a company entity',
      successStatus: 204,
    })
    .input(type({ id: type('string'), personId: type('string'), designation: type('string') })),
  postSpacesIdDocumentsDownload: oc
    .route({
      method: 'POST',
      path: '/spaces/{id}/documents/download',
      description: 'create an archive with documents',
      successStatus: 201,
      successDescription: 'Zip file base64 encoded',
    })
    .input(type({ id: type('string') }))
    .output(type({ 'ZipFile?': 'string' })),
  getSpacesIdFoldersFolderIdPersonsMemberId: oc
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
    ),
  patchSpacesIdFoldersFolderIdPersonsMemberId: oc
    .route({
      method: 'PATCH',
      path: '/spaces/{id}/folders/{folderId}/persons/{memberId}',
      description: 'Add/Modify/Delete a person in a customer contract (except manager)',
      successStatus: 204,
    })
    .input(type({ id: type('string'), memberId: type('string'), folderId: type('string') })),
  patchSpacesIdFoldersFolderIdPersonsMemberIdActiveaccess: oc
    .route({
      method: 'PATCH',
      path: '/spaces/{id}/folders/{folderId}/persons/{memberId}/activeaccess',
      description: 'open an access',
      successStatus: 204,
    })
    .input(type({ id: type('string'), memberId: type('string'), folderId: type('string') })),
  patchSpacesIdFoldersFolderIdPersonsMemberIdUnactiveaccess: oc
    .route({
      method: 'PATCH',
      path: '/spaces/{id}/folders/{folderId}/persons/{memberId}/unactiveaccess',
      description: 'close an access',
      successStatus: 204,
    })
    .input(type({ id: type('string'), memberId: type('string'), folderId: type('string') })),
  postSpacesIdFoldersFolderIdPersonsPersonIdGuestInSpace: oc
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
    ),
  getSpacesIdGroups: oc
    .route({
      method: 'GET',
      path: '/spaces/{id}/groups',
      description: 'Returns list of groups',
      successDescription: 'A list of groups',
    })
    .input(type({ id: type('string'), 'Name?': type('string') }))
    .output(type(GroupSchema).array()),
  postSpacesIdGroups: oc
    .route({
      method: 'POST',
      path: '/spaces/{id}/groups',
      description: 'Add a group in a Space',
      successStatus: 201,
      successDescription: 'Id of company entity created',
    })
    .input(type({ id: type('string') }))
    .output(type({ 'Id?': 'string' })),
  getSpacesIdGroupsAll: oc
    .route({
      method: 'GET',
      path: '/spaces/{id}/groups/all',
      description: 'Returns list of groups even archived of the space',
      successDescription: 'A list of groups',
    })
    .input(type({ id: type('string'), 'Name?': type('string') }))
    .output(type(GroupSchema).array()),
  getSpacesIdGroupsGroupId: oc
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
    ),
  patchSpacesIdGroupsGroupId: oc
    .route({
      method: 'PATCH',
      path: '/spaces/{id}/groups/{groupId}',
      description: 'Modify a group',
      successStatus: 204,
    })
    .input(type({ id: type('string'), groupId: type('string') })),
  deleteSpacesIdGroupsGroupIdFoldersFolderId: oc
    .route({
      method: 'DELETE',
      path: '/spaces/{id}/groups/{groupId}/folders/{folderId}',
      description: 'delete access to a folder for a group',
      successStatus: 204,
    })
    .input(type({ id: type('string'), groupId: type('string'), folderId: type('string') })),
  patchSpacesIdGroupsGroupIdFoldersFolderId: oc
    .route({
      method: 'PATCH',
      path: '/spaces/{id}/groups/{groupId}/folders/{folderId}',
      description: 'Add access to a folder for a group',
      successStatus: 204,
    })
    .input(type({ id: type('string'), groupId: type('string'), folderId: type('string') })),
  deleteSpacesIdGroupsGroupIdPersonsMemberId: oc
    .route({
      method: 'DELETE',
      path: '/spaces/{id}/groups/{groupId}/persons/{memberId}',
      description: 'Delete a person of a group',
      successStatus: 204,
    })
    .input(type({ id: type('string'), groupId: type('string'), memberId: type('string') })),
  patchSpacesIdGroupsGroupIdPersonsMemberId: oc
    .route({
      method: 'PATCH',
      path: '/spaces/{id}/groups/{groupId}/persons/{memberId}',
      description: 'Add a person to a group',
      successStatus: 204,
    })
    .input(type({ id: type('string'), groupId: type('string'), memberId: type('string') })),
  getSpacesIdLegal: oc
    .route({
      method: 'GET',
      path: '/spaces/{id}/legal',
      description: 'Returns legal information of a space (except private)',
      successDescription: 'Legal informations of a space',
    })
    .input(type({ id: type('string') }))
    .output(LegalSchema),
  patchSpacesIdLegal: oc
    .route({
      method: 'PATCH',
      path: '/spaces/{id}/legal',
      description: 'Modify legal information of a Space (except private)',
      successStatus: 204,
    })
    .input(type({ id: type('string') })),
  getSpacesIdLogo: oc
    .route({
      method: 'GET',
      path: '/spaces/{id}/logo',
      description: 'Returns a space with the logo',
      successDescription: 'A space',
    })
    .input(type({ id: type('string') }))
    .output(SpaceSchema),
  getSpacesIdPersons: oc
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
    .output(type(PersonSchema).array()),
  postSpacesIdPersons: oc
    .route({
      method: 'POST',
      path: '/spaces/{id}/persons',
      description: 'Add a Person in a Space',
      successStatus: 201,
      successDescription: 'Id of person created',
    })
    .input(type({ id: type('string') }))
    .output(type({ 'Id?': 'string' })),
  getSpacesIdPersonsAll: oc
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
    .output(type(PersonSchema).array()),
  patchSpacesIdPersonsMemberIdPlayer: oc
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
    ),
  getSpacesIdPersonsPersonId: oc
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
    ),
  deleteSpacesIdPersonsPersonId: oc
    .route({
      method: 'DELETE',
      path: '/spaces/{id}/persons/{personId}',
      description: 'delete a person',
      successStatus: 204,
    })
    .input(type({ id: type('string'), personId: type('string') })),
  patchSpacesIdPersonsPersonId: oc
    .route({
      method: 'PATCH',
      path: '/spaces/{id}/persons/{personId}',
      description: 'Modify a person',
      successStatus: 204,
    })
    .input(type({ id: type('string'), personId: type('string') })),
  getSpacesIdPersonsPersonIdDetails: oc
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
    ),
  postSpacesIdPersonsPersonIdDetails: oc
    .route({
      method: 'POST',
      path: '/spaces/{id}/persons/{personId}/details',
      description: 'Replace or Add a contact detail for a person',
      successStatus: 204,
    })
    .input(type({ id: type('string'), personId: type('string') })),
  deleteSpacesIdPersonsPersonIdDetailsDesignation: oc
    .route({
      method: 'DELETE',
      path: '/spaces/{id}/persons/{personId}/details/{designation}',
      description: 'delete a contact detail for a person',
      successStatus: 204,
    })
    .input(type({ id: type('string'), personId: type('string'), designation: type('string') })),
  getSpacesIdPersonsPersonIdFolders: oc
    .route({
      method: 'GET',
      path: '/spaces/{id}/persons/{personId}/folders',
      description: 'Returns list of folders with exceptionnal access of the person personId',
      successDescription: 'A list of folders',
    })
    .input(type({ id: type('string'), personId: type('string'), 'Range?': type('string') }))
    .output(type(FolderSchema).array()),
  getSpacesIdPersonsPersonIdGroups: oc
    .route({
      method: 'GET',
      path: '/spaces/{id}/persons/{personId}/groups',
      description: 'Returns list of groups of the person personId',
      successDescription: 'A list of groups',
    })
    .input(type({ id: type('string'), personId: type('string') }))
    .output(type(GroupSchema).array()),
  getSpacesIdPersonsPersonIdPortfolios: oc
    .route({
      method: 'GET',
      path: '/spaces/{id}/persons/{personId}/portfolios',
      description: 'Returns list of portfolios of the person personId',
      successDescription: 'A list of portfolios',
    })
    .input(type({ id: type('string'), personId: type('string') }))
    .output(type(type(PortfolioSchema).and(type({ 'Id?': 'string' }))).array()),
  postSpacesIdPersonsPersonIdPortfolios: oc
    .route({
      method: 'POST',
      path: '/spaces/{id}/persons/{personId}/portfolios',
      description: 'Create a portfolio for the person personId',
      successStatus: 201,
      successDescription: 'Id of the portfolio created',
    })
    .input(type({ id: type('string'), personId: type('string') }))
    .output(type({ 'Id?': 'string' })),
  patchSpacesIdPortfoliosPortfolioIdPersonsMemberId: oc
    .route({
      method: 'PATCH',
      path: '/spaces/{id}/portfolios/{portfolioId}/persons/{memberId}',
      description: 'Add/Modify/Delete a person in a portfolio (except manager)',
      successStatus: 204,
    })
    .input(type({ id: type('string'), memberId: type('string'), portfolioId: type('string') })),
  getSpacesIdProfessionalVehicles: oc
    .route({
      method: 'GET',
      path: '/spaces/{id}/professional-vehicles',
      description: 'Returns list of professionalvehicles for the space {id}',
      successDescription: 'A list of professional Vehicles',
    })
    .input(type({ id: type('string'), 'Designation?': type('string') }))
    .output(type(type(ProfessionalVehicleSchema).and(type({ 'Id?': 'string' }))).array()),
  postSpacesIdProfessionalVehicles: oc
    .route({
      method: 'POST',
      path: '/spaces/{id}/professional-vehicles',
      description: 'Create a professional vehicle for the space',
      successStatus: 201,
      successDescription: 'Id of the professional vehicle created',
    })
    .input(type({ id: type('string') }))
    .output(type({ 'Id?': 'string' })),
  getSpacesIdSettingsNf203Logs: oc
    .route({
      method: 'GET',
      path: '/spaces/{id}/settings/nf203/logs',
      description: 'Returns state of activation of logs',
      successDescription: 'State of activation of the logs',
    })
    .input(type({ id: type('string') }))
    .output(type({ 'Enabled?': 'boolean' })),
  postSpacesIdSettingsNf203Logs: oc
    .route({
      method: 'POST',
      path: '/spaces/{id}/settings/nf203/logs',
      description: 'Enable/Disable logs',
      successStatus: 204,
      successDescription: 'Nothing',
    })
    .input(type({ id: type('string'), 'Enabled?': type('boolean') })),
  getSpacesIdStatus: oc
    .route({
      method: 'GET',
      path: '/spaces/{id}/status',
      description: 'Returns all status of the space',
      successDescription: 'A list of status of',
    })
    .input(type({ id: type('string') }))
    .output(type(type({ 'Code?': 'string', 'Comment?': 'string', 'Label?': 'string' })).array()),
  postSpacesIdStatus: oc
    .route({
      method: 'POST',
      path: '/spaces/{id}/status',
      description: 'Replace or Add a status',
      successStatus: 204,
    })
    .input(type({ id: type('string') })),
  deleteSpacesIdStatusCode: oc
    .route({
      method: 'DELETE',
      path: '/spaces/{id}/status/{code}',
      description: 'delete a status of the space',
      successStatus: 204,
    })
    .input(type({ id: type('string'), code: type('string') })),
  getSpacesIdTaxContracts: oc
    .route({
      method: 'GET',
      path: '/spaces/{id}/tax-contracts',
      description: 'Returns list of tax contracts for the space {id}',
      successDescription: 'A list of tax contracts',
    })
    .input(type({ id: type('string') }))
    .output(type(type(TaxContractSchema).and(type({ 'Id?': 'string' }))).array()),
  postSpacesIdTaxContracts: oc
    .route({
      method: 'POST',
      path: '/spaces/{id}/tax-contracts',
      description: 'Create a tax contract for the space',
      successStatus: 201,
      successDescription: 'Id of the tax contract created',
    })
    .input(type({ id: type('string') }))
    .output(type({ 'Id?': 'string' })),
  getSpacesIdTriggers: oc
    .route({
      method: 'GET',
      path: '/spaces/{id}/triggers',
      description: 'Returns list of triggers for the space {id}',
      successDescription: 'A list of triggers',
    })
    .input(type({ id: type('string') }))
    .output(type(TriggerSchema).array()),
  postSpacesIdTriggersName: oc
    .route({
      method: 'POST',
      path: '/spaces/{id}/triggers/{name}',
      description: 'Creates a trigger for the space id',
      successStatus: 201,
      successDescription: 'nothing',
    })
    .input(type({ id: type('string'), name: type('string') })),
  deleteSpacesIdTriggersName: oc
    .route({
      method: 'DELETE',
      path: '/spaces/{id}/triggers/{name}',
      description: 'Deletes a trigger for the space id',
      successStatus: 204,
      successDescription: 'nothing',
    })
    .input(type({ id: type('string'), name: type('string') })),
  deleteSpacesSpaceIdCommonFoldersId: oc
    .route({
      method: 'DELETE',
      path: '/spaces/{spaceId}/common-folders/{id}',
      description: 'Delete a common folder',
      successStatus: 204,
    })
    .input(type({ id: type('string'), spaceId: type('string') })),
  patchSpacesSpaceIdCommonFoldersId: oc
    .route({
      method: 'PATCH',
      path: '/spaces/{spaceId}/common-folders/{id}',
      description: 'Modify a common folder',
      successStatus: 204,
    })
    .input(type({ id: type('string'), spaceId: type('string') })),
  getSpacesSpaceIdCompanyEntitiesIdFollowUps: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/company-entities/{id}/follow-ups',
      description: 'Returns folder of the company entity',
      successDescription: 'A list of folders',
    })
    .input(type({ id: type('string'), spaceId: type('string') }))
    .output(type(FolderSchema).array()),
  getSpacesSpaceIdCustomers: oc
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
    .output(type(CustomerSchema).array()),
  getSpacesSpaceIdCustomersAll: oc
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
    .output(type(CustomerSchema).array()),
  getSpacesSpaceIdDocuments: oc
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
    ),
  patchSpacesSpaceIdDocumentsDocumentId: oc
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
    ),
  getSpacesSpaceIdDocumentsDocumentIdExtend: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/documents/{documentId}/extend',
      description: 'read the data of a document',
      successDescription: 'A list of documents of the folder',
    })
    .input(type({ documentId: type('string'), spaceId: type('string') }))
    .output(type(type(DocumentSchema).and(type({ 'Extend?': type({}) }))).array()),
  postSpacesSpaceIdDocumentsDocumentIdExtend: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/documents/{documentId}/extend',
      description: 'Add a data to a document',
      successStatus: 201,
      successDescription: 'Id of document created',
    })
    .input(type({ documentId: type('string'), spaceId: type('string') }))
    .output(type({ 'Id?': 'string' })),
  getSpacesSpaceIdDocumentsDocumentIdFolders: oc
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
    ),
  postSpacesSpaceIdDocumentsDocumentIdMailing: oc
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
    .output(type({ 'PageNb?': 'number', 'Price?': 'string' })),
  getSpacesSpaceIdDocumentsDocumentIdMailingprice: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/documents/{documentId}/mailingprice',
      description: 'returns the number of pages and the price of the pdf to send by mail',
      successDescription: 'A list of documents of the folder',
    })
    .input(type({ documentId: type('string'), spaceId: type('string') }))
    .output(type({ 'PageNb?': 'number', 'Price?': 'string' })),
  getSpacesSpaceIdDocumentsDocumentIdVersions: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/documents/{documentId}/versions',
      description: 'Returns versions of the document',
      successDescription: 'A list of documents of the folder',
    })
    .input(type({ documentId: type('string'), spaceId: type('string') }))
    .output(type(DocumentSchema).array()),
  postSpacesSpaceIdDocumentsDocumentIdVersions: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/documents/{documentId}/versions',
      description: 'Add a version to a document and set it as current',
      successStatus: 201,
      successDescription: 'Id of document created',
    })
    .input(type({ documentId: type('string'), spaceId: type('string') }))
    .output(type({ 'Id?': 'string' })),
  getSpacesSpaceIdDocumentsDocumentIdVersionsCurrent: oc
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
    ),
  getSpacesSpaceIdDocumentsIdAccess: oc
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
    ),
  getSpacesSpaceIdDocumentsIdAccounting: oc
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
    ),
  getSpacesSpaceIdDocumentsIdDownload: oc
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
    ),
  getSpacesSpaceIdEmployees: oc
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
    .output(type(EmployeeSchema).array()),
  getSpacesSpaceIdEmployeesAll: oc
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
    .output(type(EmployeeSchema).array()),
  getSpacesSpaceIdEmployers: oc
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
    .output(type(EmployeeSchema).array()),
  getSpacesSpaceIdEmployersAll: oc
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
    .output(type(EmployeeSchema).array()),
  getSpacesSpaceIdExtend: oc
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
    ),
  postSpacesSpaceIdExtend: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/extend',
      description: 'Add a data to a space',
      successStatus: 201,
      successDescription: 'Id of document created',
    })
    .input(type({ spaceId: type('string') }))
    .output(type({ 'Id?': 'string' })),
  getSpacesSpaceIdFolders: oc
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
    .output(type(FolderSchema).array()),
  getSpacesSpaceIdFoldersAll: oc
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
    .output(type(FolderSchema).array()),
  deleteSpacesSpaceIdFoldersFolderIdBankStatementsDocumentId: oc
    .route({
      method: 'DELETE',
      path: '/spaces/{spaceId}/folders/{folderId}/bank-statements/{documentId}',
      description: 'delete a bank statement',
      successStatus: 204,
    })
    .input(type({ spaceId: type('string'), folderId: type('string'), documentId: type('string') })),
  patchSpacesSpaceIdFoldersFolderIdBankStatementsDocumentId: oc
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
    ),
  deleteSpacesSpaceIdFoldersFolderIdContractualDocumentsDocumentId: oc
    .route({
      method: 'DELETE',
      path: '/spaces/{spaceId}/folders/{folderId}/contractual-documents/{documentId}',
      description: 'delete a contractual document',
      successStatus: 204,
    })
    .input(type({ spaceId: type('string'), folderId: type('string'), documentId: type('string') })),
  patchSpacesSpaceIdFoldersFolderIdContractualDocumentsDocumentId: oc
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
    ),
  deleteSpacesSpaceIdFoldersFolderIdCorporateTaxDeclarationsDocumentId: oc
    .route({
      method: 'DELETE',
      path: '/spaces/{spaceId}/folders/{folderId}/corporate-tax-declarations/{documentId}',
      description: 'delete a corporate tax declaration',
      successStatus: 204,
    })
    .input(type({ spaceId: type('string'), folderId: type('string'), documentId: type('string') })),
  patchSpacesSpaceIdFoldersFolderIdCorporateTaxDeclarationsDocumentId: oc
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
    ),
  deleteSpacesSpaceIdFoldersFolderIdExpenseProofsDocumentId: oc
    .route({
      method: 'DELETE',
      path: '/spaces/{spaceId}/folders/{folderId}/expense-proofs/{documentId}',
      description: 'delete an expense proof',
      successStatus: 204,
    })
    .input(type({ spaceId: type('string'), folderId: type('string'), documentId: type('string') })),
  patchSpacesSpaceIdFoldersFolderIdExpenseProofsDocumentId: oc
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
    ),
  deleteSpacesSpaceIdFoldersFolderIdExpenseReportsDocumentId: oc
    .route({
      method: 'DELETE',
      path: '/spaces/{spaceId}/folders/{folderId}/expense-reports/{documentId}',
      description: 'delete an expense report',
      successStatus: 204,
    })
    .input(type({ spaceId: type('string'), folderId: type('string'), documentId: type('string') })),
  patchSpacesSpaceIdFoldersFolderIdExpenseReportsDocumentId: oc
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
    ),
  deleteSpacesSpaceIdFoldersFolderIdInvoicesDocumentId: oc
    .route({
      method: 'DELETE',
      path: '/spaces/{spaceId}/folders/{folderId}/invoices/{documentId}',
      description: 'delete an invoice document',
      successStatus: 204,
    })
    .input(type({ spaceId: type('string'), folderId: type('string'), documentId: type('string') })),
  patchSpacesSpaceIdFoldersFolderIdInvoicesDocumentId: oc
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
    ),
  getSpacesSpaceIdFoldersFolderIdNominativeSocialDeclarationsDocumentId: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/folders/{folderId}/nominative-social-declarations/{documentId}',
      description: 'get a nominative social declaration',
      successDescription: 'A nominative social declaration of the folder social',
    })
    .input(type({ spaceId: type('string'), folderId: type('string'), documentId: type('string') }))
    .output(type(PayrollSchema).and(type({ 'PayrollId?': 'string' }))),
  deleteSpacesSpaceIdFoldersFolderIdOtherTaxesDocumentId: oc
    .route({
      method: 'DELETE',
      path: '/spaces/{spaceId}/folders/{folderId}/other-taxes/{documentId}',
      description: 'delete a tax declaration',
      successStatus: 204,
    })
    .input(type({ spaceId: type('string'), folderId: type('string'), documentId: type('string') })),
  patchSpacesSpaceIdFoldersFolderIdOtherTaxesDocumentId: oc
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
    ),
  deleteSpacesSpaceIdFoldersFolderIdPayrollsDocumentId: oc
    .route({
      method: 'DELETE',
      path: '/spaces/{spaceId}/folders/{folderId}/payrolls/{documentId}',
      description: 'delete a payroll',
      successStatus: 204,
    })
    .input(type({ spaceId: type('string'), folderId: type('string'), documentId: type('string') })),
  patchSpacesSpaceIdFoldersFolderIdPayrollsDocumentId: oc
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
    ),
  postSpacesSpaceIdFoldersFolderIdPayrollsDocumentIdRefresh: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/folders/{folderId}/payrolls/{documentId}/refresh',
      description: 'recalculate a payroll',
      successStatus: 201,
      successDescription: 'Id of the payroll generated',
    })
    .input(type({ spaceId: type('string'), folderId: type('string'), documentId: type('string') }))
    .output(type({ 'Id?': 'string' })),
  deleteSpacesSpaceIdFoldersFolderIdPayslipsDocumentId: oc
    .route({
      method: 'DELETE',
      path: '/spaces/{spaceId}/folders/{folderId}/payslips/{documentId}',
      description: 'delete a payslip',
      successStatus: 204,
    })
    .input(type({ spaceId: type('string'), folderId: type('string'), documentId: type('string') })),
  patchSpacesSpaceIdFoldersFolderIdPayslipsDocumentId: oc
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
    ),
  deleteSpacesSpaceIdFoldersFolderIdSocialContractsDocumentId: oc
    .route({
      method: 'DELETE',
      path: '/spaces/{spaceId}/folders/{folderId}/social-contracts/{documentId}',
      description: 'delete a social contract',
      successStatus: 204,
    })
    .input(type({ spaceId: type('string'), folderId: type('string'), documentId: type('string') })),
  patchSpacesSpaceIdFoldersFolderIdSocialContractsDocumentId: oc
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
    ),
  deleteSpacesSpaceIdFoldersFolderIdSocialDeclarationsDocumentId: oc
    .route({
      method: 'DELETE',
      path: '/spaces/{spaceId}/folders/{folderId}/social-declarations/{documentId}',
      description: 'delete a social declaration',
      successStatus: 204,
    })
    .input(type({ spaceId: type('string'), folderId: type('string'), documentId: type('string') })),
  patchSpacesSpaceIdFoldersFolderIdSocialDeclarationsDocumentId: oc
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
    ),
  deleteSpacesSpaceIdFoldersFolderIdVatDeclarationsDocumentId: oc
    .route({
      method: 'DELETE',
      path: '/spaces/{spaceId}/folders/{folderId}/vat-declarations/{documentId}',
      description: 'delete a VAT declaration',
      successStatus: 204,
    })
    .input(type({ spaceId: type('string'), folderId: type('string'), documentId: type('string') })),
  patchSpacesSpaceIdFoldersFolderIdVatDeclarationsDocumentId: oc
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
        'CollectedVAT?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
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
    ),
  getSpacesSpaceIdFoldersId: oc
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
    ),
  patchSpacesSpaceIdFoldersId: oc
    .route({
      method: 'PATCH',
      path: '/spaces/{spaceId}/folders/{id}',
      description: 'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate)',
      successStatus: 204,
    })
    .input(type({ id: type('string'), spaceId: type('string') })),
  deleteSpacesSpaceIdFoldersIdAccountingYear: oc
    .route({
      method: 'DELETE',
      path: '/spaces/{spaceId}/folders/{id}/accounting-year',
      description: 'delete an AccountingYear',
      successStatus: 204,
    })
    .input(type({ id: type('string'), spaceId: type('string') })),
  patchSpacesSpaceIdFoldersIdAccountingYear: oc
    .route({
      method: 'PATCH',
      path: '/spaces/{spaceId}/folders/{id}/accounting-year',
      description:
        'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and AccountingYear data',
      successStatus: 204,
    })
    .input(type({ id: type('string'), spaceId: type('string') })),
  getSpacesSpaceIdFoldersIdAccountings: oc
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
    .output(type(AccountingSchema).array()),
  getSpacesSpaceIdFoldersIdAccountingsJournal: oc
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
    ),
  getSpacesSpaceIdFoldersIdBank: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/folders/{id}/bank',
      description: 'Returns folder with Id and bank data',
      successDescription: 'A bank folder',
    })
    .input(type({ id: type('string'), spaceId: type('string') }))
    .output(BankSchema),
  deleteSpacesSpaceIdFoldersIdBank: oc
    .route({
      method: 'DELETE',
      path: '/spaces/{spaceId}/folders/{id}/bank',
      description:
        'Delete a Folder (except Name, Class, ModificationDate and ArchivalDate) and Bank data',
      successStatus: 204,
    })
    .input(type({ id: type('string'), spaceId: type('string') })),
  patchSpacesSpaceIdFoldersIdBank: oc
    .route({
      method: 'PATCH',
      path: '/spaces/{spaceId}/folders/{id}/bank',
      description:
        'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Bank data',
      successStatus: 204,
    })
    .input(type({ id: type('string'), spaceId: type('string') })),
  getSpacesSpaceIdFoldersIdBankStatements: oc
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
    .output(type(BankStatementSchema).array()),
  postSpacesSpaceIdFoldersIdBankStatements: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/folders/{id}/bank-statements',
      description: 'Add a bank statement in a folder bank',
      successStatus: 201,
      successDescription: 'Id of document created',
    })
    .input(type({ id: type('string'), spaceId: type('string') }))
    .output(type({ 'Id?': 'string' })),
  patchSpacesSpaceIdFoldersIdCollectiveDecision: oc
    .route({
      method: 'PATCH',
      path: '/spaces/{spaceId}/folders/{id}/collective-decision',
      description:
        'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Collective Decision data',
      successStatus: 204,
    })
    .input(type({ id: type('string'), spaceId: type('string') })),
  getSpacesSpaceIdFoldersIdCommonFolders: oc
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
    .output(type(FolderSchema).array()),
  postSpacesSpaceIdFoldersIdCommonFolders: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/folders/{id}/common-folders',
      description: 'Add a common folder in another folder',
      successStatus: 201,
      successDescription: 'Id of folder created',
    })
    .input(type({ id: type('string'), spaceId: type('string') }))
    .output(type({ 'Id?': 'string' })),
  getSpacesSpaceIdFoldersIdCommonFoldersAll: oc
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
    .output(type(FolderSchema).array()),
  getSpacesSpaceIdFoldersIdContractingPartner: oc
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
    ),
  getSpacesSpaceIdFoldersIdContractingPartnerSpace: oc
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
    ),
  getSpacesSpaceIdFoldersIdContractualDocuments: oc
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
    .output(type(ContractualDocumentSchema).array()),
  postSpacesSpaceIdFoldersIdContractualDocuments: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/folders/{id}/contractual-documents',
      description: 'Add a document in a folder',
      successStatus: 201,
      successDescription: 'Id of document created',
    })
    .input(type({ id: type('string'), spaceId: type('string') }))
    .output(type({ 'Id?': 'string' })),
  getSpacesSpaceIdFoldersIdContractualRelationship: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/folders/{id}/contractual-relationship',
      description: 'Returns folder with Id and contractual-relationship data',
      successDescription: 'A contractual relationship folder',
    })
    .input(type({ id: type('string'), spaceId: type('string') }))
    .output(ContractualRelationshipSchema),
  getSpacesSpaceIdFoldersIdCoporateTaxDeclarations: oc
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
    .output(type(CorporateTaxDeclarationSchema).array()),
  postSpacesSpaceIdFoldersIdCoporateTaxDeclarations: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/folders/{id}/coporate-tax-declarations',
      description: 'Add a corporate tax declaration',
      successStatus: 201,
      successDescription: 'Id of document created',
    })
    .input(type({ id: type('string'), spaceId: type('string') }))
    .output(type({ 'Id?': 'string' })),
  getSpacesSpaceIdFoldersIdCustomer: oc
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
    ),
  deleteSpacesSpaceIdFoldersIdCustomer: oc
    .route({
      method: 'DELETE',
      path: '/spaces/{spaceId}/folders/{id}/customer',
      description: 'delete a customer',
      successStatus: 204,
    })
    .input(type({ id: type('string'), spaceId: type('string') })),
  patchSpacesSpaceIdFoldersIdCustomer: oc
    .route({
      method: 'PATCH',
      path: '/spaces/{spaceId}/folders/{id}/customer',
      description:
        'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Customer data',
      successStatus: 204,
    })
    .input(type({ id: type('string'), spaceId: type('string') })),
  getSpacesSpaceIdFoldersIdDeliveriesJournal: oc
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
    ),
  getSpacesSpaceIdFoldersIdDocuments: oc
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
    .output(type(DocumentSchema).array()),
  postSpacesSpaceIdFoldersIdDocuments: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/folders/{id}/documents',
      description: 'Add a document in a folder',
      successStatus: 201,
      successDescription: 'Id of document created',
    })
    .input(type({ id: type('string'), spaceId: type('string') }))
    .output(type({ 'Id?': 'string' })),
  patchSpacesSpaceIdFoldersIdDocumentsDocumentIdDetach: oc
    .route({
      method: 'PATCH',
      path: '/spaces/{spaceId}/folders/{id}/documents/{documentId}/detach',
      description: 'Detach a doc of a folder',
      successStatus: 204,
    })
    .input(type({ id: type('string'), spaceId: type('string'), documentId: type('string') })),
  getSpacesSpaceIdFoldersIdEmployee: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/folders/{id}/employee',
      description: 'Returns folder with Id and employee data',
      successDescription: 'An employee folder',
    })
    .input(type({ id: type('string'), spaceId: type('string') }))
    .output(EmployeeSchema),
  deleteSpacesSpaceIdFoldersIdEmployee: oc
    .route({
      method: 'DELETE',
      path: '/spaces/{spaceId}/folders/{id}/employee',
      description:
        'Delete a Folder (except Name, Class, ModificationDate and ArchivalDate) and Employee data',
      successStatus: 204,
    })
    .input(type({ id: type('string'), spaceId: type('string') })),
  patchSpacesSpaceIdFoldersIdEmployee: oc
    .route({
      method: 'PATCH',
      path: '/spaces/{spaceId}/folders/{id}/employee',
      description:
        'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Employee data',
      successStatus: 204,
    })
    .input(type({ id: type('string'), spaceId: type('string') })),
  getSpacesSpaceIdFoldersIdExpenseProofs: oc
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
    .output(type(ExpenseProofSchema).array()),
  postSpacesSpaceIdFoldersIdExpenseProofs: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/folders/{id}/expense-proofs',
      description: 'Add a expense proof in a folder followup or exchange',
      successStatus: 201,
      successDescription: 'Id of expense proof created',
    })
    .input(type({ id: type('string'), spaceId: type('string') }))
    .output(type({ 'Id?': 'string' })),
  getSpacesSpaceIdFoldersIdExpenseReports: oc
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
    .output(type(ExpenseReportSchema).array()),
  postSpacesSpaceIdFoldersIdExpenseReports: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/folders/{id}/expense-reports',
      description: 'Add a expense report in a folder followup',
      successStatus: 201,
      successDescription: 'Id of expense report created',
    })
    .input(type({ id: type('string'), spaceId: type('string') }))
    .output(type({ 'Id?': 'string' })),
  getSpacesSpaceIdFoldersIdExpenseReportsExpenseReportIdExpenseProofs: oc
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
    .output(type(ExpenseProofSchema).array()),
  getSpacesSpaceIdFoldersIdInsurance: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/folders/{id}/insurance',
      description: 'Returns folder with Id and insurance data',
      successDescription: 'An insurance folder',
    })
    .input(type({ id: type('string'), spaceId: type('string') }))
    .output(InsuranceSchema),
  deleteSpacesSpaceIdFoldersIdInsurance: oc
    .route({
      method: 'DELETE',
      path: '/spaces/{spaceId}/folders/{id}/insurance',
      description:
        'Delete a Folder (except Name, Class, ModificationDate and ArchivalDate) and Insurance data',
      successStatus: 204,
    })
    .input(type({ id: type('string'), spaceId: type('string') })),
  patchSpacesSpaceIdFoldersIdInsurance: oc
    .route({
      method: 'PATCH',
      path: '/spaces/{spaceId}/folders/{id}/insurance',
      description:
        'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Insurance data',
      successStatus: 204,
    })
    .input(type({ id: type('string'), spaceId: type('string') })),
  getSpacesSpaceIdFoldersIdInvoices: oc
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
    .output(type(InvoiceSchema).array()),
  postSpacesSpaceIdFoldersIdInvoices: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/folders/{id}/invoices',
      description: 'Add a invoice in a folder of a customer or a provider',
      successStatus: 201,
      successDescription: 'Id of invoice created',
    })
    .input(type({ id: type('string'), spaceId: type('string') }))
    .output(type({ 'Id?': 'string' })),
  getSpacesSpaceIdFoldersIdLegalEntity: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/folders/{id}/legal-entity',
      description: 'Returns legal entity of a follow up folder',
      successDescription: 'legal entity of the folder',
    })
    .input(type({ id: type('string'), spaceId: type('string') }))
    .output(type({ 'Class?': "'CompanyEntity' | 'Person'", 'Id?': 'string' })),
  getSpacesSpaceIdFoldersIdLoan: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/folders/{id}/loan',
      description: 'Returns folder with Id and loan data',
      successDescription: 'A loan folder',
    })
    .input(type({ id: type('string'), spaceId: type('string') }))
    .output(LoanSchema),
  deleteSpacesSpaceIdFoldersIdLoan: oc
    .route({
      method: 'DELETE',
      path: '/spaces/{spaceId}/folders/{id}/loan',
      description:
        'Delete a Folder (except Name, Class, ModificationDate and ArchivalDate) and Loan data',
      successStatus: 204,
    })
    .input(type({ id: type('string'), spaceId: type('string') })),
  patchSpacesSpaceIdFoldersIdLoan: oc
    .route({
      method: 'PATCH',
      path: '/spaces/{spaceId}/folders/{id}/loan',
      description:
        'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Loan data',
      successStatus: 204,
    })
    .input(type({ id: type('string'), spaceId: type('string') })),
  getSpacesSpaceIdFoldersIdMessages: oc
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
    .output(type(MessageSchema).array()),
  postSpacesSpaceIdFoldersIdMessages: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/folders/{id}/messages',
      description: 'Write a message in the journal of a folder',
    })
    .input(type({ id: type('string'), spaceId: type('string') })),
  getSpacesSpaceIdFoldersIdMessagesMessageId: oc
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
    ),
  patchSpacesSpaceIdFoldersIdMessagesMessageId: oc
    .route({
      method: 'PATCH',
      path: '/spaces/{spaceId}/folders/{id}/messages/{messageId}',
      description: 'Modify a Message',
      successStatus: 204,
    })
    .input(type({ id: type('string'), spaceId: type('string'), messageId: type('string') })),
  getSpacesSpaceIdFoldersIdNominativeSocialDeclarations: oc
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
    .output(type(type(PayrollSchema).and(type({ 'PayrollId?': 'string' }))).array()),
  getSpacesSpaceIdFoldersIdOtherTaxes: oc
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
    .output(type(OtherTaxSchema).array()),
  postSpacesSpaceIdFoldersIdOtherTaxes: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/folders/{id}/other-taxes',
      description: 'Add a tax declaration',
      successStatus: 201,
      successDescription: 'Id of document created',
    })
    .input(type({ id: type('string'), spaceId: type('string') }))
    .output(type({ 'Id?': 'string' })),
  getSpacesSpaceIdFoldersIdPasswords: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/folders/{id}/passwords',
      description: 'Returns identifiers/passwords of the folder',
      successDescription: 'A list of passwords',
    })
    .input(type({ spaceId: type('string'), id: type('string') }))
    .output(type(type(PasswordSchema).and(type({ 'Id?': 'string' }))).array()),
  postSpacesSpaceIdFoldersIdPasswords: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/folders/{id}/passwords',
      description: 'Write a identifier/password in aa folder',
    })
    .input(type({ id: type('string'), spaceId: type('string') })),
  getSpacesSpaceIdFoldersIdPasswordsPasswordId: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/folders/{id}/passwords/{passwordId}',
      description: 'Returns password with Id',
      successDescription: 'A password',
    })
    .input(type({ id: type('string'), spaceId: type('string'), passwordId: type('string') }))
    .output(type(PasswordSchema).and(type({ 'Id?': 'string' }))),
  deleteSpacesSpaceIdFoldersIdPasswordsPasswordId: oc
    .route({
      method: 'DELETE',
      path: '/spaces/{spaceId}/folders/{id}/passwords/{passwordId}',
      description: 'delete a password',
      successStatus: 204,
    })
    .input(type({ id: type('string'), spaceId: type('string'), passwordId: type('string') })),
  patchSpacesSpaceIdFoldersIdPasswordsPasswordId: oc
    .route({
      method: 'PATCH',
      path: '/spaces/{spaceId}/folders/{id}/passwords/{passwordId}',
      description: 'Modify a Password',
      successStatus: 204,
    })
    .input(type({ id: type('string'), spaceId: type('string'), passwordId: type('string') })),
  getSpacesSpaceIdFoldersIdPayrolls: oc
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
    .output(type(PayrollSchema).array()),
  postSpacesSpaceIdFoldersIdPayrolls: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/folders/{id}/payrolls',
      description: 'Add a payroll in a folder social',
      successStatus: 201,
      successDescription: 'Id of document created',
    })
    .input(type({ id: type('string'), spaceId: type('string') }))
    .output(type({ 'Id?': 'string' })),
  postSpacesSpaceIdFoldersIdPayrollsPayrollIdNominativeSocialDeclaration: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/folders/{id}/payrolls/{payrollId}/nominative-social-declaration',
      description: 'Add a nominative social declaration in a folder social',
      successStatus: 201,
      successDescription: 'Id of document created',
    })
    .input(type({ id: type('string'), spaceId: type('string'), payrollId: type('string') }))
    .output(type({ 'Id?': 'string' })),
  deleteSpacesSpaceIdFoldersIdPayrollsPayrollIdNominativeSocialDeclaration: oc
    .route({
      method: 'DELETE',
      path: '/spaces/{spaceId}/folders/{id}/payrolls/{payrollId}/nominative-social-declaration',
      description: 'delete a nominative social declaration in a folder social',
      successStatus: 204,
    })
    .input(type({ id: type('string'), spaceId: type('string'), payrollId: type('string') })),
  getSpacesSpaceIdFoldersIdPayslips: oc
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
    .output(type(PaySlipSchema).array()),
  postSpacesSpaceIdFoldersIdPayslips: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/folders/{id}/payslips',
      description: 'Add a payslip in a folder employee',
      successStatus: 201,
      successDescription: 'Id of document created',
    })
    .input(type({ id: type('string'), spaceId: type('string') }))
    .output(type({ 'Id?': 'string' })),
  deleteSpacesSpaceIdFoldersIdPortfolioPortfolioId: oc
    .route({
      method: 'DELETE',
      path: '/spaces/{spaceId}/folders/{id}/portfolio/{portfolioId}',
      description: 'delete a secondary portfolio of a customer contract',
      successStatus: 204,
    })
    .input(type({ id: type('string'), spaceId: type('string'), portfolioId: type('string') })),
  deleteSpacesSpaceIdFoldersIdProfessionalVehicle: oc
    .route({
      method: 'DELETE',
      path: '/spaces/{spaceId}/folders/{id}/professional-vehicle',
      description: 'delete a Professional Vehicle',
      successStatus: 204,
    })
    .input(type({ id: type('string'), spaceId: type('string') })),
  patchSpacesSpaceIdFoldersIdProfessionalVehicle: oc
    .route({
      method: 'PATCH',
      path: '/spaces/{spaceId}/folders/{id}/professional-vehicle',
      description:
        'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Professional Vehicle data',
      successStatus: 204,
    })
    .input(type({ id: type('string'), spaceId: type('string') })),
  getSpacesSpaceIdFoldersIdProvider: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/folders/{id}/provider',
      description: 'Returns folder with Id and provider data',
      successDescription: 'A provider folder',
    })
    .input(type({ id: type('string'), spaceId: type('string') }))
    .output(ProviderSchema),
  deleteSpacesSpaceIdFoldersIdProvider: oc
    .route({
      method: 'DELETE',
      path: '/spaces/{spaceId}/folders/{id}/provider',
      description: 'delete a provider',
      successStatus: 204,
    })
    .input(type({ id: type('string'), spaceId: type('string') })),
  patchSpacesSpaceIdFoldersIdProvider: oc
    .route({
      method: 'PATCH',
      path: '/spaces/{spaceId}/folders/{id}/provider',
      description:
        'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Provider data',
      successStatus: 204,
    })
    .input(type({ id: type('string'), spaceId: type('string') })),
  getSpacesSpaceIdFoldersIdRequiredDocuments: oc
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
    ),
  postSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentid: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/folders/{id}/required-documents/{requireddocumentid}',
      description: 'Add a required document to a line',
      successStatus: 201,
      successDescription: 'Id of document created',
    })
    .input(
      type({ id: type('string'), spaceId: type('string'), requireddocumentid: type('string') }),
    )
    .output(type({ 'Id?': 'string' })),
  patchSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentid: oc
    .route({
      method: 'PATCH',
      path: '/spaces/{spaceId}/folders/{id}/required-documents/{requireddocumentid}',
      description: 'Modify the status of a requireddocument',
      successStatus: 204,
    })
    .input(
      type({ id: type('string'), spaceId: type('string'), requireddocumentid: type('string') }),
    ),
  deleteSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentidDocumentsDocumentId: oc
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
    ),
  getSpacesSpaceIdFoldersIdSections: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/folders/{id}/sections',
      description: 'Returns sections of the folder',
      successDescription: 'A list of sections of the folder',
    })
    .input(type({ id: type('string'), spaceId: type('string') }))
    .output(type(type(SectionSchema).and(type({ 'Type?': 'string' }))).array()),
  getSpacesSpaceIdFoldersIdSocialContracts: oc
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
    .output(type(SocialContractSchema).array()),
  postSpacesSpaceIdFoldersIdSocialContracts: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/folders/{id}/social-contracts',
      description: 'Add a social contract in a folder employee',
      successStatus: 201,
      successDescription: 'Id of document created',
    })
    .input(type({ id: type('string'), spaceId: type('string') }))
    .output(type({ 'Id?': 'string' })),
  getSpacesSpaceIdFoldersIdSocialDeclarations: oc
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
    .output(type(SocialDeclarationSchema).array()),
  postSpacesSpaceIdFoldersIdSocialDeclarations: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/folders/{id}/social-declarations',
      description: 'Add a social declaration',
      successStatus: 201,
      successDescription: 'Id of document created',
    })
    .input(type({ id: type('string'), spaceId: type('string') }))
    .output(type({ 'Id?': 'string' })),
  getSpacesSpaceIdFoldersIdSocialRegimes: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/folders/{id}/social-regimes',
      description: 'Returns folder with Id and social regime data',
      successDescription: 'A social regime folder',
    })
    .input(type({ id: type('string'), spaceId: type('string') }))
    .output(SocialRegimeSchema),
  deleteSpacesSpaceIdFoldersIdSocialRegimes: oc
    .route({
      method: 'DELETE',
      path: '/spaces/{spaceId}/folders/{id}/social-regimes',
      description: 'delete a social regime',
      successStatus: 204,
    })
    .input(type({ id: type('string'), spaceId: type('string') })),
  patchSpacesSpaceIdFoldersIdSocialRegimes: oc
    .route({
      method: 'PATCH',
      path: '/spaces/{spaceId}/folders/{id}/social-regimes',
      description:
        'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Social Regime data',
      successStatus: 204,
    })
    .input(type({ id: type('string'), spaceId: type('string') })),
  getSpacesSpaceIdFoldersIdSumInvoices: oc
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
    .output(type({ 'BeforeVAT?': 'number', 'InclVAT?': 'number', 'VAT?': 'number' })),
  deleteSpacesSpaceIdFoldersIdTaxContract: oc
    .route({
      method: 'DELETE',
      path: '/spaces/{spaceId}/folders/{id}/tax-contract',
      description:
        'Delete a Folder (except Name, Class, ModificationDate and ArchivalDate) and tax contract data',
      successStatus: 204,
    })
    .input(type({ id: type('string'), spaceId: type('string') })),
  patchSpacesSpaceIdFoldersIdTaxContract: oc
    .route({
      method: 'PATCH',
      path: '/spaces/{spaceId}/folders/{id}/tax-contract',
      description:
        'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Tax Contract data',
      successStatus: 204,
    })
    .input(type({ id: type('string'), spaceId: type('string') })),
  getSpacesSpaceIdFoldersIdVatDeclarations: oc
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
    .output(type(VATDeclarationSchema).array()),
  postSpacesSpaceIdFoldersIdVatDeclarations: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/folders/{id}/vat-declarations',
      description: 'Add a vat declaration',
      successStatus: 201,
      successDescription: 'Id of document created',
    })
    .input(type({ id: type('string'), spaceId: type('string') }))
    .output(type({ 'Id?': 'string' })),
  getSpacesSpaceIdFoldersIdDocumentClass: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/folders/{id}/{documentClass}',
      description: 'Returns document of documentClass (without specific data) of the folder',
      successDescription: 'A list of documents of the folder',
    })
    .input(type({ id: type('string'), spaceId: type('string'), documentClass: type('string') }))
    .output(type(DocumentSchema).array()),
  postSpacesSpaceIdFoldersIdDocumentClass: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/folders/{id}/{documentClass}',
      description: 'Add a document in a folder',
      successStatus: 201,
      successDescription: 'Id of document created',
    })
    .input(type({ id: type('string'), spaceId: type('string'), documentClass: type('string') }))
    .output(type({ 'Id?': 'string' })),
  deleteSpacesSpaceIdFoldersIdDocumentClass: oc
    .route({
      method: 'DELETE',
      path: '/spaces/{spaceId}/folders/{id}/{documentClass}',
      description: 'delete a class document',
      successStatus: 204,
    })
    .input(type({ spaceId: type('string'), id: type('string'), documentClass: type('string') })),
  getSpacesSpaceIdLegalEntitiesIdBanks: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/legal-entities/{id}/banks',
      description: 'Returns list of bank folders for a legal-entity',
      successDescription: 'A list of bank folders',
    })
    .input(type({ id: type('string'), spaceId: type('string') }))
    .output(type(BankSchema).array()),
  postSpacesSpaceIdLegalEntitiesIdBanks: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/legal-entities/{id}/banks',
      description: 'Add a folder for a bank',
      successStatus: 201,
      successDescription: 'Id of folder created',
    })
    .input(type({ id: type('string'), spaceId: type('string') }))
    .output(type({ 'Id?': 'string' })),
  getSpacesSpaceIdLegalEntitiesIdBanksAll: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/legal-entities/{id}/banks/all',
      description: 'Returns folder of the banks even archived',
      successDescription: 'A list of bank folders',
    })
    .input(type({ id: type('string'), spaceId: type('string') }))
    .output(type(BankSchema).array()),
  getSpacesSpaceIdLegalEntitiesIdContracts: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/legal-entities/{id}/contracts',
      description: 'Returns all contract folders of the legal entity',
      successDescription: 'A list of contracts folders',
    })
    .input(type({ id: type('string'), spaceId: type('string') }))
    .output(type(ContractSchema).array()),
  getSpacesSpaceIdLegalEntitiesIdContractualRelationships: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/legal-entities/{id}/contractual-relationships',
      description: 'Returns folder of the others contract with legal entity',
      successDescription: 'A list of other contract folders',
    })
    .input(type({ id: type('string'), spaceId: type('string') }))
    .output(type(ContractualRelationshipSchema).array()),
  getSpacesSpaceIdLegalEntitiesIdContractualRelationshipsAll: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/legal-entities/{id}/contractual-relationships/all',
      description: 'Returns folder of the others contract with legal entity (even archived)',
      successDescription: 'A list of other contract folders',
    })
    .input(type({ id: type('string'), spaceId: type('string') }))
    .output(type(ContractualRelationshipSchema).array()),
  getSpacesSpaceIdLegalEntitiesIdCustomers: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/legal-entities/{id}/customers',
      description: 'Returns folder of the customer',
      successDescription: 'A list of customer folders',
    })
    .input(type({ id: type('string'), spaceId: type('string') }))
    .output(type(CustomerSchema).array()),
  postSpacesSpaceIdLegalEntitiesIdCustomers: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/legal-entities/{id}/customers',
      description: 'Add a folder for a customer',
      successStatus: 201,
      successDescription: 'Id of folder created',
    })
    .input(type({ id: type('string'), spaceId: type('string') }))
    .output(type({ 'Id?': 'string' })),
  getSpacesSpaceIdLegalEntitiesIdCustomersAll: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/legal-entities/{id}/customers/all',
      description: 'Returns folder of the customers (even archived)',
      successDescription: 'A list of customer folders',
    })
    .input(type({ id: type('string'), spaceId: type('string') }))
    .output(type(CustomerSchema).array()),
  getSpacesSpaceIdLegalEntitiesIdInsurances: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/legal-entities/{id}/insurances',
      description: 'Returns list of insurance folders for a legal-entity',
      successDescription: 'A list of insurance folders',
    })
    .input(type({ id: type('string'), spaceId: type('string') }))
    .output(type(InsuranceSchema).array()),
  postSpacesSpaceIdLegalEntitiesIdInsurances: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/legal-entities/{id}/insurances',
      description: 'Add a folder for a insurance',
      successStatus: 201,
      successDescription: 'Id of folder created',
    })
    .input(type({ id: type('string'), spaceId: type('string') }))
    .output(type({ 'Id?': 'string' })),
  getSpacesSpaceIdLegalEntitiesIdInsurancesAll: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/legal-entities/{id}/insurances/all',
      description: 'Returns folder of the insurances even archived',
      successDescription: 'A list of insurance folders',
    })
    .input(type({ id: type('string'), spaceId: type('string') }))
    .output(type(InsuranceSchema).array()),
  getSpacesSpaceIdLegalEntitiesIdLoans: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/legal-entities/{id}/loans',
      description: 'Returns folder of the loan',
      successDescription: 'A list of loan folders',
    })
    .input(type({ id: type('string'), spaceId: type('string') }))
    .output(type(LoanSchema).array()),
  postSpacesSpaceIdLegalEntitiesIdLoans: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/legal-entities/{id}/loans',
      description: 'Add a folder for a loan',
      successStatus: 201,
      successDescription: 'Id of folder created',
    })
    .input(type({ id: type('string'), spaceId: type('string') }))
    .output(type({ 'Id?': 'string' })),
  getSpacesSpaceIdLegalEntitiesIdLoansAll: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/legal-entities/{id}/loans/all',
      description: 'Returns folder of the loans even archived',
      successDescription: 'A list of loan folders',
    })
    .input(type({ id: type('string'), spaceId: type('string') }))
    .output(type(LoanSchema).array()),
  getSpacesSpaceIdLegalEntitiesIdProviders: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/legal-entities/{id}/providers',
      description: 'Returns list of providers folders for a legal-entity',
      successDescription: 'A list of provider folders',
    })
    .input(type({ id: type('string'), spaceId: type('string') }))
    .output(type(ProviderSchema).array()),
  postSpacesSpaceIdLegalEntitiesIdProviders: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/legal-entities/{id}/providers',
      description: 'Add a folder for a provider',
      successStatus: 201,
      successDescription: 'Id of folder created',
    })
    .input(type({ id: type('string'), spaceId: type('string') }))
    .output(type({ 'Id?': 'string' })),
  getSpacesSpaceIdLegalEntitiesIdProvidersAll: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/legal-entities/{id}/providers/all',
      description: 'Returns folder of the providers even archived',
      successDescription: 'A list of provider folders',
    })
    .input(type({ id: type('string'), spaceId: type('string') }))
    .output(type(ProviderSchema).array()),
  getSpacesSpaceIdLegalEntitiesIdSocialRegimes: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/legal-entities/{id}/social-regimes',
      description: 'Returns list of social regimes folders for a legal-entity',
      successDescription: 'A list of social regime folders',
    })
    .input(type({ id: type('string'), spaceId: type('string') }))
    .output(type(SocialRegimeSchema).array()),
  postSpacesSpaceIdLegalEntitiesIdSocialRegimes: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/legal-entities/{id}/social-regimes',
      description: 'Add a folder for a social regime',
      successStatus: 201,
      successDescription: 'Id of folder created',
    })
    .input(type({ id: type('string'), spaceId: type('string') }))
    .output(type({ 'Id?': 'string' })),
  getSpacesSpaceIdLegalEntitiesIdSocialRegimesAll: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/legal-entities/{id}/social-regimes/all',
      description: 'Returns folder of the social regimes even archived',
      successDescription: 'A list of social regime folders',
    })
    .input(type({ id: type('string'), spaceId: type('string') }))
    .output(type(SocialRegimeSchema).array()),
  getSpacesSpaceIdLoans: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/loans',
      description: 'Returns list of all loan folders of the space',
      successDescription: 'A list of loan folders',
    })
    .input(type({ spaceId: type('string') }))
    .output(type(LoanSchema).array()),
  getSpacesSpaceIdLoansAll: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/loans/all',
      description: 'Returns list of all loan folders even archived of the space',
      successDescription: 'A list of loan folders',
    })
    .input(type({ spaceId: type('string') }))
    .output(type(LoanSchema).array()),
  postSpacesSpaceIdPersonsIdCallForDocument: oc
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
    .output(type({ 'Id?': 'string' })),
  patchSpacesSpaceIdPersonsIdCallForDocument: oc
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
    ),
  getSpacesSpaceIdPersonsIdEmployees: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/persons/{id}/employees',
      description: 'Returns folder of the employee',
      successDescription: 'A list of employees folders',
    })
    .input(type({ id: type('string'), spaceId: type('string') }))
    .output(type(EmployeeSchema).array()),
  postSpacesSpaceIdPersonsIdEmployees: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/persons/{id}/employees',
      description: 'Add a folder for a employee',
      successStatus: 201,
      successDescription: 'Id of folder created',
    })
    .input(type({ id: type('string'), spaceId: type('string') }))
    .output(type({ 'Id?': 'string' })),
  getSpacesSpaceIdPersonsIdEmployeesAll: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/persons/{id}/employees/all',
      description: 'Returns folder of all employees (even archived)',
      successDescription: 'A list of employees folders',
    })
    .input(type({ id: type('string'), spaceId: type('string') }))
    .output(type(EmployeeSchema).array()),
  getSpacesSpaceIdPersonsIdExchange: oc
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
    ),
  getSpacesSpaceIdPersonsIdFollowUps: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/persons/{id}/follow-ups',
      description: 'Returns folder of the person',
      successDescription: 'the folder of a person',
    })
    .input(type({ id: type('string'), spaceId: type('string') }))
    .output(FollowUpSchema),
  postSpacesSpaceIdPersonsIdGuestInSpace: oc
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
    ),
  deleteSpacesSpaceIdPersonsIdGuestInSpace: oc
    .route({
      method: 'DELETE',
      path: '/spaces/{spaceId}/persons/{id}/guest-in-space',
      description: 'delete the invitation of a person in a space',
      successStatus: 204,
    })
    .input(type({ id: type('string'), spaceId: type('string') })),
  patchSpacesSpaceIdPersonsIdGuestInSpace: oc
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
    ),
  getSpacesSpaceIdPersonsIdInvitation: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/persons/{id}/invitation',
      description: 'Returns invitation of a person',
      successDescription: 'Automatically created',
    })
    .input(type({ id: type('string'), spaceId: type('string') })),
  postSpacesSpaceIdPersonsIdInvitation: oc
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
    .output(type({ 'Id?': 'string' })),
  deleteSpacesSpaceIdPersonsIdInvitation: oc
    .route({
      method: 'DELETE',
      path: '/spaces/{spaceId}/persons/{id}/invitation',
      description: 'delete the invitation of a person in a space',
      successStatus: 204,
    })
    .input(type({ id: type('string'), spaceId: type('string') })),
  patchSpacesSpaceIdPersonsIdInvitation: oc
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
    ),
  postSpacesSpaceIdPersonsIdInvitationInvitationIdSend: oc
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
    .output(type({ 'Id?': 'string' })),
  getSpacesSpaceIdPersonsMemberIdFoldersId: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/persons/{memberId}/folders/{id}',
      description: 'Returns folderId with the access of the person',
      successDescription: 'An access to a folder',
    })
    .input(type({ id: type('string'), spaceId: type('string'), memberId: type('string') }))
    .output(type(AccessSchema).and(FolderSchema)),
  patchSpacesSpaceIdPersonsMemberIdFoldersId: oc
    .route({
      method: 'PATCH',
      path: '/spaces/{spaceId}/persons/{memberId}/folders/{id}',
      description: 'Modify an access',
      successStatus: 204,
    })
    .input(type({ id: type('string'), spaceId: type('string'), memberId: type('string') })),
  getSpacesSpaceIdProviders: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/providers',
      description: 'Returns folder with Id and provider data',
      successDescription: 'A list of provider folders',
    })
    .input(type({ spaceId: type('string'), 'WithContractingPartner?': type('string') }))
    .output(type(ProviderSchema).array()),
  getSpacesSpaceIdProvidersAll: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/providers/all',
      description: 'Returns folder with Id and provider data (even archived)',
      successDescription: 'A list of provider folders',
    })
    .input(type({ spaceId: type('string'), 'WithContractingPartner?': type('string') }))
    .output(type(ProviderSchema).array()),
  getSpacesSpaceIdSearch: oc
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
    ),
  getSpacesSpaceIdSocialRegimes: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/social-regimes',
      description: 'Returns folder with Id and social regime data',
      successDescription: 'A list of social regime folders',
    })
    .input(type({ spaceId: type('string'), 'WithContractingPartner?': type('string') }))
    .output(type(SocialRegimeSchema).array()),
  getSpacesSpaceIdSocialRegimesAll: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/social-regimes/all',
      description: 'Returns folder with Id and social regime data (even archived)',
      successDescription: 'A list of social regime folders',
    })
    .input(type({ spaceId: type('string'), 'WithContractingPartner?': type('string') }))
    .output(type(SocialRegimeSchema).array()),
  getSpacesSpaceIdSpacesInvoicings: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/spaces-invoicings',
      description: 'Returns CSV Invoicings of the spaces for the account of the spaceId',
      successDescription: 'A list of csv invoicings',
    })
    .input(type({ spaceId: type('string'), 'Date?': type('string') }))
    .output(type(SpacesInvoicingSchema).array()),
}
