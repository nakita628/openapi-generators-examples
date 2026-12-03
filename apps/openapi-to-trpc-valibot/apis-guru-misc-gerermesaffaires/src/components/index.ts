import * as v from 'valibot'

export const AccessSchema = v.partial(
  v.object({
    Id: v.pipe(v.string(), v.metadata({ examples: ['T45IHFA'] })),
    Right: v.pipe(v.picklist(['write', 'read', 'none']), v.metadata({ examples: ['write'] })),
  }),
)

export type AccessSchema = v.InferOutput<typeof AccessSchema>

export const DocumentSchema = v.partial(
  v.object({
    Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
    Class: v.array(v.pipe(v.string(), v.metadata({ examples: [['Contract', 'Invoice']] }))),
    Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
    Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
    Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
    Extension: v.pipe(v.string(), v.metadata({ examples: ['pdf'] })),
    FolderDate: v.pipe(v.string(), v.metadata({ examples: ['20161203020506'] })),
    Id: v.pipe(v.string(), v.metadata({ examples: ['P45IHFA'] })),
    Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
  }),
)

export type DocumentSchema = v.InferOutput<typeof DocumentSchema>

export const AccountingSchema = v.intersect([
  DocumentSchema,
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
    }),
  ),
])

export type AccountingSchema = v.InferOutput<typeof AccountingSchema>

export const FolderSchema = v.partial(
  v.object({
    About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
    ArchivalDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
    Class: v.pipe(v.string(), v.metadata({ examples: ['social'] })),
    Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
    Id: v.pipe(v.string(), v.metadata({ examples: ['T45IHFA'] })),
    Keywords: v.pipe(v.array(v.string()), v.metadata({ examples: [['paris', 'comptabilité']] })),
    Level: v.pipe(
      v.picklist(['confidential', 'regular', 'public']),
      v.metadata({ examples: ['confidential'] }),
    ),
    ModificationDate: v.pipe(v.string(), v.metadata({ examples: ['20190325125042'] })),
    Name: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
    Parent: v.pipe(v.string(), v.metadata({ examples: ['TIOPHNA'] })),
  }),
)

export type FolderSchema = v.InferOutput<typeof FolderSchema>

export const AccountingYearSchema = v.intersect([
  FolderSchema,
  v.partial(
    v.object({
      Comment: v.pipe(v.string(), v.metadata({ examples: ['ogm of the company'] })),
      End: v.pipe(v.string(), v.metadata({ examples: ['20181231'] })),
      NetIncome: v.pipe(v.number(), v.metadata({ examples: [52634.36] })),
      NetPosition: v.pipe(v.number(), v.metadata({ examples: [14580.36] })),
      Start: v.pipe(v.string(), v.metadata({ examples: ['20171231'] })),
      Tax: v.pipe(v.number(), v.metadata({ examples: [45698.36] })),
      TaxableIncome: v.pipe(v.number(), v.metadata({ examples: [869523.36] })),
      Turnover: v.pipe(v.number(), v.metadata({ examples: [1025.36] })),
    }),
  ),
])

export type AccountingYearSchema = v.InferOutput<typeof AccountingYearSchema>

export const ContractSchema = v.intersect([
  FolderSchema,
  v.partial(
    v.object({
      Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
      End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
      Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
    }),
  ),
])

export type ContractSchema = v.InferOutput<typeof ContractSchema>

export const BankSchema = v.intersect([
  ContractSchema,
  v.partial(
    v.object({
      ContractReference: v.pipe(v.string(), v.metadata({ examples: ['13587449420F'] })),
      Designation: v.pipe(v.string(), v.metadata({ examples: ['banque prêt entreprise'] })),
    }),
  ),
])

export type BankSchema = v.InferOutput<typeof BankSchema>

export const BankStatementSchema = v.intersect([
  DocumentSchema,
  v.partial(
    v.object({
      AccountedOn: v.pipe(v.string(), v.metadata({ examples: [20201231] })),
      Balance: v.pipe(v.number(), v.metadata({ examples: [1352.63] })),
      Number: v.pipe(v.number(), v.metadata({ examples: ['10015848'] })),
      StatementDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
    }),
  ),
])

export type BankStatementSchema = v.InferOutput<typeof BankStatementSchema>

export const BusinessGroupSchema = v.partial(
  v.object({
    Id: v.pipe(v.string(), v.metadata({ examples: ['P45IHFA'] })),
    ModificationDate: v.pipe(v.string(), v.metadata({ examples: ['20190325125042'] })),
    Name: v.pipe(v.string(), v.metadata({ examples: ['Client Durand'] })),
  }),
)

export type BusinessGroupSchema = v.InferOutput<typeof BusinessGroupSchema>

export const CallForDocumentSchema = v.partial(
  v.object({
    Categories: v.pipe(v.array(v.string()), v.metadata({ examples: [['ID', 'Invoices']] })),
    ClientManagement: v.picklist(['no', 'manager', 'adn']),
    Comment: v.pipe(v.string(), v.metadata({ examples: ['first invitation'] })),
    Contact: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
    IsAdmin: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    Message: v.pipe(
      v.string(),
      v.metadata({ examples: ["<p> Bienvenue dans l'espace de l'entreprise SOCIETE </p>"] }),
    ),
    Player: v.pipe(
      v.picklist(['guest', 'owner', 'manager', 'assistant', 'collaborator']),
      v.metadata({ examples: ['guest'] }),
    ),
    PlayerEnd: v.pipe(v.string(), v.metadata({ examples: ['20190601'] })),
    Signature: v.pipe(v.string(), v.metadata({ examples: ['cordialement'] })),
    Subject: v.pipe(v.string(), v.metadata({ examples: ['invitation sur le coffre'] })),
  }),
)

export type CallForDocumentSchema = v.InferOutput<typeof CallForDocumentSchema>

export const CollectiveDecisionSchema = v.intersect([
  FolderSchema,
  v.partial(
    v.object({
      Comment: v.pipe(v.string(), v.metadata({ examples: ['ogm of the company'] })),
      Date: v.pipe(v.string(), v.metadata({ examples: ['20180202'] })),
      DividendDistributions: v.pipe(v.number(), v.metadata({ examples: [1025.36] })),
      DividendDistributionsDate: v.pipe(v.string(), v.metadata({ examples: ['20180203'] })),
      Event: v.pipe(
        v.picklist([
          'EGM',
          'CGM',
          'OGM',
          'ConstituentAssembly',
          'SolePartner',
          'OtherEvent',
          'Other',
          'Office',
          'ExecutiveCommittee',
          'Consulting',
          'Board',
          'PartnersMeeting',
        ]),
        v.metadata({ examples: ['EGM'] }),
      ),
    }),
  ),
])

export type CollectiveDecisionSchema = v.InferOutput<typeof CollectiveDecisionSchema>

export const LegalEntitySchema = v.partial(
  v.object({
    ArchivalDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
    Comment: v.pipe(v.string(), v.metadata({ examples: ['my brother'] })),
    Id: v.pipe(v.string(), v.metadata({ examples: ['T45IHFA'] })),
    ModificationDate: v.pipe(v.string(), v.metadata({ examples: ['20190325125042'] })),
    Name: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
  }),
)

export type LegalEntitySchema = v.InferOutput<typeof LegalEntitySchema>

export const CompanyEntitySchema = v.intersect([
  LegalEntitySchema,
  v.partial(
    v.object({
      ApeCode: v.pipe(v.string(), v.metadata({ examples: ['420F'] })),
      LegalName: v.pipe(v.string(), v.metadata({ examples: ['Mon entreprise Dupond'] })),
      LegalStatut: v.pipe(v.string(), v.metadata({ examples: ['SAS'] })),
      RegistrationNumber: v.pipe(v.string(), v.metadata({ examples: ['236542158'] })),
      Type: v.pipe(v.string(), v.metadata({ examples: ['EPT'] })),
      VatNumber: v.pipe(v.string(), v.metadata({ examples: ['46546847864'] })),
    }),
  ),
])

export type CompanyEntitySchema = v.InferOutput<typeof CompanyEntitySchema>

export const ContractualRelationshipSchema = v.intersect([
  ContractSchema,
  v.partial(
    v.object({
      ContractReference: v.pipe(v.string(), v.metadata({ examples: ['13587449420F'] })),
      Designation: v.pipe(v.string(), v.metadata({ examples: ['autre contrat'] })),
    }),
  ),
])

export type ContractualRelationshipSchema = v.InferOutput<typeof ContractualRelationshipSchema>

export const ContractualDocumentSchema = v.intersect([
  DocumentSchema,
  v.partial(
    v.object({
      Amount: v.pipe(v.string(), v.metadata({ examples: ['1001.36'] })),
      Designation: v.pipe(v.string(), v.metadata({ examples: ['contrat client'] })),
      Reference: v.pipe(v.string(), v.metadata({ examples: ['151465AFHIA'] })),
      StartDate: v.pipe(v.string(), v.metadata({ examples: ['20181128'] })),
      Type: v.pipe(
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
    }),
  ),
])

export type ContractualDocumentSchema = v.InferOutput<typeof ContractualDocumentSchema>

export const CorporateTaxDeclarationSchema = v.intersect([
  DocumentSchema,
  v.partial(
    v.object({
      Amount: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [132.63] }),
      ),
      DeclarationDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
      Order: v.pipe(
        v.picklist(['1st advance', '2nd advance', '3rd advance', '4th advance', 'regularization']),
        v.metadata({ examples: ['1st advance'] }),
      ),
      Rate: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [10.63] }),
      ),
      TaxBase: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [123.36] }),
      ),
    }),
  ),
])

export type CorporateTaxDeclarationSchema = v.InferOutput<typeof CorporateTaxDeclarationSchema>

export const CustomerSchema = v.intersect([
  ContractSchema,
  v.partial(
    v.object({
      CustomerNumber: v.pipe(v.string(), v.metadata({ examples: ['13587449420F'] })),
      Designation: v.pipe(v.string(), v.metadata({ examples: ['client pièces détachées'] })),
    }),
  ),
])

export type CustomerSchema = v.InferOutput<typeof CustomerSchema>

export const EmployeeSchema = v.intersect([
  ContractSchema,
  v.partial(
    v.object({
      ContractType: v.pipe(v.string(), v.metadata({ examples: ['01'] })),
      EmployeeNumber: v.pipe(v.string(), v.metadata({ examples: ['13587FAZCD420F'] })),
      Function: v.pipe(v.string(), v.metadata({ examples: ['commercial'] })),
      PostalMail: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      SSNumber: v.pipe(v.string(), v.metadata({ examples: ['1542012365985215'] })),
    }),
  ),
])

export type EmployeeSchema = v.InferOutput<typeof EmployeeSchema>

export const EmployerSchema = v.intersect([
  ContractSchema,
  v.partial(
    v.object({
      EmployeeNumber: v.pipe(v.string(), v.metadata({ examples: ['13587FAZCD420F'] })),
      Function: v.pipe(v.string(), v.metadata({ examples: ['commercial'] })),
      SSNumber: v.pipe(v.string(), v.metadata({ examples: ['1542012365985215'] })),
    }),
  ),
])

export type EmployerSchema = v.InferOutput<typeof EmployerSchema>

export const ExchangeSchema = FolderSchema

export type ExchangeSchema = v.InferOutput<typeof ExchangeSchema>

export const ExpenseProofSchema = v.intersect([
  DocumentSchema,
  v.partial(
    v.object({
      Account: v.pipe(
        v.picklist(['CAB', 'IKM', 'PRK', 'TXI', 'VOY', 'PTT', 'FHR', 'DIV', 'RES']),
        v.metadata({ examples: ['CAB'] }),
      ),
      ArchivalDate: v.pipe(v.string(), v.metadata({ examples: [20211231] })),
      ExpenseDate: v.pipe(v.string(), v.metadata({ examples: ['20200202'] })),
      InclVAT: v.pipe(v.number(), v.metadata({ examples: [1000] })),
      Provider: v.pipe(v.string(), v.metadata({ examples: ['G7'] })),
      Reason: v.pipe(v.string(), v.metadata({ examples: ['taxi'] })),
      Status: v.pipe(v.picklist(['R', 'V', 'W']), v.metadata({ examples: ['R'] })),
      VAT: v.pipe(v.number(), v.metadata({ examples: [19.5] })),
    }),
  ),
])

export type ExpenseProofSchema = v.InferOutput<typeof ExpenseProofSchema>

export const ExpenseReportSchema = v.intersect([
  DocumentSchema,
  v.partial(
    v.object({
      BeforeVAT: v.pipe(v.number(), v.metadata({ examples: [1000] })),
      ExpenseDate: v.pipe(v.string(), v.metadata({ examples: ['20200202'] })),
      InclVAT: v.pipe(v.number(), v.metadata({ examples: [1200] })),
      ProcessingDate: v.pipe(v.string(), v.metadata({ examples: ['20200203'] })),
      VAT: v.pipe(v.number(), v.metadata({ examples: [19.5] })),
    }),
  ),
])

export type ExpenseReportSchema = v.InferOutput<typeof ExpenseReportSchema>

export const FollowUpSchema = v.intersect([
  FolderSchema,
  v.partial(
    v.object({
      ClientManagement: v.picklist(['manager', 'adn', 'null']),
      Invitation: v.partial(
        v.object({
          Comment: v.pipe(v.string(), v.metadata({ examples: ['salarié invité'] })),
          PlayerEnd: v.pipe(v.string(), v.metadata({ examples: ['20190203'] })),
          Status: v.pipe(
            v.union([
              v.null(),
              v.literal('on'),
              v.literal('refused'),
              v.literal('accepted'),
              v.literal('finished'),
              v.literal('expired'),
              v.literal('waiting for validation'),
            ]),
            v.metadata({ examples: ['accepted'] }),
          ),
        }),
      ),
      Player: v.pipe(
        v.picklist(['guest', 'manager', 'collaborator', 'owner', 'assistant']),
        v.metadata({ examples: ['manager'] }),
      ),
    }),
  ),
])

export type FollowUpSchema = v.InferOutput<typeof FollowUpSchema>

export const GroupSchema = v.partial(
  v.object({
    EndDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
    Id: v.pipe(v.string(), v.metadata({ examples: ['T45IHFA'] })),
    Name: v.pipe(v.string(), v.metadata({ examples: ['RH'] })),
  }),
)

export type GroupSchema = v.InferOutput<typeof GroupSchema>

export const GuestInSpaceSchema = v.partial(
  v.object({
    ClientManagement: v.picklist(['no', 'manager', 'adn']),
    Comment: v.pipe(v.string(), v.metadata({ examples: ['first invitation'] })),
    Contact: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
    Folders: v.array(
      v.partial(
        v.object({
          Id: v.pipe(v.string(), v.metadata({ examples: ['PK8481482'] })),
          Right: v.pipe(v.picklist(['read', 'write']), v.metadata({ examples: ['read'] })),
        }),
      ),
    ),
    GroupIds: v.array(v.pipe(v.string(), v.metadata({ examples: [['PJFIA84', 'PHAJHFJHA']] }))),
    IsAdmin: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    MemberId: v.pipe(v.string(), v.metadata({ examples: ['PAIHIHFA79TFA'] })),
    Message: v.pipe(
      v.string(),
      v.metadata({ examples: ["<p> Bienvenue dans l'espace de l'entreprise SOCIETE </p>"] }),
    ),
    Player: v.pipe(
      v.picklist(['guest', 'owner', 'manager', 'assistant', 'collaborator']),
      v.metadata({ examples: ['guest'] }),
    ),
    PlayerEnd: v.pipe(v.string(), v.metadata({ examples: ['20190601'] })),
    Signature: v.pipe(v.string(), v.metadata({ examples: ['cordialement'] })),
    Subject: v.pipe(v.string(), v.metadata({ examples: ['invitation sur le coffre'] })),
  }),
)

export type GuestInSpaceSchema = v.InferOutput<typeof GuestInSpaceSchema>

export const InsuranceSchema = v.intersect([
  ContractSchema,
  v.partial(
    v.object({
      CustomerNumber: v.pipe(v.string(), v.metadata({ examples: ['13587449420F'] })),
      Designation: v.pipe(v.string(), v.metadata({ examples: ['assurance civile'] })),
      PolicyNumber: v.pipe(v.string(), v.metadata({ examples: ['13587449420F'] })),
    }),
  ),
])

export type InsuranceSchema = v.InferOutput<typeof InsuranceSchema>

export const InvitationSchema = v.partial(
  v.object({
    ClientManagement: v.picklist(['no', 'manager', 'adn']),
    CodeMethod: v.union([
      v.partial(
        v.object({
          Code: v.pipe(v.string(), v.metadata({ examples: ['1234'] })),
          Type: v.literal('manual'),
        }),
      ),
      v.partial(v.object({ Month: v.string(), Type: v.literal('payslip') })),
      v.partial(v.object({ Type: v.literal('SMS') })),
    ]),
    EmployeeAccess: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    Folders: v.array(
      v.partial(
        v.object({
          Id: v.pipe(v.string(), v.metadata({ examples: ['PK8481482'] })),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Social'] })),
          Right: v.pipe(v.picklist(['read', 'write']), v.metadata({ examples: ['read'] })),
        }),
      ),
    ),
    GroupIds: v.array(v.pipe(v.string(), v.metadata({ examples: [['PJFIA84', 'PHAJHFJHA']] }))),
    Groups: v.array(
      v.partial(
        v.object({
          EndDate: v.pipe(v.string(), v.metadata({ examples: ['20230202'] })),
          Id: v.pipe(v.string(), v.metadata({ examples: ['PK8481482'] })),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Groupe'] })),
        }),
      ),
    ),
    IsAdmin: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    LinkMethod: v.partial(
      v.object({
        Type: v.pipe(v.picklist(['Postal', 'Email']), v.metadata({ examples: ['Postal'] })),
      }),
    ),
    Player: v.pipe(
      v.picklist(['guest', 'owner', 'manager', 'assistant', 'collaborator']),
      v.metadata({ examples: ['guest'] }),
    ),
    PlayerEnd: v.pipe(v.string(), v.metadata({ examples: ['20190601'] })),
    Status: v.pipe(
      v.picklist([
        'sent',
        'accepted',
        'refused',
        'expired',
        'finished',
        'waiting for validation',
        'waiting for password and userid',
        'waiting for login',
        'not sent',
        'waiting for invitation',
      ]),
      v.metadata({ examples: ['accepted'] }),
    ),
  }),
)

export type InvitationSchema = v.InferOutput<typeof InvitationSchema>

export const InvitationPersonSchema = v.partial(
  v.object({ PersonId: v.pipe(v.string(), v.metadata({ examples: ['PAIHIHFA79TFA'] })) }),
)

export type InvitationPersonSchema = v.InferOutput<typeof InvitationPersonSchema>

export const InvoiceSchema = v.intersect([
  DocumentSchema,
  v.partial(
    v.object({
      AccountedOn: v.pipe(v.string(), v.metadata({ examples: [20201231] })),
      BeforeVAT: v.pipe(v.number(), v.metadata({ examples: [1000] })),
      DueDate: v.pipe(v.string(), v.metadata({ examples: [20190130] })),
      InclVAT: v.pipe(v.number(), v.metadata({ examples: [1200] })),
      InvoiceDate: v.pipe(v.string(), v.metadata({ examples: ['20200202'] })),
      Number: v.pipe(v.string(), v.metadata({ examples: ['036459879874'] })),
      PaymentDate: v.pipe(v.string(), v.metadata({ examples: [20190131] })),
      Type: v.pipe(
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
      VAT: v.pipe(v.number(), v.metadata({ examples: [19.5] })),
    }),
  ),
])

export type InvoiceSchema = v.InferOutput<typeof InvoiceSchema>

export const LegalSchema = v.partial(
  v.object({
    IdentificationNumber: v.pipe(v.string(), v.metadata({ examples: ['548'] })),
    RegistrationDate: v.pipe(v.string(), v.metadata({ examples: ['20190325'] })),
    RegistrationNumber: v.pipe(v.string(), v.metadata({ examples: ['123456'] })),
    VATNumber: v.pipe(v.string(), v.metadata({ examples: ['123'] })),
  }),
)

export type LegalSchema = v.InferOutput<typeof LegalSchema>

export const LoanSchema = v.intersect([
  ContractSchema,
  v.partial(
    v.object({
      Amount: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [1000] }),
      ),
      Category: v.pipe(
        v.picklist([
          'debt spreading',
          'bank loan',
          'current account',
          'overdraft agreement',
          'leasing',
          'obligation',
        ]),
        v.metadata({ examples: ['debt spreading'] }),
      ),
      Designation: v.pipe(v.string(), v.metadata({ examples: ['emprunt entreprise'] })),
      DueAmount: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [1000.6] }),
      ),
      MonthsNumber: v.pipe(v.number(), v.metadata({ examples: [12] })),
      Rate: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [2.5] }),
      ),
      TotalCost: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [10200] }),
      ),
    }),
  ),
])

export type LoanSchema = v.InferOutput<typeof LoanSchema>

export const MessageSchema = v.partial(
  v.object({
    Author: v.pipe(v.string(), v.metadata({ examples: ['PKPOFJA7655TFA'] })),
    Id: v.pipe(v.string(), v.metadata({ examples: ['T45IHFA'] })),
    Level: v.pipe(
      v.picklist(['confidential', 'regular']),
      v.metadata({ examples: ['confidential'] }),
    ),
    MessageDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
    ModificationAuthor: v.pipe(v.string(), v.metadata({ examples: ['P8Y80FAVUV24'] })),
    ModificationDate: v.pipe(v.string(), v.metadata({ examples: ['20190325125042'] })),
    Text: v.pipe(v.string(), v.metadata({ examples: ['<p> hello world </p>'] })),
  }),
)

export type MessageSchema = v.InferOutput<typeof MessageSchema>

export const ModifyCollectSchema = v.partial(
  v.object({
    Categories: v.array(v.pipe(v.string(), v.metadata({ examples: [['ID', 'Invoices']] }))),
    ClientManagement: v.picklist(['no', 'manager', 'adn']),
    IsAdmin: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    Player: v.pipe(
      v.picklist(['guest', 'owner', 'manager', 'assistant', 'collaborator']),
      v.metadata({ examples: ['guest'] }),
    ),
    PlayerEnd: v.pipe(v.string(), v.metadata({ examples: ['20190601'] })),
  }),
)

export type ModifyCollectSchema = v.InferOutput<typeof ModifyCollectSchema>

export const ModifyInvitationSchema = v.partial(
  v.object({
    ClientManagement: v.picklist(['no', 'manager', 'adn']),
    Folders: v.array(
      v.partial(
        v.object({
          Id: v.pipe(v.string(), v.metadata({ examples: ['PK8481482'] })),
          Right: v.pipe(v.picklist(['read', 'write']), v.metadata({ examples: ['read'] })),
        }),
      ),
    ),
    GroupIds: v.array(v.pipe(v.string(), v.metadata({ examples: [['PJFIA84', 'PHAJHFJHA']] }))),
    IsAdmin: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    Player: v.pipe(
      v.picklist(['guest', 'owner', 'manager', 'assistant', 'collaborator']),
      v.metadata({ examples: ['guest'] }),
    ),
    PlayerEnd: v.pipe(v.string(), v.metadata({ examples: ['20190601'] })),
  }),
)

export type ModifyInvitationSchema = v.InferOutput<typeof ModifyInvitationSchema>

export const OtherTaxSchema = v.intersect([
  DocumentSchema,
  v.partial(
    v.object({
      Amount: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [132.63] }),
      ),
      DeclarationDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
      Reference: v.pipe(v.string(), v.metadata({ examples: ['décla CFE'] })),
    }),
  ),
])

export type OtherTaxSchema = v.InferOutput<typeof OtherTaxSchema>

export const PasswordSchema = v.partial(
  v.object({
    Comment: v.pipe(v.string(), v.metadata({ examples: ['mon compte google'] })),
    Designation: v.pipe(v.string(), v.metadata({ examples: ['compte google'] })),
    Ident: v.pipe(v.string(), v.metadata({ examples: ['test'] })),
    Link: v.pipe(v.string(), v.metadata({ examples: ['https://www.google.fr'] })),
    Password: v.pipe(v.string(), v.metadata({ examples: ['azerty'] })),
  }),
)

export type PasswordSchema = v.InferOutput<typeof PasswordSchema>

export const PaySlipSchema = v.intersect([
  DocumentSchema,
  v.partial(
    v.object({
      Begin: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
      EmployeeContributions: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [2000.5] }),
      ),
      EmployerContributions: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [400.5] }),
      ),
      End: v.pipe(v.string(), v.metadata({ examples: ['20160831'] })),
      FixedGrossAmount: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [1352.63] }),
      ),
      NetAmount: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [1005.63] }),
      ),
      TotalGrossAmount: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [1548.63] }),
      ),
      Vacation: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [20.5] }),
      ),
      VariableGrossAmount: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [132.63] }),
      ),
    }),
  ),
])

export type PaySlipSchema = v.InferOutput<typeof PaySlipSchema>

export const PayrollSchema = v.intersect([
  DocumentSchema,
  v.partial(
    v.object({
      Begin: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
      EmployeeContributions: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [1352.63] }),
      ),
      EmployerContributions: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [132.63] }),
      ),
      End: v.pipe(v.string(), v.metadata({ examples: ['20160831'] })),
      NetAmount: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [1005.63] }),
      ),
      TotalGrossAmount: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [1548.63] }),
      ),
    }),
  ),
])

export type PayrollSchema = v.InferOutput<typeof PayrollSchema>

export const PersonSchema = v.intersect([
  LegalEntitySchema,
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
      Birth: v.partial(
        v.object({
          Date: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [19671231] })),
          Place: v.pipe(v.string(), v.metadata({ examples: ['Lille'] })),
        }),
      ),
      Email: v.pipe(v.string(), v.metadata({ examples: ['bertrand@monmail.com'] })),
      FirstName: v.pipe(v.string(), v.metadata({ examples: ['Bertrand'] })),
      Function: v.pipe(v.array(v.string()), v.metadata({ examples: [['employee', 'provider']] })),
      MemberId: v.pipe(v.string(), v.metadata({ examples: ['P1A6FD090A'] })),
      Mobile: v.pipe(v.string(), v.metadata({ examples: ['+33606060606'] })),
      Sex: v.pipe(v.picklist(['male', 'female']), v.metadata({ examples: ['male'] })),
      Validated: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: ['true'] })),
    }),
  ),
])

export type PersonSchema = v.InferOutput<typeof PersonSchema>

export const PortfolioSchema = v.intersect([
  FolderSchema,
  v.partial(
    v.object({ Designation: v.pipe(v.string(), v.metadata({ examples: ['My Portfolio'] })) }),
  ),
])

export type PortfolioSchema = v.InferOutput<typeof PortfolioSchema>

export const ProfessionalPropertiesSchema = v.intersect([
  FolderSchema,
  v.partial(
    v.object({
      Comment: v.pipe(v.string(), v.metadata({ examples: ['Peugeot Lyon'] })),
      DateIn: v.pipe(v.string(), v.metadata({ examples: ['20201802'] })),
      DateOut: v.pipe(v.string(), v.metadata({ examples: ['20201802'] })),
      Designation: v.pipe(v.string(), v.metadata({ examples: ['peugeot siège'] })),
      Value: v.pipe(v.number(), v.metadata({ examples: [1500.23] })),
    }),
  ),
])

export type ProfessionalPropertiesSchema = v.InferOutput<typeof ProfessionalPropertiesSchema>

export const ProfessionalVehicleSchema = v.intersect([
  ProfessionalPropertiesSchema,
  v.partial(
    v.object({
      Brand: v.pipe(v.string(), v.metadata({ examples: ['Renault'] })),
      CompanyTax: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      Model: v.pipe(v.string(), v.metadata({ examples: ['Clio'] })),
      RegistrationDate: v.pipe(v.string(), v.metadata({ examples: ['20181231'] })),
      RegistrationNumber: v.pipe(v.string(), v.metadata({ examples: ['AA001AA'] })),
      Type: v.pipe(v.string(), v.metadata({ examples: ['car'] })),
    }),
  ),
])

export type ProfessionalVehicleSchema = v.InferOutput<typeof ProfessionalVehicleSchema>

export const ProviderSchema = v.intersect([
  ContractSchema,
  v.partial(
    v.object({
      About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier fournisseur </b>'] })),
      Designation: v.pipe(v.string(), v.metadata({ examples: ['fournisseur pièces détachées'] })),
      ProviderNumber: v.pipe(v.string(), v.metadata({ examples: ['13587449420F'] })),
    }),
  ),
])

export type ProviderSchema = v.InferOutput<typeof ProviderSchema>

export const SectionSchema = v.partial(
  v.object({
    Keywords: v.array(v.pipe(v.string(), v.metadata({ examples: [['paris', 'comptabilité']] }))),
    Name: v.pipe(v.string(), v.metadata({ examples: ['Journal'] })),
    State: v.pipe(
      v.picklist(['folded', 'unfolded', 'hidden']),
      v.metadata({ examples: ['folded'] }),
    ),
    Type: v.pipe(
      v.picklist([
        'about',
        'notes',
        'documents',
        'tasks',
        'codes',
        'subfolders',
        'contacts',
        'any other specific type',
      ]),
      v.metadata({ examples: ['notes'] }),
    ),
  }),
)

export type SectionSchema = v.InferOutput<typeof SectionSchema>

export const SessionSchema = v.partial(
  v.object({
    MemberId: v.pipe(v.string(), v.metadata({ examples: ['PIFIAJHNFA972BUBF'] })),
    Scope: v.pipe(v.string(), v.metadata({ examples: ['collaborator'] })),
  }),
)

export type SessionSchema = v.InferOutput<typeof SessionSchema>

export const SocialContractSchema = v.intersect([
  DocumentSchema,
  v.partial(
    v.object({
      ContractDate: v.pipe(v.string(), v.metadata({ examples: ['20190202'] })),
      ContractDuration: v.pipe(v.string(), v.metadata({ examples: ['6 mois'] })),
      ContractualChange: v.pipe(v.string(), v.metadata({ examples: ['augmentation'] })),
      Position: v.pipe(v.string(), v.metadata({ examples: ['cadre'] })),
      WageDevelopments: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [1548.63] }),
      ),
    }),
  ),
])

export type SocialContractSchema = v.InferOutput<typeof SocialContractSchema>

export const SocialDeclarationSchema = v.intersect([
  DocumentSchema,
  v.partial(
    v.object({
      Amount: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [132.63] }),
      ),
      DeclarationDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
    }),
  ),
])

export type SocialDeclarationSchema = v.InferOutput<typeof SocialDeclarationSchema>

export const SocialRegimeSchema = v.intersect([
  ContractSchema,
  v.partial(
    v.object({
      About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier fournisseur </b>'] })),
      Designation: v.pipe(v.string(), v.metadata({ examples: ['fournisseur pièces détachées'] })),
      Periodicity: v.pipe(
        v.picklist(['monthly', 'quarterly', 'half-yearly', 'annual', 'null']),
        v.metadata({ examples: ['monthly'] }),
      ),
      Type: v.pipe(
        v.picklist(['mandatory', 'optional', 'null']),
        v.metadata({ examples: ['mandatory'] }),
      ),
    }),
  ),
])

export type SocialRegimeSchema = v.InferOutput<typeof SocialRegimeSchema>

export const SpaceSchema = v.partial(
  v.object({
    Id: v.pipe(v.string(), v.metadata({ examples: ['P12345'] })),
    Logo: v.partial(
      v.object({
        Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['PHNUOAFAFOPFAF'] })),
        Extension: v.pipe(v.string(), v.metadata({ examples: ['png'] })),
      }),
    ),
    ModificationDate: v.pipe(v.string(), v.metadata({ examples: ['20190325125042'] })),
    Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Entreprise'] })),
    Type: v.pipe(
      v.picklist(['private', 'enterprise', 'company', 'association']),
      v.metadata({ examples: ['company'] }),
    ),
  }),
)

export type SpaceSchema = v.InferOutput<typeof SpaceSchema>

export const SpacesInvoicingSchema = v.intersect([
  DocumentSchema,
  v.partial(v.object({ InvoiceNumber: v.pipe(v.string(), v.metadata({ examples: ['A123'] })) })),
])

export type SpacesInvoicingSchema = v.InferOutput<typeof SpacesInvoicingSchema>

export const TaxContractSchema = v.intersect([
  FolderSchema,
  v.partial(
    v.object({
      Comment: v.pipe(v.string(), v.metadata({ examples: ['ogm of the company'] })),
      Designation: v.pipe(v.string(), v.metadata({ examples: ['année 2019'] })),
      End: v.pipe(v.string(), v.metadata({ examples: ['20181231'] })),
      Start: v.pipe(v.string(), v.metadata({ examples: ['20171231'] })),
    }),
  ),
])

export type TaxContractSchema = v.InferOutput<typeof TaxContractSchema>

export const TriggerSchema = v.partial(
  v.object({ Date: v.string(), Event: v.picklist(['person', 'collect', 'document']) }),
)

export type TriggerSchema = v.InferOutput<typeof TriggerSchema>

export const VATDeclarationSchema = v.intersect([
  DocumentSchema,
  v.partial(
    v.object({
      Begin: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
      CollectedVAT: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [1548.63] }),
      ),
      CreditVAT: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [400.5] }),
      ),
      DeductibleVAT: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [20.5] }),
      ),
      End: v.pipe(v.string(), v.metadata({ examples: ['20160831'] })),
      ExemptTurnover: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [132.63] }),
      ),
      Number: v.pipe(v.string(), v.metadata({ examples: ['153126'] })),
      PayableVAT: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [2000.5] }),
      ),
      TaxableTurnover: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [1352.63] }),
      ),
    }),
  ),
])

export type VATDeclarationSchema = v.InferOutput<typeof VATDeclarationSchema>
