import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      Name: z
        .string()
        .meta({ examples: ['Mon Entreprise'] })
        .exactOptional(),
      Type: z
        .enum(['private', 'enterprise', 'company', 'association'])
        .meta({ examples: ['private'] })
        .exactOptional(),
      RegistrationNumber: z
        .string()
        .meta({ examples: ['12345'] })
        .exactOptional(),
    }),
  )
  .output(
    z.array(
      z.object({
        Id: z
          .string()
          .meta({ examples: ['P12345'] })
          .exactOptional(),
        ModificationDate: z
          .string()
          .meta({ examples: ['20190325125042'] })
          .exactOptional(),
        Name: z
          .string()
          .meta({ examples: ['Mon Entreprise'] })
          .exactOptional(),
        RegistrationNumber: z
          .string()
          .meta({ examples: ['123456'] })
          .exactOptional(),
        Type: z
          .enum(['private', 'enterprise', 'company', 'association'])
          .meta({ examples: ['company'] })
          .exactOptional(),
      }),
    ),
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
    z.object({
      LegalStatut: z
        .string()
        .meta({ examples: ['SA'] })
        .exactOptional(),
      Logo: z
        .object({
          Content64Encoded: z
            .string()
            .meta({ examples: ['NIFHAZFA07GA='] })
            .exactOptional(),
          Name: z
            .string()
            .meta({ examples: ['toto.png'] })
            .exactOptional(),
        })
        .exactOptional(),
      Name: z
        .string()
        .meta({ examples: ['Mon Entreprise'] })
        .exactOptional(),
      RegistrationNumber: z
        .string()
        .meta({ examples: [5146486846] })
        .exactOptional(),
      TemplateSpaceId: z
        .string()
        .meta({ examples: ['PKOJOFOFKAOKF'] })
        .exactOptional(),
      Type: z
        .enum(['enterprise', 'company', 'association'])
        .meta({ examples: ['company'] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      Id: z
        .string()
        .meta({ examples: ['P1234'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesAll = os
  .route({
    method: 'GET',
    path: '/spaces/all',
    description: 'Returns all spaces',
    successDescription: 'A list of Spaces',
  })
  .input(
    z.object({
      Name: z
        .string()
        .meta({ examples: ['Mon Entreprise'] })
        .exactOptional(),
      Type: z
        .enum(['private', 'enterprise', 'company', 'association'])
        .meta({ examples: ['private'] })
        .exactOptional(),
    }),
  )
  .output(
    z.array(
      z.object({
        Id: z
          .string()
          .meta({ examples: ['P12345'] })
          .exactOptional(),
        ModificationDate: z
          .string()
          .meta({ examples: ['20190325125042'] })
          .exactOptional(),
        Name: z
          .string()
          .meta({ examples: ['Mon Entreprise'] })
          .exactOptional(),
        RegistrationNumber: z
          .string()
          .meta({ examples: ['123456'] })
          .exactOptional(),
        Type: z
          .enum(['private', 'enterprise', 'company', 'association'])
          .meta({ examples: ['company'] })
          .exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesId = os
  .route({
    method: 'GET',
    path: '/spaces/{id}',
    description: 'Returns a space',
    successDescription: 'A space',
  })
  .input(z.object({ id: z.string().meta({ examples: ['P18784'] }) }))
  .output(
    z.object({
      Id: z
        .string()
        .meta({ examples: ['P12345'] })
        .exactOptional(),
      ModificationDate: z
        .string()
        .meta({ examples: ['20190325125042'] })
        .exactOptional(),
      Name: z
        .string()
        .meta({ examples: ['Mon Entreprise'] })
        .exactOptional(),
      Type: z
        .enum(['private', 'enterprise', 'company', 'association'])
        .meta({ examples: ['company'] })
        .exactOptional(),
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
  .input(z.object({ id: z.string().meta({ examples: ['P18784'] }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesId = os
  .route({
    method: 'PATCH',
    path: '/spaces/{id}',
    description: 'Modify a Space (except private)',
    successStatus: 204,
  })
  .input(z.object({ id: z.string().meta({ examples: ['P18784'] }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesIdAccountingYear = os
  .route({
    method: 'GET',
    path: '/spaces/{id}/accounting-year',
    description: 'Returns list of accounting years for the space {id}',
    successDescription: 'A list of accounting years',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P15646476'] }),
      End: z
        .string()
        .meta({ examples: ['201603'] })
        .exactOptional(),
      EffectiveDate: z
        .string()
        .meta({ examples: ['20160301'] })
        .exactOptional(),
    }),
  )
  .output(
    z.array(
      z.intersection(
        AccountingYearSchema,
        z.object({
          Id: z
            .string()
            .meta({ examples: ['P45IHFA'] })
            .exactOptional(),
        }),
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesIdAccountingYear = os
  .route({
    method: 'POST',
    path: '/spaces/{id}/accounting-year',
    description: 'Create a accounting year for the space id',
    successStatus: 201,
    successDescription: 'Id of the accounting year created',
  })
  .input(z.object({ id: z.string().meta({ examples: ['P198746'] }) }))
  .output(
    z.object({
      Id: z
        .string()
        .meta({ examples: ['T1234'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesIdCollectiveDecision = os
  .route({
    method: 'GET',
    path: '/spaces/{id}/collective-decision',
    description: 'Returns list of collective decisions for the space {id}',
    successDescription: 'A list of collective decisions',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P15646476'] }),
      Date: z
        .string()
        .meta({ examples: ['20160302,null'] })
        .exactOptional(),
      Event: z
        .string()
        .meta({ examples: ['OGM'] })
        .exactOptional(),
      Range: z
        .string()
        .meta({ examples: ['10-19'] })
        .exactOptional(),
      HasCompanyRegistrationCertificate: z
        .enum(['true', 'false'])
        .meta({ examples: ['true'] })
        .exactOptional(),
      HasStatus: z
        .enum(['true', 'false'])
        .meta({ examples: ['true'] })
        .exactOptional(),
      HasSireneRegister: z
        .enum(['true', 'false'])
        .meta({ examples: ['true'] })
        .exactOptional(),
      HasMinutes: z
        .enum(['true', 'false'])
        .meta({ examples: ['true'] })
        .exactOptional(),
    }),
  )
  .output(
    z.array(
      z.intersection(
        CollectiveDecisionSchema,
        z.object({
          Id: z
            .string()
            .meta({ examples: ['P45IHFA'] })
            .exactOptional(),
        }),
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesIdCollectiveDecision = os
  .route({
    method: 'POST',
    path: '/spaces/{id}/collective-decision',
    description: 'Create a colletive decision for the space id',
    successStatus: 201,
    successDescription: 'Id of the collective decision created',
  })
  .input(z.object({ id: z.string().meta({ examples: ['P198746'] }) }))
  .output(
    z.object({
      Id: z
        .string()
        .meta({ examples: ['T1234'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesIdCompanyEntities = os
  .route({
    method: 'GET',
    path: '/spaces/{id}/company-entities',
    description: 'Returns list of company entities',
    successDescription: 'A list of company entities',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P15646476'] }),
      Name: z
        .string()
        .meta({ examples: ['Source de France'] })
        .exactOptional(),
      LegalName: z
        .string()
        .meta({ examples: ['Source de France SAS'] })
        .exactOptional(),
      RegistrationNumber: z
        .string()
        .meta({ examples: ['12356213854'] })
        .exactOptional(),
    }),
  )
  .output(z.array(CompanyEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesIdCompanyEntities = os
  .route({
    method: 'POST',
    path: '/spaces/{id}/company-entities',
    description: 'Add a Company Entity in a Space',
    successStatus: 201,
    successDescription: 'Id of company entity created',
  })
  .input(z.object({ id: z.string().meta({ examples: ['T198746'] }) }))
  .output(
    z.object({
      Id: z
        .string()
        .meta({ examples: ['T1234'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesIdCompanyEntitiesAll = os
  .route({
    method: 'GET',
    path: '/spaces/{id}/company-entities/all',
    description: 'Returns list of company entities even company entities archived',
    successDescription: 'A list of company entities',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P15646476'] }),
      Name: z
        .string()
        .meta({ examples: ['Source de France'] })
        .exactOptional(),
      RegistrationNumber: z
        .string()
        .meta({ examples: ['12356213854'] })
        .exactOptional(),
    }),
  )
  .output(z.array(CompanyEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesIdCompanyEntitiesCompanyId = os
  .route({
    method: 'GET',
    path: '/spaces/{id}/company-entities/{companyId}',
    description: 'Returns a compay entity',
    successDescription: 'A company entity',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P15646476'] }),
      companyId: z.string().meta({ examples: ['P15646476'] }),
    }),
  )
  .output(CompanyEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesIdCompanyEntitiesCompanyId = os
  .route({
    method: 'PATCH',
    path: '/spaces/{id}/company-entities/{companyId}',
    description: 'Modify a company entity',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P187867864'] }),
      companyId: z.string().meta({ examples: ['P1863763784'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesIdCompanyEntitiesPersonIdDetails = os
  .route({
    method: 'GET',
    path: '/spaces/{id}/company-entities/{personId}/details',
    description: 'Returns all details of a company entity',
    successDescription: 'A list of contact details of a person',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P15646476'] }),
      personId: z.string().meta({ examples: ['T18784'] }),
    }),
  )
  .output(
    z.array(
      z.object({
        Address: z
          .object({
            City: z
              .string()
              .meta({ examples: ['Paris'] })
              .exactOptional(),
            Complement: z
              .string()
              .meta({ examples: ['batiment A'] })
              .exactOptional(),
            Country: z
              .string()
              .meta({ examples: ['France'] })
              .exactOptional(),
            Street: z
              .string()
              .meta({ examples: ['2, rue du chateau'] })
              .exactOptional(),
            ZipCode: z
              .string()
              .meta({ examples: ['75001'] })
              .exactOptional(),
          })
          .exactOptional(),
        Designation: z
          .string()
          .meta({ examples: ['Office'] })
          .exactOptional(),
        Email: z.array(z.string().meta({ examples: [['bertrand@monmail.com']] })).exactOptional(),
        Phone: z.array(z.string().meta({ examples: [['+33606060606']] })).exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesIdCompanyEntitiesPersonIdDetails = os
  .route({
    method: 'POST',
    path: '/spaces/{id}/company-entities/{personId}/details',
    description: 'Replace or Add a contact detail for a person',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P18784'] }),
      personId: z.string().meta({ examples: ['P18784'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesIdCompanyEntitiesPersonIdDetailsDesignation = os
  .route({
    method: 'DELETE',
    path: '/spaces/{id}/company-entities/{personId}/details/{designation}',
    description: 'delete a contact detail for a company entity',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P18784'] }),
      personId: z.string().meta({ examples: ['P18784'] }),
      designation: z.string().meta({ examples: ['P18784'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesIdDocumentsDownload = os
  .route({
    method: 'POST',
    path: '/spaces/{id}/documents/download',
    description: 'create an archive with documents',
    successStatus: 201,
    successDescription: 'Zip file base64 encoded',
  })
  .input(z.object({ id: z.string().meta({ examples: ['P198746'] }) }))
  .output(
    z.object({
      ZipFile: z
        .string()
        .meta({ examples: ['KPFKPKAAFKFJ'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesIdFoldersFolderIdPersonsMemberId = os
  .route({
    method: 'GET',
    path: '/spaces/{id}/folders/{folderId}/persons/{memberId}',
    description: 'return the access of a person in a customer contract',
    successDescription: 'the access of a person to a customer contract folder',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P18784'] }),
      memberId: z.string().meta({ examples: ['P18784'] }),
      folderId: z.string().meta({ examples: ['T18784'] }),
    }),
  )
  .output(
    z.array(
      z.object({
        Active: z
          .string()
          .meta({ examples: ['no'] })
          .exactOptional(),
        IsAdmin: z
          .string()
          .meta({ examples: ['yes'] })
          .exactOptional(),
        MemberId: z
          .string()
          .meta({ examples: ['P12345'] })
          .exactOptional(),
        Name: z
          .string()
          .meta({ examples: ['Antoine Dupond'] })
          .exactOptional(),
        Role: z
          .string()
          .meta({ examples: ['collaborator'] })
          .exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesIdFoldersFolderIdPersonsMemberId = os
  .route({
    method: 'PATCH',
    path: '/spaces/{id}/folders/{folderId}/persons/{memberId}',
    description: 'Add/Modify/Delete a person in a customer contract (except manager)',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P18784'] }),
      memberId: z.string().meta({ examples: ['P18784'] }),
      folderId: z.string().meta({ examples: ['T18784'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesIdFoldersFolderIdPersonsMemberIdActiveaccess = os
  .route({
    method: 'PATCH',
    path: '/spaces/{id}/folders/{folderId}/persons/{memberId}/activeaccess',
    description: 'open an access',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P18784'] }),
      memberId: z.string().meta({ examples: ['P18784'] }),
      folderId: z.string().meta({ examples: ['T18784'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesIdFoldersFolderIdPersonsMemberIdUnactiveaccess = os
  .route({
    method: 'PATCH',
    path: '/spaces/{id}/folders/{folderId}/persons/{memberId}/unactiveaccess',
    description: 'close an access',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P18784'] }),
      memberId: z.string().meta({ examples: ['P18784'] }),
      folderId: z.string().meta({ examples: ['T18784'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesIdFoldersFolderIdPersonsPersonIdGuestInSpace = os
  .route({
    method: 'POST',
    path: '/spaces/{id}/folders/{folderId}/persons/{personId}/guest-in-space',
    description: 'invite a owner in a space',
    successStatus: 204,
  })
  .input(
    z.object({
      folderId: z.string().meta({ examples: ['T198NFNIAJFAA46'] }),
      personId: z.string().meta({ examples: ['P198NFNIAJFAA46'] }),
      id: z.string().meta({ examples: ['P156HUFHA476'] }),
      PersonId: z
        .string()
        .meta({ examples: ['PAIHIHFA79TFA'] })
        .exactOptional(),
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
  .input(
    z.object({
      id: z.string().meta({ examples: ['P15646476'] }),
      Name: z
        .string()
        .meta({ examples: ['RH'] })
        .exactOptional(),
    }),
  )
  .output(z.array(GroupSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesIdGroups = os
  .route({
    method: 'POST',
    path: '/spaces/{id}/groups',
    description: 'Add a group in a Space',
    successStatus: 201,
    successDescription: 'Id of company entity created',
  })
  .input(z.object({ id: z.string().meta({ examples: ['T198746'] }) }))
  .output(
    z.object({
      Id: z
        .string()
        .meta({ examples: ['T1234'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesIdGroupsAll = os
  .route({
    method: 'GET',
    path: '/spaces/{id}/groups/all',
    description: 'Returns list of groups even archived of the space',
    successDescription: 'A list of groups',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P15646476'] }),
      Name: z
        .string()
        .meta({ examples: ['RH'] })
        .exactOptional(),
    }),
  )
  .output(z.array(GroupSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesIdGroupsGroupId = os
  .route({
    method: 'GET',
    path: '/spaces/{id}/groups/{groupId}',
    description: 'Returns a group',
    successDescription: 'A company entity',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P15646476'] }),
      groupId: z.string().meta({ examples: ['P15646476'] }),
    }),
  )
  .output(
    z.intersection(
      GroupSchema,
      z.object({
        Accesses: z
          .object({
            Id: z
              .string()
              .meta({ examples: ['PAHIA1564165'] })
              .exactOptional(),
            Name: z
              .string()
              .meta({ examples: ['Social'] })
              .exactOptional(),
            Right: z
              .enum(['read', 'write'])
              .meta({ examples: ['read'] })
              .exactOptional(),
          })
          .exactOptional(),
        Persons: z
          .object({
            MemberId: z
              .string()
              .meta({ examples: ['PAHIA1564165'] })
              .exactOptional(),
          })
          .exactOptional(),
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
  .input(
    z.object({
      id: z.string().meta({ examples: ['P187867864'] }),
      groupId: z.string().meta({ examples: ['P1863763784'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesIdGroupsGroupIdFoldersFolderId = os
  .route({
    method: 'DELETE',
    path: '/spaces/{id}/groups/{groupId}/folders/{folderId}',
    description: 'delete access to a folder for a group',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P187867864'] }),
      groupId: z.string().meta({ examples: ['P1863763784'] }),
      folderId: z.string().meta({ examples: ['P1863763784'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesIdGroupsGroupIdFoldersFolderId = os
  .route({
    method: 'PATCH',
    path: '/spaces/{id}/groups/{groupId}/folders/{folderId}',
    description: 'Add access to a folder for a group',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P187867864'] }),
      groupId: z.string().meta({ examples: ['P1863763784'] }),
      folderId: z.string().meta({ examples: ['P1863763784'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesIdGroupsGroupIdPersonsMemberId = os
  .route({
    method: 'DELETE',
    path: '/spaces/{id}/groups/{groupId}/persons/{memberId}',
    description: 'Delete a person of a group',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P187867864'] }),
      groupId: z.string().meta({ examples: ['P1863763784'] }),
      memberId: z.string().meta({ examples: ['P1863763784'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesIdGroupsGroupIdPersonsMemberId = os
  .route({
    method: 'PATCH',
    path: '/spaces/{id}/groups/{groupId}/persons/{memberId}',
    description: 'Add a person to a group',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P187867864'] }),
      groupId: z.string().meta({ examples: ['P1863763784'] }),
      memberId: z.string().meta({ examples: ['P1863763784'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesIdLegal = os
  .route({
    method: 'GET',
    path: '/spaces/{id}/legal',
    description: 'Returns legal information of a space (except private)',
    successDescription: 'Legal informations of a space',
  })
  .input(z.object({ id: z.string().meta({ examples: ['P18784'] }) }))
  .output(LegalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesIdLegal = os
  .route({
    method: 'PATCH',
    path: '/spaces/{id}/legal',
    description: 'Modify legal information of a Space (except private)',
    successStatus: 204,
  })
  .input(z.object({ id: z.string().meta({ examples: ['P18784'] }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesIdLogo = os
  .route({
    method: 'GET',
    path: '/spaces/{id}/logo',
    description: 'Returns a space with the logo',
    successDescription: 'A space',
  })
  .input(z.object({ id: z.string().meta({ examples: ['P18784'] }) }))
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
    z.object({
      id: z.string().meta({ examples: ['P15646476'] }),
      Function: z
        .string()
        .meta({ examples: ['employee'] })
        .exactOptional(),
      Range: z
        .string()
        .meta({ examples: ['10-19'] })
        .exactOptional(),
      Name: z
        .string()
        .meta({ examples: ['Germain'] })
        .exactOptional(),
      Validated: z
        .enum(['true', 'false'])
        .meta({ examples: ['true'] })
        .exactOptional(),
      Email: z
        .string()
        .meta({ examples: ['maxgermain@maxgermain.com'] })
        .exactOptional(),
    }),
  )
  .output(z.array(PersonSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesIdPersons = os
  .route({
    method: 'POST',
    path: '/spaces/{id}/persons',
    description: 'Add a Person in a Space',
    successStatus: 201,
    successDescription: 'Id of person created',
  })
  .input(z.object({ id: z.string().meta({ examples: ['P198746'] }) }))
  .output(
    z.object({
      Id: z
        .string()
        .meta({ examples: ['T1234'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesIdPersonsAll = os
  .route({
    method: 'GET',
    path: '/spaces/{id}/persons/all',
    description: 'Returns list of persons even persons archived',
    successDescription: 'A list of persons',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P15646476'] }),
      Name: z
        .string()
        .meta({ examples: ['Germain'] })
        .exactOptional(),
      Function: z
        .string()
        .meta({ examples: ['employee'] })
        .exactOptional(),
      Range: z
        .string()
        .meta({ examples: ['10-19'] })
        .exactOptional(),
      Validated: z
        .enum(['true', 'false'])
        .meta({ examples: ['true'] })
        .exactOptional(),
      Email: z
        .string()
        .meta({ examples: ['maxgermain@maxgermain.com'] })
        .exactOptional(),
    }),
  )
  .output(z.array(PersonSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesIdPersonsMemberIdPlayer = os
  .route({
    method: 'PATCH',
    path: '/spaces/{id}/persons/{memberId}/player',
    description: 'Modify the role of a person',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P18784'] }),
      memberId: z.string().meta({ examples: ['P18784'] }),
      ClientManagement: z.enum(['no', 'manager', 'adn']).exactOptional(),
      IsAdmin: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
      Player: z
        .enum(['guest', 'owner', 'manager', 'assistant', 'collaborator'])
        .meta({ examples: ['guest'] }),
      PlayerEnd: z
        .string()
        .meta({ examples: ['20210203'] })
        .exactOptional(),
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
  .input(
    z.object({
      id: z.string().meta({ examples: ['P15646476'] }),
      personId: z.string().meta({ examples: ['T18784'] }),
    }),
  )
  .output(
    z.intersection(
      z.intersection(
        z.intersection(
          PersonSchema,
          z.object({
            Id: z
              .string()
              .meta({ examples: ['T45IHFA'] })
              .exactOptional(),
          }),
        ),
        z.object({
          ModificationDate: z
            .string()
            .meta({ examples: ['20190325125042'] })
            .exactOptional(),
        }),
      ),
      z.object({
        MemberId: z
          .string()
          .meta({ examples: ['P1A6FD090A'] })
          .exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesIdPersonsPersonId = os
  .route({
    method: 'DELETE',
    path: '/spaces/{id}/persons/{personId}',
    description: 'delete a person',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P18784'] }),
      personId: z.string().meta({ examples: ['P18784'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesIdPersonsPersonId = os
  .route({
    method: 'PATCH',
    path: '/spaces/{id}/persons/{personId}',
    description: 'Modify a person',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P18784'] }),
      personId: z.string().meta({ examples: ['P18784'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesIdPersonsPersonIdDetails = os
  .route({
    method: 'GET',
    path: '/spaces/{id}/persons/{personId}/details',
    description: 'Returns all details of a person',
    successDescription: 'A list of contact details of a person',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P15646476'] }),
      personId: z.string().meta({ examples: ['T18784'] }),
    }),
  )
  .output(
    z.array(
      z.object({
        Address: z
          .object({
            City: z
              .string()
              .meta({ examples: ['Paris'] })
              .exactOptional(),
            Complement: z
              .string()
              .meta({ examples: ['batiment A'] })
              .exactOptional(),
            Country: z
              .string()
              .meta({ examples: ['France'] })
              .exactOptional(),
            Street: z
              .string()
              .meta({ examples: ['2, rue du chateau'] })
              .exactOptional(),
            ZipCode: z
              .string()
              .meta({ examples: ['75001'] })
              .exactOptional(),
          })
          .exactOptional(),
        Designation: z
          .string()
          .meta({ examples: ['Office'] })
          .exactOptional(),
        Email: z.array(z.string().meta({ examples: [['bertrand@monmail.com']] })).exactOptional(),
        Phone: z.array(z.string().meta({ examples: [['+33606060606']] })).exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesIdPersonsPersonIdDetails = os
  .route({
    method: 'POST',
    path: '/spaces/{id}/persons/{personId}/details',
    description: 'Replace or Add a contact detail for a person',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P18784'] }),
      personId: z.string().meta({ examples: ['P18784'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesIdPersonsPersonIdDetailsDesignation = os
  .route({
    method: 'DELETE',
    path: '/spaces/{id}/persons/{personId}/details/{designation}',
    description: 'delete a contact detail for a person',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P18784'] }),
      personId: z.string().meta({ examples: ['P18784'] }),
      designation: z.string().meta({ examples: ['P18784'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesIdPersonsPersonIdFolders = os
  .route({
    method: 'GET',
    path: '/spaces/{id}/persons/{personId}/folders',
    description: 'Returns list of folders with exceptionnal access of the person personId',
    successDescription: 'A list of folders',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P15646476'] }),
      personId: z.string().meta({ examples: ['T18784'] }),
      Range: z
        .string()
        .meta({ examples: ['10-19'] })
        .exactOptional(),
    }),
  )
  .output(z.array(FolderSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesIdPersonsPersonIdGroups = os
  .route({
    method: 'GET',
    path: '/spaces/{id}/persons/{personId}/groups',
    description: 'Returns list of groups of the person personId',
    successDescription: 'A list of groups',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P15646476'] }),
      personId: z.string().meta({ examples: ['T18784'] }),
    }),
  )
  .output(z.array(GroupSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesIdPersonsPersonIdPortfolios = os
  .route({
    method: 'GET',
    path: '/spaces/{id}/persons/{personId}/portfolios',
    description: 'Returns list of portfolios of the person personId',
    successDescription: 'A list of portfolios',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P15646476'] }),
      personId: z.string().meta({ examples: ['T18784'] }),
    }),
  )
  .output(
    z.array(
      z.intersection(
        PortfolioSchema,
        z.object({
          Id: z
            .string()
            .meta({ examples: ['P45IHFA'] })
            .exactOptional(),
        }),
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesIdPersonsPersonIdPortfolios = os
  .route({
    method: 'POST',
    path: '/spaces/{id}/persons/{personId}/portfolios',
    description: 'Create a portfolio for the person personId',
    successStatus: 201,
    successDescription: 'Id of the portfolio created',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P198746'] }),
      personId: z.string().meta({ examples: ['T18784'] }),
    }),
  )
  .output(
    z.object({
      Id: z
        .string()
        .meta({ examples: ['P1234'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesIdPortfoliosPortfolioIdPersonsMemberId = os
  .route({
    method: 'PATCH',
    path: '/spaces/{id}/portfolios/{portfolioId}/persons/{memberId}',
    description: 'Add/Modify/Delete a person in a portfolio (except manager)',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P18784'] }),
      memberId: z.string().meta({ examples: ['P18784'] }),
      portfolioId: z.string().meta({ examples: ['T18784'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesIdProfessionalVehicles = os
  .route({
    method: 'GET',
    path: '/spaces/{id}/professional-vehicles',
    description: 'Returns list of professionalvehicles for the space {id}',
    successDescription: 'A list of professional Vehicles',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P15646476'] }),
      Designation: z
        .string()
        .meta({ examples: ['peugeot'] })
        .exactOptional(),
    }),
  )
  .output(
    z.array(
      z.intersection(
        ProfessionalVehicleSchema,
        z.object({
          Id: z
            .string()
            .meta({ examples: ['P45IHFA'] })
            .exactOptional(),
        }),
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesIdProfessionalVehicles = os
  .route({
    method: 'POST',
    path: '/spaces/{id}/professional-vehicles',
    description: 'Create a professional vehicle for the space',
    successStatus: 201,
    successDescription: 'Id of the professional vehicle created',
  })
  .input(z.object({ id: z.string().meta({ examples: ['P198746'] }) }))
  .output(
    z.object({
      Id: z
        .string()
        .meta({ examples: ['T1234'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesIdSettingsNf203Logs = os
  .route({
    method: 'GET',
    path: '/spaces/{id}/settings/nf203/logs',
    description: 'Returns state of activation of logs',
    successDescription: 'State of activation of the logs',
  })
  .input(z.object({ id: z.string().meta({ examples: ['P15646476'] }) }))
  .output(
    z.object({
      Enabled: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesIdSettingsNf203Logs = os
  .route({
    method: 'POST',
    path: '/spaces/{id}/settings/nf203/logs',
    description: 'Enable/Disable logs',
    successStatus: 204,
    successDescription: 'Nothing',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P198746'] }),
      Enabled: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesIdStatus = os
  .route({
    method: 'GET',
    path: '/spaces/{id}/status',
    description: 'Returns all status of the space',
    successDescription: 'A list of status of',
  })
  .input(z.object({ id: z.string().meta({ examples: ['P15646476'] }) }))
  .output(
    z.array(
      z.object({
        Code: z
          .string()
          .meta({ examples: ['COD'] })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['my first code'] })
          .exactOptional(),
        Label: z
          .string()
          .meta({ examples: ['code 1'] })
          .exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesIdStatus = os
  .route({
    method: 'POST',
    path: '/spaces/{id}/status',
    description: 'Replace or Add a status',
    successStatus: 204,
  })
  .input(z.object({ id: z.string().meta({ examples: ['P18784'] }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesIdStatusCode = os
  .route({
    method: 'DELETE',
    path: '/spaces/{id}/status/{code}',
    description: 'delete a status of the space',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P18784'] }),
      code: z.string().meta({ examples: ['P18784'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesIdTaxContracts = os
  .route({
    method: 'GET',
    path: '/spaces/{id}/tax-contracts',
    description: 'Returns list of tax contracts for the space {id}',
    successDescription: 'A list of tax contracts',
  })
  .input(z.object({ id: z.string().meta({ examples: ['P15646476'] }) }))
  .output(
    z.array(
      z.intersection(
        TaxContractSchema,
        z.object({
          Id: z
            .string()
            .meta({ examples: ['P45IHFA'] })
            .exactOptional(),
        }),
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesIdTaxContracts = os
  .route({
    method: 'POST',
    path: '/spaces/{id}/tax-contracts',
    description: 'Create a tax contract for the space',
    successStatus: 201,
    successDescription: 'Id of the tax contract created',
  })
  .input(z.object({ id: z.string().meta({ examples: ['P198746'] }) }))
  .output(
    z.object({
      Id: z
        .string()
        .meta({ examples: ['T1234'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesIdTriggers = os
  .route({
    method: 'GET',
    path: '/spaces/{id}/triggers',
    description: 'Returns list of triggers for the space {id}',
    successDescription: 'A list of triggers',
  })
  .input(z.object({ id: z.string().meta({ examples: ['P15646476'] }) }))
  .output(z.array(TriggerSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesIdTriggersName = os
  .route({
    method: 'POST',
    path: '/spaces/{id}/triggers/{name}',
    description: 'Creates a trigger for the space id',
    successStatus: 201,
    successDescription: 'nothing',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P198746'] }),
      name: z.string().meta({ examples: ['collect'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesIdTriggersName = os
  .route({
    method: 'DELETE',
    path: '/spaces/{id}/triggers/{name}',
    description: 'Deletes a trigger for the space id',
    successStatus: 204,
    successDescription: 'nothing',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P198746'] }),
      name: z.string().meta({ examples: ['collect'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesSpaceIdCommonFoldersId = os
  .route({
    method: 'DELETE',
    path: '/spaces/{spaceId}/common-folders/{id}',
    description: 'Delete a common folder',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T18784'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdCommonFoldersId = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/common-folders/{id}',
    description: 'Modify a common folder',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T18784'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdCompanyEntitiesIdFollowUps = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/company-entities/{id}/follow-ups',
    description: 'Returns folder of the company entity',
    successDescription: 'A list of folders',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T15646IFHA476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(z.array(FolderSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdCustomers = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/customers',
    description: 'Returns folder with Id and customer data',
    successDescription: 'A list of customer folders',
  })
  .input(
    z.object({
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      CustomerNumber: z.string().exactOptional(),
      WithContractingPartner: z.string().exactOptional(),
    }),
  )
  .output(z.array(CustomerSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdCustomersAll = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/customers/all',
    description: 'Returns folder with Id and customer data (even archived)',
    successDescription: 'A list of customer folders',
  })
  .input(
    z.object({
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      CustomerNumber: z.string().exactOptional(),
      WithContractingPartner: z.string().exactOptional(),
    }),
  )
  .output(z.array(CustomerSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdDocuments = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/documents',
    description: 'Returns documents of the folder',
    successDescription: 'A list of documents returned by the search',
  })
  .input(
    z.object({
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      FullText: z
        .string()
        .meta({ examples: ['durand'] })
        .exactOptional(),
      Range: z
        .string()
        .meta({ examples: ['10-19'] })
        .exactOptional(),
      Class: z
        .string()
        .meta({ examples: ['payslip'] })
        .exactOptional(),
    }),
  )
  .output(
    z.array(
      z.object({
        Author: z
          .string()
          .meta({ examples: ['Antoine Dupond'] })
          .exactOptional(),
        Code: z
          .string()
          .meta({ examples: ['COD'] })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['my document'] })
          .exactOptional(),
        Date: z
          .string()
          .meta({ examples: ['20161203'] })
          .exactOptional(),
        Extension: z
          .string()
          .meta({ examples: ['pdf'] })
          .exactOptional(),
        Folders: z
          .array(
            z.object({
              Id: z
                .string()
                .meta({ examples: ['PHFIHA393'] })
                .exactOptional(),
              Name: z
                .string()
                .meta({ examples: ['My Folder'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        Id: z
          .string()
          .meta({ examples: ['P45IHFA'] })
          .exactOptional(),
        Title: z
          .string()
          .meta({ examples: ['Facture décembre'] })
          .exactOptional(),
      }),
    ),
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
    z.object({
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      Accounting: z
        .object({
          AccountedOn: z
            .string()
            .meta({ examples: ['20181202'] })
            .exactOptional(),
          Workbook: z
            .enum([
              'customer',
              'provider',
              'bank',
              'cashWoucher',
              'fiscal',
              'insurance',
              'social',
              'other',
              'permanent',
            ])
            .meta({ examples: ['fiscal'] })
            .exactOptional(),
          YearMonth: z
            .string()
            .meta({ examples: [201802] })
            .exactOptional(),
        })
        .exactOptional(),
      Author: z
        .string()
        .meta({ examples: ['Antoine Dupond'] })
        .exactOptional(),
      Code: z
        .string()
        .meta({ examples: ['COD'] })
        .exactOptional(),
      Comment: z
        .string()
        .meta({ examples: ['my document'] })
        .exactOptional(),
      Date: z
        .string()
        .meta({ examples: ['20161203'] })
        .exactOptional(),
      Title: z
        .string()
        .meta({ examples: ['Facture décembre'] })
        .exactOptional(),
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
  .input(
    z.object({
      documentId: z.string().meta({ examples: ['P15646IFHA476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(
    z.array(z.intersection(DocumentSchema, z.object({ Extend: z.object({}).exactOptional() }))),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdDocumentsDocumentIdExtend = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/documents/{documentId}/extend',
    description: 'Add a data to a document',
    successStatus: 201,
    successDescription: 'Id of document created',
  })
  .input(
    z.object({
      documentId: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(
    z.object({
      Id: z
        .string()
        .meta({ examples: ['P1234'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdDocumentsDocumentIdFolders = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/documents/{documentId}/folders',
    description: 'Returns versions of the document',
    successDescription: 'document with folders',
  })
  .input(
    z.object({
      documentId: z.string().meta({ examples: ['P15646IFHA476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(
    z.object({
      Author: z
        .string()
        .meta({ examples: ['Antoine Dupond'] })
        .exactOptional(),
      Class: z.array(z.string().meta({ examples: [['Contract', 'Invoice']] })).exactOptional(),
      Code: z
        .string()
        .meta({ examples: ['COD'] })
        .exactOptional(),
      Comment: z
        .string()
        .meta({ examples: ['my document'] })
        .exactOptional(),
      Date: z
        .string()
        .meta({ examples: ['20161203'] })
        .exactOptional(),
      Extension: z
        .string()
        .meta({ examples: ['png'] })
        .exactOptional(),
      FolderDate: z
        .string()
        .meta({ examples: ['20161203'] })
        .exactOptional(),
      Folders: z
        .array(
          z.object({
            Id: z
              .string()
              .meta({ examples: ['PHFIHA393'] })
              .exactOptional(),
            Name: z
              .string()
              .meta({ examples: ['My Folder'] })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      Id: z
        .string()
        .meta({ examples: ['P45IHFA'] })
        .exactOptional(),
      Title: z
        .string()
        .meta({ examples: ['Facture décembre'] })
        .exactOptional(),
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
    z.object({
      documentId: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      Address: z
        .object({
          City: z
            .string()
            .meta({ examples: ['Paris'] })
            .exactOptional(),
          Complement: z
            .string()
            .meta({ examples: ['batiment A'] })
            .exactOptional(),
          Country: z
            .string()
            .meta({ examples: ['France'] })
            .exactOptional(),
          Street: z
            .string()
            .meta({ examples: ['2, rue du chateau'] })
            .exactOptional(),
          ZipCode: z
            .string()
            .meta({ examples: ['75001'] })
            .exactOptional(),
        })
        .exactOptional(),
      Name: z
        .string()
        .meta({ examples: ['Société Dupond'] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      PageNb: z
        .number()
        .meta({ examples: [2] })
        .exactOptional(),
      Price: z
        .string()
        .meta({ examples: ['1.37'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdDocumentsDocumentIdMailingprice = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/documents/{documentId}/mailingprice',
    description: 'returns the number of pages and the price of the pdf to send by mail',
    successDescription: 'A list of documents of the folder',
  })
  .input(
    z.object({
      documentId: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(
    z.object({
      PageNb: z
        .number()
        .meta({ examples: [2] })
        .exactOptional(),
      Price: z
        .string()
        .meta({ examples: ['1.37'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdDocumentsDocumentIdVersions = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/documents/{documentId}/versions',
    description: 'Returns versions of the document',
    successDescription: 'A list of documents of the folder',
  })
  .input(
    z.object({
      documentId: z.string().meta({ examples: ['P15646IFHA476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(z.array(DocumentSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdDocumentsDocumentIdVersions = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/documents/{documentId}/versions',
    description: 'Add a version to a document and set it as current',
    successStatus: 201,
    successDescription: 'Id of document created',
  })
  .input(
    z.object({
      documentId: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(
    z.object({
      Id: z
        .string()
        .meta({ examples: ['P1234'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdDocumentsDocumentIdVersionsCurrent = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/documents/{documentId}/versions/current',
    description: 'Returns current version of the document',
    successDescription: 'current version of the document',
  })
  .input(
    z.object({
      documentId: z.string().meta({ examples: ['P15646IFHA476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(
    z.object({
      Author: z
        .string()
        .meta({ examples: ['Antoine Dupond'] })
        .exactOptional(),
      Class: z.array(z.string().meta({ examples: [['Contract', 'Invoice']] })).exactOptional(),
      Code: z
        .string()
        .meta({ examples: ['COD'] })
        .exactOptional(),
      Comment: z
        .string()
        .meta({ examples: ['my document'] })
        .exactOptional(),
      Date: z
        .string()
        .meta({ examples: ['20161203'] })
        .exactOptional(),
      Extension: z
        .string()
        .meta({ examples: ['png'] })
        .exactOptional(),
      Id: z
        .string()
        .meta({ examples: ['P45IHFA'] })
        .exactOptional(),
      Title: z
        .string()
        .meta({ examples: ['Facture décembre'] })
        .exactOptional(),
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
  .input(
    z.object({
      id: z.string().meta({ examples: ['P15646IFHA476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(
    z.object({
      Access: z
        .array(
          z.object({
            DownloadedOn: z
              .string()
              .meta({ examples: ['20210205'] })
              .exactOptional(),
            FirstName: z
              .string()
              .meta({ examples: ['Martin'] })
              .exactOptional(),
            Name: z
              .string()
              .meta({ examples: ['Dupond'] })
              .exactOptional(),
            SeenOn: z
              .string()
              .meta({ examples: ['20180201'] })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      Author: z
        .string()
        .meta({ examples: ['Antoine Dupond'] })
        .exactOptional(),
      Class: z.array(z.string().meta({ examples: [['Contract', 'Invoice']] })).exactOptional(),
      Code: z
        .string()
        .meta({ examples: ['COD'] })
        .exactOptional(),
      Comment: z
        .string()
        .meta({ examples: ['my document'] })
        .exactOptional(),
      Date: z
        .string()
        .meta({ examples: ['20161203'] })
        .exactOptional(),
      Extension: z
        .string()
        .meta({ examples: ['png'] })
        .exactOptional(),
      Id: z
        .string()
        .meta({ examples: ['P45IHFA'] })
        .exactOptional(),
      Title: z
        .string()
        .meta({ examples: ['Facture décembre'] })
        .exactOptional(),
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
  .input(
    z.object({
      id: z.string().meta({ examples: ['P15646IFHA476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(
    z.object({
      Accounting: z
        .object({
          AccountedOn: z
            .string()
            .meta({ examples: ['20181202'] })
            .exactOptional(),
          Workbook: z
            .enum([
              'customer',
              'provider',
              'bank',
              'cashWoucher',
              'fiscal',
              'insurance',
              'social',
              'other',
              'permanent',
            ])
            .meta({ examples: ['fiscal'] })
            .exactOptional(),
          YearMonth: z
            .string()
            .meta({ examples: [201802] })
            .exactOptional(),
        })
        .exactOptional(),
      Author: z
        .string()
        .meta({ examples: ['Antoine Dupond'] })
        .exactOptional(),
      Class: z.array(z.string().meta({ examples: [['Contract', 'Invoice']] })).exactOptional(),
      Code: z
        .string()
        .meta({ examples: ['COD'] })
        .exactOptional(),
      Comment: z
        .string()
        .meta({ examples: ['my document'] })
        .exactOptional(),
      Date: z
        .string()
        .meta({ examples: ['20161203'] })
        .exactOptional(),
      Extension: z
        .string()
        .meta({ examples: ['png'] })
        .exactOptional(),
      Id: z
        .string()
        .meta({ examples: ['P45IHFA'] })
        .exactOptional(),
      Title: z
        .string()
        .meta({ examples: ['Facture décembre'] })
        .exactOptional(),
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
  .input(
    z.object({
      id: z.string().meta({ examples: ['P15646IFHA476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(
    z.object({
      Author: z
        .string()
        .meta({ examples: ['Antoine Dupond'] })
        .exactOptional(),
      Class: z
        .array(z.string())
        .meta({ examples: [['Contract', 'Invoice']] })
        .exactOptional(),
      Code: z
        .string()
        .meta({ examples: ['COD'] })
        .exactOptional(),
      Comment: z
        .string()
        .meta({ examples: ['my document'] })
        .exactOptional(),
      Date: z
        .string()
        .meta({ examples: ['20161203'] })
        .exactOptional(),
      Extension: z
        .string()
        .meta({ examples: ['png'] })
        .exactOptional(),
      File: z
        .object({
          Content64Encoded: z
            .string()
            .meta({ examples: ['JFOJAOJF='] })
            .exactOptional(),
        })
        .exactOptional(),
      Id: z
        .string()
        .meta({ examples: ['P45IHFA'] })
        .exactOptional(),
      Title: z
        .string()
        .meta({ examples: ['Facture décembre'] })
        .exactOptional(),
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
    z.object({
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      SSNumber: z.string().exactOptional(),
      EmployeeNumber: z.string().exactOptional(),
      WithContractingPartner: z.string().exactOptional(),
    }),
  )
  .output(z.array(EmployeeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdEmployeesAll = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/employees/all',
    description: 'Returns folders with Id and employee data (even archived)',
    successDescription: 'A list of employees folders',
  })
  .input(
    z.object({
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      SSNumber: z.string().exactOptional(),
      EmployeeNumber: z.string().exactOptional(),
      WithContractingPartner: z.string().exactOptional(),
    }),
  )
  .output(z.array(EmployeeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdEmployers = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/employers',
    description: 'Returns folders with Id and employer data',
    successDescription: 'A list of employees folders',
  })
  .input(
    z.object({
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      EmployeeNumber: z.string().exactOptional(),
      WithContractingPartner: z.string().exactOptional(),
    }),
  )
  .output(z.array(EmployeeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdEmployersAll = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/employers/all',
    description: 'Returns folders with Id and employer data (even archived)',
    successDescription: 'A list of employees folders',
  })
  .input(
    z.object({
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      EmployeeNumber: z.string().exactOptional(),
      WithContractingPartner: z.string().exactOptional(),
    }),
  )
  .output(z.array(EmployeeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdExtend = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/extend',
    description: 'read the data of a space',
    successDescription: 'A space',
  })
  .input(z.object({ spaceId: z.string().meta({ examples: ['P156HUFHA476'] }) }))
  .output(
    z.object({
      Extend: z
        .object({})
        .meta({ examples: [{ test: 'test' }] })
        .exactOptional(),
      Id: z
        .string()
        .meta({ examples: ['P12345'] })
        .exactOptional(),
      ModificationDate: z
        .string()
        .meta({ examples: ['20190325125042'] })
        .exactOptional(),
      Name: z
        .string()
        .meta({ examples: ['Mon Entreprise'] })
        .exactOptional(),
      Type: z
        .enum(['private', 'enterprise', 'company', 'association'])
        .meta({ examples: ['company'] })
        .exactOptional(),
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
  .input(z.object({ spaceId: z.string().meta({ examples: ['P156HUFHA476'] }) }))
  .output(
    z.object({
      Id: z
        .string()
        .meta({ examples: ['P1234'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFolders = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders',
    description: 'Returns folders of the space',
    successDescription: 'A list of folders',
  })
  .input(
    z.object({
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      Name: z
        .string()
        .meta({ examples: ['Secrétariat juridique'] })
        .exactOptional(),
      Keywords: z
        .string()
        .meta({ examples: ['juridique'] })
        .exactOptional(),
      RootFolders: z
        .literal('all')
        .meta({ examples: ['all'] })
        .exactOptional(),
      Range: z
        .string()
        .meta({ examples: ['10-19'] })
        .exactOptional(),
      Class: z
        .string()
        .meta({ examples: ['social'] })
        .exactOptional(),
    }),
  )
  .output(z.array(FolderSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersAll = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/all',
    description: 'Returns folders of the space (even archived)',
    successDescription: 'A list of folders',
  })
  .input(
    z.object({
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      Name: z
        .string()
        .meta({ examples: ['Secrétariat juridique'] })
        .exactOptional(),
      Range: z
        .string()
        .meta({ examples: ['10-19'] })
        .exactOptional(),
      Keywords: z
        .string()
        .meta({ examples: ['juridique'] })
        .exactOptional(),
      Class: z
        .string()
        .meta({ examples: ['social'] })
        .exactOptional(),
    }),
  )
  .output(z.array(FolderSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesSpaceIdFoldersFolderIdBankStatementsDocumentId = os
  .route({
    method: 'DELETE',
    path: '/spaces/{spaceId}/folders/{folderId}/bank-statements/{documentId}',
    description: 'delete a bank statement',
    successStatus: 204,
  })
  .input(
    z.object({
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdFoldersFolderIdBankStatementsDocumentId = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/folders/{folderId}/bank-statements/{documentId}',
    description: 'modify a bank statement',
    successStatus: 204,
  })
  .input(
    z.object({
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      Balance: z
        .number()
        .meta({ examples: [1352.63] })
        .exactOptional(),
      Number: z
        .number()
        .meta({ examples: ['10015848'] })
        .exactOptional(),
      StatementDate: z
        .string()
        .meta({ examples: ['20160801'] })
        .exactOptional(),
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
  .input(
    z.object({
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdFoldersFolderIdContractualDocumentsDocumentId = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/folders/{folderId}/contractual-documents/{documentId}',
    description: 'modify a contractual document',
    successStatus: 204,
  })
  .input(
    z.object({
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      Amount: z
        .string()
        .meta({ examples: ['1001.36'] })
        .exactOptional(),
      Designation: z
        .string()
        .meta({ examples: ['contrat client'] })
        .exactOptional(),
      Reference: z
        .string()
        .meta({ examples: ['151465AFHIA'] })
        .exactOptional(),
      StartDate: z
        .string()
        .meta({ examples: ['20181128'] })
        .exactOptional(),
      Type: z
        .enum([
          'contract',
          'engagement-letter',
          'amendment',
          'purchase-order',
          'delivery-order',
          'quotation',
          'other',
        ])
        .meta({ examples: ['quotation'] })
        .exactOptional(),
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
  .input(
    z.object({
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdFoldersFolderIdCorporateTaxDeclarationsDocumentId = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/folders/{folderId}/corporate-tax-declarations/{documentId}',
    description: 'modify a coporate tax declaration',
    successStatus: 204,
  })
  .input(
    z.object({
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      Amount: z
        .float32()
        .meta({ examples: [132.63] })
        .exactOptional(),
      DeclarationDate: z
        .string()
        .meta({ examples: ['20160801'] })
        .exactOptional(),
      Order: z
        .enum(['1st advance', '2nd advance', '3rd advance', '4th advance', 'regularization'])
        .meta({ examples: ['1st advance'] })
        .exactOptional(),
      Rate: z
        .float32()
        .meta({ examples: [10.63] })
        .exactOptional(),
      TaxBase: z
        .float32()
        .meta({ examples: [123.36] })
        .exactOptional(),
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
  .input(
    z.object({
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdFoldersFolderIdExpenseProofsDocumentId = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/folders/{folderId}/expense-proofs/{documentId}',
    description: 'modify an expense report',
    successStatus: 204,
  })
  .input(
    z.object({
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      Account: z
        .enum(['CAB', 'IKM', 'PRK', 'TXI', 'VOY', 'PTT', 'FHR', 'DIV', 'RES'])
        .meta({ examples: ['CAB'] })
        .exactOptional(),
      ArchivalDate: z
        .string()
        .meta({ examples: [20211231] })
        .exactOptional(),
      BeforeVAT: z
        .number()
        .meta({ examples: [1000] })
        .exactOptional(),
      ExpenseDate: z
        .string()
        .meta({ examples: ['20200202'] })
        .exactOptional(),
      ExpenseReportId: z
        .string()
        .meta({ examples: ['PFOIAHF874984'] })
        .exactOptional(),
      Provider: z
        .string()
        .meta({ examples: ['G7'] })
        .exactOptional(),
      Reason: z
        .string()
        .meta({ examples: ['taxi'] })
        .exactOptional(),
      Status: z
        .enum(['R', 'V', 'W'])
        .meta({ examples: ['R'] })
        .exactOptional(),
      VAT: z
        .number()
        .meta({ examples: [19.5] })
        .exactOptional(),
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
  .input(
    z.object({
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdFoldersFolderIdExpenseReportsDocumentId = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/folders/{folderId}/expense-reports/{documentId}',
    description: 'modify an expense report',
    successStatus: 204,
  })
  .input(
    z.object({
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      BeforeVAT: z
        .number()
        .meta({ examples: [1000] })
        .exactOptional(),
      ExpenseDate: z
        .string()
        .meta({ examples: ['20200202'] })
        .exactOptional(),
      InclVAT: z
        .number()
        .meta({ examples: [1200] })
        .exactOptional(),
      ProcessingDate: z
        .string()
        .meta({ examples: ['20200203'] })
        .exactOptional(),
      VAT: z
        .number()
        .meta({ examples: [19.5] })
        .exactOptional(),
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
  .input(
    z.object({
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdFoldersFolderIdInvoicesDocumentId = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/folders/{folderId}/invoices/{documentId}',
    description: 'modify a invoice',
    successStatus: 204,
  })
  .input(
    z.object({
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      BeforeVAT: z
        .number()
        .meta({ examples: [1000] })
        .exactOptional(),
      DueDate: z
        .string()
        .meta({ examples: [20190130] })
        .exactOptional(),
      InclVAT: z
        .number()
        .meta({ examples: [1200] })
        .exactOptional(),
      InvoiceDate: z
        .string()
        .meta({ examples: ['20200202'] })
        .exactOptional(),
      Number: z
        .string()
        .meta({ examples: ['036459879874'] })
        .exactOptional(),
      PaymentDate: z
        .string()
        .meta({ examples: [20190131] })
        .exactOptional(),
      Type: z
        .enum([
          'commercial-invoice',
          'credit-note',
          'amending-invoice',
          'self-billing',
          'credit-self-billing',
          'down-payment-invoice',
          'informations-invoice',
        ])
        .meta({ examples: ['commercial-invoice'] })
        .exactOptional(),
      VAT: z
        .number()
        .meta({ examples: [19.5] })
        .exactOptional(),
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
  .input(
    z.object({
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
    }),
  )
  .output(
    z.intersection(
      PayrollSchema,
      z.object({
        PayrollId: z
          .string()
          .meta({ examples: ['PJOFAP2089'] })
          .exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesSpaceIdFoldersFolderIdOtherTaxesDocumentId = os
  .route({
    method: 'DELETE',
    path: '/spaces/{spaceId}/folders/{folderId}/other-taxes/{documentId}',
    description: 'delete a tax declaration',
    successStatus: 204,
  })
  .input(
    z.object({
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdFoldersFolderIdOtherTaxesDocumentId = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/folders/{folderId}/other-taxes/{documentId}',
    description: 'modify an other tax declaration',
    successStatus: 204,
  })
  .input(
    z.object({
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      Amount: z
        .float32()
        .meta({ examples: [132.63] })
        .exactOptional(),
      DeclarationDate: z
        .string()
        .meta({ examples: ['20160801'] })
        .exactOptional(),
      Reference: z
        .string()
        .meta({ examples: ['décla CFE'] })
        .exactOptional(),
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
  .input(
    z.object({
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdFoldersFolderIdPayrollsDocumentId = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/folders/{folderId}/payrolls/{documentId}',
    description: 'modify a payroll',
    successStatus: 204,
  })
  .input(
    z.object({
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      Begin: z
        .string()
        .meta({ examples: ['20160801'] })
        .exactOptional(),
      EmployeeContributions: z
        .float32()
        .meta({ examples: [1352.63] })
        .exactOptional(),
      EmployerContributions: z
        .float32()
        .meta({ examples: [132.63] })
        .exactOptional(),
      End: z
        .string()
        .meta({ examples: ['20160831'] })
        .exactOptional(),
      NetAmount: z
        .float32()
        .meta({ examples: [1005.63] })
        .exactOptional(),
      TotalGrossAmount: z
        .float32()
        .meta({ examples: [1548.63] })
        .exactOptional(),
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
  .input(
    z.object({
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
    }),
  )
  .output(
    z.object({
      Id: z
        .string()
        .meta({ examples: ['T1234'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesSpaceIdFoldersFolderIdPayslipsDocumentId = os
  .route({
    method: 'DELETE',
    path: '/spaces/{spaceId}/folders/{folderId}/payslips/{documentId}',
    description: 'delete a payslip',
    successStatus: 204,
  })
  .input(
    z.object({
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdFoldersFolderIdPayslipsDocumentId = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/folders/{folderId}/payslips/{documentId}',
    description: 'modify a payslip',
    successStatus: 204,
  })
  .input(
    z.object({
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      Begin: z
        .string()
        .meta({ examples: ['20160801'] })
        .exactOptional(),
      EmployeeContributions: z
        .float32()
        .meta({ examples: [2000.5] })
        .exactOptional(),
      EmployerContributions: z
        .float32()
        .meta({ examples: [400.5] })
        .exactOptional(),
      End: z
        .string()
        .meta({ examples: ['20160831'] })
        .exactOptional(),
      FixedGrossAmount: z
        .float32()
        .meta({ examples: [1352.63] })
        .exactOptional(),
      NetAmount: z
        .float32()
        .meta({ examples: [1005.63] })
        .exactOptional(),
      TotalGrossAmount: z
        .float32()
        .meta({ examples: [1548.63] })
        .exactOptional(),
      Vacation: z
        .float32()
        .meta({ examples: [20.5] })
        .exactOptional(),
      VariableGrossAmount: z
        .float32()
        .meta({ examples: [132.63] })
        .exactOptional(),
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
  .input(
    z.object({
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdFoldersFolderIdSocialContractsDocumentId = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/folders/{folderId}/social-contracts/{documentId}',
    description: 'modify a social contract',
    successStatus: 204,
  })
  .input(
    z.object({
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      ContractDate: z
        .string()
        .meta({ examples: ['20190202'] })
        .exactOptional(),
      ContractDuration: z
        .string()
        .meta({ examples: ['6 mois'] })
        .exactOptional(),
      ContractualChange: z
        .string()
        .meta({ examples: ['augmentation'] })
        .exactOptional(),
      Position: z
        .string()
        .meta({ examples: ['cadre'] })
        .exactOptional(),
      WageDevelopments: z
        .float32()
        .meta({ examples: [1548.63] })
        .exactOptional(),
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
  .input(
    z.object({
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdFoldersFolderIdSocialDeclarationsDocumentId = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/folders/{folderId}/social-declarations/{documentId}',
    description: 'modify a social declaration',
    successStatus: 204,
  })
  .input(
    z.object({
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      Amount: z
        .float32()
        .meta({ examples: [132.63] })
        .exactOptional(),
      DeclarationDate: z
        .string()
        .meta({ examples: ['20160801'] })
        .exactOptional(),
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
  .input(
    z.object({
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdFoldersFolderIdVatDeclarationsDocumentId = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/folders/{folderId}/vat-declarations/{documentId}',
    description: 'modify a vat declaration',
    successStatus: 204,
  })
  .input(
    z.object({
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      Begin: z
        .string()
        .meta({ examples: ['20160801'] })
        .exactOptional(),
      CollectedVAT: z
        .float32()
        .meta({ examples: [1548.63] })
        .exactOptional(),
      CreditVAT: z
        .float32()
        .meta({ examples: [400.5] })
        .exactOptional(),
      DeductibleVAT: z
        .float32()
        .meta({ examples: [20.5] })
        .exactOptional(),
      End: z
        .string()
        .meta({ examples: ['20160831'] })
        .exactOptional(),
      ExemptTurnover: z
        .float32()
        .meta({ examples: [132.63] })
        .exactOptional(),
      Number: z
        .string()
        .meta({ examples: ['153126'] })
        .exactOptional(),
      PayableVAT: z
        .float32()
        .meta({ examples: [2000.5] })
        .exactOptional(),
      TaxableTurnover: z
        .float32()
        .meta({ examples: [1352.63] })
        .exactOptional(),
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
  .input(
    z.object({
      id: z.string().meta({ examples: ['T15646476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(
    z.intersection(
      z.intersection(
        FolderSchema,
        z.object({
          Id: z
            .string()
            .meta({ examples: ['T45IHFA'] })
            .exactOptional(),
        }),
      ),
      z.object({
        ModificationDate: z
          .string()
          .meta({ examples: ['20190325125042'] })
          .exactOptional(),
      }),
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
  .input(
    z.object({
      id: z.string().meta({ examples: ['T18784'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesSpaceIdFoldersIdAccountingYear = os
  .route({
    method: 'DELETE',
    path: '/spaces/{spaceId}/folders/{id}/accounting-year',
    description: 'delete an AccountingYear',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T18784'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdFoldersIdAccountingYear = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/folders/{id}/accounting-year',
    description:
      'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and AccountingYear data',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T18784'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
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
    z.object({
      id: z.string().meta({ examples: ['T15646IFHA476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      Date: z
        .string()
        .meta({ examples: ['20160321,null'] })
        .exactOptional(),
      FolderDate: z
        .string()
        .meta({ examples: ['20180306,null'] })
        .exactOptional(),
      Title: z
        .string()
        .meta({ examples: ['Accounting'] })
        .exactOptional(),
      Workbook: z
        .string()
        .meta({ examples: ['Accounting'] })
        .exactOptional(),
      Class: z
        .string()
        .meta({ examples: ['Invoice'] })
        .exactOptional(),
      AccountedOn: z
        .string()
        .meta({ examples: ['20180201,null'] })
        .exactOptional(),
      WithFolders: z
        .string()
        .meta({ examples: ['yes'] })
        .exactOptional(),
      Range: z
        .string()
        .meta({ examples: ['10-19'] })
        .exactOptional(),
    }),
  )
  .output(z.array(AccountingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdAccountingsJournal = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/accountings-journal',
    description: 'journal of accountings document delivered to a customer',
    successDescription: 'A list of accountings document (journal)',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T15646IFHA476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      DeliveryDate: z
        .string()
        .meta({ examples: ['20191123082536,null'] })
        .exactOptional(),
      AccountingDate: z
        .string()
        .meta({ examples: ['20170215,null'] })
        .exactOptional(),
      Number: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: ['12,17'] })
        .exactOptional(),
      Workbook: z
        .string()
        .meta({ examples: ['cashwoucher'] })
        .exactOptional(),
      YearMonth: z
        .string()
        .meta({ examples: ['201802'] })
        .exactOptional(),
      Class: z
        .string()
        .meta({ examples: ['invoice'] })
        .exactOptional(),
      Code: z
        .string()
        .meta({ examples: ['delivered'] })
        .exactOptional(),
      TargetFolderName: z
        .string()
        .meta({ examples: ['Exercice*'] })
        .exactOptional(),
    }),
  )
  .output(
    z.array(
      z.object({
        AccountingDate: z
          .string()
          .meta({ examples: ['20181123'] })
          .exactOptional(),
        AccountingDocumentId: z
          .string()
          .meta({ examples: ['P0I4UIBH91'] })
          .exactOptional(),
        Class: z
          .string()
          .meta({ examples: ['invoice'] })
          .exactOptional(),
        Code: z
          .string()
          .meta({ examples: ['delivered'] })
          .exactOptional(),
        DeliveryDate: z
          .string()
          .meta({ examples: ['20181123082356'] })
          .exactOptional(),
        Id: z
          .string()
          .meta({ examples: ['PJDAKAZ9299'] })
          .exactOptional(),
        Number: z
          .int()
          .meta({ examples: [12] })
          .exactOptional(),
        TargetFolder: z
          .object({
            Id: z
              .string()
              .meta({ examples: ['P90742HB'] })
              .exactOptional(),
            Name: z
              .string()
              .meta({ examples: ['Exercice clos le'] })
              .exactOptional(),
          })
          .exactOptional(),
        Workbook: z
          .enum([
            'customer',
            'provider',
            'bank',
            'cashWoucher',
            'fiscal',
            'insurance',
            'social',
            'other',
            'permanent',
          ])
          .meta({ examples: ['fiscal'] })
          .exactOptional(),
        YearMonth: z
          .string()
          .meta({ examples: ['201811'] })
          .exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdBank = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/bank',
    description: 'Returns folder with Id and bank data',
    successDescription: 'A bank folder',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T15646476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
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
  .input(
    z.object({
      id: z.string().meta({ examples: ['T18784'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdFoldersIdBank = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/folders/{id}/bank',
    description:
      'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Bank data',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T18784'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdBankStatements = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/bank-statements',
    description: 'Returns bank statements of the folder bank',
    successDescription: 'A list of bank statements of the folder bank',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T15646IFHA476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      Date: z
        .string()
        .meta({ examples: ['20160321, null'] })
        .exactOptional(),
      Number: z
        .string()
        .meta({ examples: ['201603'] })
        .exactOptional(),
      Range: z
        .string()
        .meta({ examples: ['10-19'] })
        .exactOptional(),
    }),
  )
  .output(z.array(BankStatementSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdFoldersIdBankStatements = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/folders/{id}/bank-statements',
    description: 'Add a bank statement in a folder bank',
    successStatus: 201,
    successDescription: 'Id of document created',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(
    z.object({
      Id: z
        .string()
        .meta({ examples: ['T1234'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdFoldersIdCollectiveDecision = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/folders/{id}/collective-decision',
    description:
      'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Collective Decision data',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T18784'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdCommonFolders = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/common-folders',
    description: 'Returns common folders of a folder',
    successDescription: 'A list of folders',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P15646IFHA476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      Name: z
        .string()
        .meta({ examples: ['Folder one'] })
        .exactOptional(),
      Keywords: z
        .string()
        .meta({ examples: ['juridique'] })
        .exactOptional(),
    }),
  )
  .output(z.array(FolderSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdFoldersIdCommonFolders = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/folders/{id}/common-folders',
    description: 'Add a common folder in another folder',
    successStatus: 201,
    successDescription: 'Id of folder created',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(
    z.object({
      Id: z
        .string()
        .meta({ examples: ['T1234'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdCommonFoldersAll = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/common-folders/all',
    description: 'Returns common folders (even archived) of a folder',
    successDescription: 'A list of folders',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P15646IFHA476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      Name: z
        .string()
        .meta({ examples: ['Folder one'] })
        .exactOptional(),
      Keywords: z
        .string()
        .meta({ examples: ['juridique'] })
        .exactOptional(),
    }),
  )
  .output(z.array(FolderSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdContractingPartner = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/contracting-partner',
    description: 'Returns all contracting partners of a contract',
    successDescription: 'A list of contracting partners',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T15646IFHA476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(
    z.array(
      z.object({
        Class: z
          .enum(['CompanyEntity', 'Person'])
          .meta({ examples: ['Person'] })
          .exactOptional(),
        Id: z
          .string()
          .meta({ examples: ['P12345'] })
          .exactOptional(),
        Role: z
          .string()
          .meta({ examples: ['employee'] })
          .exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdContractingPartnerSpace = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/contracting-partner/space',
    description: 'Returns collector space of a contract',
    successDescription: 'A list of contracting partners',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T15646IFHA476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(
    z.array(
      z.object({
        Class: z
          .enum(['CompanyEntity', 'Person'])
          .meta({ examples: ['Person'] })
          .exactOptional(),
        Id: z
          .string()
          .meta({ examples: ['P12345'] })
          .exactOptional(),
        Role: z
          .string()
          .meta({ examples: ['employee'] })
          .exactOptional(),
      }),
    ),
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
    z.object({
      id: z.string().meta({ examples: ['T15646IFHA476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      Date: z
        .string()
        .meta({ examples: ['20160321,null'] })
        .exactOptional(),
      FolderDate: z
        .string()
        .meta({ examples: ['20180306,null'] })
        .exactOptional(),
      Type: z
        .enum([
          'contract',
          'engagement-letter',
          'amendment',
          'purchase-order',
          'delivery-order',
          'quotation',
          'other',
        ])
        .meta({ examples: ['amendment'] })
        .exactOptional(),
      Range: z
        .string()
        .meta({ examples: ['10-19'] })
        .exactOptional(),
    }),
  )
  .output(z.array(ContractualDocumentSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdFoldersIdContractualDocuments = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/folders/{id}/contractual-documents',
    description: 'Add a document in a folder',
    successStatus: 201,
    successDescription: 'Id of document created',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(
    z.object({
      Id: z
        .string()
        .meta({ examples: ['T1234'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdContractualRelationship = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/contractual-relationship',
    description: 'Returns folder with Id and contractual-relationship data',
    successDescription: 'A contractual relationship folder',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T15646476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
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
    z.object({
      id: z.string().meta({ examples: ['T15646IFHA476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      Date: z
        .string()
        .meta({ examples: ['20160321, null'] })
        .exactOptional(),
      Range: z
        .string()
        .meta({ examples: ['10-19'] })
        .exactOptional(),
    }),
  )
  .output(z.array(CorporateTaxDeclarationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdFoldersIdCoporateTaxDeclarations = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/folders/{id}/coporate-tax-declarations',
    description: 'Add a corporate tax declaration',
    successStatus: 201,
    successDescription: 'Id of document created',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(
    z.object({
      Id: z
        .string()
        .meta({ examples: ['T1234'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdCustomer = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/customer',
    description: 'Returns folder with Id and customer data',
    successDescription: 'A customer folder',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T15646476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(
    z.intersection(
      CustomerSchema,
      z.object({
        Actors: z
          .array(
            z.object({
              Active: z
                .string()
                .meta({ examples: ['no'] })
                .exactOptional(),
              IsAdmin: z
                .string()
                .meta({ examples: ['yes'] })
                .exactOptional(),
              MemberId: z
                .string()
                .meta({ examples: ['P12345'] })
                .exactOptional(),
              Name: z
                .string()
                .meta({ examples: ['Antoine Dupond'] })
                .exactOptional(),
              Role: z
                .string()
                .meta({ examples: ['collaborator'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        ClientSpaceId: z
          .string()
          .meta({ examples: ['PDHIADHIA'] })
          .exactOptional(),
        PortfolioId: z
          .string()
          .meta({ examples: ['PJFAIOJFR'] })
          .exactOptional(),
        SecondaryPortfolioIds: z
          .array(z.string().meta({ examples: ['PJFAIOJFR'] }))
          .exactOptional(),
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
  .input(
    z.object({
      id: z.string().meta({ examples: ['T18784'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdFoldersIdCustomer = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/folders/{id}/customer',
    description:
      'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Customer data',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T18784'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdDeliveriesJournal = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/deliveries-journal',
    description: 'journal of documents delivered to a customer',
    successDescription: 'A list of document (journal)',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T15646IFHA476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      DeliveryDate: z
        .string()
        .meta({ examples: ['20191123082536,null'] })
        .exactOptional(),
      AccountingDate: z
        .string()
        .meta({ examples: ['20170215,null'] })
        .exactOptional(),
      Number: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: ['12,17'] })
        .exactOptional(),
      Class: z
        .string()
        .meta({ examples: ['invoice'] })
        .exactOptional(),
      TargetFolderName: z
        .string()
        .meta({ examples: ['Exercice*'] })
        .exactOptional(),
    }),
  )
  .output(
    z.array(
      z.object({
        Author: z
          .string()
          .meta({ examples: ['Dupond'] })
          .exactOptional(),
        Class: z
          .string()
          .meta({ examples: ['invoice'] })
          .exactOptional(),
        DeleteDate: z
          .string()
          .meta({ examples: ['20220223'] })
          .exactOptional(),
        DeliveryDate: z
          .string()
          .meta({ examples: ['20181123082356'] })
          .exactOptional(),
        Id: z
          .string()
          .meta({ examples: ['PJDAKAZ9299'] })
          .exactOptional(),
        Number: z
          .int()
          .meta({ examples: [12] })
          .exactOptional(),
        TargetFolder: z
          .object({
            Id: z
              .string()
              .meta({ examples: ['P90742HB'] })
              .exactOptional(),
            Name: z
              .string()
              .meta({ examples: ['Exercice clos le'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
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
    z.object({
      id: z.string().meta({ examples: ['T15646IFHA476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      Date: z
        .string()
        .meta({ examples: ['20160321,null'] })
        .exactOptional(),
      Title: z
        .string()
        .meta({ examples: ['Facture EDF'] })
        .exactOptional(),
      FolderDate: z
        .string()
        .meta({ examples: ['20180306,null'] })
        .exactOptional(),
      Class: z
        .string()
        .meta({ examples: ['Contract'] })
        .exactOptional(),
      Range: z
        .string()
        .meta({ examples: ['10-19'] })
        .exactOptional(),
    }),
  )
  .output(z.array(DocumentSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdFoldersIdDocuments = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/folders/{id}/documents',
    description: 'Add a document in a folder',
    successStatus: 201,
    successDescription: 'Id of document created',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(
    z.object({
      Id: z
        .string()
        .meta({ examples: ['P1234'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdFoldersIdDocumentsDocumentIdDetach = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/folders/{id}/documents/{documentId}/detach',
    description: 'Detach a doc of a folder',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P18784'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdEmployee = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/employee',
    description: 'Returns folder with Id and employee data',
    successDescription: 'An employee folder',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T15646476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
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
  .input(
    z.object({
      id: z.string().meta({ examples: ['T18784'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdFoldersIdEmployee = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/folders/{id}/employee',
    description:
      'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Employee data',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T18784'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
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
    z.object({
      id: z.string().meta({ examples: ['T15646IFHA476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      Date: z
        .string()
        .meta({ examples: ['20160321,null'] })
        .exactOptional(),
      FolderDate: z
        .string()
        .meta({ examples: ['20180306,null'] })
        .exactOptional(),
      Status: z
        .enum(['R', 'W', 'V'])
        .meta({ examples: ['R'] })
        .exactOptional(),
      NoExpenseReport: z
        .stringbool()
        .meta({ examples: ['1'] })
        .exactOptional(),
      Range: z
        .string()
        .meta({ examples: ['10-19'] })
        .exactOptional(),
    }),
  )
  .output(z.array(ExpenseProofSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdFoldersIdExpenseProofs = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/folders/{id}/expense-proofs',
    description: 'Add a expense proof in a folder followup or exchange',
    successStatus: 201,
    successDescription: 'Id of expense proof created',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(
    z.object({
      Id: z
        .string()
        .meta({ examples: ['T1234'] })
        .exactOptional(),
    }),
  )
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
    z.object({
      id: z.string().meta({ examples: ['T15646IFHA476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      Date: z
        .string()
        .meta({ examples: ['20160321,null'] })
        .exactOptional(),
      FolderDate: z
        .string()
        .meta({ examples: ['20180306,null'] })
        .exactOptional(),
      WithExtend: z
        .enum(['true', 'false'])
        .meta({ examples: ['true'] })
        .exactOptional(),
      Range: z
        .string()
        .meta({ examples: ['10-19'] })
        .exactOptional(),
      ProcessingDate: z
        .string()
        .meta({ examples: ['20180526,null'] })
        .exactOptional(),
      ExpenseDate: z
        .any()
        .meta({ examples: ['20180526,null'] })
        .exactOptional(),
      SortOrder: z
        .enum(['asc', 'desc'])
        .meta({ examples: ['asc'] })
        .exactOptional(),
      SortName: z
        .enum(['ExpenseDate', 'InclVAT', 'Title'])
        .meta({ examples: ['ExpenseDate'] })
        .exactOptional(),
    }),
  )
  .output(z.array(ExpenseReportSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdFoldersIdExpenseReports = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/folders/{id}/expense-reports',
    description: 'Add a expense report in a folder followup',
    successStatus: 201,
    successDescription: 'Id of expense report created',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(
    z.object({
      Id: z
        .string()
        .meta({ examples: ['T1234'] })
        .exactOptional(),
    }),
  )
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
    z.object({
      id: z.string().meta({ examples: ['T15646IFHA476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      expenseReportId: z.string().meta({ examples: ['P156HUFHA476'] }),
      Date: z
        .string()
        .meta({ examples: ['20160321'] })
        .exactOptional(),
      Status: z
        .enum(['R', 'W', 'V'])
        .meta({ examples: ['R'] })
        .exactOptional(),
      FolderDate: z
        .string()
        .meta({ examples: [20180202000000] })
        .exactOptional(),
    }),
  )
  .output(z.array(ExpenseProofSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdInsurance = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/insurance',
    description: 'Returns folder with Id and insurance data',
    successDescription: 'An insurance folder',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T15646476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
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
  .input(
    z.object({
      id: z.string().meta({ examples: ['T18784'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdFoldersIdInsurance = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/folders/{id}/insurance',
    description:
      'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Insurance data',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T18784'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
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
    z.object({
      id: z.string().meta({ examples: ['T15646IFHA476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      Title: z
        .string()
        .meta({ examples: ['factrure'] })
        .exactOptional(),
      Date: z
        .string()
        .meta({ examples: ['20160321,null'] })
        .exactOptional(),
      Number: z
        .string()
        .meta({ examples: [23585] })
        .exactOptional(),
      InclVAT: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: ['100.50,123.69'] })
        .exactOptional(),
      BeforeVAT: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: ['102.50,123.69'] })
        .exactOptional(),
      DueDate: z
        .string()
        .meta({ examples: ['20201231,20211231'] })
        .exactOptional(),
      PaymentDate: z
        .string()
        .meta({ examples: ['20201201,20211201'] })
        .exactOptional(),
      InvoiceDate: z
        .string()
        .meta({ examples: ['20201201'] })
        .exactOptional(),
      FolderDate: z
        .string()
        .meta({ examples: ['20180306,null'] })
        .exactOptional(),
      AccountedOn: z
        .string()
        .meta({ examples: ['20220101'] })
        .exactOptional(),
      WithExtend: z
        .string()
        .meta({ examples: ['202102,null'] })
        .exactOptional(),
      Extend: z
        .string()
        .meta({
          examples: [
            '[{"Name":"field1","Equals":"test"},{"Name":"field2","Start":"20180101"},{"Name":"field3","End":"20190101"}]',
          ],
        })
        .exactOptional(),
      Range: z
        .string()
        .meta({ examples: ['10-19'] })
        .exactOptional(),
      SortOrder: z
        .enum(['asc', 'desc'])
        .meta({ examples: ['asc'] })
        .exactOptional(),
      SortName: z
        .enum(['DueDate', 'PaymentDate', 'InvoiceDate', 'InclVAT', 'Contracting', 'Title'])
        .meta({ examples: ['PaymentDate'] })
        .exactOptional(),
    }),
  )
  .output(z.array(InvoiceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdFoldersIdInvoices = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/folders/{id}/invoices',
    description: 'Add a invoice in a folder of a customer or a provider',
    successStatus: 201,
    successDescription: 'Id of invoice created',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(
    z.object({
      Id: z
        .string()
        .meta({ examples: ['T1234'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdLegalEntity = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/legal-entity',
    description: 'Returns legal entity of a follow up folder',
    successDescription: 'legal entity of the folder',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T15646IFHA476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(
    z.object({
      Class: z
        .enum(['CompanyEntity', 'Person'])
        .meta({ examples: ['Person'] })
        .exactOptional(),
      Id: z
        .string()
        .meta({ examples: ['P12345'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdLoan = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/loan',
    description: 'Returns folder with Id and loan data',
    successDescription: 'A loan folder',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T15646476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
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
  .input(
    z.object({
      id: z.string().meta({ examples: ['T18784'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdFoldersIdLoan = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/folders/{id}/loan',
    description:
      'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Loan data',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T18784'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdMessages = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/messages',
    description: 'Returns messages of the folder',
    successDescription: 'A list of messages',
  })
  .input(
    z.object({
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      id: z.string().meta({ examples: ['P18784'] }),
      Text: z
        .string()
        .meta({ examples: ['*welcom*'] })
        .exactOptional(),
      Range: z
        .string()
        .meta({ examples: ['10-19'] })
        .exactOptional(),
      MessageDate: z
        .string()
        .meta({ examples: ['20190202'] })
        .exactOptional(),
    }),
  )
  .output(z.array(MessageSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdFoldersIdMessages = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/folders/{id}/messages',
    description: 'Write a message in the journal of a folder',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P18784'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdMessagesMessageId = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/messages/{messageId}',
    description: 'Returns message with Id',
    successDescription: 'A message',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T15646476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      messageId: z.string().meta({ examples: ['TJOFJAFA8Y'] }),
    }),
  )
  .output(
    z.intersection(
      z.intersection(
        MessageSchema,
        z.object({
          Id: z
            .string()
            .meta({ examples: ['T45IHFA'] })
            .exactOptional(),
        }),
      ),
      z.object({
        ModificationDate: z
          .string()
          .meta({ examples: ['20190325125042'] })
          .exactOptional(),
      }),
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
  .input(
    z.object({
      id: z.string().meta({ examples: ['P18784'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      messageId: z.string().meta({ examples: ['TJOFJAFA8Y'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdNominativeSocialDeclarations = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/nominative-social-declarations',
    description: 'Returns nominative social declarations of the folder social',
    successDescription: 'A list of nominative social declarations of the folder social',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T15646IFHA476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      Date: z
        .string()
        .meta({ examples: ['20160321, null'] })
        .exactOptional(),
      Range: z
        .string()
        .meta({ examples: ['10-19'] })
        .exactOptional(),
    }),
  )
  .output(
    z.array(
      z.intersection(
        PayrollSchema,
        z.object({
          PayrollId: z
            .string()
            .meta({ examples: ['PJOFAP2089'] })
            .exactOptional(),
        }),
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdOtherTaxes = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/other-taxes',
    description: 'Returns other taxes declarations',
    successDescription: 'A list of other taxes declarations',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T15646IFHA476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      Date: z
        .string()
        .meta({ examples: ['20160321, null'] })
        .exactOptional(),
      Range: z
        .string()
        .meta({ examples: ['10-19'] })
        .exactOptional(),
    }),
  )
  .output(z.array(OtherTaxSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdFoldersIdOtherTaxes = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/folders/{id}/other-taxes',
    description: 'Add a tax declaration',
    successStatus: 201,
    successDescription: 'Id of document created',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(
    z.object({
      Id: z
        .string()
        .meta({ examples: ['T1234'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdPasswords = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/passwords',
    description: 'Returns identifiers/passwords of the folder',
    successDescription: 'A list of passwords',
  })
  .input(
    z.object({
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      id: z.string().meta({ examples: ['P18784'] }),
    }),
  )
  .output(
    z.array(
      z.intersection(
        PasswordSchema,
        z.object({
          Id: z
            .string()
            .meta({ examples: ['TJVPJAJJAFA'] })
            .exactOptional(),
        }),
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdFoldersIdPasswords = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/folders/{id}/passwords',
    description: 'Write a identifier/password in aa folder',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P18784'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdPasswordsPasswordId = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/passwords/{passwordId}',
    description: 'Returns password with Id',
    successDescription: 'A password',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T15646476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      passwordId: z.string().meta({ examples: ['TJOFJAFA8Y'] }),
    }),
  )
  .output(
    z.intersection(
      PasswordSchema,
      z.object({
        Id: z
          .string()
          .meta({ examples: ['T45IHFA'] })
          .exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesSpaceIdFoldersIdPasswordsPasswordId = os
  .route({
    method: 'DELETE',
    path: '/spaces/{spaceId}/folders/{id}/passwords/{passwordId}',
    description: 'delete a password',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P18784'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      passwordId: z.string().meta({ examples: ['TJOFJAFA8Y'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdFoldersIdPasswordsPasswordId = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/folders/{id}/passwords/{passwordId}',
    description: 'Modify a Password',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P18784'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      passwordId: z.string().meta({ examples: ['TJOFJAFA8Y'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdPayrolls = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/payrolls',
    description: 'Returns payrolls of the folder social',
    successDescription: 'A list of payrolls of the folder social',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T15646IFHA476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      Date: z
        .string()
        .meta({ examples: ['20160321, null'] })
        .exactOptional(),
      Begin: z
        .string()
        .meta({ examples: ['20160321,null'] })
        .exactOptional(),
      End: z
        .string()
        .meta({ examples: ['20160321,null'] })
        .exactOptional(),
      Range: z
        .string()
        .meta({ examples: ['10-19'] })
        .exactOptional(),
    }),
  )
  .output(z.array(PayrollSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdFoldersIdPayrolls = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/folders/{id}/payrolls',
    description: 'Add a payroll in a folder social',
    successStatus: 201,
    successDescription: 'Id of document created',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(
    z.object({
      Id: z
        .string()
        .meta({ examples: ['T1234'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdFoldersIdPayrollsPayrollIdNominativeSocialDeclaration = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/folders/{id}/payrolls/{payrollId}/nominative-social-declaration',
    description: 'Add a nominative social declaration in a folder social',
    successStatus: 201,
    successDescription: 'Id of document created',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      payrollId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(
    z.object({
      Id: z
        .string()
        .meta({ examples: ['T1234'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesSpaceIdFoldersIdPayrollsPayrollIdNominativeSocialDeclaration = os
  .route({
    method: 'DELETE',
    path: '/spaces/{spaceId}/folders/{id}/payrolls/{payrollId}/nominative-social-declaration',
    description: 'delete a nominative social declaration in a folder social',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      payrollId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdPayslips = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/payslips',
    description: 'Returns payslips of the folder employee',
    successDescription: 'A list of payslips of the folder employee',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T15646IFHA476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      Date: z
        .string()
        .meta({ examples: ['20160321, null'] })
        .exactOptional(),
      Range: z
        .string()
        .meta({ examples: ['10-19'] })
        .exactOptional(),
    }),
  )
  .output(z.array(PaySlipSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdFoldersIdPayslips = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/folders/{id}/payslips',
    description: 'Add a payslip in a folder employee',
    successStatus: 201,
    successDescription: 'Id of document created',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(
    z.object({
      Id: z
        .string()
        .meta({ examples: ['T1234'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesSpaceIdFoldersIdPortfolioPortfolioId = os
  .route({
    method: 'DELETE',
    path: '/spaces/{spaceId}/folders/{id}/portfolio/{portfolioId}',
    description: 'delete a secondary portfolio of a customer contract',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T18784'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      portfolioId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesSpaceIdFoldersIdProfessionalVehicle = os
  .route({
    method: 'DELETE',
    path: '/spaces/{spaceId}/folders/{id}/professional-vehicle',
    description: 'delete a Professional Vehicle',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T18784'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdFoldersIdProfessionalVehicle = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/folders/{id}/professional-vehicle',
    description:
      'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Professional Vehicle data',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T18784'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdProvider = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/provider',
    description: 'Returns folder with Id and provider data',
    successDescription: 'A provider folder',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T15646476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(ProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesSpaceIdFoldersIdProvider = os
  .route({
    method: 'DELETE',
    path: '/spaces/{spaceId}/folders/{id}/provider',
    description: 'delete a provider',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T18784'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdFoldersIdProvider = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/folders/{id}/provider',
    description:
      'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Provider data',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T18784'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdRequiredDocuments = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/required-documents',
    description: 'list of the required documents for a person',
    successDescription: 'A list of required documents',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T15646IFHA476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(
    z.array(
      z.object({
        Comment: z
          .string()
          .meta({ examples: ['recto verso'] })
          .exactOptional(),
        Date: z
          .string()
          .meta({ examples: ['20161203'] })
          .exactOptional(),
        DocIds: z
          .array(z.string().meta({ examples: [['PIHFAHAF', 'PPJFAJHFHR94982']] }))
          .exactOptional(),
        Id: z
          .string()
          .meta({ examples: ['TPKAZ9299'] })
          .exactOptional(),
        Name: z
          .string()
          .meta({ examples: ['passeport'] })
          .exactOptional(),
        Status: z.enum(['waiting', 'validated', 'ended']).exactOptional(),
      }),
    ),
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
  .input(
    z.object({
      id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      requireddocumentid: z.string().meta({ examples: ['T156HUFHA476'] }),
    }),
  )
  .output(
    z.object({
      Id: z
        .string()
        .meta({ examples: ['P1234'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentid = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/folders/{id}/required-documents/{requireddocumentid}',
    description: 'Modify the status of a requireddocument',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P18784'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      requireddocumentid: z.string().meta({ examples: ['T156HUFHA476'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentidDocumentsDocumentId = os
  .route({
    method: 'DELETE',
    path: '/spaces/{spaceId}/folders/{id}/required-documents/{requireddocumentid}/documents/{documentId}',
    description: 'delete a document from a required document',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      requireddocumentid: z.string().meta({ examples: ['T156HUFHA476'] }),
      documentId: z.string().meta({ examples: ['P156HUFHA476'] }),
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
  .input(
    z.object({
      id: z.string().meta({ examples: ['T15646IFHA476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(
    z.array(
      z.intersection(
        SectionSchema,
        z.object({
          Type: z
            .string()
            .meta({ examples: ['About'] })
            .exactOptional(),
        }),
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdSocialContracts = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/social-contracts',
    description: 'Returns social contracts of the folder employee',
    successDescription: 'A list of social contracts of the folder employee',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T15646IFHA476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      Date: z
        .string()
        .meta({ examples: ['20160321, null'] })
        .exactOptional(),
      Range: z
        .string()
        .meta({ examples: ['10-19'] })
        .exactOptional(),
    }),
  )
  .output(z.array(SocialContractSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdFoldersIdSocialContracts = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/folders/{id}/social-contracts',
    description: 'Add a social contract in a folder employee',
    successStatus: 201,
    successDescription: 'Id of document created',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(
    z.object({
      Id: z
        .string()
        .meta({ examples: ['T1234'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdSocialDeclarations = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/social-declarations',
    description: 'Returns social declarations',
    successDescription: 'A list of social declarations',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T15646IFHA476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      Date: z
        .string()
        .meta({ examples: ['20160321, null'] })
        .exactOptional(),
      Range: z
        .string()
        .meta({ examples: ['10-19'] })
        .exactOptional(),
    }),
  )
  .output(z.array(SocialDeclarationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdFoldersIdSocialDeclarations = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/folders/{id}/social-declarations',
    description: 'Add a social declaration',
    successStatus: 201,
    successDescription: 'Id of document created',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(
    z.object({
      Id: z
        .string()
        .meta({ examples: ['T1234'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdSocialRegimes = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/social-regimes',
    description: 'Returns folder with Id and social regime data',
    successDescription: 'A social regime folder',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T15646476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(SocialRegimeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesSpaceIdFoldersIdSocialRegimes = os
  .route({
    method: 'DELETE',
    path: '/spaces/{spaceId}/folders/{id}/social-regimes',
    description: 'delete a social regime',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T18784'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdFoldersIdSocialRegimes = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/folders/{id}/social-regimes',
    description:
      'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Social Regime data',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T18784'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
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
    z.object({
      id: z.string().meta({ examples: ['T15646IFHA476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      Number: z
        .string()
        .meta({ examples: [23585] })
        .exactOptional(),
      InclVat: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: ['100.50,101.50'] })
        .exactOptional(),
      BeforeVAT: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: ['102.50,101.50'] })
        .exactOptional(),
      DueDate: z
        .string()
        .meta({ examples: ['20201231'] })
        .exactOptional(),
      PaymentDate: z
        .string()
        .meta({ examples: ['20201201,null'] })
        .exactOptional(),
      InvoiceDate: z
        .string()
        .meta({ examples: ['20201201,null'] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      BeforeVAT: z
        .number()
        .meta({ examples: [1229.5] })
        .exactOptional(),
      InclVAT: z
        .number()
        .meta({ examples: [1329.5] })
        .exactOptional(),
      VAT: z
        .number()
        .meta({ examples: [29.5] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesSpaceIdFoldersIdTaxContract = os
  .route({
    method: 'DELETE',
    path: '/spaces/{spaceId}/folders/{id}/tax-contract',
    description:
      'Delete a Folder (except Name, Class, ModificationDate and ArchivalDate) and tax contract data',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T18784'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdFoldersIdTaxContract = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/folders/{id}/tax-contract',
    description:
      'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Tax Contract data',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T18784'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdVatDeclarations = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/vat-declarations',
    description: 'Returns vat declarations',
    successDescription: 'A list of VAT declarations',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T15646IFHA476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      Date: z
        .string()
        .meta({ examples: ['20160321, null'] })
        .exactOptional(),
      Range: z
        .string()
        .meta({ examples: ['10-19'] })
        .exactOptional(),
    }),
  )
  .output(z.array(VATDeclarationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdFoldersIdVatDeclarations = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/folders/{id}/vat-declarations',
    description: 'Add a vat declaration',
    successStatus: 201,
    successDescription: 'Id of document created',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(
    z.object({
      Id: z
        .string()
        .meta({ examples: ['T1234'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdFoldersIdDocumentClass = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/folders/{id}/{documentClass}',
    description: 'Returns document of documentClass (without specific data) of the folder',
    successDescription: 'A list of documents of the folder',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T15646IFHA476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      documentClass: z.string().meta({ examples: ['birthCertificate'] }),
    }),
  )
  .output(z.array(DocumentSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdFoldersIdDocumentClass = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/folders/{id}/{documentClass}',
    description: 'Add a document in a folder',
    successStatus: 201,
    successDescription: 'Id of document created',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      documentClass: z.string().meta({ examples: ['birthCertificate'] }),
    }),
  )
  .output(
    z.object({
      Id: z
        .string()
        .meta({ examples: ['P123'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesSpaceIdFoldersIdDocumentClass = os
  .route({
    method: 'DELETE',
    path: '/spaces/{spaceId}/folders/{id}/{documentClass}',
    description: 'delete a class document',
    successStatus: 204,
  })
  .input(
    z.object({
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      id: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      documentClass: z.string().meta({ examples: ['birthCertificate'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdLegalEntitiesIdBanks = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/legal-entities/{id}/banks',
    description: 'Returns list of bank folders for a legal-entity',
    successDescription: 'A list of bank folders',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T15646476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(z.array(BankSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdLegalEntitiesIdBanks = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/legal-entities/{id}/banks',
    description: 'Add a folder for a bank',
    successStatus: 201,
    successDescription: 'Id of folder created',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T1987HGFA46'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(
    z.object({
      Id: z
        .string()
        .meta({ examples: ['T1234'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdLegalEntitiesIdBanksAll = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/legal-entities/{id}/banks/all',
    description: 'Returns folder of the banks even archived',
    successDescription: 'A list of bank folders',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T15646476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(z.array(BankSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdLegalEntitiesIdContracts = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/legal-entities/{id}/contracts',
    description: 'Returns all contract folders of the legal entity',
    successDescription: 'A list of contracts folders',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T15646476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(z.array(ContractSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdLegalEntitiesIdContractualRelationships = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/legal-entities/{id}/contractual-relationships',
    description: 'Returns folder of the others contract with legal entity',
    successDescription: 'A list of other contract folders',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T15646476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(z.array(ContractualRelationshipSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdLegalEntitiesIdContractualRelationshipsAll = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/legal-entities/{id}/contractual-relationships/all',
    description: 'Returns folder of the others contract with legal entity (even archived)',
    successDescription: 'A list of other contract folders',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T15646476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(z.array(ContractualRelationshipSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdLegalEntitiesIdCustomers = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/legal-entities/{id}/customers',
    description: 'Returns folder of the customer',
    successDescription: 'A list of customer folders',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T15646476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(z.array(CustomerSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdLegalEntitiesIdCustomers = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/legal-entities/{id}/customers',
    description: 'Add a folder for a customer',
    successStatus: 201,
    successDescription: 'Id of folder created',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T1987HGFA46'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(
    z.object({
      Id: z
        .string()
        .meta({ examples: ['T1234'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdLegalEntitiesIdCustomersAll = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/legal-entities/{id}/customers/all',
    description: 'Returns folder of the customers (even archived)',
    successDescription: 'A list of customer folders',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T15646476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(z.array(CustomerSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdLegalEntitiesIdInsurances = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/legal-entities/{id}/insurances',
    description: 'Returns list of insurance folders for a legal-entity',
    successDescription: 'A list of insurance folders',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T15646476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(z.array(InsuranceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdLegalEntitiesIdInsurances = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/legal-entities/{id}/insurances',
    description: 'Add a folder for a insurance',
    successStatus: 201,
    successDescription: 'Id of folder created',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T1987HGFA46'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(
    z.object({
      Id: z
        .string()
        .meta({ examples: ['T1234'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdLegalEntitiesIdInsurancesAll = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/legal-entities/{id}/insurances/all',
    description: 'Returns folder of the insurances even archived',
    successDescription: 'A list of insurance folders',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T15646476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(z.array(InsuranceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdLegalEntitiesIdLoans = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/legal-entities/{id}/loans',
    description: 'Returns folder of the loan',
    successDescription: 'A list of loan folders',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T15646476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(z.array(LoanSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdLegalEntitiesIdLoans = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/legal-entities/{id}/loans',
    description: 'Add a folder for a loan',
    successStatus: 201,
    successDescription: 'Id of folder created',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T1987HGFA46'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(
    z.object({
      Id: z
        .string()
        .meta({ examples: ['T1234'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdLegalEntitiesIdLoansAll = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/legal-entities/{id}/loans/all',
    description: 'Returns folder of the loans even archived',
    successDescription: 'A list of loan folders',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T15646476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(z.array(LoanSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdLegalEntitiesIdProviders = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/legal-entities/{id}/providers',
    description: 'Returns list of providers folders for a legal-entity',
    successDescription: 'A list of provider folders',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P15646476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(z.array(ProviderSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdLegalEntitiesIdProviders = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/legal-entities/{id}/providers',
    description: 'Add a folder for a provider',
    successStatus: 201,
    successDescription: 'Id of folder created',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P1987HGFA46'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(
    z.object({
      Id: z
        .string()
        .meta({ examples: ['T1234'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdLegalEntitiesIdProvidersAll = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/legal-entities/{id}/providers/all',
    description: 'Returns folder of the providers even archived',
    successDescription: 'A list of provider folders',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P15646476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(z.array(ProviderSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdLegalEntitiesIdSocialRegimes = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/legal-entities/{id}/social-regimes',
    description: 'Returns list of social regimes folders for a legal-entity',
    successDescription: 'A list of social regime folders',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P15646476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(z.array(SocialRegimeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdLegalEntitiesIdSocialRegimes = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/legal-entities/{id}/social-regimes',
    description: 'Add a folder for a social regime',
    successStatus: 201,
    successDescription: 'Id of folder created',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P1987HGFA46'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(
    z.object({
      Id: z
        .string()
        .meta({ examples: ['T1234'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdLegalEntitiesIdSocialRegimesAll = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/legal-entities/{id}/social-regimes/all',
    description: 'Returns folder of the social regimes even archived',
    successDescription: 'A list of social regime folders',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P15646476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(z.array(SocialRegimeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdLoans = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/loans',
    description: 'Returns list of all loan folders of the space',
    successDescription: 'A list of loan folders',
  })
  .input(z.object({ spaceId: z.string().meta({ examples: ['P156HUFHA476'] }) }))
  .output(z.array(LoanSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdLoansAll = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/loans/all',
    description: 'Returns list of all loan folders even archived of the space',
    successDescription: 'A list of loan folders',
  })
  .input(z.object({ spaceId: z.string().meta({ examples: ['P156HUFHA476'] }) }))
  .output(z.array(LoanSchema))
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
    z.object({
      id: z.string().meta({ examples: ['P198NFNIAJFAA46'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      Categories: z
        .array(z.string())
        .meta({ examples: [['ID', 'Invoices']] })
        .exactOptional(),
      ClientManagement: z.enum(['no', 'manager', 'adn']).exactOptional(),
      Comment: z
        .string()
        .meta({ examples: ['first invitation'] })
        .exactOptional(),
      Contact: z
        .string()
        .meta({ examples: ['Dupond'] })
        .exactOptional(),
      IsAdmin: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
      Message: z
        .string()
        .meta({ examples: ["<p> Bienvenue dans l'espace de l'entreprise SOCIETE </p>"] })
        .exactOptional(),
      Player: z
        .enum(['guest', 'owner', 'manager', 'assistant', 'collaborator'])
        .meta({ examples: ['guest'] })
        .exactOptional(),
      PlayerEnd: z
        .string()
        .meta({ examples: ['20190601'] })
        .exactOptional(),
      Signature: z
        .string()
        .meta({ examples: ['cordialement'] })
        .exactOptional(),
      Subject: z
        .string()
        .meta({ examples: ['invitation sur le coffre'] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      Id: z
        .string()
        .meta({ examples: ['T12FJOAHJ34'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdPersonsIdCallForDocument = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/persons/{id}/call-for-document',
    description: 'modify the invitation of a person to collect documents',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P198NFNIAJFAA46'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      Categories: z.array(z.string().meta({ examples: [['ID', 'Invoices']] })).exactOptional(),
      ClientManagement: z.enum(['no', 'manager', 'adn']).exactOptional(),
      IsAdmin: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
      Player: z
        .enum(['guest', 'owner', 'manager', 'assistant', 'collaborator'])
        .meta({ examples: ['guest'] })
        .exactOptional(),
      PlayerEnd: z
        .string()
        .meta({ examples: ['20190601'] })
        .exactOptional(),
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
  .input(
    z.object({
      id: z.string().meta({ examples: ['P15HBGUFA76'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(z.array(EmployeeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdPersonsIdEmployees = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/persons/{id}/employees',
    description: 'Add a folder for a employee',
    successStatus: 201,
    successDescription: 'Id of folder created',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P198JFUAFA46'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(
    z.object({
      Id: z
        .string()
        .meta({ examples: ['T1234'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdPersonsIdEmployeesAll = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/persons/{id}/employees/all',
    description: 'Returns folder of all employees (even archived)',
    successDescription: 'A list of employees folders',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P15HBGUFA76'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(z.array(EmployeeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdPersonsIdExchange = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/persons/{id}/exchange',
    description: 'Returns folder exchange of the person',
    successDescription: 'A folder',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T15646IFHA476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(
    z.intersection(
      z.intersection(
        FolderSchema,
        z.object({
          Id: z
            .string()
            .meta({ examples: ['T45IHFA'] })
            .exactOptional(),
        }),
      ),
      z.object({
        ModificationDate: z
          .string()
          .meta({ examples: ['20190325125042'] })
          .exactOptional(),
      }),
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
  .input(
    z.object({
      id: z.string().meta({ examples: ['T15646IFHA476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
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
    z.object({
      id: z.string().meta({ examples: ['P198NFNIAJFAA46'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      ClientManagement: z.enum(['no', 'manager', 'adn']).exactOptional(),
      Comment: z
        .string()
        .meta({ examples: ['first invitation'] })
        .exactOptional(),
      Contact: z
        .string()
        .meta({ examples: ['Dupond'] })
        .exactOptional(),
      Folders: z
        .array(
          z.object({
            Id: z
              .string()
              .meta({ examples: ['PK8481482'] })
              .exactOptional(),
            Right: z
              .enum(['read', 'write'])
              .meta({ examples: ['read'] })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      GroupIds: z.array(z.string().meta({ examples: [['PJFIA84', 'PHAJHFJHA']] })).exactOptional(),
      IsAdmin: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
      MemberId: z
        .string()
        .meta({ examples: ['PAIHIHFA79TFA'] })
        .exactOptional(),
      Message: z
        .string()
        .meta({ examples: ["<p> Bienvenue dans l'espace de l'entreprise SOCIETE </p>"] })
        .exactOptional(),
      Player: z
        .enum(['guest', 'owner', 'manager', 'assistant', 'collaborator'])
        .meta({ examples: ['guest'] })
        .exactOptional(),
      PlayerEnd: z
        .string()
        .meta({ examples: ['20190601'] })
        .exactOptional(),
      Signature: z
        .string()
        .meta({ examples: ['cordialement'] })
        .exactOptional(),
      Subject: z
        .string()
        .meta({ examples: ['invitation sur le coffre'] })
        .exactOptional(),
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
  .input(
    z.object({
      id: z.string().meta({ examples: ['P198NFNIAJFAA46'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdPersonsIdGuestInSpace = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/persons/{id}/guest-in-space',
    description: 'invite a person in a space',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P198NFNIAJFAA46'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      ClientManagement: z.enum(['no', 'manager', 'adn']).exactOptional(),
      Folders: z
        .array(
          z.object({
            Id: z
              .string()
              .meta({ examples: ['PK8481482'] })
              .exactOptional(),
            Right: z
              .enum(['read', 'write'])
              .meta({ examples: ['read'] })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      GroupIds: z.array(z.string().meta({ examples: [['PJFIA84', 'PHAJHFJHA']] })).exactOptional(),
      IsAdmin: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
      Player: z
        .enum(['guest', 'owner', 'manager', 'assistant', 'collaborator'])
        .meta({ examples: ['guest'] })
        .exactOptional(),
      PlayerEnd: z
        .string()
        .meta({ examples: ['20190601'] })
        .exactOptional(),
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
  .input(
    z.object({
      id: z.string().meta({ examples: ['P198NFNIAJFAA46'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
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
    z.object({
      id: z.string().meta({ examples: ['P198NFNIAJFAA46'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      ClientManagement: z.enum(['no', 'manager', 'adn']).exactOptional(),
      EmployeeAccess: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
      Folders: z
        .array(
          z.object({
            Id: z
              .string()
              .meta({ examples: ['PK8481482'] })
              .exactOptional(),
            Right: z
              .enum(['read', 'write'])
              .meta({ examples: ['read'] })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      GroupIds: z.array(z.string().meta({ examples: [['PJFIA84', 'PHAJHFJHA']] })).exactOptional(),
      IsAdmin: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
      Player: z
        .enum(['guest', 'owner', 'manager', 'assistant', 'collaborator'])
        .meta({ examples: ['guest'] })
        .exactOptional(),
      PlayerEnd: z
        .string()
        .meta({ examples: ['20190601'] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      Id: z
        .string()
        .meta({ examples: ['T1234'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesSpaceIdPersonsIdInvitation = os
  .route({
    method: 'DELETE',
    path: '/spaces/{spaceId}/persons/{id}/invitation',
    description: 'delete the invitation of a person in a space',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P198NFNIAJFAA46'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdPersonsIdInvitation = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/persons/{id}/invitation',
    description: 'modify an invitation',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['P198NFNIAJFAA46'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      ClientManagement: z.enum(['no', 'manager', 'adn']).exactOptional(),
      EmployeeAccess: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
      Folders: z
        .array(
          z.object({
            Id: z
              .string()
              .meta({ examples: ['PK8481482'] })
              .exactOptional(),
            Right: z
              .enum(['read', 'write'])
              .meta({ examples: ['read'] })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      GroupIds: z.array(z.string().meta({ examples: [['PJFIA84', 'PHAJHFJHA']] })).exactOptional(),
      IsAdmin: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
      Player: z
        .enum(['guest', 'owner', 'manager', 'assistant', 'collaborator'])
        .meta({ examples: ['guest'] })
        .exactOptional(),
      PlayerEnd: z
        .string()
        .meta({ examples: ['20190601'] })
        .exactOptional(),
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
    z.object({
      id: z.string().meta({ examples: ['P198NFNIAJFAA46'] }),
      invitationId: z.string().meta({ examples: ['P156HUFHA476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      Contact: z
        .string()
        .meta({ examples: ['Dupond'] })
        .exactOptional(),
      Message: z
        .string()
        .meta({ examples: ["<p> Bienvenue dans l'espace de l'envtreprise SOCIETE </p>"] })
        .exactOptional(),
      Signature: z
        .string()
        .meta({ examples: ['cordialement'] })
        .exactOptional(),
      Subject: z
        .string()
        .meta({ examples: ['invitation sur le coffre'] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      Id: z
        .string()
        .meta({ examples: ['T1234'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdPersonsMemberIdFoldersId = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/persons/{memberId}/folders/{id}',
    description: 'Returns folderId with the access of the person',
    successDescription: 'An access to a folder',
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T15646476'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      memberId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .output(z.intersection(AccessSchema, FolderSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSpacesSpaceIdPersonsMemberIdFoldersId = os
  .route({
    method: 'PATCH',
    path: '/spaces/{spaceId}/persons/{memberId}/folders/{id}',
    description: 'Modify an access',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ examples: ['T18784'] }),
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      memberId: z.string().meta({ examples: ['P156HUFHA476'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdProviders = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/providers',
    description: 'Returns folder with Id and provider data',
    successDescription: 'A list of provider folders',
  })
  .input(
    z.object({
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      WithContractingPartner: z.string().exactOptional(),
    }),
  )
  .output(z.array(ProviderSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdProvidersAll = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/providers/all',
    description: 'Returns folder with Id and provider data (even archived)',
    successDescription: 'A list of provider folders',
  })
  .input(
    z.object({
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      WithContractingPartner: z.string().exactOptional(),
    }),
  )
  .output(z.array(ProviderSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdSearch = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/search',
    description: 'Research text inside documents, folders or messages',
    successDescription: 'result object of search',
  })
  .input(
    z.object({
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      Query: z
        .string()
        .meta({ examples: ['durand'] })
        .exactOptional(),
      Range: z
        .string()
        .meta({ examples: ['10-19'] })
        .exactOptional(),
      QueryContext: z
        .object({
          Class: z
            .enum(['Folder', 'Document', 'Message'])
            .meta({ examples: ['Folder'] })
            .exactOptional(),
          Filters: z
            .object({
              DocumentClass: z
                .string()
                .meta({ examples: ['payslip'] })
                .exactOptional(),
              ExcludedFolders: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                )
                .exactOptional(),
              IncludedFolders: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string().meta({ examples: [['POJFA9492']] })),
                )
                .exactOptional(),
            })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      Count: z
        .array(
          z.object({
            Class: z
              .enum(['Document', 'Message', 'Folder'])
              .meta({ examples: ['Folder'] })
              .exactOptional(),
            Count: z
              .int()
              .meta({ examples: [3] })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      Results: z
        .array(
          z.object({
            Class: z
              .enum(['Document', 'Message', 'Folder'])
              .meta({ examples: ['Folder'] })
              .exactOptional(),
            Extract: z
              .object({
                Text: z
                  .string()
                  .meta({ examples: ['le dossier social'] })
                  .exactOptional(),
                Where: z
                  .string()
                  .meta({ examples: ['Content'] })
                  .exactOptional(),
              })
              .exactOptional(),
            Id: z
              .string()
              .meta({ examples: ['P94901'] })
              .exactOptional(),
            Label: z
              .string()
              .meta({ examples: ['Document 1'] })
              .exactOptional(),
            Location: z.array(z.string().meta({ examples: ['Document 1'] })).exactOptional(),
            Score: z
              .number()
              .meta({ examples: [15.5656] })
              .exactOptional(),
            Specific: z
              .object({
                Extension: z
                  .string()
                  .meta({ examples: ['pdf'] })
                  .exactOptional(),
              })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      TotalCount: z
        .int()
        .meta({ examples: [3] })
        .exactOptional(),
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
  .input(
    z.object({
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      WithContractingPartner: z.string().exactOptional(),
    }),
  )
  .output(z.array(SocialRegimeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdSocialRegimesAll = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/social-regimes/all',
    description: 'Returns folder with Id and social regime data (even archived)',
    successDescription: 'A list of social regime folders',
  })
  .input(
    z.object({
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      WithContractingPartner: z.string().exactOptional(),
    }),
  )
  .output(z.array(SocialRegimeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdSpacesInvoicings = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/spaces-invoicings',
    description: 'Returns CSV Invoicings of the spaces for the account of the spaceId',
    successDescription: 'A list of csv invoicings',
  })
  .input(
    z.object({
      spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      Date: z
        .string()
        .meta({ examples: ['20160321,null'] })
        .exactOptional(),
    }),
  )
  .output(z.array(SpacesInvoicingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
