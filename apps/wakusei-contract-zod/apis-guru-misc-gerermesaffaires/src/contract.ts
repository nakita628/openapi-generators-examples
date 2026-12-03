import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        Menus: z
          .array(
            z.object({
              Class: z
                .string()
                .meta({ examples: ['Customer'] })
                .exactOptional(),
              Id: z
                .string()
                .meta({ examples: ['/F/Piozhgzihgiahgoi'] })
                .exactOptional(),
              Name: z
                .string()
                .meta({ examples: ['My Folder'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        SpaceId: z
          .string()
          .meta({ examples: ['PFHIAH4684'] })
          .exactOptional(),
        SpaceName: z
          .string()
          .meta({ examples: ['Mon entreprise'] })
          .exactOptional(),
      }),
    ),
  getBusinessGroups: oc
    .route({
      method: 'GET',
      path: '/business-groups',
      description: 'Returns a list of groups custom ordered by name',
      successDescription: 'A list of groups',
    })
    .input(
      z.object({
        Name: z
          .string()
          .meta({ examples: ['Dupond'] })
          .exactOptional(),
      }),
    )
    .output(z.array(BusinessGroupSchema)),
  postBusinessGroups: oc
    .route({
      method: 'POST',
      path: '/business-groups',
      description: 'Adds a group (only for managers and ADN collaborators)',
      successStatus: 201,
      successDescription: 'Id of group created',
    })
    .input(
      z.object({
        Name: z
          .string()
          .meta({ examples: ['Client Durand'] })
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
    ),
  patchBusinessGroups: oc
    .route({
      method: 'PATCH',
      path: '/business-groups',
      description: 'Modifies an object',
      successStatus: 204,
    })
    .input(
      z.object({
        Name: z
          .string()
          .meta({ examples: ['Client Durand'] })
          .exactOptional(),
      }),
    ),
  getBusinessGroupsAll: oc
    .route({
      method: 'GET',
      path: '/business-groups/all',
      description: 'Returns list of groups custom for managers',
      successDescription: 'A list of groups',
    })
    .input(z.object({ Name: z.string().exactOptional() }))
    .output(z.array(BusinessGroupSchema)),
  getBusinessGroupsId: oc
    .route({
      method: 'GET',
      path: '/business-groups/{id}',
      description: 'Returns a group',
      successDescription: 'A group',
    })
    .input(z.object({ id: z.string().meta({ examples: ['P18784'] }) }))
    .output(
      z.intersection(
        z.intersection(
          BusinessGroupSchema,
          z.object({
            Id: z
              .string()
              .meta({ examples: ['P45IHFA'] })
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
    ),
  getBusinessGroupsIdSpaces: oc
    .route({
      method: 'GET',
      path: '/business-groups/{id}/spaces',
      description: 'Returns spaces of the business group with id',
      successDescription: 'A list of Spaces',
    })
    .input(
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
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
    ),
  deleteBusinessGroupsIdSpacesSpaceId: oc
    .route({
      method: 'DELETE',
      path: '/business-groups/{id}/spaces/{spaceId}',
      description: 'Remove a customer space from partner',
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        spaceId: z.string().meta({ examples: ['P18784'] }),
      }),
    ),
  postBusinessGroupsIdSpacesSpaceIdLegalEntitiesPersonIdCustomersFolderIdGuestInSpace: oc
    .route({
      method: 'POST',
      path: '/business-groups/{id}/spaces/{spaceId}/legal-entities/{personId}/customers/{folderId}/guest-in-space',
      description: 'send an invitation to manager the private space of personId',
      successStatus: 201,
      successDescription: 'Id of space created',
    })
    .input(
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        spaceId: z.string().meta({ examples: ['P18784'] }),
        personId: z.string().meta({ examples: ['P18784'] }),
        folderId: z.string().meta({ examples: ['P18784'] }),
      }),
    )
    .output(
      z.object({
        Id: z
          .string()
          .meta({ examples: ['P1234'] })
          .exactOptional(),
      }),
    ),
  postBusinessGroupsIdSpacesSpaceIdLegalEntitiesPersonIdCustomersFolderIdSpaces: oc
    .route({
      method: 'POST',
      path: '/business-groups/{id}/spaces/{spaceId}/legal-entities/{personId}/customers/{folderId}/spaces',
      description: 'Add a Space in a group',
      successStatus: 201,
      successDescription: 'Id of space created',
    })
    .input(
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        spaceId: z.string().meta({ examples: ['P18784'] }),
        personId: z.string().meta({ examples: ['P18784'] }),
        folderId: z.string().meta({ examples: ['P18784'] }),
      }),
    )
    .output(
      z.object({
        Id: z
          .string()
          .meta({ examples: ['P1234'] })
          .exactOptional(),
      }),
    ),
  getHubBusinessGroupsIdMenus: oc
    .route({
      method: 'GET',
      path: '/hub/business-groups/{Id}/menus',
      description:
        'Returns predefined folders and workbooks of the Hub for all the spaces of the business group',
      successDescription: 'menus tree of the hub/box',
    })
    .input(z.object({ Id: z.string().meta({ examples: ['P156HUFHA476'] }) }))
    .output(
      z.object({
        Menus: z
          .array(
            z.object({
              Class: z
                .string()
                .meta({ examples: ['Customer'] })
                .exactOptional(),
              Id: z
                .string()
                .meta({ examples: ['/F/Piozhgzihgiahgoi'] })
                .exactOptional(),
              Name: z
                .string()
                .meta({ examples: ['My Folder'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        SpaceId: z
          .string()
          .meta({ examples: ['PFHIAH4684'] })
          .exactOptional(),
        SpaceName: z
          .string()
          .meta({ examples: ['Mon entreprise'] })
          .exactOptional(),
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
              .meta({ examples: [201902] })
              .exactOptional(),
          })
          .exactOptional(),
        AddContractAllowed: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        Author: z
          .string()
          .meta({ examples: ['Antoine Dupond'] })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['my document'] })
          .exactOptional(),
        Date: z
          .string()
          .meta({ examples: ['20161203'] })
          .exactOptional(),
        File: z.object({
          Content64Encoded: z
            .string()
            .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
            .exactOptional(),
          Name: z
            .string()
            .meta({ examples: ['Mon Document'] })
            .exactOptional(),
        }),
        Title: z.string().meta({ examples: ['Facture décembre'] }),
      }),
    )
    .output(
      z.object({
        Id: z
          .string()
          .meta({ examples: ['T1234'] })
          .exactOptional(),
      }),
    ),
  getHubMenus: oc
    .route({
      method: 'GET',
      path: '/hub/menus',
      description: 'Returns predefined folders and workbooks of the Hub for all the spaces',
      successDescription: 'menus tree of the hub/box',
    })
    .output(
      z.object({
        Menus: z
          .array(
            z.object({
              Class: z
                .string()
                .meta({ examples: ['Customer'] })
                .exactOptional(),
              Id: z
                .string()
                .meta({ examples: ['/F/Piozhgzihgiahgoi'] })
                .exactOptional(),
              Name: z
                .string()
                .meta({ examples: ['My Folder'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        SpaceId: z
          .string()
          .meta({ examples: ['PFHIAH4684'] })
          .exactOptional(),
        SpaceName: z
          .string()
          .meta({ examples: ['Mon entreprise'] })
          .exactOptional(),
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
      z.object({
        BusinessGroup: z
          .object({
            Id: z
              .string()
              .meta({ examples: ['Piozhgzihgiahgoi'] })
              .exactOptional(),
            Name: z
              .string()
              .meta({ examples: ['My BusinessGroup'] })
              .exactOptional(),
          })
          .exactOptional(),
        Menus: z
          .array(
            z.object({
              Class: z
                .string()
                .meta({ examples: ['Customer'] })
                .exactOptional(),
              Id: z
                .string()
                .meta({ examples: ['/F/Piozhgzihgiahgoi'] })
                .exactOptional(),
              Name: z
                .string()
                .meta({ examples: ['My Folder'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        SpaceId: z
          .string()
          .meta({ examples: ['PFHIAH4684'] })
          .exactOptional(),
        SpaceName: z
          .string()
          .meta({ examples: ['Mon entreprise'] })
          .exactOptional(),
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
              .meta({ examples: [201902] })
              .exactOptional(),
          })
          .exactOptional(),
        AddContractAllowed: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        Author: z
          .string()
          .meta({ examples: ['Antoine Dupond'] })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['my document'] })
          .exactOptional(),
        Date: z
          .string()
          .meta({ examples: ['20161203'] })
          .exactOptional(),
        File: z.object({
          Content64Encoded: z
            .string()
            .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
            .exactOptional(),
          Name: z
            .string()
            .meta({ examples: ['Mon Document'] })
            .exactOptional(),
        }),
        Title: z.string().meta({ examples: ['Facture décembre'] }),
      }),
    )
    .output(
      z.object({
        Id: z
          .string()
          .meta({ examples: ['T1234'] })
          .exactOptional(),
      }),
    ),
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
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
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
              .meta({ examples: [201902] })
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
        File: z.object({
          Content64Encoded: z
            .string()
            .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
            .exactOptional(),
          Name: z
            .string()
            .meta({ examples: ['Mon Document'] })
            .exactOptional(),
        }),
        Title: z.string().meta({ examples: ['Facture décembre'] }),
      }),
    )
    .output(
      z.object({
        Id: z
          .string()
          .meta({ examples: ['T1234'] })
          .exactOptional(),
      }),
    ),
  getHubSpacesSpaceIdMenus: oc
    .route({
      method: 'GET',
      path: '/hub/spaces/{spaceId}/menus',
      description: 'Returns predefined folders and workbooks of the Hub for the space',
      successDescription: 'menus of the hub',
    })
    .input(z.object({ spaceId: z.string().meta({ examples: ['P156HUFHA476'] }) }))
    .output(
      z.object({
        Folders: z
          .array(
            z.object({
              Id: z
                .string()
                .meta({ examples: ['PIHDOIAH81'] })
                .exactOptional(),
              Name: z
                .string()
                .meta({ examples: ['My Folder'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        Workbooks: z.array(z.string().meta({ examples: ['customer'] })).exactOptional(),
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
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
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
              .meta({ examples: [201902] })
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
        File: z.object({
          Content64Encoded: z
            .string()
            .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
            .exactOptional(),
          Name: z
            .string()
            .meta({ examples: ['Mon Document'] })
            .exactOptional(),
        }),
        Title: z.string().meta({ examples: ['Facture décembre'] }),
      }),
    )
    .output(
      z.object({
        Id: z
          .string()
          .meta({ examples: ['T1234'] })
          .exactOptional(),
      }),
    ),
  getMenus: oc
    .route({
      method: 'GET',
      path: '/menus',
      description: 'Returns predefined entries',
      successDescription: 'menu tree of the hub/box',
    })
    .output(
      z.object({
        Label: z
          .string()
          .meta({ examples: ['Dossier banque'] })
          .exactOptional(),
        MenuId: z
          .string()
          .meta({ examples: ['PFHIAH4684'] })
          .exactOptional(),
        Pictogram: z
          .string()
          .meta({ examples: ['KPFJAPFJKA'] })
          .exactOptional(),
        SubMenus: z
          .array(
            z.object({
              Label: z
                .string()
                .meta({ examples: ['Dossier banque'] })
                .exactOptional(),
              MenuId: z
                .string()
                .meta({ examples: ['/F/Piozhgzihgiahgoi'] })
                .exactOptional(),
              Pictogram: z
                .string()
                .meta({ examples: ['KPFJAPFJKA'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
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
      z.object({
        menuId: z.string().meta({ examples: ['P156HUFHA476'] }),
        Author: z
          .string()
          .meta({ examples: ['Antoine Dupond'] })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['my document'] })
          .exactOptional(),
        Date: z
          .string()
          .meta({ examples: ['20161203'] })
          .exactOptional(),
        File: z.object({
          Content64Encoded: z
            .string()
            .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
            .exactOptional(),
          Name: z
            .string()
            .meta({ examples: ['Mon Document'] })
            .exactOptional(),
        }),
        Title: z.string().meta({ examples: ['Facture décembre'] }),
      }),
    )
    .output(
      z.object({
        Report: z
          .object({})
          .meta({ examples: ['T1234'] })
          .exactOptional(),
      }),
    ),
  getProfile: oc
    .route({
      method: 'GET',
      path: '/profile',
      description: 'Returns status of member',
      successDescription: 'the status of the member',
    })
    .input(
      z.object({
        Contract: z
          .string()
          .meta({ examples: ['member'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        Birth: z
          .object({
            City: z
              .string()
              .meta({ examples: ['Créteil'] })
              .exactOptional(),
            Country: z
              .string()
              .meta({ examples: ['FR'] })
              .exactOptional(),
            Date: z
              .string()
              .meta({ examples: ['19800101'] })
              .exactOptional(),
            ZipCode: z
              .string()
              .meta({ examples: ['94000'] })
              .exactOptional(),
          })
          .exactOptional(),
        BirthName: z
          .string()
          .meta({ examples: ['Dupond'] })
          .exactOptional(),
        FirstName: z
          .string()
          .meta({ examples: ['Paule'] })
          .exactOptional(),
        Name: z
          .string()
          .meta({ examples: ['Durand'] })
          .exactOptional(),
        PrivateSpaceId: z
          .string()
          .meta({ examples: ['PFJAOJHFA'] })
          .exactOptional(),
        Sex: z.enum(['male', 'female']).exactOptional(),
        Status: z
          .enum(['validated', 'not validated'])
          .meta({ examples: ['Person'] })
          .exactOptional(),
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
      z.object({
        Birth: z
          .object({
            City: z
              .string()
              .meta({ examples: ['Créteil'] })
              .exactOptional(),
            Country: z
              .string()
              .meta({ examples: ['FR'] })
              .exactOptional(),
            Date: z
              .string()
              .meta({ examples: ['19800101'] })
              .exactOptional(),
            ZipCode: z
              .string()
              .meta({ examples: ['94000'] })
              .exactOptional(),
          })
          .exactOptional(),
        BirthName: z
          .string()
          .meta({ examples: ['Dupond'] })
          .exactOptional(),
        Email: z
          .string()
          .meta({ examples: ['paule@durand.fr'] })
          .exactOptional(),
        FirstName: z
          .string()
          .meta({ examples: ['Paule'] })
          .exactOptional(),
        IDFile: z
          .object({
            Content64Encoded: z
              .string()
              .meta({ examples: ['PIHFPAH20FBIA='] })
              .exactOptional(),
            Name: z
              .string()
              .meta({ examples: ['id.png'] })
              .exactOptional(),
          })
          .exactOptional(),
        Name: z
          .string()
          .meta({ examples: ['Durand'] })
          .exactOptional(),
        Sex: z.enum(['male', 'female']).exactOptional(),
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
      z.object({
        Birth: z
          .object({
            City: z
              .string()
              .meta({ examples: ['Créteil'] })
              .exactOptional(),
            Country: z
              .string()
              .meta({ examples: ['FR'] })
              .exactOptional(),
            Date: z
              .string()
              .meta({ examples: ['19800101'] })
              .exactOptional(),
            ZipCode: z
              .string()
              .meta({ examples: ['94000'] })
              .exactOptional(),
          })
          .exactOptional(),
        BirthName: z
          .string()
          .meta({ examples: ['Dupond'] })
          .exactOptional(),
        Email: z
          .string()
          .meta({ examples: ['paule@durand.fr'] })
          .exactOptional(),
        FirstName: z
          .string()
          .meta({ examples: ['Paule'] })
          .exactOptional(),
        IDFile: z
          .object({
            Content64Encoded: z
              .string()
              .meta({ examples: ['PIHFPAH20FBIA='] })
              .exactOptional(),
            Name: z
              .string()
              .meta({ examples: ['id.png'] })
              .exactOptional(),
          })
          .exactOptional(),
        Name: z
          .string()
          .meta({ examples: ['Durand'] })
          .exactOptional(),
        Sex: z.enum(['male', 'female']).exactOptional(),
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
      z.xor([
        z.object({
          Email: z
            .string()
            .meta({ examples: ['paule@durand.fr'] })
            .exactOptional(),
        }),
        z.object({
          Email: z
            .string()
            .meta({ examples: ['paule@durand.fr'] })
            .exactOptional(),
          EmailCode: z
            .string()
            .meta({ examples: ['1256'] })
            .exactOptional(),
          SMSCode: z
            .string()
            .meta({ examples: ['FAHF'] })
            .exactOptional(),
        }),
      ]),
    ),
  getProfileIdFile: oc
    .route({
      method: 'GET',
      path: '/profile/id-file',
      description: 'Returns status of member',
      successDescription: 'the status of the member',
    })
    .input(
      z.object({
        Contract: z
          .string()
          .meta({ examples: ['member'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        Birth: z
          .object({
            City: z
              .string()
              .meta({ examples: ['Créteil'] })
              .exactOptional(),
            Country: z
              .string()
              .meta({ examples: ['FR'] })
              .exactOptional(),
            Date: z
              .string()
              .meta({ examples: ['19800101'] })
              .exactOptional(),
            ZipCode: z
              .string()
              .meta({ examples: ['94000'] })
              .exactOptional(),
          })
          .exactOptional(),
        BirthName: z
          .string()
          .meta({ examples: ['Dupond'] })
          .exactOptional(),
        FirstName: z
          .string()
          .meta({ examples: ['Paule'] })
          .exactOptional(),
        IDFile: z
          .object({
            Content64Encoded: z
              .string()
              .meta({ examples: ['PKDJFAJAFA'] })
              .exactOptional(),
          })
          .exactOptional(),
        Name: z
          .string()
          .meta({ examples: ['Durand'] })
          .exactOptional(),
        PrivateSpaceId: z
          .string()
          .meta({ examples: ['PFJAOJHFA'] })
          .exactOptional(),
        Sex: z.enum(['male', 'female']).exactOptional(),
        Status: z
          .enum(['validated', 'not validated'])
          .meta({ examples: ['Person'] })
          .exactOptional(),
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
      z.xor([
        z.object({
          Mobile: z
            .string()
            .meta({ examples: [33606060606] })
            .exactOptional(),
        }),
        z.object({
          Mobile: z
            .string()
            .meta({ examples: [33606060606] })
            .exactOptional(),
          Password: z
            .string()
            .meta({ examples: ['azerty'] })
            .exactOptional(),
          SMSCode: z
            .string()
            .meta({ examples: ['FAHF'] })
            .exactOptional(),
        }),
      ]),
    ),
  getRegistration: oc
    .route({
      method: 'GET',
      path: '/registration',
      description:
        'Returns the method to get the validation code or the link to register after invitation',
      successDescription: 'the method to get the validation code or the registration link',
    })
    .input(z.object({ Code: z.string().meta({ examples: ['HFIHA'] }) }))
    .output(
      z.xor([
        z.object({
          Message: z
            .string()
            .meta({ examples: ['Contacter Antoine Dupond'] })
            .exactOptional(),
        }),
        z.object({
          url: z
            .string()
            .meta({ examples: ['https://www.google.com'] })
            .exactOptional(),
        }),
      ]),
    ),
  postRegistration: oc
    .route({
      method: 'POST',
      path: '/registration',
      description: 'complete the invitation',
      successStatus: 201,
      successDescription: 'Id of the private space and the contract folder',
    })
    .input(
      z.object({
        Code: z
          .string()
          .meta({ examples: ['OJFOA'] })
          .exactOptional(),
        Secret: z
          .string()
          .meta({ examples: [123456] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        Private: z
          .object({
            FolderId: z
              .string()
              .meta({ examples: ['POJFA987EA'] })
              .exactOptional(),
            SpaceId: z
              .string()
              .meta({ examples: ['P1234'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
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
    ),
  getSpacesAll: oc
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
    ),
  getSpacesId: oc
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
    ),
  deleteSpacesId: oc
    .route({
      method: 'DELETE',
      path: '/spaces/{id}',
      description: 'Delete a Space (only space not delivered to customer)',
      successStatus: 204,
    })
    .input(z.object({ id: z.string().meta({ examples: ['P18784'] }) })),
  patchSpacesId: oc
    .route({
      method: 'PATCH',
      path: '/spaces/{id}',
      description: 'Modify a Space (except private)',
      successStatus: 204,
    })
    .input(z.object({ id: z.string().meta({ examples: ['P18784'] }) })),
  getSpacesIdAccountingYear: oc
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
    ),
  postSpacesIdAccountingYear: oc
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
    ),
  getSpacesIdCollectiveDecision: oc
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
    ),
  postSpacesIdCollectiveDecision: oc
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
    ),
  getSpacesIdCompanyEntities: oc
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
    .output(z.array(CompanyEntitySchema)),
  postSpacesIdCompanyEntities: oc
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
    ),
  getSpacesIdCompanyEntitiesAll: oc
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
    .output(z.array(CompanyEntitySchema)),
  getSpacesIdCompanyEntitiesCompanyId: oc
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
    .output(CompanyEntitySchema),
  patchSpacesIdCompanyEntitiesCompanyId: oc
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
    ),
  getSpacesIdCompanyEntitiesPersonIdDetails: oc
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
    ),
  postSpacesIdCompanyEntitiesPersonIdDetails: oc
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
    ),
  deleteSpacesIdCompanyEntitiesPersonIdDetailsDesignation: oc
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
    ),
  postSpacesIdDocumentsDownload: oc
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
    ),
  getSpacesIdFoldersFolderIdPersonsMemberId: oc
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
    ),
  patchSpacesIdFoldersFolderIdPersonsMemberId: oc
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
    ),
  patchSpacesIdFoldersFolderIdPersonsMemberIdActiveaccess: oc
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
    ),
  patchSpacesIdFoldersFolderIdPersonsMemberIdUnactiveaccess: oc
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
    ),
  postSpacesIdFoldersFolderIdPersonsPersonIdGuestInSpace: oc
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
    ),
  getSpacesIdGroups: oc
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
    .output(z.array(GroupSchema)),
  postSpacesIdGroups: oc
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
    ),
  getSpacesIdGroupsAll: oc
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
    .output(z.array(GroupSchema)),
  getSpacesIdGroupsGroupId: oc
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
    ),
  patchSpacesIdGroupsGroupId: oc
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
    ),
  deleteSpacesIdGroupsGroupIdFoldersFolderId: oc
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
    ),
  patchSpacesIdGroupsGroupIdFoldersFolderId: oc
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
    ),
  deleteSpacesIdGroupsGroupIdPersonsMemberId: oc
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
    ),
  patchSpacesIdGroupsGroupIdPersonsMemberId: oc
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
    ),
  getSpacesIdLegal: oc
    .route({
      method: 'GET',
      path: '/spaces/{id}/legal',
      description: 'Returns legal information of a space (except private)',
      successDescription: 'Legal informations of a space',
    })
    .input(z.object({ id: z.string().meta({ examples: ['P18784'] }) }))
    .output(LegalSchema),
  patchSpacesIdLegal: oc
    .route({
      method: 'PATCH',
      path: '/spaces/{id}/legal',
      description: 'Modify legal information of a Space (except private)',
      successStatus: 204,
    })
    .input(z.object({ id: z.string().meta({ examples: ['P18784'] }) })),
  getSpacesIdLogo: oc
    .route({
      method: 'GET',
      path: '/spaces/{id}/logo',
      description: 'Returns a space with the logo',
      successDescription: 'A space',
    })
    .input(z.object({ id: z.string().meta({ examples: ['P18784'] }) }))
    .output(SpaceSchema),
  getSpacesIdPersons: oc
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
    .output(z.array(PersonSchema)),
  postSpacesIdPersons: oc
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
    ),
  getSpacesIdPersonsAll: oc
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
    .output(z.array(PersonSchema)),
  patchSpacesIdPersonsMemberIdPlayer: oc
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
    ),
  getSpacesIdPersonsPersonId: oc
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
    ),
  deleteSpacesIdPersonsPersonId: oc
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
    ),
  patchSpacesIdPersonsPersonId: oc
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
    ),
  getSpacesIdPersonsPersonIdDetails: oc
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
    ),
  postSpacesIdPersonsPersonIdDetails: oc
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
    ),
  deleteSpacesIdPersonsPersonIdDetailsDesignation: oc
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
    ),
  getSpacesIdPersonsPersonIdFolders: oc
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
    .output(z.array(FolderSchema)),
  getSpacesIdPersonsPersonIdGroups: oc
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
    .output(z.array(GroupSchema)),
  getSpacesIdPersonsPersonIdPortfolios: oc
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
    ),
  postSpacesIdPersonsPersonIdPortfolios: oc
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
    ),
  patchSpacesIdPortfoliosPortfolioIdPersonsMemberId: oc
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
    ),
  getSpacesIdProfessionalVehicles: oc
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
    ),
  postSpacesIdProfessionalVehicles: oc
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
    ),
  getSpacesIdSettingsNf203Logs: oc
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
    ),
  postSpacesIdSettingsNf203Logs: oc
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
    ),
  getSpacesIdStatus: oc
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
    ),
  postSpacesIdStatus: oc
    .route({
      method: 'POST',
      path: '/spaces/{id}/status',
      description: 'Replace or Add a status',
      successStatus: 204,
    })
    .input(z.object({ id: z.string().meta({ examples: ['P18784'] }) })),
  deleteSpacesIdStatusCode: oc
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
    ),
  getSpacesIdTaxContracts: oc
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
    ),
  postSpacesIdTaxContracts: oc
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
    ),
  getSpacesIdTriggers: oc
    .route({
      method: 'GET',
      path: '/spaces/{id}/triggers',
      description: 'Returns list of triggers for the space {id}',
      successDescription: 'A list of triggers',
    })
    .input(z.object({ id: z.string().meta({ examples: ['P15646476'] }) }))
    .output(z.array(TriggerSchema)),
  postSpacesIdTriggersName: oc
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
    ),
  deleteSpacesIdTriggersName: oc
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
    ),
  deleteSpacesSpaceIdCommonFoldersId: oc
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
    ),
  patchSpacesSpaceIdCommonFoldersId: oc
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
    ),
  getSpacesSpaceIdCompanyEntitiesIdFollowUps: oc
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
    .output(z.array(FolderSchema)),
  getSpacesSpaceIdCustomers: oc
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
    .output(z.array(CustomerSchema)),
  getSpacesSpaceIdCustomersAll: oc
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
    .output(z.array(CustomerSchema)),
  getSpacesSpaceIdDocuments: oc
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
    ),
  patchSpacesSpaceIdDocumentsDocumentId: oc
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
    ),
  getSpacesSpaceIdDocumentsDocumentIdExtend: oc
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
    ),
  postSpacesSpaceIdDocumentsDocumentIdExtend: oc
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
    ),
  getSpacesSpaceIdDocumentsDocumentIdFolders: oc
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
    ),
  postSpacesSpaceIdDocumentsDocumentIdMailing: oc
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
    ),
  getSpacesSpaceIdDocumentsDocumentIdMailingprice: oc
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
    ),
  getSpacesSpaceIdDocumentsDocumentIdVersions: oc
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
    .output(z.array(DocumentSchema)),
  postSpacesSpaceIdDocumentsDocumentIdVersions: oc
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
    ),
  getSpacesSpaceIdDocumentsDocumentIdVersionsCurrent: oc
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
    ),
  getSpacesSpaceIdDocumentsIdAccess: oc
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
    ),
  getSpacesSpaceIdDocumentsIdAccounting: oc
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
    ),
  getSpacesSpaceIdDocumentsIdDownload: oc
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
    ),
  getSpacesSpaceIdEmployees: oc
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
    .output(z.array(EmployeeSchema)),
  getSpacesSpaceIdEmployeesAll: oc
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
    .output(z.array(EmployeeSchema)),
  getSpacesSpaceIdEmployers: oc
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
    .output(z.array(EmployeeSchema)),
  getSpacesSpaceIdEmployersAll: oc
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
    .output(z.array(EmployeeSchema)),
  getSpacesSpaceIdExtend: oc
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
    ),
  postSpacesSpaceIdExtend: oc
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
    ),
  getSpacesSpaceIdFolders: oc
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
    .output(z.array(FolderSchema)),
  getSpacesSpaceIdFoldersAll: oc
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
    .output(z.array(FolderSchema)),
  deleteSpacesSpaceIdFoldersFolderIdBankStatementsDocumentId: oc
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
    ),
  patchSpacesSpaceIdFoldersFolderIdBankStatementsDocumentId: oc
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
    ),
  deleteSpacesSpaceIdFoldersFolderIdContractualDocumentsDocumentId: oc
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
    ),
  patchSpacesSpaceIdFoldersFolderIdContractualDocumentsDocumentId: oc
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
    ),
  deleteSpacesSpaceIdFoldersFolderIdCorporateTaxDeclarationsDocumentId: oc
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
    ),
  patchSpacesSpaceIdFoldersFolderIdCorporateTaxDeclarationsDocumentId: oc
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
    ),
  deleteSpacesSpaceIdFoldersFolderIdExpenseProofsDocumentId: oc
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
    ),
  patchSpacesSpaceIdFoldersFolderIdExpenseProofsDocumentId: oc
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
    ),
  deleteSpacesSpaceIdFoldersFolderIdExpenseReportsDocumentId: oc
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
    ),
  patchSpacesSpaceIdFoldersFolderIdExpenseReportsDocumentId: oc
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
    ),
  deleteSpacesSpaceIdFoldersFolderIdInvoicesDocumentId: oc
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
    ),
  patchSpacesSpaceIdFoldersFolderIdInvoicesDocumentId: oc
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
    ),
  getSpacesSpaceIdFoldersFolderIdNominativeSocialDeclarationsDocumentId: oc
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
    ),
  deleteSpacesSpaceIdFoldersFolderIdOtherTaxesDocumentId: oc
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
    ),
  patchSpacesSpaceIdFoldersFolderIdOtherTaxesDocumentId: oc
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
    ),
  deleteSpacesSpaceIdFoldersFolderIdPayrollsDocumentId: oc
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
    ),
  patchSpacesSpaceIdFoldersFolderIdPayrollsDocumentId: oc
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
    ),
  postSpacesSpaceIdFoldersFolderIdPayrollsDocumentIdRefresh: oc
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
    ),
  deleteSpacesSpaceIdFoldersFolderIdPayslipsDocumentId: oc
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
    ),
  patchSpacesSpaceIdFoldersFolderIdPayslipsDocumentId: oc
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
    ),
  deleteSpacesSpaceIdFoldersFolderIdSocialContractsDocumentId: oc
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
    ),
  patchSpacesSpaceIdFoldersFolderIdSocialContractsDocumentId: oc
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
    ),
  deleteSpacesSpaceIdFoldersFolderIdSocialDeclarationsDocumentId: oc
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
    ),
  patchSpacesSpaceIdFoldersFolderIdSocialDeclarationsDocumentId: oc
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
    ),
  deleteSpacesSpaceIdFoldersFolderIdVatDeclarationsDocumentId: oc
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
    ),
  patchSpacesSpaceIdFoldersFolderIdVatDeclarationsDocumentId: oc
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
    ),
  getSpacesSpaceIdFoldersId: oc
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
    ),
  patchSpacesSpaceIdFoldersId: oc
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
    ),
  deleteSpacesSpaceIdFoldersIdAccountingYear: oc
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
    ),
  patchSpacesSpaceIdFoldersIdAccountingYear: oc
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
    ),
  getSpacesSpaceIdFoldersIdAccountings: oc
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
    .output(z.array(AccountingSchema)),
  getSpacesSpaceIdFoldersIdAccountingsJournal: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
  getSpacesSpaceIdFoldersIdBank: oc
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
    .output(BankSchema),
  deleteSpacesSpaceIdFoldersIdBank: oc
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
    ),
  patchSpacesSpaceIdFoldersIdBank: oc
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
    ),
  getSpacesSpaceIdFoldersIdBankStatements: oc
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
    .output(z.array(BankStatementSchema)),
  postSpacesSpaceIdFoldersIdBankStatements: oc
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
    ),
  patchSpacesSpaceIdFoldersIdCollectiveDecision: oc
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
    ),
  getSpacesSpaceIdFoldersIdCommonFolders: oc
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
    .output(z.array(FolderSchema)),
  postSpacesSpaceIdFoldersIdCommonFolders: oc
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
    ),
  getSpacesSpaceIdFoldersIdCommonFoldersAll: oc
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
    .output(z.array(FolderSchema)),
  getSpacesSpaceIdFoldersIdContractingPartner: oc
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
    ),
  getSpacesSpaceIdFoldersIdContractingPartnerSpace: oc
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
    ),
  getSpacesSpaceIdFoldersIdContractualDocuments: oc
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
    .output(z.array(ContractualDocumentSchema)),
  postSpacesSpaceIdFoldersIdContractualDocuments: oc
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
    ),
  getSpacesSpaceIdFoldersIdContractualRelationship: oc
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
    .output(ContractualRelationshipSchema),
  getSpacesSpaceIdFoldersIdCoporateTaxDeclarations: oc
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
    .output(z.array(CorporateTaxDeclarationSchema)),
  postSpacesSpaceIdFoldersIdCoporateTaxDeclarations: oc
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
    ),
  getSpacesSpaceIdFoldersIdCustomer: oc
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
    ),
  deleteSpacesSpaceIdFoldersIdCustomer: oc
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
    ),
  patchSpacesSpaceIdFoldersIdCustomer: oc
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
    ),
  getSpacesSpaceIdFoldersIdDeliveriesJournal: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
  getSpacesSpaceIdFoldersIdDocuments: oc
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
    .output(z.array(DocumentSchema)),
  postSpacesSpaceIdFoldersIdDocuments: oc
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
    ),
  patchSpacesSpaceIdFoldersIdDocumentsDocumentIdDetach: oc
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
    ),
  getSpacesSpaceIdFoldersIdEmployee: oc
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
    .output(EmployeeSchema),
  deleteSpacesSpaceIdFoldersIdEmployee: oc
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
    ),
  patchSpacesSpaceIdFoldersIdEmployee: oc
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
    ),
  getSpacesSpaceIdFoldersIdExpenseProofs: oc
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
    .output(z.array(ExpenseProofSchema)),
  postSpacesSpaceIdFoldersIdExpenseProofs: oc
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
    ),
  getSpacesSpaceIdFoldersIdExpenseReports: oc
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
    .output(z.array(ExpenseReportSchema)),
  postSpacesSpaceIdFoldersIdExpenseReports: oc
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
    ),
  getSpacesSpaceIdFoldersIdExpenseReportsExpenseReportIdExpenseProofs: oc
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
    .output(z.array(ExpenseProofSchema)),
  getSpacesSpaceIdFoldersIdInsurance: oc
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
    .output(InsuranceSchema),
  deleteSpacesSpaceIdFoldersIdInsurance: oc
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
    ),
  patchSpacesSpaceIdFoldersIdInsurance: oc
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
    ),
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
    .output(z.array(InvoiceSchema)),
  postSpacesSpaceIdFoldersIdInvoices: oc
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
    ),
  getSpacesSpaceIdFoldersIdLegalEntity: oc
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
    ),
  getSpacesSpaceIdFoldersIdLoan: oc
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
    .output(LoanSchema),
  deleteSpacesSpaceIdFoldersIdLoan: oc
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
    ),
  patchSpacesSpaceIdFoldersIdLoan: oc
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
    ),
  getSpacesSpaceIdFoldersIdMessages: oc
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
    .output(z.array(MessageSchema)),
  postSpacesSpaceIdFoldersIdMessages: oc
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
    ),
  getSpacesSpaceIdFoldersIdMessagesMessageId: oc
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
    ),
  patchSpacesSpaceIdFoldersIdMessagesMessageId: oc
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
    ),
  getSpacesSpaceIdFoldersIdNominativeSocialDeclarations: oc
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
    ),
  getSpacesSpaceIdFoldersIdOtherTaxes: oc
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
    .output(z.array(OtherTaxSchema)),
  postSpacesSpaceIdFoldersIdOtherTaxes: oc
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
    ),
  getSpacesSpaceIdFoldersIdPasswords: oc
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
    ),
  postSpacesSpaceIdFoldersIdPasswords: oc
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
    ),
  getSpacesSpaceIdFoldersIdPasswordsPasswordId: oc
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
    ),
  deleteSpacesSpaceIdFoldersIdPasswordsPasswordId: oc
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
    ),
  patchSpacesSpaceIdFoldersIdPasswordsPasswordId: oc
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
    ),
  getSpacesSpaceIdFoldersIdPayrolls: oc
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
    .output(z.array(PayrollSchema)),
  postSpacesSpaceIdFoldersIdPayrolls: oc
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
    ),
  postSpacesSpaceIdFoldersIdPayrollsPayrollIdNominativeSocialDeclaration: oc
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
    ),
  deleteSpacesSpaceIdFoldersIdPayrollsPayrollIdNominativeSocialDeclaration: oc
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
    ),
  getSpacesSpaceIdFoldersIdPayslips: oc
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
    .output(z.array(PaySlipSchema)),
  postSpacesSpaceIdFoldersIdPayslips: oc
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
    ),
  deleteSpacesSpaceIdFoldersIdPortfolioPortfolioId: oc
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
    ),
  deleteSpacesSpaceIdFoldersIdProfessionalVehicle: oc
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
    ),
  patchSpacesSpaceIdFoldersIdProfessionalVehicle: oc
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
    ),
  getSpacesSpaceIdFoldersIdProvider: oc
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
    .output(ProviderSchema),
  deleteSpacesSpaceIdFoldersIdProvider: oc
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
    ),
  patchSpacesSpaceIdFoldersIdProvider: oc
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
    ),
  getSpacesSpaceIdFoldersIdRequiredDocuments: oc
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
    ),
  patchSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentid: oc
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
    ),
  deleteSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentidDocumentsDocumentId: oc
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
    ),
  getSpacesSpaceIdFoldersIdSections: oc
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
    ),
  getSpacesSpaceIdFoldersIdSocialContracts: oc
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
    .output(z.array(SocialContractSchema)),
  postSpacesSpaceIdFoldersIdSocialContracts: oc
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
    ),
  getSpacesSpaceIdFoldersIdSocialDeclarations: oc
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
    .output(z.array(SocialDeclarationSchema)),
  postSpacesSpaceIdFoldersIdSocialDeclarations: oc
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
    ),
  getSpacesSpaceIdFoldersIdSocialRegimes: oc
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
    .output(SocialRegimeSchema),
  deleteSpacesSpaceIdFoldersIdSocialRegimes: oc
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
    ),
  patchSpacesSpaceIdFoldersIdSocialRegimes: oc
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
    ),
  getSpacesSpaceIdFoldersIdSumInvoices: oc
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
    ),
  deleteSpacesSpaceIdFoldersIdTaxContract: oc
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
    ),
  patchSpacesSpaceIdFoldersIdTaxContract: oc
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
    ),
  getSpacesSpaceIdFoldersIdVatDeclarations: oc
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
    .output(z.array(VATDeclarationSchema)),
  postSpacesSpaceIdFoldersIdVatDeclarations: oc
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
    ),
  getSpacesSpaceIdFoldersIdDocumentClass: oc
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
    .output(z.array(DocumentSchema)),
  postSpacesSpaceIdFoldersIdDocumentClass: oc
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
    ),
  deleteSpacesSpaceIdFoldersIdDocumentClass: oc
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
    ),
  getSpacesSpaceIdLegalEntitiesIdBanks: oc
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
    .output(z.array(BankSchema)),
  postSpacesSpaceIdLegalEntitiesIdBanks: oc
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
    ),
  getSpacesSpaceIdLegalEntitiesIdBanksAll: oc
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
    .output(z.array(BankSchema)),
  getSpacesSpaceIdLegalEntitiesIdContracts: oc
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
    .output(z.array(ContractSchema)),
  getSpacesSpaceIdLegalEntitiesIdContractualRelationships: oc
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
    .output(z.array(ContractualRelationshipSchema)),
  getSpacesSpaceIdLegalEntitiesIdContractualRelationshipsAll: oc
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
    .output(z.array(ContractualRelationshipSchema)),
  getSpacesSpaceIdLegalEntitiesIdCustomers: oc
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
    .output(z.array(CustomerSchema)),
  postSpacesSpaceIdLegalEntitiesIdCustomers: oc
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
    ),
  getSpacesSpaceIdLegalEntitiesIdCustomersAll: oc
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
    .output(z.array(CustomerSchema)),
  getSpacesSpaceIdLegalEntitiesIdInsurances: oc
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
    .output(z.array(InsuranceSchema)),
  postSpacesSpaceIdLegalEntitiesIdInsurances: oc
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
    ),
  getSpacesSpaceIdLegalEntitiesIdInsurancesAll: oc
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
    .output(z.array(InsuranceSchema)),
  getSpacesSpaceIdLegalEntitiesIdLoans: oc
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
    .output(z.array(LoanSchema)),
  postSpacesSpaceIdLegalEntitiesIdLoans: oc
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
    ),
  getSpacesSpaceIdLegalEntitiesIdLoansAll: oc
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
    .output(z.array(LoanSchema)),
  getSpacesSpaceIdLegalEntitiesIdProviders: oc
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
    .output(z.array(ProviderSchema)),
  postSpacesSpaceIdLegalEntitiesIdProviders: oc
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
    ),
  getSpacesSpaceIdLegalEntitiesIdProvidersAll: oc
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
    .output(z.array(ProviderSchema)),
  getSpacesSpaceIdLegalEntitiesIdSocialRegimes: oc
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
    .output(z.array(SocialRegimeSchema)),
  postSpacesSpaceIdLegalEntitiesIdSocialRegimes: oc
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
    ),
  getSpacesSpaceIdLegalEntitiesIdSocialRegimesAll: oc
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
    .output(z.array(SocialRegimeSchema)),
  getSpacesSpaceIdLoans: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/loans',
      description: 'Returns list of all loan folders of the space',
      successDescription: 'A list of loan folders',
    })
    .input(z.object({ spaceId: z.string().meta({ examples: ['P156HUFHA476'] }) }))
    .output(z.array(LoanSchema)),
  getSpacesSpaceIdLoansAll: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/loans/all',
      description: 'Returns list of all loan folders even archived of the space',
      successDescription: 'A list of loan folders',
    })
    .input(z.object({ spaceId: z.string().meta({ examples: ['P156HUFHA476'] }) }))
    .output(z.array(LoanSchema)),
  postSpacesSpaceIdPersonsIdCallForDocument: oc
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
    ),
  patchSpacesSpaceIdPersonsIdCallForDocument: oc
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
    ),
  getSpacesSpaceIdPersonsIdEmployees: oc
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
    .output(z.array(EmployeeSchema)),
  postSpacesSpaceIdPersonsIdEmployees: oc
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
    ),
  getSpacesSpaceIdPersonsIdEmployeesAll: oc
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
    .output(z.array(EmployeeSchema)),
  getSpacesSpaceIdPersonsIdExchange: oc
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
    ),
  getSpacesSpaceIdPersonsIdFollowUps: oc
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
    .output(FollowUpSchema),
  postSpacesSpaceIdPersonsIdGuestInSpace: oc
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
        GroupIds: z
          .array(z.string().meta({ examples: [['PJFIA84', 'PHAJHFJHA']] }))
          .exactOptional(),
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
    ),
  deleteSpacesSpaceIdPersonsIdGuestInSpace: oc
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
    ),
  patchSpacesSpaceIdPersonsIdGuestInSpace: oc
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
        GroupIds: z
          .array(z.string().meta({ examples: [['PJFIA84', 'PHAJHFJHA']] }))
          .exactOptional(),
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
    ),
  getSpacesSpaceIdPersonsIdInvitation: oc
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
    ),
  postSpacesSpaceIdPersonsIdInvitation: oc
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
        GroupIds: z
          .array(z.string().meta({ examples: [['PJFIA84', 'PHAJHFJHA']] }))
          .exactOptional(),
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
    ),
  deleteSpacesSpaceIdPersonsIdInvitation: oc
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
    ),
  patchSpacesSpaceIdPersonsIdInvitation: oc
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
        GroupIds: z
          .array(z.string().meta({ examples: [['PJFIA84', 'PHAJHFJHA']] }))
          .exactOptional(),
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
    ),
  getSpacesSpaceIdPersonsMemberIdFoldersId: oc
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
    .output(z.intersection(AccessSchema, FolderSchema)),
  patchSpacesSpaceIdPersonsMemberIdFoldersId: oc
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
    ),
  getSpacesSpaceIdProviders: oc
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
    .output(z.array(ProviderSchema)),
  getSpacesSpaceIdProvidersAll: oc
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
    .output(z.array(ProviderSchema)),
  getSpacesSpaceIdSearch: oc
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
    ),
  getSpacesSpaceIdSocialRegimes: oc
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
    .output(z.array(SocialRegimeSchema)),
  getSpacesSpaceIdSocialRegimesAll: oc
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
    .output(z.array(SocialRegimeSchema)),
  getSpacesSpaceIdSpacesInvoicings: oc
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
    .output(z.array(SpacesInvoicingSchema)),
}
