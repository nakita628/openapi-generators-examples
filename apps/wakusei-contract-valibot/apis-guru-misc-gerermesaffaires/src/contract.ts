import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          Menus: v.array(
            v.partial(
              v.object({
                Class: v.pipe(v.string(), v.metadata({ examples: ['Customer'] })),
                Id: v.pipe(v.string(), v.metadata({ examples: ['/F/Piozhgzihgiahgoi'] })),
                Name: v.pipe(v.string(), v.metadata({ examples: ['My Folder'] })),
              }),
            ),
          ),
          SpaceId: v.pipe(v.string(), v.metadata({ examples: ['PFHIAH4684'] })),
          SpaceName: v.pipe(v.string(), v.metadata({ examples: ['Mon entreprise'] })),
        }),
      ),
    ),
  getBusinessGroups: oc
    .route({
      method: 'GET',
      path: '/business-groups',
      description: 'Returns a list of groups custom ordered by name',
      successDescription: 'A list of groups',
    })
    .input(v.object({ Name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Dupond'] }))) }))
    .output(v.array(BusinessGroupSchema)),
  postBusinessGroups: oc
    .route({
      method: 'POST',
      path: '/business-groups',
      description: 'Adds a group (only for managers and ADN collaborators)',
      successStatus: 201,
      successDescription: 'Id of group created',
    })
    .input(
      v.partial(
        v.object({ Name: v.pipe(v.string(), v.metadata({ examples: ['Client Durand'] })) }),
      ),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P1234'] })) }))),
  patchBusinessGroups: oc
    .route({
      method: 'PATCH',
      path: '/business-groups',
      description: 'Modifies an object',
      successStatus: 204,
    })
    .input(
      v.partial(
        v.object({ Name: v.pipe(v.string(), v.metadata({ examples: ['Client Durand'] })) }),
      ),
    ),
  getBusinessGroupsAll: oc
    .route({
      method: 'GET',
      path: '/business-groups/all',
      description: 'Returns list of groups custom for managers',
      successDescription: 'A list of groups',
    })
    .input(v.object({ Name: v.optional(v.string()) }))
    .output(v.array(BusinessGroupSchema)),
  getBusinessGroupsId: oc
    .route({
      method: 'GET',
      path: '/business-groups/{id}',
      description: 'Returns a group',
      successDescription: 'A group',
    })
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })) }))
    .output(
      v.intersect([
        BusinessGroupSchema,
        v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P45IHFA'] })) })),
        v.partial(
          v.object({
            ModificationDate: v.pipe(v.string(), v.metadata({ examples: ['20190325125042'] })),
          }),
        ),
      ]),
    ),
  getBusinessGroupsIdSpaces: oc
    .route({
      method: 'GET',
      path: '/business-groups/{id}/spaces',
      description: 'Returns spaces of the business group with id',
      successDescription: 'A list of Spaces',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        Name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Mon Entreprise'] }))),
        Type: v.optional(
          v.pipe(
            v.picklist(['private', 'enterprise', 'company', 'association']),
            v.metadata({ examples: ['private'] }),
          ),
        ),
        RegistrationNumber: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
      }),
    )
    .output(
      v.array(
        v.partial(
          v.object({
            Id: v.pipe(v.string(), v.metadata({ examples: ['P12345'] })),
            ModificationDate: v.pipe(v.string(), v.metadata({ examples: ['20190325125042'] })),
            Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Entreprise'] })),
            RegistrationNumber: v.pipe(v.string(), v.metadata({ examples: ['123456'] })),
            Type: v.pipe(
              v.picklist(['private', 'enterprise', 'company', 'association']),
              v.metadata({ examples: ['company'] }),
            ),
          }),
        ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P1234'] })) }))),
  postBusinessGroupsIdSpacesSpaceIdLegalEntitiesPersonIdCustomersFolderIdSpaces: oc
    .route({
      method: 'POST',
      path: '/business-groups/{id}/spaces/{spaceId}/legal-entities/{personId}/customers/{folderId}/spaces',
      description: 'Add a Space in a group',
      successStatus: 201,
      successDescription: 'Id of space created',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P1234'] })) }))),
  getHubBusinessGroupsIdMenus: oc
    .route({
      method: 'GET',
      path: '/hub/business-groups/{Id}/menus',
      description:
        'Returns predefined folders and workbooks of the Hub for all the spaces of the business group',
      successDescription: 'menus tree of the hub/box',
    })
    .input(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }))
    .output(
      v.partial(
        v.object({
          Menus: v.array(
            v.partial(
              v.object({
                Class: v.pipe(v.string(), v.metadata({ examples: ['Customer'] })),
                Id: v.pipe(v.string(), v.metadata({ examples: ['/F/Piozhgzihgiahgoi'] })),
                Name: v.pipe(v.string(), v.metadata({ examples: ['My Folder'] })),
              }),
            ),
          ),
          SpaceId: v.pipe(v.string(), v.metadata({ examples: ['PFHIAH4684'] })),
          SpaceName: v.pipe(v.string(), v.metadata({ examples: ['Mon entreprise'] })),
        }),
      ),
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
      v.object({
        Accounting: v.optional(
          v.partial(
            v.object({
              AccountedOn: v.pipe(v.string(), v.metadata({ examples: ['20181202'] })),
              Workbook: v.pipe(
                v.picklist([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]),
                v.metadata({ examples: ['fiscal'] }),
              ),
              YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
            }),
          ),
        ),
        AddContractAllowed: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
        Author: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] }))),
        Comment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['my document'] }))),
        Date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20161203'] }))),
        File: v.partial(
          v.object({
            Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] })),
            Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Document'] })),
          }),
        ),
        Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }))),
  getHubMenus: oc
    .route({
      method: 'GET',
      path: '/hub/menus',
      description: 'Returns predefined folders and workbooks of the Hub for all the spaces',
      successDescription: 'menus tree of the hub/box',
    })
    .output(
      v.partial(
        v.object({
          Menus: v.array(
            v.partial(
              v.object({
                Class: v.pipe(v.string(), v.metadata({ examples: ['Customer'] })),
                Id: v.pipe(v.string(), v.metadata({ examples: ['/F/Piozhgzihgiahgoi'] })),
                Name: v.pipe(v.string(), v.metadata({ examples: ['My Folder'] })),
              }),
            ),
          ),
          SpaceId: v.pipe(v.string(), v.metadata({ examples: ['PFHIAH4684'] })),
          SpaceName: v.pipe(v.string(), v.metadata({ examples: ['Mon entreprise'] })),
        }),
      ),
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
      v.partial(
        v.object({
          BusinessGroup: v.partial(
            v.object({
              Id: v.pipe(v.string(), v.metadata({ examples: ['Piozhgzihgiahgoi'] })),
              Name: v.pipe(v.string(), v.metadata({ examples: ['My BusinessGroup'] })),
            }),
          ),
          Menus: v.array(
            v.partial(
              v.object({
                Class: v.pipe(v.string(), v.metadata({ examples: ['Customer'] })),
                Id: v.pipe(v.string(), v.metadata({ examples: ['/F/Piozhgzihgiahgoi'] })),
                Name: v.pipe(v.string(), v.metadata({ examples: ['My Folder'] })),
              }),
            ),
          ),
          SpaceId: v.pipe(v.string(), v.metadata({ examples: ['PFHIAH4684'] })),
          SpaceName: v.pipe(v.string(), v.metadata({ examples: ['Mon entreprise'] })),
        }),
      ),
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
      v.object({
        Accounting: v.optional(
          v.partial(
            v.object({
              AccountedOn: v.pipe(v.string(), v.metadata({ examples: ['20181202'] })),
              Workbook: v.pipe(
                v.picklist([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]),
                v.metadata({ examples: ['fiscal'] }),
              ),
              YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
            }),
          ),
        ),
        AddContractAllowed: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
        Author: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] }))),
        Comment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['my document'] }))),
        Date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20161203'] }))),
        File: v.partial(
          v.object({
            Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] })),
            Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Document'] })),
          }),
        ),
        Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }))),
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
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        Accounting: v.optional(
          v.partial(
            v.object({
              AccountedOn: v.pipe(v.string(), v.metadata({ examples: ['20181202'] })),
              Workbook: v.pipe(
                v.picklist([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]),
                v.metadata({ examples: ['fiscal'] }),
              ),
              YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
            }),
          ),
        ),
        Author: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] }))),
        Code: v.optional(v.pipe(v.string(), v.metadata({ examples: ['COD'] }))),
        Comment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['my document'] }))),
        Date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20161203'] }))),
        File: v.partial(
          v.object({
            Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] })),
            Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Document'] })),
          }),
        ),
        Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }))),
  getHubSpacesSpaceIdMenus: oc
    .route({
      method: 'GET',
      path: '/hub/spaces/{spaceId}/menus',
      description: 'Returns predefined folders and workbooks of the Hub for the space',
      successDescription: 'menus of the hub',
    })
    .input(v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }))
    .output(
      v.partial(
        v.object({
          Folders: v.array(
            v.partial(
              v.object({
                Id: v.pipe(v.string(), v.metadata({ examples: ['PIHDOIAH81'] })),
                Name: v.pipe(v.string(), v.metadata({ examples: ['My Folder'] })),
              }),
            ),
          ),
          Workbooks: v.array(v.pipe(v.string(), v.metadata({ examples: ['customer'] }))),
        }),
      ),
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
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        Accounting: v.optional(
          v.partial(
            v.object({
              AccountedOn: v.pipe(v.string(), v.metadata({ examples: ['20181202'] })),
              Workbook: v.pipe(
                v.picklist([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]),
                v.metadata({ examples: ['fiscal'] }),
              ),
              YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
            }),
          ),
        ),
        Author: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] }))),
        Code: v.optional(v.pipe(v.string(), v.metadata({ examples: ['COD'] }))),
        Comment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['my document'] }))),
        Date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20161203'] }))),
        File: v.partial(
          v.object({
            Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] })),
            Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Document'] })),
          }),
        ),
        Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }))),
  getMenus: oc
    .route({
      method: 'GET',
      path: '/menus',
      description: 'Returns predefined entries',
      successDescription: 'menu tree of the hub/box',
    })
    .output(
      v.partial(
        v.object({
          Label: v.pipe(v.string(), v.metadata({ examples: ['Dossier banque'] })),
          MenuId: v.pipe(v.string(), v.metadata({ examples: ['PFHIAH4684'] })),
          Pictogram: v.pipe(v.string(), v.metadata({ examples: ['KPFJAPFJKA'] })),
          SubMenus: v.array(
            v.partial(
              v.object({
                Label: v.pipe(v.string(), v.metadata({ examples: ['Dossier banque'] })),
                MenuId: v.pipe(v.string(), v.metadata({ examples: ['/F/Piozhgzihgiahgoi'] })),
                Pictogram: v.pipe(v.string(), v.metadata({ examples: ['KPFJAPFJKA'] })),
              }),
            ),
          ),
        }),
      ),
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
      v.object({
        menuId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        Author: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] }))),
        Comment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['my document'] }))),
        Date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20161203'] }))),
        File: v.partial(
          v.object({
            Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] })),
            Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Document'] })),
          }),
        ),
        Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
      }),
    )
    .output(
      v.partial(v.object({ Report: v.pipe(v.object({}), v.metadata({ examples: ['T1234'] })) })),
    ),
  getProfile: oc
    .route({
      method: 'GET',
      path: '/profile',
      description: 'Returns status of member',
      successDescription: 'the status of the member',
    })
    .input(
      v.object({ Contract: v.optional(v.pipe(v.string(), v.metadata({ examples: ['member'] }))) }),
    )
    .output(
      v.partial(
        v.object({
          Birth: v.partial(
            v.object({
              City: v.pipe(v.string(), v.metadata({ examples: ['Créteil'] })),
              Country: v.pipe(v.string(), v.metadata({ examples: ['FR'] })),
              Date: v.pipe(v.string(), v.metadata({ examples: ['19800101'] })),
              ZipCode: v.pipe(v.string(), v.metadata({ examples: ['94000'] })),
            }),
          ),
          BirthName: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
          FirstName: v.pipe(v.string(), v.metadata({ examples: ['Paule'] })),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Durand'] })),
          PrivateSpaceId: v.pipe(v.string(), v.metadata({ examples: ['PFJAOJHFA'] })),
          Sex: v.picklist(['male', 'female']),
          Status: v.pipe(
            v.picklist(['validated', 'not validated']),
            v.metadata({ examples: ['Person'] }),
          ),
        }),
      ),
    ),
  postProfile: oc
    .route({
      method: 'POST',
      path: '/profile',
      description: 'create infos of profile',
      successStatus: 204,
    })
    .input(
      v.partial(
        v.object({
          Birth: v.partial(
            v.object({
              City: v.pipe(v.string(), v.metadata({ examples: ['Créteil'] })),
              Country: v.pipe(v.string(), v.metadata({ examples: ['FR'] })),
              Date: v.pipe(v.string(), v.metadata({ examples: ['19800101'] })),
              ZipCode: v.pipe(v.string(), v.metadata({ examples: ['94000'] })),
            }),
          ),
          BirthName: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
          Email: v.pipe(v.string(), v.metadata({ examples: ['paule@durand.fr'] })),
          FirstName: v.pipe(v.string(), v.metadata({ examples: ['Paule'] })),
          IDFile: v.partial(
            v.object({
              Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['PIHFPAH20FBIA='] })),
              Name: v.pipe(v.string(), v.metadata({ examples: ['id.png'] })),
            }),
          ),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Durand'] })),
          Sex: v.picklist(['male', 'female']),
        }),
      ),
    ),
  patchProfile: oc
    .route({
      method: 'PATCH',
      path: '/profile',
      description: 'modify infos of profile',
      successStatus: 204,
    })
    .input(
      v.partial(
        v.object({
          Birth: v.partial(
            v.object({
              City: v.pipe(v.string(), v.metadata({ examples: ['Créteil'] })),
              Country: v.pipe(v.string(), v.metadata({ examples: ['FR'] })),
              Date: v.pipe(v.string(), v.metadata({ examples: ['19800101'] })),
              ZipCode: v.pipe(v.string(), v.metadata({ examples: ['94000'] })),
            }),
          ),
          BirthName: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
          Email: v.pipe(v.string(), v.metadata({ examples: ['paule@durand.fr'] })),
          FirstName: v.pipe(v.string(), v.metadata({ examples: ['Paule'] })),
          IDFile: v.partial(
            v.object({
              Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['PIHFPAH20FBIA='] })),
              Name: v.pipe(v.string(), v.metadata({ examples: ['id.png'] })),
            }),
          ),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Durand'] })),
          Sex: v.picklist(['male', 'female']),
        }),
      ),
    ),
  patchProfileEmail: oc
    .route({
      method: 'PATCH',
      path: '/profile/email',
      description: 'modify email of profile',
      successStatus: 204,
    })
    .input(
      v.union([
        v.partial(
          v.object({ Email: v.pipe(v.string(), v.metadata({ examples: ['paule@durand.fr'] })) }),
        ),
        v.partial(
          v.object({
            Email: v.pipe(v.string(), v.metadata({ examples: ['paule@durand.fr'] })),
            EmailCode: v.pipe(v.string(), v.metadata({ examples: ['1256'] })),
            SMSCode: v.pipe(v.string(), v.metadata({ examples: ['FAHF'] })),
          }),
        ),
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
      v.object({ Contract: v.optional(v.pipe(v.string(), v.metadata({ examples: ['member'] }))) }),
    )
    .output(
      v.partial(
        v.object({
          Birth: v.partial(
            v.object({
              City: v.pipe(v.string(), v.metadata({ examples: ['Créteil'] })),
              Country: v.pipe(v.string(), v.metadata({ examples: ['FR'] })),
              Date: v.pipe(v.string(), v.metadata({ examples: ['19800101'] })),
              ZipCode: v.pipe(v.string(), v.metadata({ examples: ['94000'] })),
            }),
          ),
          BirthName: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
          FirstName: v.pipe(v.string(), v.metadata({ examples: ['Paule'] })),
          IDFile: v.partial(
            v.object({
              Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['PKDJFAJAFA'] })),
            }),
          ),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Durand'] })),
          PrivateSpaceId: v.pipe(v.string(), v.metadata({ examples: ['PFJAOJHFA'] })),
          Sex: v.picklist(['male', 'female']),
          Status: v.pipe(
            v.picklist(['validated', 'not validated']),
            v.metadata({ examples: ['Person'] }),
          ),
        }),
      ),
    ),
  patchProfileMobile: oc
    .route({
      method: 'PATCH',
      path: '/profile/mobile',
      description: 'modify mobile of profile',
      successStatus: 204,
    })
    .input(
      v.union([
        v.partial(
          v.object({ Mobile: v.pipe(v.string(), v.metadata({ examples: [33606060606] })) }),
        ),
        v.partial(
          v.object({
            Mobile: v.pipe(v.string(), v.metadata({ examples: [33606060606] })),
            Password: v.pipe(v.string(), v.metadata({ examples: ['azerty'] })),
            SMSCode: v.pipe(v.string(), v.metadata({ examples: ['FAHF'] })),
          }),
        ),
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
    .input(v.object({ Code: v.pipe(v.string(), v.metadata({ examples: ['HFIHA'] })) }))
    .output(
      v.union([
        v.partial(
          v.object({
            Message: v.pipe(v.string(), v.metadata({ examples: ['Contacter Antoine Dupond'] })),
          }),
        ),
        v.partial(
          v.object({
            url: v.pipe(v.string(), v.metadata({ examples: ['https://www.google.com'] })),
          }),
        ),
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
      v.partial(
        v.object({
          Code: v.pipe(v.string(), v.metadata({ examples: ['OJFOA'] })),
          Secret: v.pipe(v.string(), v.metadata({ examples: [123456] })),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          Private: v.partial(
            v.object({
              FolderId: v.pipe(v.string(), v.metadata({ examples: ['POJFA987EA'] })),
              SpaceId: v.pipe(v.string(), v.metadata({ examples: ['P1234'] })),
            }),
          ),
        }),
      ),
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
      v.object({
        Name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Mon Entreprise'] }))),
        Type: v.optional(
          v.pipe(
            v.picklist(['private', 'enterprise', 'company', 'association']),
            v.metadata({ examples: ['private'] }),
          ),
        ),
        RegistrationNumber: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
      }),
    )
    .output(
      v.array(
        v.partial(
          v.object({
            Id: v.pipe(v.string(), v.metadata({ examples: ['P12345'] })),
            ModificationDate: v.pipe(v.string(), v.metadata({ examples: ['20190325125042'] })),
            Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Entreprise'] })),
            RegistrationNumber: v.pipe(v.string(), v.metadata({ examples: ['123456'] })),
            Type: v.pipe(
              v.picklist(['private', 'enterprise', 'company', 'association']),
              v.metadata({ examples: ['company'] }),
            ),
          }),
        ),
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
      v.partial(
        v.object({
          LegalStatut: v.pipe(v.string(), v.metadata({ examples: ['SA'] })),
          Logo: v.partial(
            v.object({
              Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['NIFHAZFA07GA='] })),
              Name: v.pipe(v.string(), v.metadata({ examples: ['toto.png'] })),
            }),
          ),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Entreprise'] })),
          RegistrationNumber: v.pipe(v.string(), v.metadata({ examples: [5146486846] })),
          TemplateSpaceId: v.pipe(v.string(), v.metadata({ examples: ['PKOJOFOFKAOKF'] })),
          Type: v.pipe(
            v.picklist(['enterprise', 'company', 'association']),
            v.metadata({ examples: ['company'] }),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P1234'] })) }))),
  getSpacesAll: oc
    .route({
      method: 'GET',
      path: '/spaces/all',
      description: 'Returns all spaces',
      successDescription: 'A list of Spaces',
    })
    .input(
      v.object({
        Name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Mon Entreprise'] }))),
        Type: v.optional(
          v.pipe(
            v.picklist(['private', 'enterprise', 'company', 'association']),
            v.metadata({ examples: ['private'] }),
          ),
        ),
      }),
    )
    .output(
      v.array(
        v.partial(
          v.object({
            Id: v.pipe(v.string(), v.metadata({ examples: ['P12345'] })),
            ModificationDate: v.pipe(v.string(), v.metadata({ examples: ['20190325125042'] })),
            Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Entreprise'] })),
            RegistrationNumber: v.pipe(v.string(), v.metadata({ examples: ['123456'] })),
            Type: v.pipe(
              v.picklist(['private', 'enterprise', 'company', 'association']),
              v.metadata({ examples: ['company'] }),
            ),
          }),
        ),
      ),
    ),
  getSpacesId: oc
    .route({
      method: 'GET',
      path: '/spaces/{id}',
      description: 'Returns a space',
      successDescription: 'A space',
    })
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })) }))
    .output(
      v.partial(
        v.object({
          Id: v.pipe(v.string(), v.metadata({ examples: ['P12345'] })),
          ModificationDate: v.pipe(v.string(), v.metadata({ examples: ['20190325125042'] })),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Entreprise'] })),
          Type: v.pipe(
            v.picklist(['private', 'enterprise', 'company', 'association']),
            v.metadata({ examples: ['company'] }),
          ),
        }),
      ),
    ),
  deleteSpacesId: oc
    .route({
      method: 'DELETE',
      path: '/spaces/{id}',
      description: 'Delete a Space (only space not delivered to customer)',
      successStatus: 204,
    })
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })) })),
  patchSpacesId: oc
    .route({
      method: 'PATCH',
      path: '/spaces/{id}',
      description: 'Modify a Space (except private)',
      successStatus: 204,
    })
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })) })),
  getSpacesIdAccountingYear: oc
    .route({
      method: 'GET',
      path: '/spaces/{id}/accounting-year',
      description: 'Returns list of accounting years for the space {id}',
      successDescription: 'A list of accounting years',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
        End: v.optional(v.pipe(v.string(), v.metadata({ examples: ['201603'] }))),
        EffectiveDate: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20160301'] }))),
      }),
    )
    .output(
      v.array(
        v.intersect([
          AccountingYearSchema,
          v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P45IHFA'] })) })),
        ]),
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
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P198746'] })) }))
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }))),
  getSpacesIdCollectiveDecision: oc
    .route({
      method: 'GET',
      path: '/spaces/{id}/collective-decision',
      description: 'Returns list of collective decisions for the space {id}',
      successDescription: 'A list of collective decisions',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
        Date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20160302,null'] }))),
        Event: v.optional(v.pipe(v.string(), v.metadata({ examples: ['OGM'] }))),
        Range: v.optional(v.pipe(v.string(), v.metadata({ examples: ['10-19'] }))),
        HasCompanyRegistrationCertificate: v.optional(
          v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: ['true'] })),
        ),
        HasStatus: v.optional(
          v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: ['true'] })),
        ),
        HasSireneRegister: v.optional(
          v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: ['true'] })),
        ),
        HasMinutes: v.optional(
          v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: ['true'] })),
        ),
      }),
    )
    .output(
      v.array(
        v.intersect([
          CollectiveDecisionSchema,
          v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P45IHFA'] })) })),
        ]),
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
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P198746'] })) }))
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }))),
  getSpacesIdCompanyEntities: oc
    .route({
      method: 'GET',
      path: '/spaces/{id}/company-entities',
      description: 'Returns list of company entities',
      successDescription: 'A list of company entities',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
        Name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Source de France'] }))),
        LegalName: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['Source de France SAS'] })),
        ),
        RegistrationNumber: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['12356213854'] })),
        ),
      }),
    )
    .output(v.array(CompanyEntitySchema)),
  postSpacesIdCompanyEntities: oc
    .route({
      method: 'POST',
      path: '/spaces/{id}/company-entities',
      description: 'Add a Company Entity in a Space',
      successStatus: 201,
      successDescription: 'Id of company entity created',
    })
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['T198746'] })) }))
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }))),
  getSpacesIdCompanyEntitiesAll: oc
    .route({
      method: 'GET',
      path: '/spaces/{id}/company-entities/all',
      description: 'Returns list of company entities even company entities archived',
      successDescription: 'A list of company entities',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
        Name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Source de France'] }))),
        RegistrationNumber: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['12356213854'] })),
        ),
      }),
    )
    .output(v.array(CompanyEntitySchema)),
  getSpacesIdCompanyEntitiesCompanyId: oc
    .route({
      method: 'GET',
      path: '/spaces/{id}/company-entities/{companyId}',
      description: 'Returns a compay entity',
      successDescription: 'A company entity',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
        companyId: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P187867864'] })),
        companyId: v.pipe(v.string(), v.metadata({ examples: ['P1863763784'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
      }),
    )
    .output(
      v.array(
        v.partial(
          v.object({
            Address: v.partial(
              v.object({
                City: v.pipe(v.string(), v.metadata({ examples: ['Paris'] })),
                Complement: v.pipe(v.string(), v.metadata({ examples: ['batiment A'] })),
                Country: v.pipe(v.string(), v.metadata({ examples: ['France'] })),
                Street: v.pipe(v.string(), v.metadata({ examples: ['2, rue du chateau'] })),
                ZipCode: v.pipe(v.string(), v.metadata({ examples: ['75001'] })),
              }),
            ),
            Designation: v.pipe(v.string(), v.metadata({ examples: ['Office'] })),
            Email: v.array(
              v.pipe(v.string(), v.metadata({ examples: [['bertrand@monmail.com']] })),
            ),
            Phone: v.array(v.pipe(v.string(), v.metadata({ examples: [['+33606060606']] }))),
          }),
        ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        designation: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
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
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P198746'] })) }))
    .output(
      v.partial(
        v.object({ ZipFile: v.pipe(v.string(), v.metadata({ examples: ['KPFKPKAAFKFJ'] })) }),
      ),
    ),
  getSpacesIdFoldersFolderIdPersonsMemberId: oc
    .route({
      method: 'GET',
      path: '/spaces/{id}/folders/{folderId}/persons/{memberId}',
      description: 'return the access of a person in a customer contract',
      successDescription: 'the access of a person to a customer contract folder',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        memberId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
      }),
    )
    .output(
      v.array(
        v.partial(
          v.object({
            Active: v.pipe(v.string(), v.metadata({ examples: ['no'] })),
            IsAdmin: v.pipe(v.string(), v.metadata({ examples: ['yes'] })),
            MemberId: v.pipe(v.string(), v.metadata({ examples: ['P12345'] })),
            Name: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
            Role: v.pipe(v.string(), v.metadata({ examples: ['collaborator'] })),
          }),
        ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        memberId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        memberId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        memberId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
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
      v.object({
        folderId: v.pipe(v.string(), v.metadata({ examples: ['T198NFNIAJFAA46'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['P198NFNIAJFAA46'] })),
        id: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        PersonId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['PAIHIHFA79TFA'] }))),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
        Name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['RH'] }))),
      }),
    )
    .output(v.array(GroupSchema)),
  postSpacesIdGroups: oc
    .route({
      method: 'POST',
      path: '/spaces/{id}/groups',
      description: 'Add a group in a Space',
      successStatus: 201,
      successDescription: 'Id of company entity created',
    })
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['T198746'] })) }))
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }))),
  getSpacesIdGroupsAll: oc
    .route({
      method: 'GET',
      path: '/spaces/{id}/groups/all',
      description: 'Returns list of groups even archived of the space',
      successDescription: 'A list of groups',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
        Name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['RH'] }))),
      }),
    )
    .output(v.array(GroupSchema)),
  getSpacesIdGroupsGroupId: oc
    .route({
      method: 'GET',
      path: '/spaces/{id}/groups/{groupId}',
      description: 'Returns a group',
      successDescription: 'A company entity',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
        groupId: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
      }),
    )
    .output(
      v.intersect([
        GroupSchema,
        v.partial(
          v.object({
            Accesses: v.partial(
              v.object({
                Id: v.pipe(v.string(), v.metadata({ examples: ['PAHIA1564165'] })),
                Name: v.pipe(v.string(), v.metadata({ examples: ['Social'] })),
                Right: v.pipe(v.picklist(['read', 'write']), v.metadata({ examples: ['read'] })),
              }),
            ),
            Persons: v.partial(
              v.object({
                MemberId: v.pipe(v.string(), v.metadata({ examples: ['PAHIA1564165'] })),
              }),
            ),
          }),
        ),
      ]),
    ),
  patchSpacesIdGroupsGroupId: oc
    .route({
      method: 'PATCH',
      path: '/spaces/{id}/groups/{groupId}',
      description: 'Modify a group',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P187867864'] })),
        groupId: v.pipe(v.string(), v.metadata({ examples: ['P1863763784'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P187867864'] })),
        groupId: v.pipe(v.string(), v.metadata({ examples: ['P1863763784'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['P1863763784'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P187867864'] })),
        groupId: v.pipe(v.string(), v.metadata({ examples: ['P1863763784'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['P1863763784'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P187867864'] })),
        groupId: v.pipe(v.string(), v.metadata({ examples: ['P1863763784'] })),
        memberId: v.pipe(v.string(), v.metadata({ examples: ['P1863763784'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P187867864'] })),
        groupId: v.pipe(v.string(), v.metadata({ examples: ['P1863763784'] })),
        memberId: v.pipe(v.string(), v.metadata({ examples: ['P1863763784'] })),
      }),
    ),
  getSpacesIdLegal: oc
    .route({
      method: 'GET',
      path: '/spaces/{id}/legal',
      description: 'Returns legal information of a space (except private)',
      successDescription: 'Legal informations of a space',
    })
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })) }))
    .output(LegalSchema),
  patchSpacesIdLegal: oc
    .route({
      method: 'PATCH',
      path: '/spaces/{id}/legal',
      description: 'Modify legal information of a Space (except private)',
      successStatus: 204,
    })
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })) })),
  getSpacesIdLogo: oc
    .route({
      method: 'GET',
      path: '/spaces/{id}/logo',
      description: 'Returns a space with the logo',
      successDescription: 'A space',
    })
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })) }))
    .output(SpaceSchema),
  getSpacesIdPersons: oc
    .route({
      method: 'GET',
      path: '/spaces/{id}/persons',
      description: 'Returns list of persons',
      successDescription: 'A list of persons',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
        Function: v.optional(v.pipe(v.string(), v.metadata({ examples: ['employee'] }))),
        Range: v.optional(v.pipe(v.string(), v.metadata({ examples: ['10-19'] }))),
        Name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Germain'] }))),
        Validated: v.optional(
          v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: ['true'] })),
        ),
        Email: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['maxgermain@maxgermain.com'] })),
        ),
      }),
    )
    .output(v.array(PersonSchema)),
  postSpacesIdPersons: oc
    .route({
      method: 'POST',
      path: '/spaces/{id}/persons',
      description: 'Add a Person in a Space',
      successStatus: 201,
      successDescription: 'Id of person created',
    })
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P198746'] })) }))
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }))),
  getSpacesIdPersonsAll: oc
    .route({
      method: 'GET',
      path: '/spaces/{id}/persons/all',
      description: 'Returns list of persons even persons archived',
      successDescription: 'A list of persons',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
        Name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Germain'] }))),
        Function: v.optional(v.pipe(v.string(), v.metadata({ examples: ['employee'] }))),
        Range: v.optional(v.pipe(v.string(), v.metadata({ examples: ['10-19'] }))),
        Validated: v.optional(
          v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: ['true'] })),
        ),
        Email: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['maxgermain@maxgermain.com'] })),
        ),
      }),
    )
    .output(v.array(PersonSchema)),
  patchSpacesIdPersonsMemberIdPlayer: oc
    .route({
      method: 'PATCH',
      path: '/spaces/{id}/persons/{memberId}/player',
      description: 'Modify the role of a person',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        memberId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        ClientManagement: v.optional(v.picklist(['no', 'manager', 'adn'])),
        IsAdmin: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
        Player: v.pipe(
          v.picklist(['guest', 'owner', 'manager', 'assistant', 'collaborator']),
          v.metadata({ examples: ['guest'] }),
        ),
        PlayerEnd: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20210203'] }))),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
      }),
    )
    .output(
      v.intersect([
        PersonSchema,
        v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T45IHFA'] })) })),
        v.partial(
          v.object({
            ModificationDate: v.pipe(v.string(), v.metadata({ examples: ['20190325125042'] })),
          }),
        ),
        v.partial(
          v.object({ MemberId: v.pipe(v.string(), v.metadata({ examples: ['P1A6FD090A'] })) }),
        ),
      ]),
    ),
  deleteSpacesIdPersonsPersonId: oc
    .route({
      method: 'DELETE',
      path: '/spaces/{id}/persons/{personId}',
      description: 'delete a person',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
      }),
    )
    .output(
      v.array(
        v.partial(
          v.object({
            Address: v.partial(
              v.object({
                City: v.pipe(v.string(), v.metadata({ examples: ['Paris'] })),
                Complement: v.pipe(v.string(), v.metadata({ examples: ['batiment A'] })),
                Country: v.pipe(v.string(), v.metadata({ examples: ['France'] })),
                Street: v.pipe(v.string(), v.metadata({ examples: ['2, rue du chateau'] })),
                ZipCode: v.pipe(v.string(), v.metadata({ examples: ['75001'] })),
              }),
            ),
            Designation: v.pipe(v.string(), v.metadata({ examples: ['Office'] })),
            Email: v.array(
              v.pipe(v.string(), v.metadata({ examples: [['bertrand@monmail.com']] })),
            ),
            Phone: v.array(v.pipe(v.string(), v.metadata({ examples: [['+33606060606']] }))),
          }),
        ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        designation: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        Range: v.optional(v.pipe(v.string(), v.metadata({ examples: ['10-19'] }))),
      }),
    )
    .output(v.array(FolderSchema)),
  getSpacesIdPersonsPersonIdGroups: oc
    .route({
      method: 'GET',
      path: '/spaces/{id}/persons/{personId}/groups',
      description: 'Returns list of groups of the person personId',
      successDescription: 'A list of groups',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
      }),
    )
    .output(v.array(GroupSchema)),
  getSpacesIdPersonsPersonIdPortfolios: oc
    .route({
      method: 'GET',
      path: '/spaces/{id}/persons/{personId}/portfolios',
      description: 'Returns list of portfolios of the person personId',
      successDescription: 'A list of portfolios',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
      }),
    )
    .output(
      v.array(
        v.intersect([
          PortfolioSchema,
          v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P45IHFA'] })) })),
        ]),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P198746'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P1234'] })) }))),
  patchSpacesIdPortfoliosPortfolioIdPersonsMemberId: oc
    .route({
      method: 'PATCH',
      path: '/spaces/{id}/portfolios/{portfolioId}/persons/{memberId}',
      description: 'Add/Modify/Delete a person in a portfolio (except manager)',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        memberId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        portfolioId: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
        Designation: v.optional(v.pipe(v.string(), v.metadata({ examples: ['peugeot'] }))),
      }),
    )
    .output(
      v.array(
        v.intersect([
          ProfessionalVehicleSchema,
          v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P45IHFA'] })) })),
        ]),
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
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P198746'] })) }))
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }))),
  getSpacesIdSettingsNf203Logs: oc
    .route({
      method: 'GET',
      path: '/spaces/{id}/settings/nf203/logs',
      description: 'Returns state of activation of logs',
      successDescription: 'State of activation of the logs',
    })
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })) }))
    .output(
      v.partial(v.object({ Enabled: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P198746'] })),
        Enabled: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
      }),
    ),
  getSpacesIdStatus: oc
    .route({
      method: 'GET',
      path: '/spaces/{id}/status',
      description: 'Returns all status of the space',
      successDescription: 'A list of status of',
    })
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })) }))
    .output(
      v.array(
        v.partial(
          v.object({
            Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['my first code'] })),
            Label: v.pipe(v.string(), v.metadata({ examples: ['code 1'] })),
          }),
        ),
      ),
    ),
  postSpacesIdStatus: oc
    .route({
      method: 'POST',
      path: '/spaces/{id}/status',
      description: 'Replace or Add a status',
      successStatus: 204,
    })
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })) })),
  deleteSpacesIdStatusCode: oc
    .route({
      method: 'DELETE',
      path: '/spaces/{id}/status/{code}',
      description: 'delete a status of the space',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        code: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
      }),
    ),
  getSpacesIdTaxContracts: oc
    .route({
      method: 'GET',
      path: '/spaces/{id}/tax-contracts',
      description: 'Returns list of tax contracts for the space {id}',
      successDescription: 'A list of tax contracts',
    })
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })) }))
    .output(
      v.array(
        v.intersect([
          TaxContractSchema,
          v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P45IHFA'] })) })),
        ]),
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
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P198746'] })) }))
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }))),
  getSpacesIdTriggers: oc
    .route({
      method: 'GET',
      path: '/spaces/{id}/triggers',
      description: 'Returns list of triggers for the space {id}',
      successDescription: 'A list of triggers',
    })
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })) }))
    .output(v.array(TriggerSchema)),
  postSpacesIdTriggersName: oc
    .route({
      method: 'POST',
      path: '/spaces/{id}/triggers/{name}',
      description: 'Creates a trigger for the space id',
      successStatus: 201,
      successDescription: 'nothing',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P198746'] })),
        name: v.pipe(v.string(), v.metadata({ examples: ['collect'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P198746'] })),
        name: v.pipe(v.string(), v.metadata({ examples: ['collect'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.array(FolderSchema)),
  getSpacesSpaceIdCustomers: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/customers',
      description: 'Returns folder with Id and customer data',
      successDescription: 'A list of customer folders',
    })
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        CustomerNumber: v.optional(v.string()),
        WithContractingPartner: v.optional(v.string()),
      }),
    )
    .output(v.array(CustomerSchema)),
  getSpacesSpaceIdCustomersAll: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/customers/all',
      description: 'Returns folder with Id and customer data (even archived)',
      successDescription: 'A list of customer folders',
    })
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        CustomerNumber: v.optional(v.string()),
        WithContractingPartner: v.optional(v.string()),
      }),
    )
    .output(v.array(CustomerSchema)),
  getSpacesSpaceIdDocuments: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/documents',
      description: 'Returns documents of the folder',
      successDescription: 'A list of documents returned by the search',
    })
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        FullText: v.optional(v.pipe(v.string(), v.metadata({ examples: ['durand'] }))),
        Range: v.optional(v.pipe(v.string(), v.metadata({ examples: ['10-19'] }))),
        Class: v.optional(v.pipe(v.string(), v.metadata({ examples: ['payslip'] }))),
      }),
    )
    .output(
      v.array(
        v.partial(
          v.object({
            Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
            Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
            Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
            Extension: v.pipe(v.string(), v.metadata({ examples: ['pdf'] })),
            Folders: v.array(
              v.partial(
                v.object({
                  Id: v.pipe(v.string(), v.metadata({ examples: ['PHFIHA393'] })),
                  Name: v.pipe(v.string(), v.metadata({ examples: ['My Folder'] })),
                }),
              ),
            ),
            Id: v.pipe(v.string(), v.metadata({ examples: ['P45IHFA'] })),
            Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
          }),
        ),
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
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        Accounting: v.optional(
          v.partial(
            v.object({
              AccountedOn: v.pipe(v.string(), v.metadata({ examples: ['20181202'] })),
              Workbook: v.pipe(
                v.picklist([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]),
                v.metadata({ examples: ['fiscal'] }),
              ),
              YearMonth: v.pipe(v.string(), v.metadata({ examples: [201802] })),
            }),
          ),
        ),
        Author: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] }))),
        Code: v.optional(v.pipe(v.string(), v.metadata({ examples: ['COD'] }))),
        Comment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['my document'] }))),
        Date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20161203'] }))),
        Title: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] }))),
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
      v.object({
        documentId: v.pipe(v.string(), v.metadata({ examples: ['P15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.array(v.intersect([DocumentSchema, v.partial(v.object({ Extend: v.object({}) }))]))),
  postSpacesSpaceIdDocumentsDocumentIdExtend: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/documents/{documentId}/extend',
      description: 'Add a data to a document',
      successStatus: 201,
      successDescription: 'Id of document created',
    })
    .input(
      v.object({
        documentId: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P1234'] })) }))),
  getSpacesSpaceIdDocumentsDocumentIdFolders: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/documents/{documentId}/folders',
      description: 'Returns versions of the document',
      successDescription: 'document with folders',
    })
    .input(
      v.object({
        documentId: v.pipe(v.string(), v.metadata({ examples: ['P15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(
      v.partial(
        v.object({
          Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
          Class: v.array(v.pipe(v.string(), v.metadata({ examples: [['Contract', 'Invoice']] }))),
          Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
          Extension: v.pipe(v.string(), v.metadata({ examples: ['png'] })),
          FolderDate: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
          Folders: v.array(
            v.partial(
              v.object({
                Id: v.pipe(v.string(), v.metadata({ examples: ['PHFIHA393'] })),
                Name: v.pipe(v.string(), v.metadata({ examples: ['My Folder'] })),
              }),
            ),
          ),
          Id: v.pipe(v.string(), v.metadata({ examples: ['P45IHFA'] })),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
        }),
      ),
    ),
  postSpacesSpaceIdDocumentsDocumentIdMailing: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/documents/{documentId}/mailing',
      description: 'send by mail a document',
      successDescription: 'A list of documents of the folder',
    })
    .input(
      v.object({
        documentId: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        Address: v.optional(
          v.partial(
            v.object({
              City: v.pipe(v.string(), v.metadata({ examples: ['Paris'] })),
              Complement: v.pipe(v.string(), v.metadata({ examples: ['batiment A'] })),
              Country: v.pipe(v.string(), v.metadata({ examples: ['France'] })),
              Street: v.pipe(v.string(), v.metadata({ examples: ['2, rue du chateau'] })),
              ZipCode: v.pipe(v.string(), v.metadata({ examples: ['75001'] })),
            }),
          ),
        ),
        Name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Société Dupond'] }))),
      }),
    )
    .output(
      v.partial(
        v.object({
          PageNb: v.pipe(v.number(), v.metadata({ examples: [2] })),
          Price: v.pipe(v.string(), v.metadata({ examples: ['1.37'] })),
        }),
      ),
    ),
  getSpacesSpaceIdDocumentsDocumentIdMailingprice: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/documents/{documentId}/mailingprice',
      description: 'returns the number of pages and the price of the pdf to send by mail',
      successDescription: 'A list of documents of the folder',
    })
    .input(
      v.object({
        documentId: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(
      v.partial(
        v.object({
          PageNb: v.pipe(v.number(), v.metadata({ examples: [2] })),
          Price: v.pipe(v.string(), v.metadata({ examples: ['1.37'] })),
        }),
      ),
    ),
  getSpacesSpaceIdDocumentsDocumentIdVersions: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/documents/{documentId}/versions',
      description: 'Returns versions of the document',
      successDescription: 'A list of documents of the folder',
    })
    .input(
      v.object({
        documentId: v.pipe(v.string(), v.metadata({ examples: ['P15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.array(DocumentSchema)),
  postSpacesSpaceIdDocumentsDocumentIdVersions: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/documents/{documentId}/versions',
      description: 'Add a version to a document and set it as current',
      successStatus: 201,
      successDescription: 'Id of document created',
    })
    .input(
      v.object({
        documentId: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P1234'] })) }))),
  getSpacesSpaceIdDocumentsDocumentIdVersionsCurrent: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/documents/{documentId}/versions/current',
      description: 'Returns current version of the document',
      successDescription: 'current version of the document',
    })
    .input(
      v.object({
        documentId: v.pipe(v.string(), v.metadata({ examples: ['P15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(
      v.partial(
        v.object({
          Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
          Class: v.array(v.pipe(v.string(), v.metadata({ examples: [['Contract', 'Invoice']] }))),
          Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
          Extension: v.pipe(v.string(), v.metadata({ examples: ['png'] })),
          Id: v.pipe(v.string(), v.metadata({ examples: ['P45IHFA'] })),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
        }),
      ),
    ),
  getSpacesSpaceIdDocumentsIdAccess: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/documents/{id}/access',
      description: 'Returns accesses of one document',
      successDescription: 'accesses of one document (without folder date)',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(
      v.partial(
        v.object({
          Access: v.array(
            v.partial(
              v.object({
                DownloadedOn: v.pipe(v.string(), v.metadata({ examples: ['20210205'] })),
                FirstName: v.pipe(v.string(), v.metadata({ examples: ['Martin'] })),
                Name: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
                SeenOn: v.pipe(v.string(), v.metadata({ examples: ['20180201'] })),
              }),
            ),
          ),
          Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
          Class: v.array(v.pipe(v.string(), v.metadata({ examples: [['Contract', 'Invoice']] }))),
          Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
          Extension: v.pipe(v.string(), v.metadata({ examples: ['png'] })),
          Id: v.pipe(v.string(), v.metadata({ examples: ['P45IHFA'] })),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
        }),
      ),
    ),
  getSpacesSpaceIdDocumentsIdAccounting: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/documents/{id}/accounting',
      description: 'Returns the document with the accounting property',
      successDescription: 'document with accounting property',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(
      v.partial(
        v.object({
          Accounting: v.partial(
            v.object({
              AccountedOn: v.pipe(v.string(), v.metadata({ examples: ['20181202'] })),
              Workbook: v.pipe(
                v.picklist([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]),
                v.metadata({ examples: ['fiscal'] }),
              ),
              YearMonth: v.pipe(v.string(), v.metadata({ examples: [201802] })),
            }),
          ),
          Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
          Class: v.array(v.pipe(v.string(), v.metadata({ examples: [['Contract', 'Invoice']] }))),
          Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
          Extension: v.pipe(v.string(), v.metadata({ examples: ['png'] })),
          Id: v.pipe(v.string(), v.metadata({ examples: ['P45IHFA'] })),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
        }),
      ),
    ),
  getSpacesSpaceIdDocumentsIdDownload: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/documents/{id}/download',
      description: 'Returns content of one document',
      successDescription: 'content of one document (without folder date)',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(
      v.partial(
        v.object({
          Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
          Class: v.pipe(v.array(v.string()), v.metadata({ examples: [['Contract', 'Invoice']] })),
          Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
          Extension: v.pipe(v.string(), v.metadata({ examples: ['png'] })),
          File: v.partial(
            v.object({
              Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['JFOJAOJF='] })),
            }),
          ),
          Id: v.pipe(v.string(), v.metadata({ examples: ['P45IHFA'] })),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
        }),
      ),
    ),
  getSpacesSpaceIdEmployees: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/employees',
      description: 'Returns folders with Id and employee data',
      successDescription: 'A list of employees folders',
    })
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        SSNumber: v.optional(v.string()),
        EmployeeNumber: v.optional(v.string()),
        WithContractingPartner: v.optional(v.string()),
      }),
    )
    .output(v.array(EmployeeSchema)),
  getSpacesSpaceIdEmployeesAll: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/employees/all',
      description: 'Returns folders with Id and employee data (even archived)',
      successDescription: 'A list of employees folders',
    })
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        SSNumber: v.optional(v.string()),
        EmployeeNumber: v.optional(v.string()),
        WithContractingPartner: v.optional(v.string()),
      }),
    )
    .output(v.array(EmployeeSchema)),
  getSpacesSpaceIdEmployers: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/employers',
      description: 'Returns folders with Id and employer data',
      successDescription: 'A list of employees folders',
    })
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        EmployeeNumber: v.optional(v.string()),
        WithContractingPartner: v.optional(v.string()),
      }),
    )
    .output(v.array(EmployeeSchema)),
  getSpacesSpaceIdEmployersAll: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/employers/all',
      description: 'Returns folders with Id and employer data (even archived)',
      successDescription: 'A list of employees folders',
    })
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        EmployeeNumber: v.optional(v.string()),
        WithContractingPartner: v.optional(v.string()),
      }),
    )
    .output(v.array(EmployeeSchema)),
  getSpacesSpaceIdExtend: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/extend',
      description: 'read the data of a space',
      successDescription: 'A space',
    })
    .input(v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }))
    .output(
      v.partial(
        v.object({
          Extend: v.pipe(v.object({}), v.metadata({ examples: [{ test: 'test' }] })),
          Id: v.pipe(v.string(), v.metadata({ examples: ['P12345'] })),
          ModificationDate: v.pipe(v.string(), v.metadata({ examples: ['20190325125042'] })),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Entreprise'] })),
          Type: v.pipe(
            v.picklist(['private', 'enterprise', 'company', 'association']),
            v.metadata({ examples: ['company'] }),
          ),
        }),
      ),
    ),
  postSpacesSpaceIdExtend: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/extend',
      description: 'Add a data to a space',
      successStatus: 201,
      successDescription: 'Id of document created',
    })
    .input(v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }))
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P1234'] })) }))),
  getSpacesSpaceIdFolders: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/folders',
      description: 'Returns folders of the space',
      successDescription: 'A list of folders',
    })
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        Name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Secrétariat juridique'] }))),
        Keywords: v.optional(v.pipe(v.string(), v.metadata({ examples: ['juridique'] }))),
        RootFolders: v.optional(v.pipe(v.literal('all'), v.metadata({ examples: ['all'] }))),
        Range: v.optional(v.pipe(v.string(), v.metadata({ examples: ['10-19'] }))),
        Class: v.optional(v.pipe(v.string(), v.metadata({ examples: ['social'] }))),
      }),
    )
    .output(v.array(FolderSchema)),
  getSpacesSpaceIdFoldersAll: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/folders/all',
      description: 'Returns folders of the space (even archived)',
      successDescription: 'A list of folders',
    })
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        Name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Secrétariat juridique'] }))),
        Range: v.optional(v.pipe(v.string(), v.metadata({ examples: ['10-19'] }))),
        Keywords: v.optional(v.pipe(v.string(), v.metadata({ examples: ['juridique'] }))),
        Class: v.optional(v.pipe(v.string(), v.metadata({ examples: ['social'] }))),
      }),
    )
    .output(v.array(FolderSchema)),
  deleteSpacesSpaceIdFoldersFolderIdBankStatementsDocumentId: oc
    .route({
      method: 'DELETE',
      path: '/spaces/{spaceId}/folders/{folderId}/bank-statements/{documentId}',
      description: 'delete a bank statement',
      successStatus: 204,
    })
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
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
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        Balance: v.optional(v.pipe(v.number(), v.metadata({ examples: [1352.63] }))),
        Number: v.optional(v.pipe(v.number(), v.metadata({ examples: ['10015848'] }))),
        StatementDate: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20160801'] }))),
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
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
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
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        Amount: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1001.36'] }))),
        Designation: v.optional(v.pipe(v.string(), v.metadata({ examples: ['contrat client'] }))),
        Reference: v.optional(v.pipe(v.string(), v.metadata({ examples: ['151465AFHIA'] }))),
        StartDate: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20181128'] }))),
        Type: v.optional(
          v.pipe(
            v.picklist([
              'contract',
              'engagement-letter',
              'amendment',
              'purchase-order',
              'delivery-order',
              'quotation',
              'other',
            ]),
            v.metadata({ examples: ['quotation'] }),
          ),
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
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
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
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        Amount: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [132.63] }),
          ),
        ),
        DeclarationDate: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20160801'] }))),
        Order: v.optional(
          v.pipe(
            v.picklist([
              '1st advance',
              '2nd advance',
              '3rd advance',
              '4th advance',
              'regularization',
            ]),
            v.metadata({ examples: ['1st advance'] }),
          ),
        ),
        Rate: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [10.63] }),
          ),
        ),
        TaxBase: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [123.36] }),
          ),
        ),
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
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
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
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        Account: v.optional(
          v.pipe(
            v.picklist(['CAB', 'IKM', 'PRK', 'TXI', 'VOY', 'PTT', 'FHR', 'DIV', 'RES']),
            v.metadata({ examples: ['CAB'] }),
          ),
        ),
        ArchivalDate: v.optional(v.pipe(v.string(), v.metadata({ examples: [20211231] }))),
        BeforeVAT: v.optional(v.pipe(v.number(), v.metadata({ examples: [1000] }))),
        ExpenseDate: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20200202'] }))),
        ExpenseReportId: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['PFOIAHF874984'] })),
        ),
        Provider: v.optional(v.pipe(v.string(), v.metadata({ examples: ['G7'] }))),
        Reason: v.optional(v.pipe(v.string(), v.metadata({ examples: ['taxi'] }))),
        Status: v.optional(v.pipe(v.picklist(['R', 'V', 'W']), v.metadata({ examples: ['R'] }))),
        VAT: v.optional(v.pipe(v.number(), v.metadata({ examples: [19.5] }))),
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
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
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
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        BeforeVAT: v.optional(v.pipe(v.number(), v.metadata({ examples: [1000] }))),
        ExpenseDate: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20200202'] }))),
        InclVAT: v.optional(v.pipe(v.number(), v.metadata({ examples: [1200] }))),
        ProcessingDate: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20200203'] }))),
        VAT: v.optional(v.pipe(v.number(), v.metadata({ examples: [19.5] }))),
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
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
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
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        BeforeVAT: v.optional(v.pipe(v.number(), v.metadata({ examples: [1000] }))),
        DueDate: v.optional(v.pipe(v.string(), v.metadata({ examples: [20190130] }))),
        InclVAT: v.optional(v.pipe(v.number(), v.metadata({ examples: [1200] }))),
        InvoiceDate: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20200202'] }))),
        Number: v.optional(v.pipe(v.string(), v.metadata({ examples: ['036459879874'] }))),
        PaymentDate: v.optional(v.pipe(v.string(), v.metadata({ examples: [20190131] }))),
        Type: v.optional(
          v.pipe(
            v.picklist([
              'commercial-invoice',
              'credit-note',
              'amending-invoice',
              'self-billing',
              'credit-self-billing',
              'down-payment-invoice',
              'informations-invoice',
            ]),
            v.metadata({ examples: ['commercial-invoice'] }),
          ),
        ),
        VAT: v.optional(v.pipe(v.number(), v.metadata({ examples: [19.5] }))),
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
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    )
    .output(
      v.intersect([
        PayrollSchema,
        v.partial(
          v.object({ PayrollId: v.pipe(v.string(), v.metadata({ examples: ['PJOFAP2089'] })) }),
        ),
      ]),
    ),
  deleteSpacesSpaceIdFoldersFolderIdOtherTaxesDocumentId: oc
    .route({
      method: 'DELETE',
      path: '/spaces/{spaceId}/folders/{folderId}/other-taxes/{documentId}',
      description: 'delete a tax declaration',
      successStatus: 204,
    })
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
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
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        Amount: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [132.63] }),
          ),
        ),
        DeclarationDate: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20160801'] }))),
        Reference: v.optional(v.pipe(v.string(), v.metadata({ examples: ['décla CFE'] }))),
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
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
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
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        Begin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20160801'] }))),
        EmployeeContributions: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1352.63] }),
          ),
        ),
        EmployerContributions: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [132.63] }),
          ),
        ),
        End: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20160831'] }))),
        NetAmount: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1005.63] }),
          ),
        ),
        TotalGrossAmount: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1548.63] }),
          ),
        ),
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
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }))),
  deleteSpacesSpaceIdFoldersFolderIdPayslipsDocumentId: oc
    .route({
      method: 'DELETE',
      path: '/spaces/{spaceId}/folders/{folderId}/payslips/{documentId}',
      description: 'delete a payslip',
      successStatus: 204,
    })
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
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
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        Begin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20160801'] }))),
        EmployeeContributions: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [2000.5] }),
          ),
        ),
        EmployerContributions: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [400.5] }),
          ),
        ),
        End: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20160831'] }))),
        FixedGrossAmount: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1352.63] }),
          ),
        ),
        NetAmount: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1005.63] }),
          ),
        ),
        TotalGrossAmount: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1548.63] }),
          ),
        ),
        Vacation: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [20.5] }),
          ),
        ),
        VariableGrossAmount: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [132.63] }),
          ),
        ),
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
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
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
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        ContractDate: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20190202'] }))),
        ContractDuration: v.optional(v.pipe(v.string(), v.metadata({ examples: ['6 mois'] }))),
        ContractualChange: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['augmentation'] })),
        ),
        Position: v.optional(v.pipe(v.string(), v.metadata({ examples: ['cadre'] }))),
        WageDevelopments: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1548.63] }),
          ),
        ),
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
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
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
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        Amount: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [132.63] }),
          ),
        ),
        DeclarationDate: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20160801'] }))),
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
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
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
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        Begin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20160801'] }))),
        CollectedVAT: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1548.63] }),
          ),
        ),
        CreditVAT: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [400.5] }),
          ),
        ),
        DeductibleVAT: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [20.5] }),
          ),
        ),
        End: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20160831'] }))),
        ExemptTurnover: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [132.63] }),
          ),
        ),
        Number: v.optional(v.pipe(v.string(), v.metadata({ examples: ['153126'] }))),
        PayableVAT: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [2000.5] }),
          ),
        ),
        TaxableTurnover: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1352.63] }),
          ),
        ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(
      v.intersect([
        FolderSchema,
        v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T45IHFA'] })) })),
        v.partial(
          v.object({
            ModificationDate: v.pipe(v.string(), v.metadata({ examples: ['20190325125042'] })),
          }),
        ),
      ]),
    ),
  patchSpacesSpaceIdFoldersId: oc
    .route({
      method: 'PATCH',
      path: '/spaces/{spaceId}/folders/{id}',
      description: 'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate)',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        Date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20160321,null'] }))),
        FolderDate: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20180306,null'] }))),
        Title: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Accounting'] }))),
        Workbook: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Accounting'] }))),
        Class: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Invoice'] }))),
        AccountedOn: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20180201,null'] }))),
        WithFolders: v.optional(v.pipe(v.string(), v.metadata({ examples: ['yes'] }))),
        Range: v.optional(v.pipe(v.string(), v.metadata({ examples: ['10-19'] }))),
      }),
    )
    .output(v.array(AccountingSchema)),
  getSpacesSpaceIdFoldersIdAccountingsJournal: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/folders/{id}/accountings-journal',
      description: 'journal of accountings document delivered to a customer',
      successDescription: 'A list of accountings document (journal)',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        DeliveryDate: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['20191123082536,null'] })),
        ),
        AccountingDate: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20170215,null'] }))),
        Number: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: ['12,17'] }),
          ),
        ),
        Workbook: v.optional(v.pipe(v.string(), v.metadata({ examples: ['cashwoucher'] }))),
        YearMonth: v.optional(v.pipe(v.string(), v.metadata({ examples: ['201802'] }))),
        Class: v.optional(v.pipe(v.string(), v.metadata({ examples: ['invoice'] }))),
        Code: v.optional(v.pipe(v.string(), v.metadata({ examples: ['delivered'] }))),
        TargetFolderName: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Exercice*'] }))),
      }),
    )
    .output(
      v.array(
        v.partial(
          v.object({
            AccountingDate: v.pipe(v.string(), v.metadata({ examples: ['20181123'] })),
            AccountingDocumentId: v.pipe(v.string(), v.metadata({ examples: ['P0I4UIBH91'] })),
            Class: v.pipe(v.string(), v.metadata({ examples: ['invoice'] })),
            Code: v.pipe(v.string(), v.metadata({ examples: ['delivered'] })),
            DeliveryDate: v.pipe(v.string(), v.metadata({ examples: ['20181123082356'] })),
            Id: v.pipe(v.string(), v.metadata({ examples: ['PJDAKAZ9299'] })),
            Number: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [12] })),
            TargetFolder: v.partial(
              v.object({
                Id: v.pipe(v.string(), v.metadata({ examples: ['P90742HB'] })),
                Name: v.pipe(v.string(), v.metadata({ examples: ['Exercice clos le'] })),
              }),
            ),
            Workbook: v.pipe(
              v.picklist([
                'customer',
                'provider',
                'bank',
                'cashWoucher',
                'fiscal',
                'insurance',
                'social',
                'other',
                'permanent',
              ]),
              v.metadata({ examples: ['fiscal'] }),
            ),
            YearMonth: v.pipe(v.string(), v.metadata({ examples: ['201811'] })),
          }),
        ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        Date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20160321, null'] }))),
        Number: v.optional(v.pipe(v.string(), v.metadata({ examples: ['201603'] }))),
        Range: v.optional(v.pipe(v.string(), v.metadata({ examples: ['10-19'] }))),
      }),
    )
    .output(v.array(BankStatementSchema)),
  postSpacesSpaceIdFoldersIdBankStatements: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/folders/{id}/bank-statements',
      description: 'Add a bank statement in a folder bank',
      successStatus: 201,
      successDescription: 'Id of document created',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }))),
  patchSpacesSpaceIdFoldersIdCollectiveDecision: oc
    .route({
      method: 'PATCH',
      path: '/spaces/{spaceId}/folders/{id}/collective-decision',
      description:
        'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Collective Decision data',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        Name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Folder one'] }))),
        Keywords: v.optional(v.pipe(v.string(), v.metadata({ examples: ['juridique'] }))),
      }),
    )
    .output(v.array(FolderSchema)),
  postSpacesSpaceIdFoldersIdCommonFolders: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/folders/{id}/common-folders',
      description: 'Add a common folder in another folder',
      successStatus: 201,
      successDescription: 'Id of folder created',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }))),
  getSpacesSpaceIdFoldersIdCommonFoldersAll: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/folders/{id}/common-folders/all',
      description: 'Returns common folders (even archived) of a folder',
      successDescription: 'A list of folders',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        Name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Folder one'] }))),
        Keywords: v.optional(v.pipe(v.string(), v.metadata({ examples: ['juridique'] }))),
      }),
    )
    .output(v.array(FolderSchema)),
  getSpacesSpaceIdFoldersIdContractingPartner: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/folders/{id}/contracting-partner',
      description: 'Returns all contracting partners of a contract',
      successDescription: 'A list of contracting partners',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(
      v.array(
        v.partial(
          v.object({
            Class: v.pipe(
              v.picklist(['CompanyEntity', 'Person']),
              v.metadata({ examples: ['Person'] }),
            ),
            Id: v.pipe(v.string(), v.metadata({ examples: ['P12345'] })),
            Role: v.pipe(v.string(), v.metadata({ examples: ['employee'] })),
          }),
        ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(
      v.array(
        v.partial(
          v.object({
            Class: v.pipe(
              v.picklist(['CompanyEntity', 'Person']),
              v.metadata({ examples: ['Person'] }),
            ),
            Id: v.pipe(v.string(), v.metadata({ examples: ['P12345'] })),
            Role: v.pipe(v.string(), v.metadata({ examples: ['employee'] })),
          }),
        ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        Date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20160321,null'] }))),
        FolderDate: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20180306,null'] }))),
        Type: v.optional(
          v.pipe(
            v.picklist([
              'contract',
              'engagement-letter',
              'amendment',
              'purchase-order',
              'delivery-order',
              'quotation',
              'other',
            ]),
            v.metadata({ examples: ['amendment'] }),
          ),
        ),
        Range: v.optional(v.pipe(v.string(), v.metadata({ examples: ['10-19'] }))),
      }),
    )
    .output(v.array(ContractualDocumentSchema)),
  postSpacesSpaceIdFoldersIdContractualDocuments: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/folders/{id}/contractual-documents',
      description: 'Add a document in a folder',
      successStatus: 201,
      successDescription: 'Id of document created',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }))),
  getSpacesSpaceIdFoldersIdContractualRelationship: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/folders/{id}/contractual-relationship',
      description: 'Returns folder with Id and contractual-relationship data',
      successDescription: 'A contractual relationship folder',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        Date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20160321, null'] }))),
        Range: v.optional(v.pipe(v.string(), v.metadata({ examples: ['10-19'] }))),
      }),
    )
    .output(v.array(CorporateTaxDeclarationSchema)),
  postSpacesSpaceIdFoldersIdCoporateTaxDeclarations: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/folders/{id}/coporate-tax-declarations',
      description: 'Add a corporate tax declaration',
      successStatus: 201,
      successDescription: 'Id of document created',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }))),
  getSpacesSpaceIdFoldersIdCustomer: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/folders/{id}/customer',
      description: 'Returns folder with Id and customer data',
      successDescription: 'A customer folder',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(
      v.intersect([
        CustomerSchema,
        v.partial(
          v.object({
            Actors: v.array(
              v.partial(
                v.object({
                  Active: v.pipe(v.string(), v.metadata({ examples: ['no'] })),
                  IsAdmin: v.pipe(v.string(), v.metadata({ examples: ['yes'] })),
                  MemberId: v.pipe(v.string(), v.metadata({ examples: ['P12345'] })),
                  Name: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
                  Role: v.pipe(v.string(), v.metadata({ examples: ['collaborator'] })),
                }),
              ),
            ),
            ClientSpaceId: v.pipe(v.string(), v.metadata({ examples: ['PDHIADHIA'] })),
            PortfolioId: v.pipe(v.string(), v.metadata({ examples: ['PJFAIOJFR'] })),
            SecondaryPortfolioIds: v.array(
              v.pipe(v.string(), v.metadata({ examples: ['PJFAIOJFR'] })),
            ),
          }),
        ),
      ]),
    ),
  deleteSpacesSpaceIdFoldersIdCustomer: oc
    .route({
      method: 'DELETE',
      path: '/spaces/{spaceId}/folders/{id}/customer',
      description: 'delete a customer',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        DeliveryDate: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['20191123082536,null'] })),
        ),
        AccountingDate: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20170215,null'] }))),
        Number: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: ['12,17'] }),
          ),
        ),
        Class: v.optional(v.pipe(v.string(), v.metadata({ examples: ['invoice'] }))),
        TargetFolderName: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Exercice*'] }))),
      }),
    )
    .output(
      v.array(
        v.partial(
          v.object({
            Author: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
            Class: v.pipe(v.string(), v.metadata({ examples: ['invoice'] })),
            DeleteDate: v.pipe(v.string(), v.metadata({ examples: ['20220223'] })),
            DeliveryDate: v.pipe(v.string(), v.metadata({ examples: ['20181123082356'] })),
            Id: v.pipe(v.string(), v.metadata({ examples: ['PJDAKAZ9299'] })),
            Number: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [12] })),
            TargetFolder: v.partial(
              v.object({
                Id: v.pipe(v.string(), v.metadata({ examples: ['P90742HB'] })),
                Name: v.pipe(v.string(), v.metadata({ examples: ['Exercice clos le'] })),
              }),
            ),
          }),
        ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        Date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20160321,null'] }))),
        Title: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Facture EDF'] }))),
        FolderDate: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20180306,null'] }))),
        Class: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Contract'] }))),
        Range: v.optional(v.pipe(v.string(), v.metadata({ examples: ['10-19'] }))),
      }),
    )
    .output(v.array(DocumentSchema)),
  postSpacesSpaceIdFoldersIdDocuments: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/folders/{id}/documents',
      description: 'Add a document in a folder',
      successStatus: 201,
      successDescription: 'Id of document created',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P1234'] })) }))),
  patchSpacesSpaceIdFoldersIdDocumentsDocumentIdDetach: oc
    .route({
      method: 'PATCH',
      path: '/spaces/{spaceId}/folders/{id}/documents/{documentId}/detach',
      description: 'Detach a doc of a folder',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        Date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20160321,null'] }))),
        FolderDate: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20180306,null'] }))),
        Status: v.optional(v.pipe(v.picklist(['R', 'W', 'V']), v.metadata({ examples: ['R'] }))),
        NoExpenseReport: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        Range: v.optional(v.pipe(v.string(), v.metadata({ examples: ['10-19'] }))),
      }),
    )
    .output(v.array(ExpenseProofSchema)),
  postSpacesSpaceIdFoldersIdExpenseProofs: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/folders/{id}/expense-proofs',
      description: 'Add a expense proof in a folder followup or exchange',
      successStatus: 201,
      successDescription: 'Id of expense proof created',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }))),
  getSpacesSpaceIdFoldersIdExpenseReports: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/folders/{id}/expense-reports',
      description: 'Returns expense reports of the folder (social or followup)',
      successDescription:
        'A list of expense reports of the folder (if the folder is social the PersonId is also returned)',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        Date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20160321,null'] }))),
        FolderDate: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20180306,null'] }))),
        WithExtend: v.optional(
          v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: ['true'] })),
        ),
        Range: v.optional(v.pipe(v.string(), v.metadata({ examples: ['10-19'] }))),
        ProcessingDate: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20180526,null'] }))),
        ExpenseDate: v.optional(v.pipe(v.any(), v.metadata({ examples: ['20180526,null'] }))),
        SortOrder: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        SortName: v.optional(
          v.pipe(
            v.picklist(['ExpenseDate', 'InclVAT', 'Title']),
            v.metadata({ examples: ['ExpenseDate'] }),
          ),
        ),
      }),
    )
    .output(v.array(ExpenseReportSchema)),
  postSpacesSpaceIdFoldersIdExpenseReports: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/folders/{id}/expense-reports',
      description: 'Add a expense report in a folder followup',
      successStatus: 201,
      successDescription: 'Id of expense report created',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }))),
  getSpacesSpaceIdFoldersIdExpenseReportsExpenseReportIdExpenseProofs: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/folders/{id}/expense-reports/{expenseReportId}/expense-proofs',
      description: 'Returns expense proofs linked to the expenseReportId',
      successDescription:
        'A list of expense proof of the folder (if the folder is social the PersonId is also returned)',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        expenseReportId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        Date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20160321'] }))),
        Status: v.optional(v.pipe(v.picklist(['R', 'W', 'V']), v.metadata({ examples: ['R'] }))),
        FolderDate: v.optional(v.pipe(v.string(), v.metadata({ examples: [20180202000000] }))),
      }),
    )
    .output(v.array(ExpenseProofSchema)),
  getSpacesSpaceIdFoldersIdInsurance: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/folders/{id}/insurance',
      description: 'Returns folder with Id and insurance data',
      successDescription: 'An insurance folder',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        Title: v.optional(v.pipe(v.string(), v.metadata({ examples: ['factrure'] }))),
        Date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20160321,null'] }))),
        Number: v.optional(v.pipe(v.string(), v.metadata({ examples: [23585] }))),
        InclVAT: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: ['100.50,123.69'] }),
          ),
        ),
        BeforeVAT: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: ['102.50,123.69'] }),
          ),
        ),
        DueDate: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20201231,20211231'] }))),
        PaymentDate: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['20201201,20211201'] })),
        ),
        InvoiceDate: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20201201'] }))),
        FolderDate: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20180306,null'] }))),
        AccountedOn: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20220101'] }))),
        WithExtend: v.optional(v.pipe(v.string(), v.metadata({ examples: ['202102,null'] }))),
        Extend: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                '[{"Name":"field1","Equals":"test"},{"Name":"field2","Start":"20180101"},{"Name":"field3","End":"20190101"}]',
              ],
            }),
          ),
        ),
        Range: v.optional(v.pipe(v.string(), v.metadata({ examples: ['10-19'] }))),
        SortOrder: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        SortName: v.optional(
          v.pipe(
            v.picklist([
              'DueDate',
              'PaymentDate',
              'InvoiceDate',
              'InclVAT',
              'Contracting',
              'Title',
            ]),
            v.metadata({ examples: ['PaymentDate'] }),
          ),
        ),
      }),
    )
    .output(v.array(InvoiceSchema)),
  postSpacesSpaceIdFoldersIdInvoices: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/folders/{id}/invoices',
      description: 'Add a invoice in a folder of a customer or a provider',
      successStatus: 201,
      successDescription: 'Id of invoice created',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }))),
  getSpacesSpaceIdFoldersIdLegalEntity: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/folders/{id}/legal-entity',
      description: 'Returns legal entity of a follow up folder',
      successDescription: 'legal entity of the folder',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(
      v.partial(
        v.object({
          Class: v.pipe(
            v.picklist(['CompanyEntity', 'Person']),
            v.metadata({ examples: ['Person'] }),
          ),
          Id: v.pipe(v.string(), v.metadata({ examples: ['P12345'] })),
        }),
      ),
    ),
  getSpacesSpaceIdFoldersIdLoan: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/folders/{id}/loan',
      description: 'Returns folder with Id and loan data',
      successDescription: 'A loan folder',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        Text: v.optional(v.pipe(v.string(), v.metadata({ examples: ['*welcom*'] }))),
        Range: v.optional(v.pipe(v.string(), v.metadata({ examples: ['10-19'] }))),
        MessageDate: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20190202'] }))),
      }),
    )
    .output(v.array(MessageSchema)),
  postSpacesSpaceIdFoldersIdMessages: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/folders/{id}/messages',
      description: 'Write a message in the journal of a folder',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        messageId: v.pipe(v.string(), v.metadata({ examples: ['TJOFJAFA8Y'] })),
      }),
    )
    .output(
      v.intersect([
        MessageSchema,
        v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T45IHFA'] })) })),
        v.partial(
          v.object({
            ModificationDate: v.pipe(v.string(), v.metadata({ examples: ['20190325125042'] })),
          }),
        ),
      ]),
    ),
  patchSpacesSpaceIdFoldersIdMessagesMessageId: oc
    .route({
      method: 'PATCH',
      path: '/spaces/{spaceId}/folders/{id}/messages/{messageId}',
      description: 'Modify a Message',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        messageId: v.pipe(v.string(), v.metadata({ examples: ['TJOFJAFA8Y'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        Date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20160321, null'] }))),
        Range: v.optional(v.pipe(v.string(), v.metadata({ examples: ['10-19'] }))),
      }),
    )
    .output(
      v.array(
        v.intersect([
          PayrollSchema,
          v.partial(
            v.object({ PayrollId: v.pipe(v.string(), v.metadata({ examples: ['PJOFAP2089'] })) }),
          ),
        ]),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        Date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20160321, null'] }))),
        Range: v.optional(v.pipe(v.string(), v.metadata({ examples: ['10-19'] }))),
      }),
    )
    .output(v.array(OtherTaxSchema)),
  postSpacesSpaceIdFoldersIdOtherTaxes: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/folders/{id}/other-taxes',
      description: 'Add a tax declaration',
      successStatus: 201,
      successDescription: 'Id of document created',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }))),
  getSpacesSpaceIdFoldersIdPasswords: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/folders/{id}/passwords',
      description: 'Returns identifiers/passwords of the folder',
      successDescription: 'A list of passwords',
    })
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
      }),
    )
    .output(
      v.array(
        v.intersect([
          PasswordSchema,
          v.partial(
            v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['TJVPJAJJAFA'] })) }),
          ),
        ]),
      ),
    ),
  postSpacesSpaceIdFoldersIdPasswords: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/folders/{id}/passwords',
      description: 'Write a identifier/password in aa folder',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        passwordId: v.pipe(v.string(), v.metadata({ examples: ['TJOFJAFA8Y'] })),
      }),
    )
    .output(
      v.intersect([
        PasswordSchema,
        v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T45IHFA'] })) })),
      ]),
    ),
  deleteSpacesSpaceIdFoldersIdPasswordsPasswordId: oc
    .route({
      method: 'DELETE',
      path: '/spaces/{spaceId}/folders/{id}/passwords/{passwordId}',
      description: 'delete a password',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        passwordId: v.pipe(v.string(), v.metadata({ examples: ['TJOFJAFA8Y'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        passwordId: v.pipe(v.string(), v.metadata({ examples: ['TJOFJAFA8Y'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        Date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20160321, null'] }))),
        Begin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20160321,null'] }))),
        End: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20160321,null'] }))),
        Range: v.optional(v.pipe(v.string(), v.metadata({ examples: ['10-19'] }))),
      }),
    )
    .output(v.array(PayrollSchema)),
  postSpacesSpaceIdFoldersIdPayrolls: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/folders/{id}/payrolls',
      description: 'Add a payroll in a folder social',
      successStatus: 201,
      successDescription: 'Id of document created',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }))),
  postSpacesSpaceIdFoldersIdPayrollsPayrollIdNominativeSocialDeclaration: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/folders/{id}/payrolls/{payrollId}/nominative-social-declaration',
      description: 'Add a nominative social declaration in a folder social',
      successStatus: 201,
      successDescription: 'Id of document created',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        payrollId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }))),
  deleteSpacesSpaceIdFoldersIdPayrollsPayrollIdNominativeSocialDeclaration: oc
    .route({
      method: 'DELETE',
      path: '/spaces/{spaceId}/folders/{id}/payrolls/{payrollId}/nominative-social-declaration',
      description: 'delete a nominative social declaration in a folder social',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        payrollId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        Date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20160321, null'] }))),
        Range: v.optional(v.pipe(v.string(), v.metadata({ examples: ['10-19'] }))),
      }),
    )
    .output(v.array(PaySlipSchema)),
  postSpacesSpaceIdFoldersIdPayslips: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/folders/{id}/payslips',
      description: 'Add a payslip in a folder employee',
      successStatus: 201,
      successDescription: 'Id of document created',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }))),
  deleteSpacesSpaceIdFoldersIdPortfolioPortfolioId: oc
    .route({
      method: 'DELETE',
      path: '/spaces/{spaceId}/folders/{id}/portfolio/{portfolioId}',
      description: 'delete a secondary portfolio of a customer contract',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        portfolioId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(
      v.array(
        v.partial(
          v.object({
            Comment: v.pipe(v.string(), v.metadata({ examples: ['recto verso'] })),
            Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
            DocIds: v.array(
              v.pipe(v.string(), v.metadata({ examples: [['PIHFAHAF', 'PPJFAJHFHR94982']] })),
            ),
            Id: v.pipe(v.string(), v.metadata({ examples: ['TPKAZ9299'] })),
            Name: v.pipe(v.string(), v.metadata({ examples: ['passeport'] })),
            Status: v.picklist(['waiting', 'validated', 'ended']),
          }),
        ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        requireddocumentid: v.pipe(v.string(), v.metadata({ examples: ['T156HUFHA476'] })),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P1234'] })) }))),
  patchSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentid: oc
    .route({
      method: 'PATCH',
      path: '/spaces/{spaceId}/folders/{id}/required-documents/{requireddocumentid}',
      description: 'Modify the status of a requireddocument',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        requireddocumentid: v.pipe(v.string(), v.metadata({ examples: ['T156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        requireddocumentid: v.pipe(v.string(), v.metadata({ examples: ['T156HUFHA476'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(
      v.array(
        v.intersect([
          SectionSchema,
          v.partial(v.object({ Type: v.pipe(v.string(), v.metadata({ examples: ['About'] })) })),
        ]),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        Date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20160321, null'] }))),
        Range: v.optional(v.pipe(v.string(), v.metadata({ examples: ['10-19'] }))),
      }),
    )
    .output(v.array(SocialContractSchema)),
  postSpacesSpaceIdFoldersIdSocialContracts: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/folders/{id}/social-contracts',
      description: 'Add a social contract in a folder employee',
      successStatus: 201,
      successDescription: 'Id of document created',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }))),
  getSpacesSpaceIdFoldersIdSocialDeclarations: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/folders/{id}/social-declarations',
      description: 'Returns social declarations',
      successDescription: 'A list of social declarations',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        Date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20160321, null'] }))),
        Range: v.optional(v.pipe(v.string(), v.metadata({ examples: ['10-19'] }))),
      }),
    )
    .output(v.array(SocialDeclarationSchema)),
  postSpacesSpaceIdFoldersIdSocialDeclarations: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/folders/{id}/social-declarations',
      description: 'Add a social declaration',
      successStatus: 201,
      successDescription: 'Id of document created',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }))),
  getSpacesSpaceIdFoldersIdSocialRegimes: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/folders/{id}/social-regimes',
      description: 'Returns folder with Id and social regime data',
      successDescription: 'A social regime folder',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        Number: v.optional(v.pipe(v.string(), v.metadata({ examples: [23585] }))),
        InclVat: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: ['100.50,101.50'] }),
          ),
        ),
        BeforeVAT: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: ['102.50,101.50'] }),
          ),
        ),
        DueDate: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20201231'] }))),
        PaymentDate: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20201201,null'] }))),
        InvoiceDate: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20201201,null'] }))),
      }),
    )
    .output(
      v.partial(
        v.object({
          BeforeVAT: v.pipe(v.number(), v.metadata({ examples: [1229.5] })),
          InclVAT: v.pipe(v.number(), v.metadata({ examples: [1329.5] })),
          VAT: v.pipe(v.number(), v.metadata({ examples: [29.5] })),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        Date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20160321, null'] }))),
        Range: v.optional(v.pipe(v.string(), v.metadata({ examples: ['10-19'] }))),
      }),
    )
    .output(v.array(VATDeclarationSchema)),
  postSpacesSpaceIdFoldersIdVatDeclarations: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/folders/{id}/vat-declarations',
      description: 'Add a vat declaration',
      successStatus: 201,
      successDescription: 'Id of document created',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }))),
  getSpacesSpaceIdFoldersIdDocumentClass: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/folders/{id}/{documentClass}',
      description: 'Returns document of documentClass (without specific data) of the folder',
      successDescription: 'A list of documents of the folder',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        documentClass: v.pipe(v.string(), v.metadata({ examples: ['birthCertificate'] })),
      }),
    )
    .output(v.array(DocumentSchema)),
  postSpacesSpaceIdFoldersIdDocumentClass: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/folders/{id}/{documentClass}',
      description: 'Add a document in a folder',
      successStatus: 201,
      successDescription: 'Id of document created',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        documentClass: v.pipe(v.string(), v.metadata({ examples: ['birthCertificate'] })),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P123'] })) }))),
  deleteSpacesSpaceIdFoldersIdDocumentClass: oc
    .route({
      method: 'DELETE',
      path: '/spaces/{spaceId}/folders/{id}/{documentClass}',
      description: 'delete a class document',
      successStatus: 204,
    })
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        id: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentClass: v.pipe(v.string(), v.metadata({ examples: ['birthCertificate'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.array(BankSchema)),
  postSpacesSpaceIdLegalEntitiesIdBanks: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/legal-entities/{id}/banks',
      description: 'Add a folder for a bank',
      successStatus: 201,
      successDescription: 'Id of folder created',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T1987HGFA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }))),
  getSpacesSpaceIdLegalEntitiesIdBanksAll: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/legal-entities/{id}/banks/all',
      description: 'Returns folder of the banks even archived',
      successDescription: 'A list of bank folders',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.array(BankSchema)),
  getSpacesSpaceIdLegalEntitiesIdContracts: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/legal-entities/{id}/contracts',
      description: 'Returns all contract folders of the legal entity',
      successDescription: 'A list of contracts folders',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.array(ContractSchema)),
  getSpacesSpaceIdLegalEntitiesIdContractualRelationships: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/legal-entities/{id}/contractual-relationships',
      description: 'Returns folder of the others contract with legal entity',
      successDescription: 'A list of other contract folders',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.array(ContractualRelationshipSchema)),
  getSpacesSpaceIdLegalEntitiesIdContractualRelationshipsAll: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/legal-entities/{id}/contractual-relationships/all',
      description: 'Returns folder of the others contract with legal entity (even archived)',
      successDescription: 'A list of other contract folders',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.array(ContractualRelationshipSchema)),
  getSpacesSpaceIdLegalEntitiesIdCustomers: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/legal-entities/{id}/customers',
      description: 'Returns folder of the customer',
      successDescription: 'A list of customer folders',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.array(CustomerSchema)),
  postSpacesSpaceIdLegalEntitiesIdCustomers: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/legal-entities/{id}/customers',
      description: 'Add a folder for a customer',
      successStatus: 201,
      successDescription: 'Id of folder created',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T1987HGFA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }))),
  getSpacesSpaceIdLegalEntitiesIdCustomersAll: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/legal-entities/{id}/customers/all',
      description: 'Returns folder of the customers (even archived)',
      successDescription: 'A list of customer folders',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.array(CustomerSchema)),
  getSpacesSpaceIdLegalEntitiesIdInsurances: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/legal-entities/{id}/insurances',
      description: 'Returns list of insurance folders for a legal-entity',
      successDescription: 'A list of insurance folders',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.array(InsuranceSchema)),
  postSpacesSpaceIdLegalEntitiesIdInsurances: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/legal-entities/{id}/insurances',
      description: 'Add a folder for a insurance',
      successStatus: 201,
      successDescription: 'Id of folder created',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T1987HGFA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }))),
  getSpacesSpaceIdLegalEntitiesIdInsurancesAll: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/legal-entities/{id}/insurances/all',
      description: 'Returns folder of the insurances even archived',
      successDescription: 'A list of insurance folders',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.array(InsuranceSchema)),
  getSpacesSpaceIdLegalEntitiesIdLoans: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/legal-entities/{id}/loans',
      description: 'Returns folder of the loan',
      successDescription: 'A list of loan folders',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.array(LoanSchema)),
  postSpacesSpaceIdLegalEntitiesIdLoans: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/legal-entities/{id}/loans',
      description: 'Add a folder for a loan',
      successStatus: 201,
      successDescription: 'Id of folder created',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T1987HGFA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }))),
  getSpacesSpaceIdLegalEntitiesIdLoansAll: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/legal-entities/{id}/loans/all',
      description: 'Returns folder of the loans even archived',
      successDescription: 'A list of loan folders',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.array(LoanSchema)),
  getSpacesSpaceIdLegalEntitiesIdProviders: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/legal-entities/{id}/providers',
      description: 'Returns list of providers folders for a legal-entity',
      successDescription: 'A list of provider folders',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.array(ProviderSchema)),
  postSpacesSpaceIdLegalEntitiesIdProviders: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/legal-entities/{id}/providers',
      description: 'Add a folder for a provider',
      successStatus: 201,
      successDescription: 'Id of folder created',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }))),
  getSpacesSpaceIdLegalEntitiesIdProvidersAll: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/legal-entities/{id}/providers/all',
      description: 'Returns folder of the providers even archived',
      successDescription: 'A list of provider folders',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.array(ProviderSchema)),
  getSpacesSpaceIdLegalEntitiesIdSocialRegimes: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/legal-entities/{id}/social-regimes',
      description: 'Returns list of social regimes folders for a legal-entity',
      successDescription: 'A list of social regime folders',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.array(SocialRegimeSchema)),
  postSpacesSpaceIdLegalEntitiesIdSocialRegimes: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/legal-entities/{id}/social-regimes',
      description: 'Add a folder for a social regime',
      successStatus: 201,
      successDescription: 'Id of folder created',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }))),
  getSpacesSpaceIdLegalEntitiesIdSocialRegimesAll: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/legal-entities/{id}/social-regimes/all',
      description: 'Returns folder of the social regimes even archived',
      successDescription: 'A list of social regime folders',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.array(SocialRegimeSchema)),
  getSpacesSpaceIdLoans: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/loans',
      description: 'Returns list of all loan folders of the space',
      successDescription: 'A list of loan folders',
    })
    .input(v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }))
    .output(v.array(LoanSchema)),
  getSpacesSpaceIdLoansAll: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/loans/all',
      description: 'Returns list of all loan folders even archived of the space',
      successDescription: 'A list of loan folders',
    })
    .input(v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }))
    .output(v.array(LoanSchema)),
  postSpacesSpaceIdPersonsIdCallForDocument: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/persons/{id}/call-for-document',
      description: 'invite a person to collect documents',
      successStatus: 201,
      successDescription: 'Id of the folder of the person invited',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P198NFNIAJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        Categories: v.optional(
          v.pipe(v.array(v.string()), v.metadata({ examples: [['ID', 'Invoices']] })),
        ),
        ClientManagement: v.optional(v.picklist(['no', 'manager', 'adn'])),
        Comment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first invitation'] }))),
        Contact: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Dupond'] }))),
        IsAdmin: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
        Message: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ["<p> Bienvenue dans l'espace de l'entreprise SOCIETE </p>"] }),
          ),
        ),
        Player: v.optional(
          v.pipe(
            v.picklist(['guest', 'owner', 'manager', 'assistant', 'collaborator']),
            v.metadata({ examples: ['guest'] }),
          ),
        ),
        PlayerEnd: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20190601'] }))),
        Signature: v.optional(v.pipe(v.string(), v.metadata({ examples: ['cordialement'] }))),
        Subject: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['invitation sur le coffre'] })),
        ),
      }),
    )
    .output(
      v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T12FJOAHJ34'] })) })),
    ),
  patchSpacesSpaceIdPersonsIdCallForDocument: oc
    .route({
      method: 'PATCH',
      path: '/spaces/{spaceId}/persons/{id}/call-for-document',
      description: 'modify the invitation of a person to collect documents',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P198NFNIAJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        Categories: v.optional(
          v.array(v.pipe(v.string(), v.metadata({ examples: [['ID', 'Invoices']] }))),
        ),
        ClientManagement: v.optional(v.picklist(['no', 'manager', 'adn'])),
        IsAdmin: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
        Player: v.optional(
          v.pipe(
            v.picklist(['guest', 'owner', 'manager', 'assistant', 'collaborator']),
            v.metadata({ examples: ['guest'] }),
          ),
        ),
        PlayerEnd: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20190601'] }))),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15HBGUFA76'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.array(EmployeeSchema)),
  postSpacesSpaceIdPersonsIdEmployees: oc
    .route({
      method: 'POST',
      path: '/spaces/{spaceId}/persons/{id}/employees',
      description: 'Add a folder for a employee',
      successStatus: 201,
      successDescription: 'Id of folder created',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P198JFUAFA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }))),
  getSpacesSpaceIdPersonsIdEmployeesAll: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/persons/{id}/employees/all',
      description: 'Returns folder of all employees (even archived)',
      successDescription: 'A list of employees folders',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15HBGUFA76'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.array(EmployeeSchema)),
  getSpacesSpaceIdPersonsIdExchange: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/persons/{id}/exchange',
      description: 'Returns folder exchange of the person',
      successDescription: 'A folder',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(
      v.intersect([
        FolderSchema,
        v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T45IHFA'] })) })),
        v.partial(
          v.object({
            ModificationDate: v.pipe(v.string(), v.metadata({ examples: ['20190325125042'] })),
          }),
        ),
      ]),
    ),
  getSpacesSpaceIdPersonsIdFollowUps: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/persons/{id}/follow-ups',
      description: 'Returns folder of the person',
      successDescription: 'the folder of a person',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P198NFNIAJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        ClientManagement: v.optional(v.picklist(['no', 'manager', 'adn'])),
        Comment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['first invitation'] }))),
        Contact: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Dupond'] }))),
        Folders: v.optional(
          v.array(
            v.partial(
              v.object({
                Id: v.pipe(v.string(), v.metadata({ examples: ['PK8481482'] })),
                Right: v.pipe(v.picklist(['read', 'write']), v.metadata({ examples: ['read'] })),
              }),
            ),
          ),
        ),
        GroupIds: v.optional(
          v.array(v.pipe(v.string(), v.metadata({ examples: [['PJFIA84', 'PHAJHFJHA']] }))),
        ),
        IsAdmin: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
        MemberId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['PAIHIHFA79TFA'] }))),
        Message: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ["<p> Bienvenue dans l'espace de l'entreprise SOCIETE </p>"] }),
          ),
        ),
        Player: v.optional(
          v.pipe(
            v.picklist(['guest', 'owner', 'manager', 'assistant', 'collaborator']),
            v.metadata({ examples: ['guest'] }),
          ),
        ),
        PlayerEnd: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20190601'] }))),
        Signature: v.optional(v.pipe(v.string(), v.metadata({ examples: ['cordialement'] }))),
        Subject: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['invitation sur le coffre'] })),
        ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P198NFNIAJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P198NFNIAJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        ClientManagement: v.optional(v.picklist(['no', 'manager', 'adn'])),
        Folders: v.optional(
          v.array(
            v.partial(
              v.object({
                Id: v.pipe(v.string(), v.metadata({ examples: ['PK8481482'] })),
                Right: v.pipe(v.picklist(['read', 'write']), v.metadata({ examples: ['read'] })),
              }),
            ),
          ),
        ),
        GroupIds: v.optional(
          v.array(v.pipe(v.string(), v.metadata({ examples: [['PJFIA84', 'PHAJHFJHA']] }))),
        ),
        IsAdmin: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
        Player: v.optional(
          v.pipe(
            v.picklist(['guest', 'owner', 'manager', 'assistant', 'collaborator']),
            v.metadata({ examples: ['guest'] }),
          ),
        ),
        PlayerEnd: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20190601'] }))),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P198NFNIAJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P198NFNIAJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        ClientManagement: v.optional(v.picklist(['no', 'manager', 'adn'])),
        EmployeeAccess: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
        Folders: v.optional(
          v.array(
            v.partial(
              v.object({
                Id: v.pipe(v.string(), v.metadata({ examples: ['PK8481482'] })),
                Right: v.pipe(v.picklist(['read', 'write']), v.metadata({ examples: ['read'] })),
              }),
            ),
          ),
        ),
        GroupIds: v.optional(
          v.array(v.pipe(v.string(), v.metadata({ examples: [['PJFIA84', 'PHAJHFJHA']] }))),
        ),
        IsAdmin: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
        Player: v.optional(
          v.pipe(
            v.picklist(['guest', 'owner', 'manager', 'assistant', 'collaborator']),
            v.metadata({ examples: ['guest'] }),
          ),
        ),
        PlayerEnd: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20190601'] }))),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }))),
  deleteSpacesSpaceIdPersonsIdInvitation: oc
    .route({
      method: 'DELETE',
      path: '/spaces/{spaceId}/persons/{id}/invitation',
      description: 'delete the invitation of a person in a space',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P198NFNIAJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P198NFNIAJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        ClientManagement: v.optional(v.picklist(['no', 'manager', 'adn'])),
        EmployeeAccess: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
        Folders: v.optional(
          v.array(
            v.partial(
              v.object({
                Id: v.pipe(v.string(), v.metadata({ examples: ['PK8481482'] })),
                Right: v.pipe(v.picklist(['read', 'write']), v.metadata({ examples: ['read'] })),
              }),
            ),
          ),
        ),
        GroupIds: v.optional(
          v.array(v.pipe(v.string(), v.metadata({ examples: [['PJFIA84', 'PHAJHFJHA']] }))),
        ),
        IsAdmin: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
        Player: v.optional(
          v.pipe(
            v.picklist(['guest', 'owner', 'manager', 'assistant', 'collaborator']),
            v.metadata({ examples: ['guest'] }),
          ),
        ),
        PlayerEnd: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20190601'] }))),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P198NFNIAJFAA46'] })),
        invitationId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        Contact: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Dupond'] }))),
        Message: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ["<p> Bienvenue dans l'espace de l'envtreprise SOCIETE </p>"] }),
          ),
        ),
        Signature: v.optional(v.pipe(v.string(), v.metadata({ examples: ['cordialement'] }))),
        Subject: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['invitation sur le coffre'] })),
        ),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }))),
  getSpacesSpaceIdPersonsMemberIdFoldersId: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/persons/{memberId}/folders/{id}',
      description: 'Returns folderId with the access of the person',
      successDescription: 'An access to a folder',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        memberId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.intersect([AccessSchema, FolderSchema])),
  patchSpacesSpaceIdPersonsMemberIdFoldersId: oc
    .route({
      method: 'PATCH',
      path: '/spaces/{spaceId}/persons/{memberId}/folders/{id}',
      description: 'Modify an access',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        memberId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        WithContractingPartner: v.optional(v.string()),
      }),
    )
    .output(v.array(ProviderSchema)),
  getSpacesSpaceIdProvidersAll: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/providers/all',
      description: 'Returns folder with Id and provider data (even archived)',
      successDescription: 'A list of provider folders',
    })
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        WithContractingPartner: v.optional(v.string()),
      }),
    )
    .output(v.array(ProviderSchema)),
  getSpacesSpaceIdSearch: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/search',
      description: 'Research text inside documents, folders or messages',
      successDescription: 'result object of search',
    })
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        Query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['durand'] }))),
        Range: v.optional(v.pipe(v.string(), v.metadata({ examples: ['10-19'] }))),
        QueryContext: v.optional(
          v.partial(
            v.object({
              Class: v.pipe(
                v.picklist(['Folder', 'Document', 'Message']),
                v.metadata({ examples: ['Folder'] }),
              ),
              Filters: v.partial(
                v.object({
                  DocumentClass: v.pipe(v.string(), v.metadata({ examples: ['payslip'] })),
                  ExcludedFolders: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  IncludedFolders: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.metadata({ examples: [['POJFA9492']] }))),
                  ),
                }),
              ),
            }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          Count: v.array(
            v.partial(
              v.object({
                Class: v.pipe(
                  v.picklist(['Document', 'Message', 'Folder']),
                  v.metadata({ examples: ['Folder'] }),
                ),
                Count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3] })),
              }),
            ),
          ),
          Results: v.array(
            v.partial(
              v.object({
                Class: v.pipe(
                  v.picklist(['Document', 'Message', 'Folder']),
                  v.metadata({ examples: ['Folder'] }),
                ),
                Extract: v.partial(
                  v.object({
                    Text: v.pipe(v.string(), v.metadata({ examples: ['le dossier social'] })),
                    Where: v.pipe(v.string(), v.metadata({ examples: ['Content'] })),
                  }),
                ),
                Id: v.pipe(v.string(), v.metadata({ examples: ['P94901'] })),
                Label: v.pipe(v.string(), v.metadata({ examples: ['Document 1'] })),
                Location: v.array(v.pipe(v.string(), v.metadata({ examples: ['Document 1'] }))),
                Score: v.pipe(v.number(), v.metadata({ examples: [15.5656] })),
                Specific: v.partial(
                  v.object({ Extension: v.pipe(v.string(), v.metadata({ examples: ['pdf'] })) }),
                ),
              }),
            ),
          ),
          TotalCount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3] })),
        }),
      ),
    ),
  getSpacesSpaceIdSocialRegimes: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/social-regimes',
      description: 'Returns folder with Id and social regime data',
      successDescription: 'A list of social regime folders',
    })
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        WithContractingPartner: v.optional(v.string()),
      }),
    )
    .output(v.array(SocialRegimeSchema)),
  getSpacesSpaceIdSocialRegimesAll: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/social-regimes/all',
      description: 'Returns folder with Id and social regime data (even archived)',
      successDescription: 'A list of social regime folders',
    })
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        WithContractingPartner: v.optional(v.string()),
      }),
    )
    .output(v.array(SocialRegimeSchema)),
  getSpacesSpaceIdSpacesInvoicings: oc
    .route({
      method: 'GET',
      path: '/spaces/{spaceId}/spaces-invoicings',
      description: 'Returns CSV Invoicings of the spaces for the account of the spaceId',
      successDescription: 'A list of csv invoicings',
    })
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        Date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20160321,null'] }))),
      }),
    )
    .output(v.array(SpacesInvoicingSchema)),
}
