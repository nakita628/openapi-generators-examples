import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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

const t = initTRPC.create()

export const spacesRouter = t.router({
  getSpaces: t.procedure
    .input(
      v.partial(
        v.object({
          Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Entreprise'] })),
          Type: v.pipe(
            v.picklist(['private', 'enterprise', 'company', 'association']),
            v.metadata({ examples: ['private'] }),
          ),
          RegistrationNumber: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
        }),
      ),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpaces: t.procedure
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
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P1234'] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesAll: t.procedure
    .input(
      v.partial(
        v.object({
          Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Entreprise'] })),
          Type: v.pipe(
            v.picklist(['private', 'enterprise', 'company', 'association']),
            v.metadata({ examples: ['private'] }),
          ),
        }),
      ),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesId: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        body: v.partial(
          v.object({
            Logo: v.partial(
              v.object({
                Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['NIFHAZFA07GA='] })),
                Name: v.pipe(v.string(), v.metadata({ examples: ['toto.png'] })),
              }),
            ),
            Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Entreprise'] })),
            TemplateSpaceId: v.pipe(v.string(), v.metadata({ examples: ['PHAOH8486'] })),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdAccountingYear: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdAccountingYear: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P198746'] })),
        body: v.partial(
          v.object({
            About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['ogm of the company'] })),
            End: v.pipe(v.string(), v.metadata({ examples: ['20181231'] })),
            Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
            Keywords: v.pipe(
              v.array(v.string()),
              v.metadata({ examples: [['paris', 'comptabilité']] }),
            ),
            Level: v.pipe(
              v.picklist(['confidential', 'regular', 'public']),
              v.metadata({ examples: ['confidential'] }),
            ),
            NetIncome: v.pipe(v.number(), v.metadata({ examples: [52634.36] })),
            NetPosition: v.pipe(v.number(), v.metadata({ examples: [14580.36] })),
            Start: v.pipe(v.string(), v.metadata({ examples: ['20180101'] })),
            Tax: v.pipe(v.number(), v.metadata({ examples: [45698.36] })),
            TaxableIncome: v.pipe(v.number(), v.metadata({ examples: [869523.36] })),
            Turnover: v.pipe(v.number(), v.metadata({ examples: [1025.36] })),
          }),
        ),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdCollectiveDecision: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdCollectiveDecision: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P198746'] })),
        body: v.partial(
          v.object({
            About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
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
              v.description(
                "for space type 'company' enums allowed are  'EGM','CGM','OGM','ConstituentAssembly','SolePartner','OtherEvent','Office','ExecutiveCommittee','Consulting','Board','PartnersMeeting' and for space type 'association' enums allowed are 'EGM','CGM','OGM','Other','Office','ExecutiveCommittee'",
              ),
              v.metadata({ examples: ['EGM'] }),
            ),
            Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
            Keywords: v.pipe(
              v.array(v.string()),
              v.metadata({ examples: [['paris', 'comptabilité']] }),
            ),
            Level: v.pipe(
              v.picklist(['confidential', 'regular', 'public']),
              v.metadata({ examples: ['confidential'] }),
            ),
          }),
        ),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdCompanyEntities: t.procedure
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
    .output(v.array(CompanyEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdCompanyEntities: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T198746'] })),
        body: v.partial(
          v.object({
            ApeCode: v.pipe(v.string(), v.metadata({ examples: ['420F'] })),
            ArchivalDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['my brother'] })),
            LegalName: v.pipe(v.string(), v.metadata({ examples: ['Mon entreprise Dupond'] })),
            LegalStatut: v.pipe(v.string(), v.metadata({ examples: ['SAS'] })),
            Name: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
            RegistrationNumber: v.pipe(v.string(), v.metadata({ examples: ['236542158'] })),
            Type: v.pipe(v.string(), v.metadata({ examples: ['EPT'] })),
            VatNumber: v.pipe(v.string(), v.metadata({ examples: ['46546847864'] })),
          }),
        ),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdCompanyEntitiesAll: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
        Name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Source de France'] }))),
        RegistrationNumber: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['12356213854'] })),
        ),
      }),
    )
    .output(v.array(CompanyEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdCompanyEntitiesCompanyId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
        companyId: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
      }),
    )
    .output(CompanyEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesIdCompanyEntitiesCompanyId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P187867864'] })),
        companyId: v.pipe(v.string(), v.metadata({ examples: ['P1863763784'] })),
        body: v.partial(
          v.object({
            ApeCode: v.pipe(v.string(), v.metadata({ examples: ['420F'] })),
            ArchivalDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['my brother'] })),
            LegalName: v.pipe(v.string(), v.metadata({ examples: ['Mon entreprise Dupond'] })),
            LegalStatut: v.pipe(v.string(), v.metadata({ examples: ['SAS'] })),
            Name: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
            RegistrationNumber: v.pipe(v.string(), v.metadata({ examples: ['236542158'] })),
            Type: v.pipe(v.string(), v.metadata({ examples: ['EPT'] })),
            VatNumber: v.pipe(v.string(), v.metadata({ examples: ['46546847864'] })),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdCompanyEntitiesPersonIdDetails: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdCompanyEntitiesPersonIdDetails: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        body: v.partial(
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesIdCompanyEntitiesPersonIdDetailsDesignation: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        designation: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdDocumentsDownload: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P198746'] })),
        body: v.partial(
          v.object({
            DocumentId: v.array(v.pipe(v.string(), v.metadata({ examples: ['POFA872498'] }))),
          }),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({ ZipFile: v.pipe(v.string(), v.metadata({ examples: ['KPFKPKAAFKFJ'] })) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdFoldersFolderIdPersonsMemberId: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesIdFoldersFolderIdPersonsMemberId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        memberId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        body: v.partial(
          v.object({
            Groups: v.pipe(
              v.union([
                v.literal('tax'),
                v.literal('wealth management'),
                v.literal('social'),
                v.literal('social manager'),
                v.literal('purchases'),
                v.literal('sales'),
                v.literal('legal'),
                v.literal('accounting'),
              ]),
              v.metadata({ examples: [['social', 'legal']] }),
            ),
            IsAdmin: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
            Role: v.pipe(
              v.picklist(['collaborator', 'assistant', 'empty']),
              v.metadata({ examples: ['collaborator'] }),
            ),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesIdFoldersFolderIdPersonsMemberIdActiveaccess: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        memberId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesIdFoldersFolderIdPersonsMemberIdUnactiveaccess: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        memberId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdFoldersFolderIdPersonsPersonIdGuestInSpace: t.procedure
    .input(
      v.object({
        folderId: v.pipe(v.string(), v.metadata({ examples: ['T198NFNIAJFAA46'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['P198NFNIAJFAA46'] })),
        id: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        PersonId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['PAIHIHFA79TFA'] }))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdGroups: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
        Name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['RH'] }))),
      }),
    )
    .output(v.array(GroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdGroups: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T198746'] })),
        body: v.partial(
          v.object({
            EndDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
            Name: v.pipe(v.string(), v.metadata({ examples: ['RH'] })),
          }),
        ),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdGroupsAll: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
        Name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['RH'] }))),
      }),
    )
    .output(v.array(GroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdGroupsGroupId: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesIdGroupsGroupId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P187867864'] })),
        groupId: v.pipe(v.string(), v.metadata({ examples: ['P1863763784'] })),
        body: v.partial(
          v.object({
            EndDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
            Name: v.pipe(v.string(), v.metadata({ examples: ['RH'] })),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesIdGroupsGroupIdFoldersFolderId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P187867864'] })),
        groupId: v.pipe(v.string(), v.metadata({ examples: ['P1863763784'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['P1863763784'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesIdGroupsGroupIdFoldersFolderId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P187867864'] })),
        groupId: v.pipe(v.string(), v.metadata({ examples: ['P1863763784'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['P1863763784'] })),
        body: v.partial(
          v.object({
            Right: v.pipe(v.picklist(['read', 'write']), v.metadata({ examples: ['read'] })),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesIdGroupsGroupIdPersonsMemberId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P187867864'] })),
        groupId: v.pipe(v.string(), v.metadata({ examples: ['P1863763784'] })),
        memberId: v.pipe(v.string(), v.metadata({ examples: ['P1863763784'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesIdGroupsGroupIdPersonsMemberId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P187867864'] })),
        groupId: v.pipe(v.string(), v.metadata({ examples: ['P1863763784'] })),
        memberId: v.pipe(v.string(), v.metadata({ examples: ['P1863763784'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdLegal: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })) }))
    .output(LegalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesIdLegal: t.procedure
    .input(
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })), body: LegalSchema }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdLogo: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })) }))
    .output(SpaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdPersons: t.procedure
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
    .output(v.array(PersonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdPersons: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P198746'] })),
        body: v.partial(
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
            ArchivalDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
            Birth: v.partial(
              v.object({
                Date: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [19671231] })),
                Place: v.pipe(v.string(), v.metadata({ examples: ['Lille'] })),
              }),
            ),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['my brother'] })),
            Email: v.pipe(v.string(), v.metadata({ examples: ['bertrand@monmail.com'] })),
            FirstName: v.pipe(v.string(), v.metadata({ examples: ['Bertrand'] })),
            Mobile: v.pipe(v.string(), v.metadata({ examples: ['+33606060606'] })),
            Name: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
            Sex: v.pipe(v.picklist(['male', 'female']), v.metadata({ examples: ['male'] })),
          }),
        ),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdPersonsAll: t.procedure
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
    .output(v.array(PersonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesIdPersonsMemberIdPlayer: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdPersonsPersonId: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesIdPersonsPersonId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesIdPersonsPersonId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        body: v.partial(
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
            ArchivalDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
            Birth: v.partial(
              v.object({
                Date: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [19671231] })),
                Place: v.pipe(v.string(), v.metadata({ examples: ['Lille'] })),
              }),
            ),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['my brother'] })),
            Email: v.pipe(v.string(), v.metadata({ examples: ['bertrand@monmail.com'] })),
            FirstName: v.pipe(v.string(), v.metadata({ examples: ['Bertrand'] })),
            Mobile: v.pipe(v.string(), v.metadata({ examples: ['+33606060606'] })),
            Name: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
            Sex: v.pipe(v.picklist(['male', 'female']), v.metadata({ examples: ['male'] })),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdPersonsPersonIdDetails: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdPersonsPersonIdDetails: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        body: v.partial(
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesIdPersonsPersonIdDetailsDesignation: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        designation: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdPersonsPersonIdFolders: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        Range: v.optional(v.pipe(v.string(), v.metadata({ examples: ['10-19'] }))),
      }),
    )
    .output(v.array(FolderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdPersonsPersonIdGroups: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
      }),
    )
    .output(v.array(GroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdPersonsPersonIdPortfolios: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdPersonsPersonIdPortfolios: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P198746'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        body: v.partial(
          v.object({
            About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
            ArchivalDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
            Designation: v.pipe(v.string(), v.metadata({ examples: ['My Portfolio'] })),
            Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
            Keywords: v.pipe(
              v.array(v.string()),
              v.metadata({ examples: [['paris', 'comptabilité']] }),
            ),
            Level: v.pipe(
              v.picklist(['confidential', 'regular', 'public']),
              v.metadata({ examples: ['confidential'] }),
            ),
            Name: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
          }),
        ),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P1234'] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesIdPortfoliosPortfolioIdPersonsMemberId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        memberId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        portfolioId: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        body: v.partial(
          v.object({
            Apply: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
            Groups: v.pipe(
              v.union([
                v.literal('tax'),
                v.literal('wealth management'),
                v.literal('social'),
                v.literal('social manager'),
                v.literal('purchases'),
                v.literal('sales'),
                v.literal('legal'),
                v.literal('accounting'),
              ]),
              v.metadata({ examples: [['social', 'legal']] }),
            ),
            IsAdmin: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
            Role: v.pipe(
              v.picklist(['collaborator', 'assistant', 'empty']),
              v.metadata({ examples: ['collaborator'] }),
            ),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdProfessionalVehicles: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdProfessionalVehicles: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P198746'] })),
        body: v.partial(
          v.object({
            About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
            Brand: v.pipe(v.string(), v.metadata({ examples: ['Renault'] })),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['Peugeot Lyon'] })),
            CompanyTax: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
            DateIn: v.pipe(v.string(), v.metadata({ examples: ['20201802'] })),
            DateOut: v.pipe(v.string(), v.metadata({ examples: ['20201802'] })),
            Designation: v.pipe(v.string(), v.metadata({ examples: ['peugeot siège'] })),
            Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
            Keywords: v.pipe(v.array(v.string()), v.metadata({ examples: [['paris', 'clio']] })),
            Level: v.pipe(
              v.picklist(['confidential', 'regular', 'public']),
              v.metadata({ examples: ['confidential'] }),
            ),
            Model: v.pipe(v.string(), v.metadata({ examples: ['Clio'] })),
            RegistrationDate: v.pipe(v.string(), v.metadata({ examples: ['20181231'] })),
            RegistrationNumber: v.pipe(v.string(), v.metadata({ examples: ['AA001AA'] })),
            Type: v.pipe(v.string(), v.metadata({ examples: ['car'] })),
            Value: v.pipe(v.number(), v.metadata({ examples: [1500.23] })),
          }),
        ),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdSettingsNf203Logs: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })) }))
    .output(v.partial(v.object({ Enabled: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdSettingsNf203Logs: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P198746'] })),
        Enabled: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdStatus: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdStatus: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        body: v.partial(
          v.object({
            Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['my first code'] })),
            Label: v.pipe(v.string(), v.metadata({ examples: ['code 1'] })),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesIdStatusCode: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        code: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdTaxContracts: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })) }))
    .output(
      v.array(
        v.intersect([
          TaxContractSchema,
          v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P45IHFA'] })) })),
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdTaxContracts: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P198746'] })),
        body: v.partial(
          v.object({
            About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['ogm of the company'] })),
            Designation: v.pipe(v.string(), v.metadata({ examples: ['année 2019'] })),
            End: v.pipe(v.string(), v.metadata({ examples: ['20181231'] })),
            Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
            Keywords: v.pipe(
              v.array(v.string()),
              v.metadata({ examples: [['paris', 'comptabilité']] }),
            ),
            Level: v.pipe(
              v.picklist(['confidential', 'regular', 'public']),
              v.metadata({ examples: ['confidential'] }),
            ),
            Start: v.pipe(v.string(), v.metadata({ examples: ['20180101'] })),
          }),
        ),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdTriggers: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })) }))
    .output(v.array(TriggerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdTriggersName: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P198746'] })),
        name: v.pipe(v.string(), v.metadata({ examples: ['collect'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesIdTriggersName: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P198746'] })),
        name: v.pipe(v.string(), v.metadata({ examples: ['collect'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdCommonFoldersId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdCommonFoldersId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        body: v.partial(
          v.object({
            About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
            ArchivalDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
            Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
            Keywords: v.pipe(
              v.array(v.string()),
              v.metadata({ examples: [['paris', 'comptabilité']] }),
            ),
            Level: v.pipe(
              v.picklist(['confidential', 'regular', 'public']),
              v.metadata({ examples: ['confidential'] }),
            ),
            Name: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdCompanyEntitiesIdFollowUps: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.array(FolderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdCustomers: t.procedure
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        CustomerNumber: v.optional(v.string()),
        WithContractingPartner: v.optional(v.string()),
      }),
    )
    .output(v.array(CustomerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdCustomersAll: t.procedure
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        CustomerNumber: v.optional(v.string()),
        WithContractingPartner: v.optional(v.string()),
      }),
    )
    .output(v.array(CustomerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdDocuments: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdDocumentsDocumentId: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdDocumentsDocumentIdExtend: t.procedure
    .input(
      v.object({
        documentId: v.pipe(v.string(), v.metadata({ examples: ['P15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.array(v.intersect([DocumentSchema, v.partial(v.object({ Extend: v.object({}) }))])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdDocumentsDocumentIdExtend: t.procedure
    .input(
      v.object({
        documentId: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        body: v.object({}),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P1234'] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdDocumentsDocumentIdFolders: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdDocumentsDocumentIdMailing: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdDocumentsDocumentIdMailingprice: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdDocumentsDocumentIdVersions: t.procedure
    .input(
      v.object({
        documentId: v.pipe(v.string(), v.metadata({ examples: ['P15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.array(DocumentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdDocumentsDocumentIdVersions: t.procedure
    .input(
      v.object({
        documentId: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        body: v.partial(
          v.object({
            Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
            Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
            Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
            File: v.partial(
              v.object({
                Content64Encoded: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
              }),
            ),
            Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
          }),
        ),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P1234'] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdDocumentsDocumentIdVersionsCurrent: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdDocumentsIdAccess: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdDocumentsIdAccounting: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdDocumentsIdDownload: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdEmployees: t.procedure
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        SSNumber: v.optional(v.string()),
        EmployeeNumber: v.optional(v.string()),
        WithContractingPartner: v.optional(v.string()),
      }),
    )
    .output(v.array(EmployeeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdEmployeesAll: t.procedure
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        SSNumber: v.optional(v.string()),
        EmployeeNumber: v.optional(v.string()),
        WithContractingPartner: v.optional(v.string()),
      }),
    )
    .output(v.array(EmployeeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdEmployers: t.procedure
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        EmployeeNumber: v.optional(v.string()),
        WithContractingPartner: v.optional(v.string()),
      }),
    )
    .output(v.array(EmployeeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdEmployersAll: t.procedure
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        EmployeeNumber: v.optional(v.string()),
        WithContractingPartner: v.optional(v.string()),
      }),
    )
    .output(v.array(EmployeeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdExtend: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdExtend: t.procedure
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        body: v.object({}),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P1234'] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFolders: t.procedure
    .input(
      v.object({
        Name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Secrétariat juridique'] }))),
        Keywords: v.optional(v.pipe(v.string(), v.metadata({ examples: ['juridique'] }))),
        RootFolders: v.optional(v.pipe(v.literal('all'), v.metadata({ examples: ['all'] }))),
        Range: v.optional(v.pipe(v.string(), v.metadata({ examples: ['10-19'] }))),
        Class: v.optional(v.pipe(v.string(), v.metadata({ examples: ['social'] }))),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.array(FolderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersAll: t.procedure
    .input(
      v.object({
        Name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Secrétariat juridique'] }))),
        Range: v.optional(v.pipe(v.string(), v.metadata({ examples: ['10-19'] }))),
        Keywords: v.optional(v.pipe(v.string(), v.metadata({ examples: ['juridique'] }))),
        Class: v.optional(v.pipe(v.string(), v.metadata({ examples: ['social'] }))),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.array(FolderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersFolderIdBankStatementsDocumentId: t.procedure
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersFolderIdBankStatementsDocumentId: t.procedure
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        Balance: v.optional(v.pipe(v.number(), v.metadata({ examples: [1352.63] }))),
        Number: v.optional(v.pipe(v.number(), v.metadata({ examples: ['10015848'] }))),
        StatementDate: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20160801'] }))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersFolderIdContractualDocumentsDocumentId: t.procedure
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersFolderIdContractualDocumentsDocumentId: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersFolderIdCorporateTaxDeclarationsDocumentId: t.procedure
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersFolderIdCorporateTaxDeclarationsDocumentId: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersFolderIdExpenseProofsDocumentId: t.procedure
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersFolderIdExpenseProofsDocumentId: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersFolderIdExpenseReportsDocumentId: t.procedure
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersFolderIdExpenseReportsDocumentId: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersFolderIdInvoicesDocumentId: t.procedure
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersFolderIdInvoicesDocumentId: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersFolderIdNominativeSocialDeclarationsDocumentId: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersFolderIdOtherTaxesDocumentId: t.procedure
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersFolderIdOtherTaxesDocumentId: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersFolderIdPayrollsDocumentId: t.procedure
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersFolderIdPayrollsDocumentId: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersFolderIdPayrollsDocumentIdRefresh: t.procedure
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersFolderIdPayslipsDocumentId: t.procedure
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersFolderIdPayslipsDocumentId: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersFolderIdSocialContractsDocumentId: t.procedure
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersFolderIdSocialContractsDocumentId: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersFolderIdSocialDeclarationsDocumentId: t.procedure
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersFolderIdSocialDeclarationsDocumentId: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersFolderIdVatDeclarationsDocumentId: t.procedure
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersFolderIdVatDeclarationsDocumentId: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersId: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        body: v.partial(
          v.object({
            About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
            Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
            Keywords: v.pipe(
              v.array(v.string()),
              v.metadata({ examples: [['paris', 'comptabilité']] }),
            ),
            Level: v.pipe(
              v.picklist(['confidential', 'regular', 'public']),
              v.metadata({ examples: ['confidential'] }),
            ),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdAccountingYear: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdAccountingYear: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        body: v.partial(
          v.object({
            About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['ogm of the company'] })),
            End: v.pipe(v.string(), v.metadata({ examples: ['20181231'] })),
            Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
            Keywords: v.pipe(
              v.array(v.string()),
              v.metadata({ examples: [['paris', 'comptabilité']] }),
            ),
            Level: v.pipe(
              v.picklist(['confidential', 'regular', 'public']),
              v.metadata({ examples: ['confidential'] }),
            ),
            NetIncome: v.pipe(v.number(), v.metadata({ examples: [52634.36] })),
            NetPosition: v.pipe(v.number(), v.metadata({ examples: [14580.36] })),
            Start: v.pipe(v.string(), v.metadata({ examples: ['20180101'] })),
            Tax: v.pipe(v.number(), v.metadata({ examples: [45698.36] })),
            TaxableIncome: v.pipe(v.number(), v.metadata({ examples: [869523.36] })),
            Turnover: v.pipe(v.number(), v.metadata({ examples: [1025.36] })),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdAccountings: t.procedure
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
    .output(v.array(AccountingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdAccountingsJournal: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        DeliveryDate: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['20191123082536,null'] })),
        ),
        AccountingDate: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20170215,null'] }))),
        Number: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: ['12,17'] })),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdBank: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(BankSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdBank: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdBank: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        body: v.partial(
          v.object({
            About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
            ContractReference: v.pipe(v.string(), v.metadata({ examples: ['13587449420F'] })),
            Designation: v.pipe(v.string(), v.metadata({ examples: ['client pièces détachées'] })),
            End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
            Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
            Keywords: v.pipe(
              v.array(v.string()),
              v.metadata({ examples: [['paris', 'comptabilité']] }),
            ),
            Level: v.pipe(
              v.picklist(['confidential', 'regular', 'public']),
              v.metadata({ examples: ['confidential'] }),
            ),
            Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdBankStatements: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        Date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20160321, null'] }))),
        Number: v.optional(v.pipe(v.string(), v.metadata({ examples: ['201603'] }))),
        Range: v.optional(v.pipe(v.string(), v.metadata({ examples: ['10-19'] }))),
      }),
    )
    .output(v.array(BankStatementSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdBankStatements: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        body: v.union([
          v.partial(
            v.object({
              Balance: v.pipe(v.number(), v.metadata({ examples: [1352.63] })),
              DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })),
              Number: v.pipe(v.number(), v.metadata({ examples: ['10015848'] })),
              StatementDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
            }),
          ),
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
                  YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
                }),
              ),
              Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
              Balance: v.pipe(v.number(), v.metadata({ examples: [1352.63] })),
              Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
              Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
              Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
              File: v.partial(
                v.object({
                  Content64Encoded: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                  ),
                  Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
                }),
              ),
              Number: v.pipe(v.number(), v.metadata({ examples: ['10015848'] })),
              StatementDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
              Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
            }),
          ),
        ]),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdCollectiveDecision: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        body: v.partial(
          v.object({
            About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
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
              v.description(
                "for space type 'company' enums allowed are  'EGM','CGM','OGM','ConstituentAssembly','SolePartner','OtherEvent','Office','ExecutiveCommittee','Consulting','Board','PartnersMeeting' and for space type 'association' enums allowed are 'EGM','CGM','OGM','Other','Office','ExecutiveCommittee'",
              ),
              v.metadata({ examples: ['EGM'] }),
            ),
            Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
            Keywords: v.pipe(
              v.array(v.string()),
              v.metadata({ examples: [['paris', 'comptabilité']] }),
            ),
            Level: v.pipe(
              v.picklist(['confidential', 'regular', 'public']),
              v.metadata({ examples: ['confidential'] }),
            ),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdCommonFolders: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        Name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Folder one'] }))),
        Keywords: v.optional(v.pipe(v.string(), v.metadata({ examples: ['juridique'] }))),
      }),
    )
    .output(v.array(FolderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdCommonFolders: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        body: v.partial(
          v.object({
            About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
            ArchivalDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
            Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
            Keywords: v.pipe(
              v.array(v.string()),
              v.metadata({ examples: [['paris', 'comptabilité']] }),
            ),
            Level: v.pipe(
              v.picklist(['confidential', 'regular', 'public']),
              v.metadata({ examples: ['confidential'] }),
            ),
            Name: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
            Rights: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          }),
        ),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdCommonFoldersAll: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        Name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Folder one'] }))),
        Keywords: v.optional(v.pipe(v.string(), v.metadata({ examples: ['juridique'] }))),
      }),
    )
    .output(v.array(FolderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdContractingPartner: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdContractingPartnerSpace: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdContractualDocuments: t.procedure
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
    .output(v.array(ContractualDocumentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdContractualDocuments: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        body: v.union([
          v.partial(
            v.object({
              Amount: v.pipe(v.string(), v.metadata({ examples: ['1001.36'] })),
              Designation: v.pipe(v.string(), v.metadata({ examples: ['contrat client'] })),
              DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })),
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
                  YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
                }),
              ),
              Amount: v.pipe(v.string(), v.metadata({ examples: ['1001.36'] })),
              Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
              Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
              Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
              Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
              Designation: v.pipe(v.string(), v.metadata({ examples: ['contrat client'] })),
              File: v.partial(
                v.object({
                  Content64Encoded: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                  ),
                  Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
                }),
              ),
              Reference: v.pipe(v.string(), v.metadata({ examples: ['151465AFHIA'] })),
              StartDate: v.pipe(v.string(), v.metadata({ examples: ['20181128'] })),
              Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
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
        ]),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdContractualRelationship: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(ContractualRelationshipSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdCoporateTaxDeclarations: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        Date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20160321, null'] }))),
        Range: v.optional(v.pipe(v.string(), v.metadata({ examples: ['10-19'] }))),
      }),
    )
    .output(v.array(CorporateTaxDeclarationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdCoporateTaxDeclarations: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        body: v.union([
          v.partial(
            v.object({
              Amount: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [132.63] }),
              ),
              DeclarationDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
              DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })),
              Order: v.pipe(
                v.picklist([
                  '1st advance',
                  '2nd advance',
                  '3rd advance',
                  '4th advance',
                  'regularization',
                ]),
                v.metadata({ examples: ['1st advance'] }),
              ),
              Rate: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [10.63] }),
              ),
              TaxBase: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [123.36] }),
              ),
            }),
          ),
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
                  YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
                }),
              ),
              Amount: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [132.63] }),
              ),
              Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
              Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
              Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
              Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
              DeclarationDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
              File: v.partial(
                v.object({
                  Content64Encoded: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                  ),
                  Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
                }),
              ),
              Order: v.pipe(
                v.picklist([
                  '1st advance',
                  '2nd advance',
                  '3rd advance',
                  '4th advance',
                  'regularization',
                ]),
                v.metadata({ examples: ['1st advance'] }),
              ),
              Rate: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [10.63] }),
              ),
              TaxBase: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [123.36] }),
              ),
              Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
            }),
          ),
        ]),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdCustomer: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdCustomer: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdCustomer: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        body: v.partial(
          v.object({
            About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
            CustomerNumber: v.pipe(v.string(), v.metadata({ examples: ['13587449420F'] })),
            Designation: v.pipe(v.string(), v.metadata({ examples: ['client pièces détachées'] })),
            End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
            Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
            KeepOld: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
            Keywords: v.pipe(
              v.array(v.string()),
              v.metadata({ examples: [['paris', 'comptabilité']] }),
            ),
            Level: v.pipe(
              v.picklist(['confidential', 'regular', 'public']),
              v.metadata({ examples: ['confidential'] }),
            ),
            PortfolioId: v.pipe(v.string(), v.metadata({ examples: ['T1OJFOAZ7449420F'] })),
            SecondaryPortfolioId: v.pipe(
              v.string(),
              v.metadata({ examples: ['T1OJFOAZ7449420F'] }),
            ),
            Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdDeliveriesJournal: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        DeliveryDate: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['20191123082536,null'] })),
        ),
        AccountingDate: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20170215,null'] }))),
        Number: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: ['12,17'] })),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdDocuments: t.procedure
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
    .output(v.array(DocumentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdDocuments: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        body: v.union([
          v.partial(
            v.object({
              DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })),
            }),
          ),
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
                  YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
                }),
              ),
              Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
              Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
              Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
              Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
              File: v.partial(
                v.object({
                  Content64Encoded: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                  ),
                  Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
                }),
              ),
              Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
            }),
          ),
        ]),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P1234'] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdDocumentsDocumentIdDetach: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdEmployee: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(EmployeeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdEmployee: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdEmployee: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        body: v.partial(
          v.object({
            About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
            ContractType: v.pipe(v.string(), v.metadata({ examples: ['01'] })),
            EmployeeNumber: v.pipe(v.string(), v.metadata({ examples: ['13587FAZCD420F'] })),
            End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
            Function: v.pipe(v.string(), v.metadata({ examples: ['commercial'] })),
            Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
            Keywords: v.pipe(
              v.array(v.string()),
              v.metadata({ examples: [['paris', 'comptabilité']] }),
            ),
            Level: v.pipe(
              v.picklist(['confidential', 'regular', 'public']),
              v.metadata({ examples: ['confidential'] }),
            ),
            PostalMail: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
            SSNumber: v.pipe(v.string(), v.metadata({ examples: ['1542012365985215'] })),
            Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdExpenseProofs: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        Date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20160321,null'] }))),
        FolderDate: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20180306,null'] }))),
        Status: v.optional(v.pipe(v.picklist(['R', 'W', 'V']), v.metadata({ examples: ['R'] }))),
        NoExpenseReport: v.optional(v.pipe(v.boolean(), v.metadata({ examples: ['1'] }))),
        Range: v.optional(v.pipe(v.string(), v.metadata({ examples: ['10-19'] }))),
      }),
    )
    .output(v.array(ExpenseProofSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdExpenseProofs: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        body: v.union([
          v.partial(
            v.object({
              Account: v.pipe(
                v.picklist(['CAB', 'IKM', 'PRK', 'TXI', 'VOY', 'PTT', 'FHR', 'DIV', 'RES']),
                v.metadata({ examples: ['CAB'] }),
              ),
              ArchivalDate: v.pipe(v.string(), v.metadata({ examples: [20211231] })),
              BeforeVAT: v.pipe(v.number(), v.metadata({ examples: [1000] })),
              DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })),
              ExpenseDate: v.pipe(v.string(), v.metadata({ examples: ['20200202'] })),
              ExpenseReportId: v.pipe(v.string(), v.metadata({ examples: ['PFOIAHF874984'] })),
              Provider: v.pipe(v.string(), v.metadata({ examples: ['G7'] })),
              Reason: v.pipe(v.string(), v.metadata({ examples: ['taxi'] })),
              Status: v.pipe(v.picklist(['R', 'V', 'W']), v.metadata({ examples: ['R'] })),
              VAT: v.pipe(v.number(), v.metadata({ examples: [19.5] })),
            }),
          ),
          v.partial(
            v.object({
              Account: v.pipe(
                v.picklist(['CAB', 'IKM', 'PRK', 'TXI', 'VOY', 'PTT', 'FHR', 'DIV', 'RES']),
                v.metadata({ examples: ['CAB'] }),
              ),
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
                  YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
                }),
              ),
              ArchivalDate: v.pipe(v.string(), v.metadata({ examples: [20211231] })),
              Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
              BeforeVAT: v.pipe(v.number(), v.metadata({ examples: [1000] })),
              Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
              Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
              Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
              ExpenseDate: v.pipe(v.string(), v.metadata({ examples: ['20200202'] })),
              ExpenseReportId: v.pipe(v.string(), v.metadata({ examples: ['PFOIAHF874984'] })),
              File: v.partial(
                v.object({
                  Content64Encoded: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                  ),
                  Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
                }),
              ),
              Provider: v.pipe(v.string(), v.metadata({ examples: ['G7'] })),
              Reason: v.pipe(v.string(), v.metadata({ examples: ['taxi'] })),
              Status: v.pipe(v.picklist(['R', 'V', 'W']), v.metadata({ examples: ['R'] })),
              Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
              VAT: v.pipe(v.number(), v.metadata({ examples: [19.5] })),
            }),
          ),
        ]),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdExpenseReports: t.procedure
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
    .output(v.array(ExpenseReportSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdExpenseReports: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        body: v.union([
          v.partial(
            v.object({
              BeforeVAT: v.pipe(v.number(), v.metadata({ examples: [1000] })),
              Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
              DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })),
              ExpenseDate: v.pipe(v.string(), v.metadata({ examples: ['20200202'] })),
              InclVAT: v.pipe(v.number(), v.metadata({ examples: [1200] })),
              ProcessingDate: v.pipe(v.string(), v.metadata({ examples: ['20200203'] })),
              VAT: v.pipe(v.number(), v.metadata({ examples: [19.5] })),
            }),
          ),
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
                  YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
                }),
              ),
              Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
              BeforeVAT: v.pipe(v.number(), v.metadata({ examples: [1000] })),
              Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
              Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
              Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
              ExpenseDate: v.pipe(v.string(), v.metadata({ examples: ['20200202'] })),
              File: v.partial(
                v.object({
                  Content64Encoded: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                  ),
                  Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
                }),
              ),
              InclVAT: v.pipe(v.number(), v.metadata({ examples: [1200] })),
              ProcessingDate: v.pipe(v.string(), v.metadata({ examples: ['20200203'] })),
              Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
              VAT: v.pipe(v.number(), v.metadata({ examples: [19.5] })),
            }),
          ),
        ]),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdExpenseReportsExpenseReportIdExpenseProofs: t.procedure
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
    .output(v.array(ExpenseProofSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdInsurance: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(InsuranceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdInsurance: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdInsurance: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        body: v.partial(
          v.object({
            About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
            CustomerNumber: v.pipe(v.string(), v.metadata({ examples: ['13587449420F'] })),
            Designation: v.pipe(v.string(), v.metadata({ examples: ['client pièces détachées'] })),
            End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
            Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
            Keywords: v.pipe(
              v.array(v.string()),
              v.metadata({ examples: [['paris', 'comptabilité']] }),
            ),
            Level: v.pipe(
              v.picklist(['confidential', 'regular', 'public']),
              v.metadata({ examples: ['confidential'] }),
            ),
            PolicyNumber: v.pipe(v.string(), v.metadata({ examples: ['1358'] })),
            Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdInvoices: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        Title: v.optional(v.pipe(v.string(), v.metadata({ examples: ['factrure'] }))),
        Date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20160321,null'] }))),
        Number: v.optional(v.pipe(v.string(), v.metadata({ examples: [23585] }))),
        InclVAT: v.optional(v.pipe(v.number(), v.metadata({ examples: ['100.50,123.69'] }))),
        BeforeVAT: v.optional(v.pipe(v.number(), v.metadata({ examples: ['102.50,123.69'] }))),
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
    .output(v.array(InvoiceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdInvoices: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        body: v.union([
          v.partial(
            v.object({
              BeforeVAT: v.pipe(v.number(), v.metadata({ examples: [1000] })),
              Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
              DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })),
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
                  YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
                }),
              ),
              Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
              BeforeVAT: v.pipe(v.number(), v.metadata({ examples: [1000] })),
              Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
              Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
              Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
              DueDate: v.pipe(v.string(), v.metadata({ examples: [20190130] })),
              File: v.partial(
                v.object({
                  Content64Encoded: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                  ),
                  Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
                }),
              ),
              InclVAT: v.pipe(v.number(), v.metadata({ examples: [1200] })),
              InvoiceDate: v.pipe(v.string(), v.metadata({ examples: ['20200202'] })),
              Number: v.pipe(v.string(), v.metadata({ examples: ['036459879874'] })),
              PaymentDate: v.pipe(v.string(), v.metadata({ examples: [20190131] })),
              Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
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
        ]),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdLegalEntity: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdLoan: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(LoanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdLoan: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdLoan: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        body: v.partial(
          v.object({
            About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
            Amount: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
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
            Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
            Designation: v.pipe(v.string(), v.metadata({ examples: ['emprunt entreprise'] })),
            DueAmount: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [1000.6] }),
            ),
            End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
            Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
            Keywords: v.pipe(
              v.array(v.string()),
              v.metadata({ examples: [['paris', 'comptabilité']] }),
            ),
            Level: v.pipe(
              v.picklist(['confidential', 'regular', 'public']),
              v.metadata({ examples: ['confidential'] }),
            ),
            MonthsNumber: v.pipe(v.number(), v.metadata({ examples: [12] })),
            Rate: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [2.5] }),
            ),
            Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
            TotalCost: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [10200] }),
            ),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdMessages: t.procedure
    .input(
      v.object({
        Text: v.optional(v.pipe(v.string(), v.metadata({ examples: ['*welcom*'] }))),
        Range: v.optional(v.pipe(v.string(), v.metadata({ examples: ['10-19'] }))),
        MessageDate: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20190202'] }))),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
      }),
    )
    .output(v.array(MessageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdMessages: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        body: v.partial(
          v.object({
            Level: v.pipe(
              v.picklist(['confidential', 'regular']),
              v.metadata({ examples: ['confidential'] }),
            ),
            MessageDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
            Notify: v.partial(
              v.object({
                How: v.pipe(v.picklist(['std', 'mail', 'sms']), v.metadata({ examples: ['sms'] })),
                MemberIds: v.array(
                  v.pipe(v.string(), v.metadata({ examples: [['PJOFJAFJAOJ', 'PJFJAPJF']] })),
                ),
              }),
            ),
            Text: v.pipe(v.string(), v.metadata({ examples: ['<p> hello world </p>'] })),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdMessagesMessageId: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdMessagesMessageId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        messageId: v.pipe(v.string(), v.metadata({ examples: ['TJOFJAFA8Y'] })),
        body: v.partial(
          v.object({
            Level: v.pipe(
              v.picklist(['confidential', 'regular']),
              v.metadata({ examples: ['confidential'] }),
            ),
            MessageDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
            Notify: v.partial(
              v.object({
                How: v.pipe(v.picklist(['std', 'mail', 'sms']), v.metadata({ examples: ['sms'] })),
                MemberIds: v.array(
                  v.pipe(v.string(), v.metadata({ examples: [['PJOFJAFJAOJ', 'PJFJAPJF']] })),
                ),
              }),
            ),
            Text: v.pipe(v.string(), v.metadata({ examples: ['<p> hello world </p>'] })),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdNominativeSocialDeclarations: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdOtherTaxes: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        Date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20160321, null'] }))),
        Range: v.optional(v.pipe(v.string(), v.metadata({ examples: ['10-19'] }))),
      }),
    )
    .output(v.array(OtherTaxSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdOtherTaxes: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        body: v.union([
          v.partial(
            v.object({
              Amount: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [132.63] }),
              ),
              DeclarationDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
              DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })),
              Reference: v.pipe(v.string(), v.metadata({ examples: ['décla CFE'] })),
            }),
          ),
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
                  YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
                }),
              ),
              Amount: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [132.63] }),
              ),
              Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
              Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
              Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
              Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
              DeclarationDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
              File: v.partial(
                v.object({
                  Content64Encoded: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                  ),
                  Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
                }),
              ),
              Reference: v.pipe(v.string(), v.metadata({ examples: ['décla CFE'] })),
              Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
            }),
          ),
        ]),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdPasswords: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdPasswords: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        body: v.partial(
          v.object({
            Comment: v.pipe(v.string(), v.metadata({ examples: ['mon compte google'] })),
            Designation: v.pipe(v.string(), v.metadata({ examples: ['compte google'] })),
            Ident: v.pipe(v.string(), v.metadata({ examples: ['test'] })),
            Link: v.pipe(v.string(), v.metadata({ examples: ['www.google.fr'] })),
            Password: v.pipe(v.string(), v.metadata({ examples: ['azerty'] })),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdPasswordsPasswordId: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdPasswordsPasswordId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        passwordId: v.pipe(v.string(), v.metadata({ examples: ['TJOFJAFA8Y'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdPasswordsPasswordId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        passwordId: v.pipe(v.string(), v.metadata({ examples: ['TJOFJAFA8Y'] })),
        body: v.partial(
          v.object({
            Comment: v.pipe(v.string(), v.metadata({ examples: ['mon compte google'] })),
            Designation: v.pipe(v.string(), v.metadata({ examples: ['compte google'] })),
            Ident: v.pipe(v.string(), v.metadata({ examples: ['test'] })),
            Link: v.pipe(v.string(), v.metadata({ examples: ['www.google.fr'] })),
            Password: v.pipe(v.string(), v.metadata({ examples: ['azerty'] })),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdPayrolls: t.procedure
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
    .output(v.array(PayrollSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdPayrolls: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        body: v.union([
          v.partial(
            v.object({
              Begin: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
              DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })),
              EmployeeContributions: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [1352.63] }),
              ),
              EmployerContributions: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [132.63] }),
              ),
              End: v.pipe(v.string(), v.metadata({ examples: ['20160831'] })),
              NetAmount: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [1005.63] }),
              ),
              TotalGrossAmount: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [1548.63] }),
              ),
            }),
          ),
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
                  YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
                }),
              ),
              Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
              Begin: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
              Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
              Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
              Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
              EmployeeContributions: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [1352.63] }),
              ),
              EmployerContributions: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [132.63] }),
              ),
              End: v.pipe(v.string(), v.metadata({ examples: ['20160831'] })),
              File: v.partial(
                v.object({
                  Content64Encoded: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                  ),
                  Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
                }),
              ),
              NetAmount: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [1005.63] }),
              ),
              Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
              TotalGrossAmount: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [1548.63] }),
              ),
            }),
          ),
        ]),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdPayrollsPayrollIdNominativeSocialDeclaration: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        payrollId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        body: v.union([
          v.partial(
            v.object({
              DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })),
            }),
          ),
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
                  YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
                }),
              ),
              Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
              Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
              Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
              Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
              File: v.partial(
                v.object({
                  Content64Encoded: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                  ),
                  Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
                }),
              ),
              Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
            }),
          ),
        ]),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdPayrollsPayrollIdNominativeSocialDeclaration: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        payrollId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdPayslips: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        Date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20160321, null'] }))),
        Range: v.optional(v.pipe(v.string(), v.metadata({ examples: ['10-19'] }))),
      }),
    )
    .output(v.array(PaySlipSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdPayslips: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        body: v.union([
          v.partial(
            v.object({
              Begin: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
              DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })),
              EmployeeContributions: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [2000.5] }),
              ),
              EmployerContributions: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [400.5] }),
              ),
              End: v.pipe(v.string(), v.metadata({ examples: ['20160831'] })),
              FixedGrossAmount: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [1352.63] }),
              ),
              NetAmount: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [1005.63] }),
              ),
              TotalGrossAmount: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [1548.63] }),
              ),
              Vacation: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [20.5] }),
              ),
              VariableGrossAmount: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [132.63] }),
              ),
            }),
          ),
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
                  YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
                }),
              ),
              Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
              Begin: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
              Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
              Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
              Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
              EmployeeContributions: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [2000.5] }),
              ),
              EmployerContributions: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [400.5] }),
              ),
              End: v.pipe(v.string(), v.metadata({ examples: ['20160831'] })),
              File: v.partial(
                v.object({
                  Content64Encoded: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                  ),
                  Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
                }),
              ),
              FixedGrossAmount: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [1352.63] }),
              ),
              NetAmount: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [1005.63] }),
              ),
              Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
              TotalGrossAmount: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [1548.63] }),
              ),
              Vacation: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [20.5] }),
              ),
              VariableGrossAmount: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [132.63] }),
              ),
            }),
          ),
        ]),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdPortfolioPortfolioId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        portfolioId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdProfessionalVehicle: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdProfessionalVehicle: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        body: v.partial(
          v.object({
            About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
            Brand: v.pipe(v.string(), v.metadata({ examples: ['Renault'] })),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['Peugeot Lyon'] })),
            CompanyTax: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
            DateIn: v.pipe(v.string(), v.metadata({ examples: ['20201802'] })),
            DateOut: v.pipe(v.string(), v.metadata({ examples: ['20201802'] })),
            Designation: v.pipe(v.string(), v.metadata({ examples: ['peugeot siège'] })),
            Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
            Keywords: v.pipe(v.array(v.string()), v.metadata({ examples: [['paris', 'clio']] })),
            Level: v.pipe(
              v.picklist(['confidential', 'regular', 'public']),
              v.metadata({ examples: ['confidential'] }),
            ),
            Model: v.pipe(v.string(), v.metadata({ examples: ['Clio'] })),
            RegistrationDate: v.pipe(v.string(), v.metadata({ examples: ['20181231'] })),
            RegistrationNumber: v.pipe(v.string(), v.metadata({ examples: ['AA001AA'] })),
            Type: v.pipe(v.string(), v.metadata({ examples: ['car'] })),
            Value: v.pipe(v.number(), v.metadata({ examples: [1500.23] })),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdProvider: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(ProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdProvider: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdProvider: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        body: v.partial(
          v.object({
            About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
            Designation: v.pipe(v.string(), v.metadata({ examples: ['client pièces détachées'] })),
            End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
            Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
            Keywords: v.pipe(
              v.array(v.string()),
              v.metadata({ examples: [['paris', 'comptabilité']] }),
            ),
            Level: v.pipe(
              v.picklist(['confidential', 'regular', 'public']),
              v.metadata({ examples: ['confidential'] }),
            ),
            ProviderNumber: v.pipe(v.string(), v.metadata({ examples: ['13587449420F'] })),
            Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdRequiredDocuments: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentid: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        requireddocumentid: v.pipe(v.string(), v.metadata({ examples: ['T156HUFHA476'] })),
        body: v.partial(
          v.object({
            File: v.partial(
              v.object({
                Content64Encoded: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
              }),
            ),
          }),
        ),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P1234'] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentid: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        requireddocumentid: v.pipe(v.string(), v.metadata({ examples: ['T156HUFHA476'] })),
        body: v.partial(
          v.object({
            Status: v.pipe(
              v.picklist(['waiting', 'ended', 'validated']),
              v.metadata({ examples: ['waiting'] }),
            ),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentidDocumentsDocumentId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        requireddocumentid: v.pipe(v.string(), v.metadata({ examples: ['T156HUFHA476'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdSections: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdSocialContracts: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        Date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20160321, null'] }))),
        Range: v.optional(v.pipe(v.string(), v.metadata({ examples: ['10-19'] }))),
      }),
    )
    .output(v.array(SocialContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdSocialContracts: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        body: v.union([
          v.partial(
            v.object({
              ContractDate: v.pipe(v.string(), v.metadata({ examples: ['20190202'] })),
              ContractDuration: v.pipe(v.string(), v.metadata({ examples: ['6 mois'] })),
              ContractualChange: v.pipe(v.string(), v.metadata({ examples: ['augmentation'] })),
              DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })),
              Position: v.pipe(v.string(), v.metadata({ examples: ['cadre'] })),
              WageDevelopments: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [1548.63] }),
              ),
            }),
          ),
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
                  YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
                }),
              ),
              Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
              Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
              Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
              ContractDate: v.pipe(v.string(), v.metadata({ examples: ['20190202'] })),
              ContractDuration: v.pipe(v.string(), v.metadata({ examples: ['6 mois'] })),
              ContractualChange: v.pipe(v.string(), v.metadata({ examples: ['augmentation'] })),
              Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
              File: v.partial(
                v.object({
                  Content64Encoded: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                  ),
                  Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
                }),
              ),
              Position: v.pipe(v.string(), v.metadata({ examples: ['cadre'] })),
              Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
              WageDevelopments: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [1548.63] }),
              ),
            }),
          ),
        ]),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdSocialDeclarations: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        Date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20160321, null'] }))),
        Range: v.optional(v.pipe(v.string(), v.metadata({ examples: ['10-19'] }))),
      }),
    )
    .output(v.array(SocialDeclarationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdSocialDeclarations: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        body: v.union([
          v.partial(
            v.object({
              Amount: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [132.63] }),
              ),
              DeclarationDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
              DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })),
            }),
          ),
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
                  YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
                }),
              ),
              Amount: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [132.63] }),
              ),
              Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
              Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
              Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
              Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
              DeclarationDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
              File: v.partial(
                v.object({
                  Content64Encoded: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                  ),
                  Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
                }),
              ),
              Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
            }),
          ),
        ]),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdSocialRegimes: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(SocialRegimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdSocialRegimes: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdSocialRegimes: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        body: v.partial(
          v.object({
            About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
            Designation: v.pipe(v.string(), v.metadata({ examples: ['client pièces détachées'] })),
            End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
            Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
            Keywords: v.pipe(
              v.array(v.string()),
              v.metadata({ examples: [['paris', 'comptabilité']] }),
            ),
            Level: v.pipe(
              v.picklist(['confidential', 'regular', 'public']),
              v.metadata({ examples: ['confidential'] }),
            ),
            Periodicity: v.pipe(
              v.picklist(['monthly', 'quarterly', 'half-yearly', 'annual', 'null']),
              v.metadata({ examples: ['monthly'] }),
            ),
            Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
            Type: v.pipe(
              v.picklist(['mandatory', 'optional', 'null']),
              v.metadata({ examples: ['mandatory'] }),
            ),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdSumInvoices: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        Number: v.optional(v.pipe(v.string(), v.metadata({ examples: [23585] }))),
        InclVat: v.optional(v.pipe(v.number(), v.metadata({ examples: ['100.50,101.50'] }))),
        BeforeVAT: v.optional(v.pipe(v.number(), v.metadata({ examples: ['102.50,101.50'] }))),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdTaxContract: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdTaxContract: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        body: v.partial(
          v.object({
            About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
            ArchivalDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
            Designation: v.pipe(v.string(), v.metadata({ examples: ['taxes foncières'] })),
            End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
            Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
            Keywords: v.pipe(
              v.array(v.string()),
              v.metadata({ examples: [['paris', 'comptabilité']] }),
            ),
            Level: v.pipe(
              v.picklist(['confidential', 'regular', 'public']),
              v.metadata({ examples: ['confidential'] }),
            ),
            Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdVatDeclarations: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        Date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20160321, null'] }))),
        Range: v.optional(v.pipe(v.string(), v.metadata({ examples: ['10-19'] }))),
      }),
    )
    .output(v.array(VATDeclarationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdVatDeclarations: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        body: v.union([
          v.partial(
            v.object({
              Begin: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
              CollectedVAT: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [1548.63] }),
              ),
              CreditVAT: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [400.5] }),
              ),
              DeductibleVAT: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [20.5] }),
              ),
              DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })),
              End: v.pipe(v.string(), v.metadata({ examples: ['20160831'] })),
              ExemptTurnover: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [132.63] }),
              ),
              Number: v.pipe(v.string(), v.metadata({ examples: ['153126'] })),
              PayableVAT: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [2000.5] }),
              ),
              TaxableTurnover: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [1352.63] }),
              ),
            }),
          ),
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
                  YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
                }),
              ),
              Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
              Begin: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
              Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
              CollectedVAT: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [1548.63] }),
              ),
              Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
              CreditVAT: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [400.5] }),
              ),
              Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
              DeductibleVAT: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [20.5] }),
              ),
              End: v.pipe(v.string(), v.metadata({ examples: ['20160831'] })),
              ExemptTurnover: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [132.63] }),
              ),
              File: v.partial(
                v.object({
                  Content64Encoded: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                  ),
                  Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
                }),
              ),
              Number: v.pipe(v.string(), v.metadata({ examples: ['153126'] })),
              PayableVAT: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [2000.5] }),
              ),
              TaxableTurnover: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [1352.63] }),
              ),
              Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
            }),
          ),
        ]),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdDocumentClass: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        documentClass: v.pipe(v.string(), v.metadata({ examples: ['birthCertificate'] })),
      }),
    )
    .output(v.array(DocumentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdDocumentClass: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        documentClass: v.pipe(v.string(), v.metadata({ examples: ['birthCertificate'] })),
        body: v.union([
          v.partial(
            v.object({
              DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })),
            }),
          ),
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
                  YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
                }),
              ),
              Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
              Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
              Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
              Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
              File: v.partial(
                v.object({
                  Content64Encoded: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                  ),
                  Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
                }),
              ),
              Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
            }),
          ),
        ]),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P123'] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdDocumentClass: t.procedure
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        id: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentClass: v.pipe(v.string(), v.metadata({ examples: ['birthCertificate'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdBanks: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.array(BankSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdLegalEntitiesIdBanks: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T1987HGFA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        body: v.partial(
          v.object({
            About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
            ContractReference: v.pipe(v.string(), v.metadata({ examples: ['13587449420F'] })),
            Designation: v.pipe(v.string(), v.metadata({ examples: ['client pièces détachées'] })),
            End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
            Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
            Keywords: v.pipe(
              v.array(v.string()),
              v.metadata({ examples: [['paris', 'comptabilité']] }),
            ),
            Level: v.pipe(
              v.picklist(['confidential', 'regular', 'public']),
              v.metadata({ examples: ['confidential'] }),
            ),
            Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
          }),
        ),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdBanksAll: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.array(BankSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdContracts: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.array(ContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdContractualRelationships: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.array(ContractualRelationshipSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdContractualRelationshipsAll: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.array(ContractualRelationshipSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdCustomers: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.array(CustomerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdLegalEntitiesIdCustomers: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T1987HGFA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        body: v.partial(
          v.object({
            About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
            CustomerNumber: v.pipe(v.string(), v.metadata({ examples: ['13587449420F'] })),
            Designation: v.pipe(v.string(), v.metadata({ examples: ['client pièces détachées'] })),
            End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
            Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
            Keywords: v.pipe(
              v.array(v.string()),
              v.metadata({ examples: [['paris', 'comptabilité']] }),
            ),
            Level: v.pipe(
              v.picklist(['confidential', 'regular', 'public']),
              v.metadata({ examples: ['confidential'] }),
            ),
            PortfolioId: v.pipe(v.string(), v.metadata({ examples: ['T1OJFOAZ7449420F'] })),
            Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
          }),
        ),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdCustomersAll: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.array(CustomerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdInsurances: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.array(InsuranceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdLegalEntitiesIdInsurances: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T1987HGFA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        body: v.partial(
          v.object({
            About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
            CustomerNumber: v.pipe(v.string(), v.metadata({ examples: ['13587449420F'] })),
            Designation: v.pipe(v.string(), v.metadata({ examples: ['client pièces détachées'] })),
            End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
            Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
            Keywords: v.pipe(
              v.array(v.string()),
              v.metadata({ examples: [['paris', 'comptabilité']] }),
            ),
            Level: v.pipe(
              v.picklist(['confidential', 'regular', 'public']),
              v.metadata({ examples: ['confidential'] }),
            ),
            PolicyNumber: v.pipe(v.string(), v.metadata({ examples: ['1358'] })),
            Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
          }),
        ),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdInsurancesAll: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.array(InsuranceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdLoans: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.array(LoanSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdLegalEntitiesIdLoans: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T1987HGFA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        body: v.partial(
          v.object({
            About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
            Amount: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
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
            Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
            Designation: v.pipe(v.string(), v.metadata({ examples: ['emprunt entreprise'] })),
            DueAmount: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [1000.6] }),
            ),
            End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
            Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
            Keywords: v.pipe(
              v.array(v.string()),
              v.metadata({ examples: [['paris', 'comptabilité']] }),
            ),
            Level: v.pipe(
              v.picklist(['confidential', 'regular', 'public']),
              v.metadata({ examples: ['confidential'] }),
            ),
            MonthsNumber: v.pipe(v.number(), v.metadata({ examples: [12] })),
            Rate: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [2.5] }),
            ),
            Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
            TotalCost: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [10200] }),
            ),
          }),
        ),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdLoansAll: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.array(LoanSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdProviders: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.array(ProviderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdLegalEntitiesIdProviders: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        body: v.partial(
          v.object({
            About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
            Designation: v.pipe(v.string(), v.metadata({ examples: ['client pièces détachées'] })),
            End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
            Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
            Keywords: v.pipe(
              v.array(v.string()),
              v.metadata({ examples: [['paris', 'comptabilité']] }),
            ),
            Level: v.pipe(
              v.picklist(['confidential', 'regular', 'public']),
              v.metadata({ examples: ['confidential'] }),
            ),
            ProviderNumber: v.pipe(v.string(), v.metadata({ examples: ['13587449420F'] })),
            Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
          }),
        ),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdProvidersAll: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.array(ProviderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdSocialRegimes: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.array(SocialRegimeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdLegalEntitiesIdSocialRegimes: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        body: v.partial(
          v.object({
            About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
            Designation: v.pipe(v.string(), v.metadata({ examples: ['client pièces détachées'] })),
            End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
            Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
            Keywords: v.pipe(
              v.array(v.string()),
              v.metadata({ examples: [['paris', 'comptabilité']] }),
            ),
            Level: v.pipe(
              v.picklist(['confidential', 'regular', 'public']),
              v.metadata({ examples: ['confidential'] }),
            ),
            Periodicity: v.pipe(
              v.picklist(['monthly', 'quarterly', 'half-yearly', 'annual', 'null']),
              v.metadata({ examples: ['monthly'] }),
            ),
            Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
            Type: v.pipe(
              v.picklist(['mandatory', 'optional', 'null']),
              v.metadata({ examples: ['mandatory'] }),
            ),
          }),
        ),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdSocialRegimesAll: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.array(SocialRegimeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLoans: t.procedure
    .input(v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }))
    .output(v.array(LoanSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLoansAll: t.procedure
    .input(v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }))
    .output(v.array(LoanSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdPersonsIdCallForDocument: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdPersonsIdCallForDocument: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdPersonsIdEmployees: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15HBGUFA76'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.array(EmployeeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdPersonsIdEmployees: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P198JFUAFA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        body: v.partial(
          v.object({
            About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
            ContractType: v.pipe(v.string(), v.metadata({ examples: ['01'] })),
            EmployeeNumber: v.pipe(v.string(), v.metadata({ examples: ['13587FAZCD420F'] })),
            End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
            Function: v.pipe(v.string(), v.metadata({ examples: ['commercial'] })),
            Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
            Keywords: v.pipe(
              v.array(v.string()),
              v.metadata({ examples: [['paris', 'comptabilité']] }),
            ),
            Level: v.pipe(
              v.picklist(['confidential', 'regular', 'public']),
              v.metadata({ examples: ['confidential'] }),
            ),
            PostalMail: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
            SSNumber: v.pipe(v.string(), v.metadata({ examples: ['1542012365985215'] })),
            Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
          }),
        ),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdPersonsIdEmployeesAll: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15HBGUFA76'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.array(EmployeeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdPersonsIdExchange: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdPersonsIdFollowUps: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(FollowUpSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdPersonsIdGuestInSpace: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdPersonsIdGuestInSpace: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P198NFNIAJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdPersonsIdGuestInSpace: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdPersonsIdInvitation: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P198NFNIAJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdPersonsIdInvitation: t.procedure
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
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdPersonsIdInvitation: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P198NFNIAJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdPersonsIdInvitation: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdPersonsIdInvitationInvitationIdSend: t.procedure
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
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdPersonsMemberIdFoldersId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        memberId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    )
    .output(v.intersect([AccessSchema, FolderSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdPersonsMemberIdFoldersId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        memberId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        body: v.intersect([
          v.partial(
            v.object({
              Right: v.pipe(
                v.picklist(['write', 'read', 'none']),
                v.metadata({ examples: ['write'] }),
              ),
            }),
          ),
          v.partial(
            v.object({
              About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
              Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
              Keywords: v.pipe(
                v.array(v.string()),
                v.metadata({ examples: [['paris', 'comptabilité']] }),
              ),
              Level: v.pipe(
                v.picklist(['confidential', 'regular', 'public']),
                v.metadata({ examples: ['confidential'] }),
              ),
            }),
          ),
        ]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdProviders: t.procedure
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        WithContractingPartner: v.optional(v.string()),
      }),
    )
    .output(v.array(ProviderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdProvidersAll: t.procedure
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        WithContractingPartner: v.optional(v.string()),
      }),
    )
    .output(v.array(ProviderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdSearch: t.procedure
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
                  ExcludedFolders: v.array(v.string()),
                  IncludedFolders: v.array(
                    v.pipe(v.string(), v.metadata({ examples: [['POJFA9492']] })),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdSocialRegimes: t.procedure
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        WithContractingPartner: v.optional(v.string()),
      }),
    )
    .output(v.array(SocialRegimeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdSocialRegimesAll: t.procedure
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        WithContractingPartner: v.optional(v.string()),
      }),
    )
    .output(v.array(SocialRegimeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdSpacesInvoicings: t.procedure
    .input(
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        Date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20160321,null'] }))),
      }),
    )
    .output(v.array(SpacesInvoicingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
