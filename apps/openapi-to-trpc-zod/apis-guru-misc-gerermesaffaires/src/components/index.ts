import * as z from 'zod'

export const AccessSchema = z.object({
  Id: z
    .string()
    .meta({ examples: ['T45IHFA'] })
    .exactOptional(),
  Right: z
    .enum(['write', 'read', 'none'])
    .meta({ examples: ['write'] })
    .exactOptional(),
})

export type AccessSchema = z.infer<typeof AccessSchema>

export const DocumentSchema = z.object({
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
    .meta({ examples: ['pdf'] })
    .exactOptional(),
  FolderDate: z
    .string()
    .meta({ examples: ['20161203020506'] })
    .exactOptional(),
  Id: z
    .string()
    .meta({ examples: ['P45IHFA'] })
    .exactOptional(),
  Title: z
    .string()
    .meta({ examples: ['Facture décembre'] })
    .exactOptional(),
})

export type DocumentSchema = z.infer<typeof DocumentSchema>

export const AccountingSchema = z.intersection(
  DocumentSchema,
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
  }),
)

export type AccountingSchema = z.infer<typeof AccountingSchema>

export const FolderSchema = z.object({
  About: z
    .string()
    .meta({ examples: ['<b> Mon premier dossier </b>'] })
    .exactOptional(),
  ArchivalDate: z
    .string()
    .meta({ examples: ['20160203'] })
    .exactOptional(),
  Class: z
    .string()
    .meta({ examples: ['social'] })
    .exactOptional(),
  Home: z
    .boolean()
    .meta({ examples: ['yes'] })
    .exactOptional(),
  Id: z
    .string()
    .meta({ examples: ['T45IHFA'] })
    .exactOptional(),
  Keywords: z
    .array(z.string())
    .meta({ examples: [['paris', 'comptabilité']] })
    .exactOptional(),
  Level: z
    .enum(['confidential', 'regular', 'public'])
    .meta({ examples: ['confidential'] })
    .exactOptional(),
  ModificationDate: z
    .string()
    .meta({ examples: ['20190325125042'] })
    .exactOptional(),
  Name: z
    .string()
    .meta({ examples: ['Dupond'] })
    .exactOptional(),
  Parent: z
    .string()
    .meta({ examples: ['TIOPHNA'] })
    .exactOptional(),
})

export type FolderSchema = z.infer<typeof FolderSchema>

export const AccountingYearSchema = z.intersection(
  FolderSchema,
  z.object({
    Comment: z
      .string()
      .meta({ examples: ['ogm of the company'] })
      .exactOptional(),
    End: z
      .string()
      .meta({ examples: ['20181231'] })
      .exactOptional(),
    NetIncome: z
      .number()
      .meta({ examples: [52634.36] })
      .exactOptional(),
    NetPosition: z
      .number()
      .meta({ examples: [14580.36] })
      .exactOptional(),
    Start: z
      .string()
      .meta({ examples: ['20171231'] })
      .exactOptional(),
    Tax: z
      .number()
      .meta({ examples: [45698.36] })
      .exactOptional(),
    TaxableIncome: z
      .number()
      .meta({ examples: [869523.36] })
      .exactOptional(),
    Turnover: z
      .number()
      .meta({ examples: [1025.36] })
      .exactOptional(),
  }),
)

export type AccountingYearSchema = z.infer<typeof AccountingYearSchema>

export const ContractSchema = z.intersection(
  FolderSchema,
  z.object({
    Comment: z
      .string()
      .meta({ examples: ['pieces company'] })
      .exactOptional(),
    End: z
      .string()
      .meta({ examples: ['20190101'] })
      .exactOptional(),
    Start: z
      .string()
      .meta({ examples: ['20180630'] })
      .exactOptional(),
  }),
)

export type ContractSchema = z.infer<typeof ContractSchema>

export const BankSchema = z.intersection(
  ContractSchema,
  z.object({
    ContractReference: z
      .string()
      .meta({ examples: ['13587449420F'] })
      .exactOptional(),
    Designation: z
      .string()
      .meta({ examples: ['banque prêt entreprise'] })
      .exactOptional(),
  }),
)

export type BankSchema = z.infer<typeof BankSchema>

export const BankStatementSchema = z.intersection(
  DocumentSchema,
  z.object({
    AccountedOn: z
      .string()
      .meta({ examples: [20201231] })
      .exactOptional(),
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

export type BankStatementSchema = z.infer<typeof BankStatementSchema>

export const BusinessGroupSchema = z.object({
  Id: z
    .string()
    .meta({ examples: ['P45IHFA'] })
    .exactOptional(),
  ModificationDate: z
    .string()
    .meta({ examples: ['20190325125042'] })
    .exactOptional(),
  Name: z
    .string()
    .meta({ examples: ['Client Durand'] })
    .exactOptional(),
})

export type BusinessGroupSchema = z.infer<typeof BusinessGroupSchema>

export const CallForDocumentSchema = z.object({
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
})

export type CallForDocumentSchema = z.infer<typeof CallForDocumentSchema>

export const CollectiveDecisionSchema = z.intersection(
  FolderSchema,
  z.object({
    Comment: z
      .string()
      .meta({ examples: ['ogm of the company'] })
      .exactOptional(),
    Date: z
      .string()
      .meta({ examples: ['20180202'] })
      .exactOptional(),
    DividendDistributions: z
      .number()
      .meta({ examples: [1025.36] })
      .exactOptional(),
    DividendDistributionsDate: z
      .string()
      .meta({ examples: ['20180203'] })
      .exactOptional(),
    Event: z
      .enum([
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
      ])
      .meta({ examples: ['EGM'] })
      .exactOptional(),
  }),
)

export type CollectiveDecisionSchema = z.infer<typeof CollectiveDecisionSchema>

export const LegalEntitySchema = z.object({
  ArchivalDate: z
    .string()
    .meta({ examples: ['20160203'] })
    .exactOptional(),
  Comment: z
    .string()
    .meta({ examples: ['my brother'] })
    .exactOptional(),
  Id: z
    .string()
    .meta({ examples: ['T45IHFA'] })
    .exactOptional(),
  ModificationDate: z
    .string()
    .meta({ examples: ['20190325125042'] })
    .exactOptional(),
  Name: z
    .string()
    .meta({ examples: ['Dupond'] })
    .exactOptional(),
})

export type LegalEntitySchema = z.infer<typeof LegalEntitySchema>

export const CompanyEntitySchema = z.intersection(
  LegalEntitySchema,
  z.object({
    ApeCode: z
      .string()
      .meta({ examples: ['420F'] })
      .exactOptional(),
    LegalName: z
      .string()
      .meta({ examples: ['Mon entreprise Dupond'] })
      .exactOptional(),
    LegalStatut: z
      .string()
      .meta({ examples: ['SAS'] })
      .exactOptional(),
    RegistrationNumber: z
      .string()
      .meta({ examples: ['236542158'] })
      .exactOptional(),
    Type: z
      .string()
      .meta({ examples: ['EPT'] })
      .exactOptional(),
    VatNumber: z
      .string()
      .meta({ examples: ['46546847864'] })
      .exactOptional(),
  }),
)

export type CompanyEntitySchema = z.infer<typeof CompanyEntitySchema>

export const ContractualRelationshipSchema = z.intersection(
  ContractSchema,
  z.object({
    ContractReference: z
      .string()
      .meta({ examples: ['13587449420F'] })
      .exactOptional(),
    Designation: z
      .string()
      .meta({ examples: ['autre contrat'] })
      .exactOptional(),
  }),
)

export type ContractualRelationshipSchema = z.infer<typeof ContractualRelationshipSchema>

export const ContractualDocumentSchema = z.intersection(
  DocumentSchema,
  z.object({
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

export type ContractualDocumentSchema = z.infer<typeof ContractualDocumentSchema>

export const CorporateTaxDeclarationSchema = z.intersection(
  DocumentSchema,
  z.object({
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

export type CorporateTaxDeclarationSchema = z.infer<typeof CorporateTaxDeclarationSchema>

export const CustomerSchema = z.intersection(
  ContractSchema,
  z.object({
    CustomerNumber: z
      .string()
      .meta({ examples: ['13587449420F'] })
      .exactOptional(),
    Designation: z
      .string()
      .meta({ examples: ['client pièces détachées'] })
      .exactOptional(),
  }),
)

export type CustomerSchema = z.infer<typeof CustomerSchema>

export const EmployeeSchema = z.intersection(
  ContractSchema,
  z.object({
    ContractType: z
      .string()
      .meta({ examples: ['01'] })
      .exactOptional(),
    EmployeeNumber: z
      .string()
      .meta({ examples: ['13587FAZCD420F'] })
      .exactOptional(),
    Function: z
      .string()
      .meta({ examples: ['commercial'] })
      .exactOptional(),
    PostalMail: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    SSNumber: z
      .string()
      .meta({ examples: ['1542012365985215'] })
      .exactOptional(),
  }),
)

export type EmployeeSchema = z.infer<typeof EmployeeSchema>

export const EmployerSchema = z.intersection(
  ContractSchema,
  z.object({
    EmployeeNumber: z
      .string()
      .meta({ examples: ['13587FAZCD420F'] })
      .exactOptional(),
    Function: z
      .string()
      .meta({ examples: ['commercial'] })
      .exactOptional(),
    SSNumber: z
      .string()
      .meta({ examples: ['1542012365985215'] })
      .exactOptional(),
  }),
)

export type EmployerSchema = z.infer<typeof EmployerSchema>

export const ExchangeSchema = FolderSchema

export type ExchangeSchema = z.infer<typeof ExchangeSchema>

export const ExpenseProofSchema = z.intersection(
  DocumentSchema,
  z.object({
    Account: z
      .enum(['CAB', 'IKM', 'PRK', 'TXI', 'VOY', 'PTT', 'FHR', 'DIV', 'RES'])
      .meta({ examples: ['CAB'] })
      .exactOptional(),
    ArchivalDate: z
      .string()
      .meta({ examples: [20211231] })
      .exactOptional(),
    ExpenseDate: z
      .string()
      .meta({ examples: ['20200202'] })
      .exactOptional(),
    InclVAT: z
      .number()
      .meta({ examples: [1000] })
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

export type ExpenseProofSchema = z.infer<typeof ExpenseProofSchema>

export const ExpenseReportSchema = z.intersection(
  DocumentSchema,
  z.object({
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

export type ExpenseReportSchema = z.infer<typeof ExpenseReportSchema>

export const FollowUpSchema = z.intersection(
  FolderSchema,
  z.object({
    ClientManagement: z.enum(['manager', 'adn', 'null']).exactOptional(),
    Invitation: z
      .object({
        Comment: z
          .string()
          .meta({ examples: ['salarié invité'] })
          .exactOptional(),
        PlayerEnd: z
          .string()
          .meta({ examples: ['20190203'] })
          .exactOptional(),
        Status: z
          .union([
            z.literal(null),
            z.literal('on'),
            z.literal('refused'),
            z.literal('accepted'),
            z.literal('finished'),
            z.literal('expired'),
            z.literal('waiting for validation'),
          ])
          .meta({ examples: ['accepted'] })
          .exactOptional(),
      })
      .exactOptional(),
    Player: z
      .enum(['guest', 'manager', 'collaborator', 'owner', 'assistant'])
      .meta({ examples: ['manager'] })
      .exactOptional(),
  }),
)

export type FollowUpSchema = z.infer<typeof FollowUpSchema>

export const GroupSchema = z.object({
  EndDate: z
    .string()
    .meta({ examples: ['20160203'] })
    .exactOptional(),
  Id: z
    .string()
    .meta({ examples: ['T45IHFA'] })
    .exactOptional(),
  Name: z
    .string()
    .meta({ examples: ['RH'] })
    .exactOptional(),
})

export type GroupSchema = z.infer<typeof GroupSchema>

export const GuestInSpaceSchema = z.object({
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
})

export type GuestInSpaceSchema = z.infer<typeof GuestInSpaceSchema>

export const InsuranceSchema = z.intersection(
  ContractSchema,
  z.object({
    CustomerNumber: z
      .string()
      .meta({ examples: ['13587449420F'] })
      .exactOptional(),
    Designation: z
      .string()
      .meta({ examples: ['assurance civile'] })
      .exactOptional(),
    PolicyNumber: z
      .string()
      .meta({ examples: ['13587449420F'] })
      .exactOptional(),
  }),
)

export type InsuranceSchema = z.infer<typeof InsuranceSchema>

export const InvitationSchema = z.object({
  ClientManagement: z.enum(['no', 'manager', 'adn']).exactOptional(),
  CodeMethod: z
    .xor([
      z.object({
        Code: z
          .string()
          .meta({ examples: ['1234'] })
          .exactOptional(),
        Type: z.literal('manual').exactOptional(),
      }),
      z.object({ Month: z.string().exactOptional(), Type: z.literal('payslip').exactOptional() }),
      z.object({ Type: z.literal('SMS').exactOptional() }),
    ])
    .exactOptional(),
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
        Name: z
          .string()
          .meta({ examples: ['Social'] })
          .exactOptional(),
        Right: z
          .enum(['read', 'write'])
          .meta({ examples: ['read'] })
          .exactOptional(),
      }),
    )
    .exactOptional(),
  GroupIds: z.array(z.string().meta({ examples: [['PJFIA84', 'PHAJHFJHA']] })).exactOptional(),
  Groups: z
    .array(
      z.object({
        EndDate: z
          .string()
          .meta({ examples: ['20230202'] })
          .exactOptional(),
        Id: z
          .string()
          .meta({ examples: ['PK8481482'] })
          .exactOptional(),
        Name: z
          .string()
          .meta({ examples: ['Mon Groupe'] })
          .exactOptional(),
      }),
    )
    .exactOptional(),
  IsAdmin: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
  LinkMethod: z
    .object({
      Type: z
        .enum(['Postal', 'Email'])
        .meta({ examples: ['Postal'] })
        .exactOptional(),
    })
    .exactOptional(),
  Player: z
    .enum(['guest', 'owner', 'manager', 'assistant', 'collaborator'])
    .meta({ examples: ['guest'] })
    .exactOptional(),
  PlayerEnd: z
    .string()
    .meta({ examples: ['20190601'] })
    .exactOptional(),
  Status: z
    .enum([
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
    ])
    .meta({ examples: ['accepted'] })
    .exactOptional(),
})

export type InvitationSchema = z.infer<typeof InvitationSchema>

export const InvitationPersonSchema = z.object({
  PersonId: z
    .string()
    .meta({ examples: ['PAIHIHFA79TFA'] })
    .exactOptional(),
})

export type InvitationPersonSchema = z.infer<typeof InvitationPersonSchema>

export const InvoiceSchema = z.intersection(
  DocumentSchema,
  z.object({
    AccountedOn: z
      .string()
      .meta({ examples: [20201231] })
      .exactOptional(),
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

export type InvoiceSchema = z.infer<typeof InvoiceSchema>

export const LegalSchema = z.object({
  IdentificationNumber: z
    .string()
    .meta({ examples: ['548'] })
    .exactOptional(),
  RegistrationDate: z
    .string()
    .meta({ examples: ['20190325'] })
    .exactOptional(),
  RegistrationNumber: z
    .string()
    .meta({ examples: ['123456'] })
    .exactOptional(),
  VATNumber: z
    .string()
    .meta({ examples: ['123'] })
    .exactOptional(),
})

export type LegalSchema = z.infer<typeof LegalSchema>

export const LoanSchema = z.intersection(
  ContractSchema,
  z.object({
    Amount: z
      .float32()
      .meta({ examples: [1000] })
      .exactOptional(),
    Category: z
      .enum([
        'debt spreading',
        'bank loan',
        'current account',
        'overdraft agreement',
        'leasing',
        'obligation',
      ])
      .meta({ examples: ['debt spreading'] })
      .exactOptional(),
    Designation: z
      .string()
      .meta({ examples: ['emprunt entreprise'] })
      .exactOptional(),
    DueAmount: z
      .float32()
      .meta({ examples: [1000.6] })
      .exactOptional(),
    MonthsNumber: z
      .number()
      .meta({ examples: [12] })
      .exactOptional(),
    Rate: z
      .float32()
      .meta({ examples: [2.5] })
      .exactOptional(),
    TotalCost: z
      .float32()
      .meta({ examples: [10200] })
      .exactOptional(),
  }),
)

export type LoanSchema = z.infer<typeof LoanSchema>

export const MessageSchema = z.object({
  Author: z
    .string()
    .meta({ examples: ['PKPOFJA7655TFA'] })
    .exactOptional(),
  Id: z
    .string()
    .meta({ examples: ['T45IHFA'] })
    .exactOptional(),
  Level: z
    .enum(['confidential', 'regular'])
    .meta({ examples: ['confidential'] })
    .exactOptional(),
  MessageDate: z
    .string()
    .meta({ examples: ['20160203'] })
    .exactOptional(),
  ModificationAuthor: z
    .string()
    .meta({ examples: ['P8Y80FAVUV24'] })
    .exactOptional(),
  ModificationDate: z
    .string()
    .meta({ examples: ['20190325125042'] })
    .exactOptional(),
  Text: z
    .string()
    .meta({ examples: ['<p> hello world </p>'] })
    .exactOptional(),
})

export type MessageSchema = z.infer<typeof MessageSchema>

export const ModifyCollectSchema = z.object({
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
})

export type ModifyCollectSchema = z.infer<typeof ModifyCollectSchema>

export const ModifyInvitationSchema = z.object({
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
})

export type ModifyInvitationSchema = z.infer<typeof ModifyInvitationSchema>

export const OtherTaxSchema = z.intersection(
  DocumentSchema,
  z.object({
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

export type OtherTaxSchema = z.infer<typeof OtherTaxSchema>

export const PasswordSchema = z.object({
  Comment: z
    .string()
    .meta({ examples: ['mon compte google'] })
    .exactOptional(),
  Designation: z
    .string()
    .meta({ examples: ['compte google'] })
    .exactOptional(),
  Ident: z
    .string()
    .meta({ examples: ['test'] })
    .exactOptional(),
  Link: z
    .string()
    .meta({ examples: ['https://www.google.fr'] })
    .exactOptional(),
  Password: z
    .string()
    .meta({ examples: ['azerty'] })
    .exactOptional(),
})

export type PasswordSchema = z.infer<typeof PasswordSchema>

export const PaySlipSchema = z.intersection(
  DocumentSchema,
  z.object({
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

export type PaySlipSchema = z.infer<typeof PaySlipSchema>

export const PayrollSchema = z.intersection(
  DocumentSchema,
  z.object({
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

export type PayrollSchema = z.infer<typeof PayrollSchema>

export const PersonSchema = z.intersection(
  LegalEntitySchema,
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
    Birth: z
      .object({
        Date: z
          .int()
          .meta({ examples: [19671231] })
          .exactOptional(),
        Place: z
          .string()
          .meta({ examples: ['Lille'] })
          .exactOptional(),
      })
      .exactOptional(),
    Email: z
      .string()
      .meta({ examples: ['bertrand@monmail.com'] })
      .exactOptional(),
    FirstName: z
      .string()
      .meta({ examples: ['Bertrand'] })
      .exactOptional(),
    Function: z
      .array(z.string())
      .meta({ examples: [['employee', 'provider']] })
      .exactOptional(),
    MemberId: z
      .string()
      .meta({ examples: ['P1A6FD090A'] })
      .exactOptional(),
    Mobile: z
      .string()
      .meta({ examples: ['+33606060606'] })
      .exactOptional(),
    Sex: z
      .enum(['male', 'female'])
      .meta({ examples: ['male'] })
      .exactOptional(),
    Validated: z
      .enum(['true', 'false'])
      .meta({ examples: ['true'] })
      .exactOptional(),
  }),
)

export type PersonSchema = z.infer<typeof PersonSchema>

export const PortfolioSchema = z.intersection(
  FolderSchema,
  z.object({
    Designation: z
      .string()
      .meta({ examples: ['My Portfolio'] })
      .exactOptional(),
  }),
)

export type PortfolioSchema = z.infer<typeof PortfolioSchema>

export const ProfessionalPropertiesSchema = z.intersection(
  FolderSchema,
  z.object({
    Comment: z
      .string()
      .meta({ examples: ['Peugeot Lyon'] })
      .exactOptional(),
    DateIn: z
      .string()
      .meta({ examples: ['20201802'] })
      .exactOptional(),
    DateOut: z
      .string()
      .meta({ examples: ['20201802'] })
      .exactOptional(),
    Designation: z
      .string()
      .meta({ examples: ['peugeot siège'] })
      .exactOptional(),
    Value: z
      .number()
      .meta({ examples: [1500.23] })
      .exactOptional(),
  }),
)

export type ProfessionalPropertiesSchema = z.infer<typeof ProfessionalPropertiesSchema>

export const ProfessionalVehicleSchema = z.intersection(
  ProfessionalPropertiesSchema,
  z.object({
    Brand: z
      .string()
      .meta({ examples: ['Renault'] })
      .exactOptional(),
    CompanyTax: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    Model: z
      .string()
      .meta({ examples: ['Clio'] })
      .exactOptional(),
    RegistrationDate: z
      .string()
      .meta({ examples: ['20181231'] })
      .exactOptional(),
    RegistrationNumber: z
      .string()
      .meta({ examples: ['AA001AA'] })
      .exactOptional(),
    Type: z
      .string()
      .meta({ examples: ['car'] })
      .exactOptional(),
  }),
)

export type ProfessionalVehicleSchema = z.infer<typeof ProfessionalVehicleSchema>

export const ProviderSchema = z.intersection(
  ContractSchema,
  z.object({
    About: z
      .string()
      .meta({ examples: ['<b> Mon premier fournisseur </b>'] })
      .exactOptional(),
    Designation: z
      .string()
      .meta({ examples: ['fournisseur pièces détachées'] })
      .exactOptional(),
    ProviderNumber: z
      .string()
      .meta({ examples: ['13587449420F'] })
      .exactOptional(),
  }),
)

export type ProviderSchema = z.infer<typeof ProviderSchema>

export const SectionSchema = z.object({
  Keywords: z.array(z.string().meta({ examples: [['paris', 'comptabilité']] })).exactOptional(),
  Name: z
    .string()
    .meta({ examples: ['Journal'] })
    .exactOptional(),
  State: z
    .enum(['folded', 'unfolded', 'hidden'])
    .meta({ examples: ['folded'] })
    .exactOptional(),
  Type: z
    .enum([
      'about',
      'notes',
      'documents',
      'tasks',
      'codes',
      'subfolders',
      'contacts',
      'any other specific type',
    ])
    .meta({ examples: ['notes'] })
    .exactOptional(),
})

export type SectionSchema = z.infer<typeof SectionSchema>

export const SessionSchema = z.object({
  MemberId: z
    .string()
    .meta({ examples: ['PIFIAJHNFA972BUBF'] })
    .exactOptional(),
  Scope: z
    .string()
    .meta({ examples: ['collaborator'] })
    .exactOptional(),
})

export type SessionSchema = z.infer<typeof SessionSchema>

export const SocialContractSchema = z.intersection(
  DocumentSchema,
  z.object({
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

export type SocialContractSchema = z.infer<typeof SocialContractSchema>

export const SocialDeclarationSchema = z.intersection(
  DocumentSchema,
  z.object({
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

export type SocialDeclarationSchema = z.infer<typeof SocialDeclarationSchema>

export const SocialRegimeSchema = z.intersection(
  ContractSchema,
  z.object({
    About: z
      .string()
      .meta({ examples: ['<b> Mon premier fournisseur </b>'] })
      .exactOptional(),
    Designation: z
      .string()
      .meta({ examples: ['fournisseur pièces détachées'] })
      .exactOptional(),
    Periodicity: z
      .enum(['monthly', 'quarterly', 'half-yearly', 'annual', 'null'])
      .meta({ examples: ['monthly'] })
      .exactOptional(),
    Type: z
      .enum(['mandatory', 'optional', 'null'])
      .meta({ examples: ['mandatory'] })
      .exactOptional(),
  }),
)

export type SocialRegimeSchema = z.infer<typeof SocialRegimeSchema>

export const SpaceSchema = z.object({
  Id: z
    .string()
    .meta({ examples: ['P12345'] })
    .exactOptional(),
  Logo: z
    .object({
      Content64Encoded: z
        .string()
        .meta({ examples: ['PHNUOAFAFOPFAF'] })
        .exactOptional(),
      Extension: z
        .string()
        .meta({ examples: ['png'] })
        .exactOptional(),
    })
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
})

export type SpaceSchema = z.infer<typeof SpaceSchema>

export const SpacesInvoicingSchema = z.intersection(
  DocumentSchema,
  z.object({
    InvoiceNumber: z
      .string()
      .meta({ examples: ['A123'] })
      .exactOptional(),
  }),
)

export type SpacesInvoicingSchema = z.infer<typeof SpacesInvoicingSchema>

export const TaxContractSchema = z.intersection(
  FolderSchema,
  z.object({
    Comment: z
      .string()
      .meta({ examples: ['ogm of the company'] })
      .exactOptional(),
    Designation: z
      .string()
      .meta({ examples: ['année 2019'] })
      .exactOptional(),
    End: z
      .string()
      .meta({ examples: ['20181231'] })
      .exactOptional(),
    Start: z
      .string()
      .meta({ examples: ['20171231'] })
      .exactOptional(),
  }),
)

export type TaxContractSchema = z.infer<typeof TaxContractSchema>

export const TriggerSchema = z.object({
  Date: z.string().exactOptional(),
  Event: z.enum(['person', 'collect', 'document']).exactOptional(),
})

export type TriggerSchema = z.infer<typeof TriggerSchema>

export const VATDeclarationSchema = z.intersection(
  DocumentSchema,
  z.object({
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

export type VATDeclarationSchema = z.infer<typeof VATDeclarationSchema>
