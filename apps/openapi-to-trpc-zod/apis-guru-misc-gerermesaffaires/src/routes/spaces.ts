import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const spacesRouter = t.router({
  getSpaces: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpaces: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesAll: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesId: t.procedure
    .input(z.object({ id: z.string().meta({ examples: ['P18784'] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        body: z.object({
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
          TemplateSpaceId: z
            .string()
            .meta({ examples: ['PHAOH8486'] })
            .exactOptional(),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdAccountingYear: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdAccountingYear: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P198746'] }),
        body: z.object({
          About: z
            .string()
            .meta({ examples: ['<b> Mon premier dossier </b>'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['ogm of the company'] })
            .exactOptional(),
          End: z
            .string()
            .meta({ examples: ['20181231'] })
            .exactOptional(),
          Home: z
            .boolean()
            .meta({ examples: ['yes'] })
            .exactOptional(),
          Keywords: z
            .array(z.string())
            .meta({ examples: [['paris', 'comptabilité']] })
            .exactOptional(),
          Level: z
            .enum(['confidential', 'regular', 'public'])
            .meta({ examples: ['confidential'] })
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
            .meta({ examples: ['20180101'] })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdCollectiveDecision: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdCollectiveDecision: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P198746'] }),
        body: z.object({
          About: z
            .string()
            .meta({ examples: ['<b> Mon premier dossier </b>'] })
            .exactOptional(),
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
            .meta({
              description:
                "for space type 'company' enums allowed are  'EGM','CGM','OGM','ConstituentAssembly','SolePartner','OtherEvent','Office','ExecutiveCommittee','Consulting','Board','PartnersMeeting' and for space type 'association' enums allowed are 'EGM','CGM','OGM','Other','Office','ExecutiveCommittee'",
              examples: ['EGM'],
            })
            .exactOptional(),
          Home: z
            .boolean()
            .meta({ examples: ['yes'] })
            .exactOptional(),
          Keywords: z
            .array(z.string())
            .meta({ examples: [['paris', 'comptabilité']] })
            .exactOptional(),
          Level: z
            .enum(['confidential', 'regular', 'public'])
            .meta({ examples: ['confidential'] })
            .exactOptional(),
        }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdCompanyEntities: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdCompanyEntities: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['T198746'] }),
        body: z.object({
          ApeCode: z
            .string()
            .meta({ examples: ['420F'] })
            .exactOptional(),
          ArchivalDate: z
            .string()
            .meta({ examples: ['20160203'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['my brother'] })
            .exactOptional(),
          LegalName: z
            .string()
            .meta({ examples: ['Mon entreprise Dupond'] })
            .exactOptional(),
          LegalStatut: z
            .string()
            .meta({ examples: ['SAS'] })
            .exactOptional(),
          Name: z
            .string()
            .meta({ examples: ['Dupond'] })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdCompanyEntitiesAll: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdCompanyEntitiesCompanyId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P15646476'] }),
        companyId: z.string().meta({ examples: ['P15646476'] }),
      }),
    )
    .output(CompanyEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesIdCompanyEntitiesCompanyId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P187867864'] }),
        companyId: z.string().meta({ examples: ['P1863763784'] }),
        body: z.object({
          ApeCode: z
            .string()
            .meta({ examples: ['420F'] })
            .exactOptional(),
          ArchivalDate: z
            .string()
            .meta({ examples: ['20160203'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['my brother'] })
            .exactOptional(),
          LegalName: z
            .string()
            .meta({ examples: ['Mon entreprise Dupond'] })
            .exactOptional(),
          LegalStatut: z
            .string()
            .meta({ examples: ['SAS'] })
            .exactOptional(),
          Name: z
            .string()
            .meta({ examples: ['Dupond'] })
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdCompanyEntitiesPersonIdDetails: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdCompanyEntitiesPersonIdDetails: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        personId: z.string().meta({ examples: ['P18784'] }),
        body: z.object({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesIdCompanyEntitiesPersonIdDetailsDesignation: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        personId: z.string().meta({ examples: ['P18784'] }),
        designation: z.string().meta({ examples: ['P18784'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdDocumentsDownload: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P198746'] }),
        body: z.object({
          DocumentId: z.array(z.string().meta({ examples: ['POFA872498'] })).exactOptional(),
        }),
      }),
    )
    .output(
      z.object({
        ZipFile: z
          .string()
          .meta({ examples: ['KPFKPKAAFKFJ'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdFoldersFolderIdPersonsMemberId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesIdFoldersFolderIdPersonsMemberId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        memberId: z.string().meta({ examples: ['P18784'] }),
        folderId: z.string().meta({ examples: ['T18784'] }),
        body: z.object({
          Groups: z
            .union([
              z.literal('tax'),
              z.literal('wealth management'),
              z.literal('social'),
              z.literal('social manager'),
              z.literal('purchases'),
              z.literal('sales'),
              z.literal('legal'),
              z.literal('accounting'),
            ])
            .meta({ examples: [['social', 'legal']] })
            .exactOptional(),
          IsAdmin: z
            .boolean()
            .meta({ examples: [false] })
            .exactOptional(),
          Role: z
            .enum(['collaborator', 'assistant', 'empty'])
            .meta({ examples: ['collaborator'] })
            .exactOptional(),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesIdFoldersFolderIdPersonsMemberIdActiveaccess: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        memberId: z.string().meta({ examples: ['P18784'] }),
        folderId: z.string().meta({ examples: ['T18784'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesIdFoldersFolderIdPersonsMemberIdUnactiveaccess: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        memberId: z.string().meta({ examples: ['P18784'] }),
        folderId: z.string().meta({ examples: ['T18784'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdFoldersFolderIdPersonsPersonIdGuestInSpace: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdGroups: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdGroups: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['T198746'] }),
        body: z.object({
          EndDate: z
            .string()
            .meta({ examples: ['20160203'] })
            .exactOptional(),
          Name: z
            .string()
            .meta({ examples: ['RH'] })
            .exactOptional(),
        }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdGroupsAll: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdGroupsGroupId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesIdGroupsGroupId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P187867864'] }),
        groupId: z.string().meta({ examples: ['P1863763784'] }),
        body: z.object({
          EndDate: z
            .string()
            .meta({ examples: ['20160203'] })
            .exactOptional(),
          Name: z
            .string()
            .meta({ examples: ['RH'] })
            .exactOptional(),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesIdGroupsGroupIdFoldersFolderId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P187867864'] }),
        groupId: z.string().meta({ examples: ['P1863763784'] }),
        folderId: z.string().meta({ examples: ['P1863763784'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesIdGroupsGroupIdFoldersFolderId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P187867864'] }),
        groupId: z.string().meta({ examples: ['P1863763784'] }),
        folderId: z.string().meta({ examples: ['P1863763784'] }),
        body: z.object({
          Right: z
            .enum(['read', 'write'])
            .meta({ examples: ['read'] })
            .exactOptional(),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesIdGroupsGroupIdPersonsMemberId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P187867864'] }),
        groupId: z.string().meta({ examples: ['P1863763784'] }),
        memberId: z.string().meta({ examples: ['P1863763784'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesIdGroupsGroupIdPersonsMemberId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P187867864'] }),
        groupId: z.string().meta({ examples: ['P1863763784'] }),
        memberId: z.string().meta({ examples: ['P1863763784'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdLegal: t.procedure
    .input(z.object({ id: z.string().meta({ examples: ['P18784'] }) }))
    .output(LegalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesIdLegal: t.procedure
    .input(z.object({ id: z.string().meta({ examples: ['P18784'] }), body: LegalSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdLogo: t.procedure
    .input(z.object({ id: z.string().meta({ examples: ['P18784'] }) }))
    .output(SpaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdPersons: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdPersons: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P198746'] }),
        body: z.object({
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
          ArchivalDate: z
            .string()
            .meta({ examples: ['20160203'] })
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
          Comment: z
            .string()
            .meta({ examples: ['my brother'] })
            .exactOptional(),
          Email: z
            .string()
            .meta({ examples: ['bertrand@monmail.com'] })
            .exactOptional(),
          FirstName: z
            .string()
            .meta({ examples: ['Bertrand'] })
            .exactOptional(),
          Mobile: z
            .string()
            .meta({ examples: ['+33606060606'] })
            .exactOptional(),
          Name: z
            .string()
            .meta({ examples: ['Dupond'] })
            .exactOptional(),
          Sex: z
            .enum(['male', 'female'])
            .meta({ examples: ['male'] })
            .exactOptional(),
        }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdPersonsAll: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesIdPersonsMemberIdPlayer: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdPersonsPersonId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesIdPersonsPersonId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        personId: z.string().meta({ examples: ['P18784'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesIdPersonsPersonId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        personId: z.string().meta({ examples: ['P18784'] }),
        body: z.object({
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
          ArchivalDate: z
            .string()
            .meta({ examples: ['20160203'] })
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
          Comment: z
            .string()
            .meta({ examples: ['my brother'] })
            .exactOptional(),
          Email: z
            .string()
            .meta({ examples: ['bertrand@monmail.com'] })
            .exactOptional(),
          FirstName: z
            .string()
            .meta({ examples: ['Bertrand'] })
            .exactOptional(),
          Mobile: z
            .string()
            .meta({ examples: ['+33606060606'] })
            .exactOptional(),
          Name: z
            .string()
            .meta({ examples: ['Dupond'] })
            .exactOptional(),
          Sex: z
            .enum(['male', 'female'])
            .meta({ examples: ['male'] })
            .exactOptional(),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdPersonsPersonIdDetails: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdPersonsPersonIdDetails: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        personId: z.string().meta({ examples: ['P18784'] }),
        body: z.object({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesIdPersonsPersonIdDetailsDesignation: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        personId: z.string().meta({ examples: ['P18784'] }),
        designation: z.string().meta({ examples: ['P18784'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdPersonsPersonIdFolders: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdPersonsPersonIdGroups: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P15646476'] }),
        personId: z.string().meta({ examples: ['T18784'] }),
      }),
    )
    .output(z.array(GroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdPersonsPersonIdPortfolios: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdPersonsPersonIdPortfolios: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P198746'] }),
        personId: z.string().meta({ examples: ['T18784'] }),
        body: z.object({
          About: z
            .string()
            .meta({ examples: ['<b> Mon premier dossier </b>'] })
            .exactOptional(),
          ArchivalDate: z
            .string()
            .meta({ examples: ['20160203'] })
            .exactOptional(),
          Designation: z
            .string()
            .meta({ examples: ['My Portfolio'] })
            .exactOptional(),
          Home: z
            .boolean()
            .meta({ examples: ['yes'] })
            .exactOptional(),
          Keywords: z
            .array(z.string())
            .meta({ examples: [['paris', 'comptabilité']] })
            .exactOptional(),
          Level: z
            .enum(['confidential', 'regular', 'public'])
            .meta({ examples: ['confidential'] })
            .exactOptional(),
          Name: z
            .string()
            .meta({ examples: ['Dupond'] })
            .exactOptional(),
        }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesIdPortfoliosPortfolioIdPersonsMemberId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        memberId: z.string().meta({ examples: ['P18784'] }),
        portfolioId: z.string().meta({ examples: ['T18784'] }),
        body: z.object({
          Apply: z
            .boolean()
            .meta({ examples: [true] })
            .exactOptional(),
          Groups: z
            .union([
              z.literal('tax'),
              z.literal('wealth management'),
              z.literal('social'),
              z.literal('social manager'),
              z.literal('purchases'),
              z.literal('sales'),
              z.literal('legal'),
              z.literal('accounting'),
            ])
            .meta({ examples: [['social', 'legal']] })
            .exactOptional(),
          IsAdmin: z
            .boolean()
            .meta({ examples: [false] })
            .exactOptional(),
          Role: z
            .enum(['collaborator', 'assistant', 'empty'])
            .meta({ examples: ['collaborator'] })
            .exactOptional(),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdProfessionalVehicles: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdProfessionalVehicles: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P198746'] }),
        body: z.object({
          About: z
            .string()
            .meta({ examples: ['<b> Mon premier dossier </b>'] })
            .exactOptional(),
          Brand: z
            .string()
            .meta({ examples: ['Renault'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['Peugeot Lyon'] })
            .exactOptional(),
          CompanyTax: z
            .boolean()
            .meta({ examples: [true] })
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
          Home: z
            .boolean()
            .meta({ examples: ['yes'] })
            .exactOptional(),
          Keywords: z
            .array(z.string())
            .meta({ examples: [['paris', 'clio']] })
            .exactOptional(),
          Level: z
            .enum(['confidential', 'regular', 'public'])
            .meta({ examples: ['confidential'] })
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
          Value: z
            .number()
            .meta({ examples: [1500.23] })
            .exactOptional(),
        }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdSettingsNf203Logs: t.procedure
    .input(z.object({ id: z.string().meta({ examples: ['P15646476'] }) }))
    .output(
      z.object({
        Enabled: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdSettingsNf203Logs: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P198746'] }),
        Enabled: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdStatus: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdStatus: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        body: z.object({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesIdStatusCode: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        code: z.string().meta({ examples: ['P18784'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdTaxContracts: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdTaxContracts: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P198746'] }),
        body: z.object({
          About: z
            .string()
            .meta({ examples: ['<b> Mon premier dossier </b>'] })
            .exactOptional(),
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
          Home: z
            .boolean()
            .meta({ examples: ['yes'] })
            .exactOptional(),
          Keywords: z
            .array(z.string())
            .meta({ examples: [['paris', 'comptabilité']] })
            .exactOptional(),
          Level: z
            .enum(['confidential', 'regular', 'public'])
            .meta({ examples: ['confidential'] })
            .exactOptional(),
          Start: z
            .string()
            .meta({ examples: ['20180101'] })
            .exactOptional(),
        }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdTriggers: t.procedure
    .input(z.object({ id: z.string().meta({ examples: ['P15646476'] }) }))
    .output(z.array(TriggerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdTriggersName: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P198746'] }),
        name: z.string().meta({ examples: ['collect'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesIdTriggersName: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P198746'] }),
        name: z.string().meta({ examples: ['collect'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdCommonFoldersId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdCommonFoldersId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        body: z.object({
          About: z
            .string()
            .meta({ examples: ['<b> Mon premier dossier </b>'] })
            .exactOptional(),
          ArchivalDate: z
            .string()
            .meta({ examples: ['20160203'] })
            .exactOptional(),
          Home: z
            .boolean()
            .meta({ examples: ['yes'] })
            .exactOptional(),
          Keywords: z
            .array(z.string())
            .meta({ examples: [['paris', 'comptabilité']] })
            .exactOptional(),
          Level: z
            .enum(['confidential', 'regular', 'public'])
            .meta({ examples: ['confidential'] })
            .exactOptional(),
          Name: z
            .string()
            .meta({ examples: ['Dupond'] })
            .exactOptional(),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdCompanyEntitiesIdFollowUps: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['T15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    )
    .output(z.array(FolderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdCustomers: t.procedure
    .input(
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        CustomerNumber: z.string().exactOptional(),
        WithContractingPartner: z.string().exactOptional(),
      }),
    )
    .output(z.array(CustomerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdCustomersAll: t.procedure
    .input(
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        CustomerNumber: z.string().exactOptional(),
        WithContractingPartner: z.string().exactOptional(),
      }),
    )
    .output(z.array(CustomerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdDocuments: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdDocumentsDocumentId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdDocumentsDocumentIdExtend: t.procedure
    .input(
      z.object({
        documentId: z.string().meta({ examples: ['P15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    )
    .output(
      z.array(z.intersection(DocumentSchema, z.object({ Extend: z.object({}).exactOptional() }))),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdDocumentsDocumentIdExtend: t.procedure
    .input(
      z.object({
        documentId: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        body: z.object({}),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdDocumentsDocumentIdFolders: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdDocumentsDocumentIdMailing: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdDocumentsDocumentIdMailingprice: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdDocumentsDocumentIdVersions: t.procedure
    .input(
      z.object({
        documentId: z.string().meta({ examples: ['P15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    )
    .output(z.array(DocumentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdDocumentsDocumentIdVersions: t.procedure
    .input(
      z.object({
        documentId: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        body: z.object({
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
          File: z
            .object({
              Content64Encoded: z
                .string()
                .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
                .exactOptional(),
              Name: z
                .string()
                .meta({ examples: ['MonDocument.pdf'] })
                .exactOptional(),
            })
            .exactOptional(),
          Title: z
            .string()
            .meta({ examples: ['Facture décembre'] })
            .exactOptional(),
        }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdDocumentsDocumentIdVersionsCurrent: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdDocumentsIdAccess: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdDocumentsIdAccounting: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdDocumentsIdDownload: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdEmployees: t.procedure
    .input(
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        SSNumber: z.string().exactOptional(),
        EmployeeNumber: z.string().exactOptional(),
        WithContractingPartner: z.string().exactOptional(),
      }),
    )
    .output(z.array(EmployeeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdEmployeesAll: t.procedure
    .input(
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        SSNumber: z.string().exactOptional(),
        EmployeeNumber: z.string().exactOptional(),
        WithContractingPartner: z.string().exactOptional(),
      }),
    )
    .output(z.array(EmployeeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdEmployers: t.procedure
    .input(
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        EmployeeNumber: z.string().exactOptional(),
        WithContractingPartner: z.string().exactOptional(),
      }),
    )
    .output(z.array(EmployeeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdEmployersAll: t.procedure
    .input(
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        EmployeeNumber: z.string().exactOptional(),
        WithContractingPartner: z.string().exactOptional(),
      }),
    )
    .output(z.array(EmployeeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdExtend: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdExtend: t.procedure
    .input(
      z.object({ spaceId: z.string().meta({ examples: ['P156HUFHA476'] }), body: z.object({}) }),
    )
    .output(
      z.object({
        Id: z
          .string()
          .meta({ examples: ['P1234'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFolders: t.procedure
    .input(
      z.object({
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
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    )
    .output(z.array(FolderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersAll: t.procedure
    .input(
      z.object({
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
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    )
    .output(z.array(FolderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersFolderIdBankStatementsDocumentId: t.procedure
    .input(
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
        documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersFolderIdBankStatementsDocumentId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersFolderIdContractualDocumentsDocumentId: t.procedure
    .input(
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
        documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersFolderIdContractualDocumentsDocumentId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersFolderIdCorporateTaxDeclarationsDocumentId: t.procedure
    .input(
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
        documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersFolderIdCorporateTaxDeclarationsDocumentId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersFolderIdExpenseProofsDocumentId: t.procedure
    .input(
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
        documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersFolderIdExpenseProofsDocumentId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersFolderIdExpenseReportsDocumentId: t.procedure
    .input(
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
        documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersFolderIdExpenseReportsDocumentId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersFolderIdInvoicesDocumentId: t.procedure
    .input(
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
        documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersFolderIdInvoicesDocumentId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersFolderIdNominativeSocialDeclarationsDocumentId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersFolderIdOtherTaxesDocumentId: t.procedure
    .input(
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
        documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersFolderIdOtherTaxesDocumentId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersFolderIdPayrollsDocumentId: t.procedure
    .input(
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
        documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersFolderIdPayrollsDocumentId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersFolderIdPayrollsDocumentIdRefresh: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersFolderIdPayslipsDocumentId: t.procedure
    .input(
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
        documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersFolderIdPayslipsDocumentId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersFolderIdSocialContractsDocumentId: t.procedure
    .input(
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
        documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersFolderIdSocialContractsDocumentId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersFolderIdSocialDeclarationsDocumentId: t.procedure
    .input(
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
        documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersFolderIdSocialDeclarationsDocumentId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersFolderIdVatDeclarationsDocumentId: t.procedure
    .input(
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
        documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersFolderIdVatDeclarationsDocumentId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        body: z.object({
          About: z
            .string()
            .meta({ examples: ['<b> Mon premier dossier </b>'] })
            .exactOptional(),
          Home: z
            .boolean()
            .meta({ examples: ['yes'] })
            .exactOptional(),
          Keywords: z
            .array(z.string())
            .meta({ examples: [['paris', 'comptabilité']] })
            .exactOptional(),
          Level: z
            .enum(['confidential', 'regular', 'public'])
            .meta({ examples: ['confidential'] })
            .exactOptional(),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdAccountingYear: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdAccountingYear: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        body: z.object({
          About: z
            .string()
            .meta({ examples: ['<b> Mon premier dossier </b>'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['ogm of the company'] })
            .exactOptional(),
          End: z
            .string()
            .meta({ examples: ['20181231'] })
            .exactOptional(),
          Home: z
            .boolean()
            .meta({ examples: ['yes'] })
            .exactOptional(),
          Keywords: z
            .array(z.string())
            .meta({ examples: [['paris', 'comptabilité']] })
            .exactOptional(),
          Level: z
            .enum(['confidential', 'regular', 'public'])
            .meta({ examples: ['confidential'] })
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
            .meta({ examples: ['20180101'] })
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdAccountings: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdAccountingsJournal: t.procedure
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
          .int()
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdBank: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['T15646476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    )
    .output(BankSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdBank: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdBank: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        body: z.object({
          About: z
            .string()
            .meta({ examples: ['<b> Mon premier dossier </b>'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['pieces company'] })
            .exactOptional(),
          ContractReference: z
            .string()
            .meta({ examples: ['13587449420F'] })
            .exactOptional(),
          Designation: z
            .string()
            .meta({ examples: ['client pièces détachées'] })
            .exactOptional(),
          End: z
            .string()
            .meta({ examples: ['20190101'] })
            .exactOptional(),
          Home: z
            .boolean()
            .meta({ examples: ['yes'] })
            .exactOptional(),
          Keywords: z
            .array(z.string())
            .meta({ examples: [['paris', 'comptabilité']] })
            .exactOptional(),
          Level: z
            .enum(['confidential', 'regular', 'public'])
            .meta({ examples: ['confidential'] })
            .exactOptional(),
          Start: z
            .string()
            .meta({ examples: ['20180630'] })
            .exactOptional(),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdBankStatements: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdBankStatements: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        body: z.xor([
          z.object({
            Balance: z
              .number()
              .meta({ examples: [1352.63] })
              .exactOptional(),
            DocumentId: z
              .string()
              .meta({ examples: ['PBUFBAUBF1531'] })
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
            Author: z
              .string()
              .meta({ examples: ['Antoine Dupond'] })
              .exactOptional(),
            Balance: z
              .number()
              .meta({ examples: [1352.63] })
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
            File: z
              .object({
                Content64Encoded: z
                  .string()
                  .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
                  .exactOptional(),
                Name: z
                  .string()
                  .meta({ examples: ['MonDocument.pdf'] })
                  .exactOptional(),
              })
              .exactOptional(),
            Number: z
              .number()
              .meta({ examples: ['10015848'] })
              .exactOptional(),
            StatementDate: z
              .string()
              .meta({ examples: ['20160801'] })
              .exactOptional(),
            Title: z
              .string()
              .meta({ examples: ['Facture décembre'] })
              .exactOptional(),
          }),
        ]),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdCollectiveDecision: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        body: z.object({
          About: z
            .string()
            .meta({ examples: ['<b> Mon premier dossier </b>'] })
            .exactOptional(),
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
            .meta({
              description:
                "for space type 'company' enums allowed are  'EGM','CGM','OGM','ConstituentAssembly','SolePartner','OtherEvent','Office','ExecutiveCommittee','Consulting','Board','PartnersMeeting' and for space type 'association' enums allowed are 'EGM','CGM','OGM','Other','Office','ExecutiveCommittee'",
              examples: ['EGM'],
            })
            .exactOptional(),
          Home: z
            .boolean()
            .meta({ examples: ['yes'] })
            .exactOptional(),
          Keywords: z
            .array(z.string())
            .meta({ examples: [['paris', 'comptabilité']] })
            .exactOptional(),
          Level: z
            .enum(['confidential', 'regular', 'public'])
            .meta({ examples: ['confidential'] })
            .exactOptional(),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdCommonFolders: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdCommonFolders: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        body: z.object({
          About: z
            .string()
            .meta({ examples: ['<b> Mon premier dossier </b>'] })
            .exactOptional(),
          ArchivalDate: z
            .string()
            .meta({ examples: ['20160203'] })
            .exactOptional(),
          Home: z
            .boolean()
            .meta({ examples: ['yes'] })
            .exactOptional(),
          Keywords: z
            .array(z.string())
            .meta({ examples: [['paris', 'comptabilité']] })
            .exactOptional(),
          Level: z
            .enum(['confidential', 'regular', 'public'])
            .meta({ examples: ['confidential'] })
            .exactOptional(),
          Name: z
            .string()
            .meta({ examples: ['Dupond'] })
            .exactOptional(),
          Rights: z
            .boolean()
            .meta({ examples: [true] })
            .exactOptional(),
        }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdCommonFoldersAll: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdContractingPartner: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdContractingPartnerSpace: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdContractualDocuments: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdContractualDocuments: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        body: z.xor([
          z.object({
            Amount: z
              .string()
              .meta({ examples: ['1001.36'] })
              .exactOptional(),
            Designation: z
              .string()
              .meta({ examples: ['contrat client'] })
              .exactOptional(),
            DocumentId: z
              .string()
              .meta({ examples: ['PBUFBAUBF1531'] })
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
            Amount: z
              .string()
              .meta({ examples: ['1001.36'] })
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
            Designation: z
              .string()
              .meta({ examples: ['contrat client'] })
              .exactOptional(),
            File: z
              .object({
                Content64Encoded: z
                  .string()
                  .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
                  .exactOptional(),
                Name: z
                  .string()
                  .meta({ examples: ['MonDocument.pdf'] })
                  .exactOptional(),
              })
              .exactOptional(),
            Reference: z
              .string()
              .meta({ examples: ['151465AFHIA'] })
              .exactOptional(),
            StartDate: z
              .string()
              .meta({ examples: ['20181128'] })
              .exactOptional(),
            Title: z
              .string()
              .meta({ examples: ['Facture décembre'] })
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
        ]),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdContractualRelationship: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['T15646476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    )
    .output(ContractualRelationshipSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdCoporateTaxDeclarations: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdCoporateTaxDeclarations: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        body: z.xor([
          z.object({
            Amount: z
              .float32()
              .meta({ examples: [132.63] })
              .exactOptional(),
            DeclarationDate: z
              .string()
              .meta({ examples: ['20160801'] })
              .exactOptional(),
            DocumentId: z
              .string()
              .meta({ examples: ['PBUFBAUBF1531'] })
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
            Amount: z
              .float32()
              .meta({ examples: [132.63] })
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
            DeclarationDate: z
              .string()
              .meta({ examples: ['20160801'] })
              .exactOptional(),
            File: z
              .object({
                Content64Encoded: z
                  .string()
                  .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
                  .exactOptional(),
                Name: z
                  .string()
                  .meta({ examples: ['MonDocument.pdf'] })
                  .exactOptional(),
              })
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
            Title: z
              .string()
              .meta({ examples: ['Facture décembre'] })
              .exactOptional(),
          }),
        ]),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdCustomer: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdCustomer: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdCustomer: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        body: z.object({
          About: z
            .string()
            .meta({ examples: ['<b> Mon premier dossier </b>'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['pieces company'] })
            .exactOptional(),
          CustomerNumber: z
            .string()
            .meta({ examples: ['13587449420F'] })
            .exactOptional(),
          Designation: z
            .string()
            .meta({ examples: ['client pièces détachées'] })
            .exactOptional(),
          End: z
            .string()
            .meta({ examples: ['20190101'] })
            .exactOptional(),
          Home: z
            .boolean()
            .meta({ examples: ['yes'] })
            .exactOptional(),
          KeepOld: z
            .boolean()
            .meta({ examples: [true] })
            .exactOptional(),
          Keywords: z
            .array(z.string())
            .meta({ examples: [['paris', 'comptabilité']] })
            .exactOptional(),
          Level: z
            .enum(['confidential', 'regular', 'public'])
            .meta({ examples: ['confidential'] })
            .exactOptional(),
          PortfolioId: z
            .string()
            .meta({ examples: ['T1OJFOAZ7449420F'] })
            .exactOptional(),
          SecondaryPortfolioId: z
            .string()
            .meta({ examples: ['T1OJFOAZ7449420F'] })
            .exactOptional(),
          Start: z
            .string()
            .meta({ examples: ['20180630'] })
            .exactOptional(),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdDeliveriesJournal: t.procedure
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
          .int()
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdDocuments: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdDocuments: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        body: z.xor([
          z.object({
            DocumentId: z
              .string()
              .meta({ examples: ['PBUFBAUBF1531'] })
              .exactOptional(),
          }),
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
            File: z
              .object({
                Content64Encoded: z
                  .string()
                  .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
                  .exactOptional(),
                Name: z
                  .string()
                  .meta({ examples: ['MonDocument.pdf'] })
                  .exactOptional(),
              })
              .exactOptional(),
            Title: z
              .string()
              .meta({ examples: ['Facture décembre'] })
              .exactOptional(),
          }),
        ]),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdDocumentsDocumentIdDetach: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdEmployee: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['T15646476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    )
    .output(EmployeeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdEmployee: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdEmployee: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        body: z.object({
          About: z
            .string()
            .meta({ examples: ['<b> Mon premier dossier </b>'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['pieces company'] })
            .exactOptional(),
          ContractType: z
            .string()
            .meta({ examples: ['01'] })
            .exactOptional(),
          EmployeeNumber: z
            .string()
            .meta({ examples: ['13587FAZCD420F'] })
            .exactOptional(),
          End: z
            .string()
            .meta({ examples: ['20190101'] })
            .exactOptional(),
          Function: z
            .string()
            .meta({ examples: ['commercial'] })
            .exactOptional(),
          Home: z
            .boolean()
            .meta({ examples: ['yes'] })
            .exactOptional(),
          Keywords: z
            .array(z.string())
            .meta({ examples: [['paris', 'comptabilité']] })
            .exactOptional(),
          Level: z
            .enum(['confidential', 'regular', 'public'])
            .meta({ examples: ['confidential'] })
            .exactOptional(),
          PostalMail: z
            .boolean()
            .meta({ examples: [true] })
            .exactOptional(),
          SSNumber: z
            .string()
            .meta({ examples: ['1542012365985215'] })
            .exactOptional(),
          Start: z
            .string()
            .meta({ examples: ['20180630'] })
            .exactOptional(),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdExpenseProofs: t.procedure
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
          .boolean()
          .meta({ examples: ['1'] })
          .exactOptional(),
        Range: z
          .string()
          .meta({ examples: ['10-19'] })
          .exactOptional(),
      }),
    )
    .output(z.array(ExpenseProofSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdExpenseProofs: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        body: z.xor([
          z.object({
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
            DocumentId: z
              .string()
              .meta({ examples: ['PBUFBAUBF1531'] })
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
          z.object({
            Account: z
              .enum(['CAB', 'IKM', 'PRK', 'TXI', 'VOY', 'PTT', 'FHR', 'DIV', 'RES'])
              .meta({ examples: ['CAB'] })
              .exactOptional(),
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
            ArchivalDate: z
              .string()
              .meta({ examples: [20211231] })
              .exactOptional(),
            Author: z
              .string()
              .meta({ examples: ['Antoine Dupond'] })
              .exactOptional(),
            BeforeVAT: z
              .number()
              .meta({ examples: [1000] })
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
            ExpenseDate: z
              .string()
              .meta({ examples: ['20200202'] })
              .exactOptional(),
            ExpenseReportId: z
              .string()
              .meta({ examples: ['PFOIAHF874984'] })
              .exactOptional(),
            File: z
              .object({
                Content64Encoded: z
                  .string()
                  .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
                  .exactOptional(),
                Name: z
                  .string()
                  .meta({ examples: ['MonDocument.pdf'] })
                  .exactOptional(),
              })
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
            Title: z
              .string()
              .meta({ examples: ['Facture décembre'] })
              .exactOptional(),
            VAT: z
              .number()
              .meta({ examples: [19.5] })
              .exactOptional(),
          }),
        ]),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdExpenseReports: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdExpenseReports: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        body: z.xor([
          z.object({
            BeforeVAT: z
              .number()
              .meta({ examples: [1000] })
              .exactOptional(),
            Date: z
              .string()
              .meta({ examples: ['20161203'] })
              .exactOptional(),
            DocumentId: z
              .string()
              .meta({ examples: ['PBUFBAUBF1531'] })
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
            Author: z
              .string()
              .meta({ examples: ['Antoine Dupond'] })
              .exactOptional(),
            BeforeVAT: z
              .number()
              .meta({ examples: [1000] })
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
            ExpenseDate: z
              .string()
              .meta({ examples: ['20200202'] })
              .exactOptional(),
            File: z
              .object({
                Content64Encoded: z
                  .string()
                  .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
                  .exactOptional(),
                Name: z
                  .string()
                  .meta({ examples: ['MonDocument.pdf'] })
                  .exactOptional(),
              })
              .exactOptional(),
            InclVAT: z
              .number()
              .meta({ examples: [1200] })
              .exactOptional(),
            ProcessingDate: z
              .string()
              .meta({ examples: ['20200203'] })
              .exactOptional(),
            Title: z
              .string()
              .meta({ examples: ['Facture décembre'] })
              .exactOptional(),
            VAT: z
              .number()
              .meta({ examples: [19.5] })
              .exactOptional(),
          }),
        ]),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdExpenseReportsExpenseReportIdExpenseProofs: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdInsurance: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['T15646476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    )
    .output(InsuranceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdInsurance: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdInsurance: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        body: z.object({
          About: z
            .string()
            .meta({ examples: ['<b> Mon premier dossier </b>'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['pieces company'] })
            .exactOptional(),
          CustomerNumber: z
            .string()
            .meta({ examples: ['13587449420F'] })
            .exactOptional(),
          Designation: z
            .string()
            .meta({ examples: ['client pièces détachées'] })
            .exactOptional(),
          End: z
            .string()
            .meta({ examples: ['20190101'] })
            .exactOptional(),
          Home: z
            .boolean()
            .meta({ examples: ['yes'] })
            .exactOptional(),
          Keywords: z
            .array(z.string())
            .meta({ examples: [['paris', 'comptabilité']] })
            .exactOptional(),
          Level: z
            .enum(['confidential', 'regular', 'public'])
            .meta({ examples: ['confidential'] })
            .exactOptional(),
          PolicyNumber: z
            .string()
            .meta({ examples: ['1358'] })
            .exactOptional(),
          Start: z
            .string()
            .meta({ examples: ['20180630'] })
            .exactOptional(),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdInvoices: t.procedure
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
          .number()
          .meta({ examples: ['100.50,123.69'] })
          .exactOptional(),
        BeforeVAT: z
          .number()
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdInvoices: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        body: z.xor([
          z.object({
            BeforeVAT: z
              .number()
              .meta({ examples: [1000] })
              .exactOptional(),
            Date: z
              .string()
              .meta({ examples: ['20161203'] })
              .exactOptional(),
            DocumentId: z
              .string()
              .meta({ examples: ['PBUFBAUBF1531'] })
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
            Author: z
              .string()
              .meta({ examples: ['Antoine Dupond'] })
              .exactOptional(),
            BeforeVAT: z
              .number()
              .meta({ examples: [1000] })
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
            DueDate: z
              .string()
              .meta({ examples: [20190130] })
              .exactOptional(),
            File: z
              .object({
                Content64Encoded: z
                  .string()
                  .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
                  .exactOptional(),
                Name: z
                  .string()
                  .meta({ examples: ['MonDocument.pdf'] })
                  .exactOptional(),
              })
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
            Title: z
              .string()
              .meta({ examples: ['Facture décembre'] })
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
        ]),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdLegalEntity: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdLoan: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['T15646476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    )
    .output(LoanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdLoan: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdLoan: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        body: z.object({
          About: z
            .string()
            .meta({ examples: ['<b> Mon premier dossier </b>'] })
            .exactOptional(),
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
          Comment: z
            .string()
            .meta({ examples: ['pieces company'] })
            .exactOptional(),
          Designation: z
            .string()
            .meta({ examples: ['emprunt entreprise'] })
            .exactOptional(),
          DueAmount: z
            .float32()
            .meta({ examples: [1000.6] })
            .exactOptional(),
          End: z
            .string()
            .meta({ examples: ['20190101'] })
            .exactOptional(),
          Home: z
            .boolean()
            .meta({ examples: ['yes'] })
            .exactOptional(),
          Keywords: z
            .array(z.string())
            .meta({ examples: [['paris', 'comptabilité']] })
            .exactOptional(),
          Level: z
            .enum(['confidential', 'regular', 'public'])
            .meta({ examples: ['confidential'] })
            .exactOptional(),
          MonthsNumber: z
            .number()
            .meta({ examples: [12] })
            .exactOptional(),
          Rate: z
            .float32()
            .meta({ examples: [2.5] })
            .exactOptional(),
          Start: z
            .string()
            .meta({ examples: ['20180630'] })
            .exactOptional(),
          TotalCost: z
            .float32()
            .meta({ examples: [10200] })
            .exactOptional(),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdMessages: t.procedure
    .input(
      z.object({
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
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        id: z.string().meta({ examples: ['P18784'] }),
      }),
    )
    .output(z.array(MessageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdMessages: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        body: z.object({
          Level: z
            .enum(['confidential', 'regular'])
            .meta({ examples: ['confidential'] })
            .exactOptional(),
          MessageDate: z
            .string()
            .meta({ examples: ['20160203'] })
            .exactOptional(),
          Notify: z
            .object({
              How: z
                .enum(['std', 'mail', 'sms'])
                .meta({ examples: ['sms'] })
                .exactOptional(),
              MemberIds: z
                .array(z.string().meta({ examples: [['PJOFJAFJAOJ', 'PJFJAPJF']] }))
                .exactOptional(),
            })
            .exactOptional(),
          Text: z
            .string()
            .meta({ examples: ['<p> hello world </p>'] })
            .exactOptional(),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdMessagesMessageId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdMessagesMessageId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        messageId: z.string().meta({ examples: ['TJOFJAFA8Y'] }),
        body: z.object({
          Level: z
            .enum(['confidential', 'regular'])
            .meta({ examples: ['confidential'] })
            .exactOptional(),
          MessageDate: z
            .string()
            .meta({ examples: ['20160203'] })
            .exactOptional(),
          Notify: z
            .object({
              How: z
                .enum(['std', 'mail', 'sms'])
                .meta({ examples: ['sms'] })
                .exactOptional(),
              MemberIds: z
                .array(z.string().meta({ examples: [['PJOFJAFJAOJ', 'PJFJAPJF']] }))
                .exactOptional(),
            })
            .exactOptional(),
          Text: z
            .string()
            .meta({ examples: ['<p> hello world </p>'] })
            .exactOptional(),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdNominativeSocialDeclarations: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdOtherTaxes: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdOtherTaxes: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        body: z.xor([
          z.object({
            Amount: z
              .float32()
              .meta({ examples: [132.63] })
              .exactOptional(),
            DeclarationDate: z
              .string()
              .meta({ examples: ['20160801'] })
              .exactOptional(),
            DocumentId: z
              .string()
              .meta({ examples: ['PBUFBAUBF1531'] })
              .exactOptional(),
            Reference: z
              .string()
              .meta({ examples: ['décla CFE'] })
              .exactOptional(),
          }),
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
            Amount: z
              .float32()
              .meta({ examples: [132.63] })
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
            DeclarationDate: z
              .string()
              .meta({ examples: ['20160801'] })
              .exactOptional(),
            File: z
              .object({
                Content64Encoded: z
                  .string()
                  .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
                  .exactOptional(),
                Name: z
                  .string()
                  .meta({ examples: ['MonDocument.pdf'] })
                  .exactOptional(),
              })
              .exactOptional(),
            Reference: z
              .string()
              .meta({ examples: ['décla CFE'] })
              .exactOptional(),
            Title: z
              .string()
              .meta({ examples: ['Facture décembre'] })
              .exactOptional(),
          }),
        ]),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdPasswords: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdPasswords: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        body: z.object({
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
            .meta({ examples: ['www.google.fr'] })
            .exactOptional(),
          Password: z
            .string()
            .meta({ examples: ['azerty'] })
            .exactOptional(),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdPasswordsPasswordId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdPasswordsPasswordId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        passwordId: z.string().meta({ examples: ['TJOFJAFA8Y'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdPasswordsPasswordId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        passwordId: z.string().meta({ examples: ['TJOFJAFA8Y'] }),
        body: z.object({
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
            .meta({ examples: ['www.google.fr'] })
            .exactOptional(),
          Password: z
            .string()
            .meta({ examples: ['azerty'] })
            .exactOptional(),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdPayrolls: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdPayrolls: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        body: z.xor([
          z.object({
            Begin: z
              .string()
              .meta({ examples: ['20160801'] })
              .exactOptional(),
            DocumentId: z
              .string()
              .meta({ examples: ['PBUFBAUBF1531'] })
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
            Author: z
              .string()
              .meta({ examples: ['Antoine Dupond'] })
              .exactOptional(),
            Begin: z
              .string()
              .meta({ examples: ['20160801'] })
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
            File: z
              .object({
                Content64Encoded: z
                  .string()
                  .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
                  .exactOptional(),
                Name: z
                  .string()
                  .meta({ examples: ['MonDocument.pdf'] })
                  .exactOptional(),
              })
              .exactOptional(),
            NetAmount: z
              .float32()
              .meta({ examples: [1005.63] })
              .exactOptional(),
            Title: z
              .string()
              .meta({ examples: ['Facture décembre'] })
              .exactOptional(),
            TotalGrossAmount: z
              .float32()
              .meta({ examples: [1548.63] })
              .exactOptional(),
          }),
        ]),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdPayrollsPayrollIdNominativeSocialDeclaration: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        payrollId: z.string().meta({ examples: ['P156HUFHA476'] }),
        body: z.xor([
          z.object({
            DocumentId: z
              .string()
              .meta({ examples: ['PBUFBAUBF1531'] })
              .exactOptional(),
          }),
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
            File: z
              .object({
                Content64Encoded: z
                  .string()
                  .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
                  .exactOptional(),
                Name: z
                  .string()
                  .meta({ examples: ['MonDocument.pdf'] })
                  .exactOptional(),
              })
              .exactOptional(),
            Title: z
              .string()
              .meta({ examples: ['Facture décembre'] })
              .exactOptional(),
          }),
        ]),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdPayrollsPayrollIdNominativeSocialDeclaration: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        payrollId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdPayslips: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdPayslips: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        body: z.xor([
          z.object({
            Begin: z
              .string()
              .meta({ examples: ['20160801'] })
              .exactOptional(),
            DocumentId: z
              .string()
              .meta({ examples: ['PBUFBAUBF1531'] })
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
            Author: z
              .string()
              .meta({ examples: ['Antoine Dupond'] })
              .exactOptional(),
            Begin: z
              .string()
              .meta({ examples: ['20160801'] })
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
            File: z
              .object({
                Content64Encoded: z
                  .string()
                  .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
                  .exactOptional(),
                Name: z
                  .string()
                  .meta({ examples: ['MonDocument.pdf'] })
                  .exactOptional(),
              })
              .exactOptional(),
            FixedGrossAmount: z
              .float32()
              .meta({ examples: [1352.63] })
              .exactOptional(),
            NetAmount: z
              .float32()
              .meta({ examples: [1005.63] })
              .exactOptional(),
            Title: z
              .string()
              .meta({ examples: ['Facture décembre'] })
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
        ]),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdPortfolioPortfolioId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        portfolioId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdProfessionalVehicle: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdProfessionalVehicle: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        body: z.object({
          About: z
            .string()
            .meta({ examples: ['<b> Mon premier dossier </b>'] })
            .exactOptional(),
          Brand: z
            .string()
            .meta({ examples: ['Renault'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['Peugeot Lyon'] })
            .exactOptional(),
          CompanyTax: z
            .boolean()
            .meta({ examples: [true] })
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
          Home: z
            .boolean()
            .meta({ examples: ['yes'] })
            .exactOptional(),
          Keywords: z
            .array(z.string())
            .meta({ examples: [['paris', 'clio']] })
            .exactOptional(),
          Level: z
            .enum(['confidential', 'regular', 'public'])
            .meta({ examples: ['confidential'] })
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
          Value: z
            .number()
            .meta({ examples: [1500.23] })
            .exactOptional(),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdProvider: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['T15646476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    )
    .output(ProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdProvider: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdProvider: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        body: z.object({
          About: z
            .string()
            .meta({ examples: ['<b> Mon premier dossier </b>'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['pieces company'] })
            .exactOptional(),
          Designation: z
            .string()
            .meta({ examples: ['client pièces détachées'] })
            .exactOptional(),
          End: z
            .string()
            .meta({ examples: ['20190101'] })
            .exactOptional(),
          Home: z
            .boolean()
            .meta({ examples: ['yes'] })
            .exactOptional(),
          Keywords: z
            .array(z.string())
            .meta({ examples: [['paris', 'comptabilité']] })
            .exactOptional(),
          Level: z
            .enum(['confidential', 'regular', 'public'])
            .meta({ examples: ['confidential'] })
            .exactOptional(),
          ProviderNumber: z
            .string()
            .meta({ examples: ['13587449420F'] })
            .exactOptional(),
          Start: z
            .string()
            .meta({ examples: ['20180630'] })
            .exactOptional(),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdRequiredDocuments: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentid: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        requireddocumentid: z.string().meta({ examples: ['T156HUFHA476'] }),
        body: z.object({
          File: z
            .object({
              Content64Encoded: z
                .string()
                .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
                .exactOptional(),
              Name: z
                .string()
                .meta({ examples: ['MonDocument.pdf'] })
                .exactOptional(),
            })
            .exactOptional(),
        }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentid: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        requireddocumentid: z.string().meta({ examples: ['T156HUFHA476'] }),
        body: z.object({
          Status: z
            .enum(['waiting', 'ended', 'validated'])
            .meta({ examples: ['waiting'] })
            .exactOptional(),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentidDocumentsDocumentId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        requireddocumentid: z.string().meta({ examples: ['T156HUFHA476'] }),
        documentId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdSections: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdSocialContracts: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdSocialContracts: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        body: z.xor([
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
            DocumentId: z
              .string()
              .meta({ examples: ['PBUFBAUBF1531'] })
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
            Date: z
              .string()
              .meta({ examples: ['20161203'] })
              .exactOptional(),
            File: z
              .object({
                Content64Encoded: z
                  .string()
                  .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
                  .exactOptional(),
                Name: z
                  .string()
                  .meta({ examples: ['MonDocument.pdf'] })
                  .exactOptional(),
              })
              .exactOptional(),
            Position: z
              .string()
              .meta({ examples: ['cadre'] })
              .exactOptional(),
            Title: z
              .string()
              .meta({ examples: ['Facture décembre'] })
              .exactOptional(),
            WageDevelopments: z
              .float32()
              .meta({ examples: [1548.63] })
              .exactOptional(),
          }),
        ]),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdSocialDeclarations: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdSocialDeclarations: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        body: z.xor([
          z.object({
            Amount: z
              .float32()
              .meta({ examples: [132.63] })
              .exactOptional(),
            DeclarationDate: z
              .string()
              .meta({ examples: ['20160801'] })
              .exactOptional(),
            DocumentId: z
              .string()
              .meta({ examples: ['PBUFBAUBF1531'] })
              .exactOptional(),
          }),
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
            Amount: z
              .float32()
              .meta({ examples: [132.63] })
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
            DeclarationDate: z
              .string()
              .meta({ examples: ['20160801'] })
              .exactOptional(),
            File: z
              .object({
                Content64Encoded: z
                  .string()
                  .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
                  .exactOptional(),
                Name: z
                  .string()
                  .meta({ examples: ['MonDocument.pdf'] })
                  .exactOptional(),
              })
              .exactOptional(),
            Title: z
              .string()
              .meta({ examples: ['Facture décembre'] })
              .exactOptional(),
          }),
        ]),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdSocialRegimes: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['T15646476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    )
    .output(SocialRegimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdSocialRegimes: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdSocialRegimes: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        body: z.object({
          About: z
            .string()
            .meta({ examples: ['<b> Mon premier dossier </b>'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['pieces company'] })
            .exactOptional(),
          Designation: z
            .string()
            .meta({ examples: ['client pièces détachées'] })
            .exactOptional(),
          End: z
            .string()
            .meta({ examples: ['20190101'] })
            .exactOptional(),
          Home: z
            .boolean()
            .meta({ examples: ['yes'] })
            .exactOptional(),
          Keywords: z
            .array(z.string())
            .meta({ examples: [['paris', 'comptabilité']] })
            .exactOptional(),
          Level: z
            .enum(['confidential', 'regular', 'public'])
            .meta({ examples: ['confidential'] })
            .exactOptional(),
          Periodicity: z
            .enum(['monthly', 'quarterly', 'half-yearly', 'annual', 'null'])
            .meta({ examples: ['monthly'] })
            .exactOptional(),
          Start: z
            .string()
            .meta({ examples: ['20180630'] })
            .exactOptional(),
          Type: z
            .enum(['mandatory', 'optional', 'null'])
            .meta({ examples: ['mandatory'] })
            .exactOptional(),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdSumInvoices: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['T15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        Number: z
          .string()
          .meta({ examples: [23585] })
          .exactOptional(),
        InclVat: z
          .number()
          .meta({ examples: ['100.50,101.50'] })
          .exactOptional(),
        BeforeVAT: z
          .number()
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdTaxContract: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdTaxContract: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        body: z.object({
          About: z
            .string()
            .meta({ examples: ['<b> Mon premier dossier </b>'] })
            .exactOptional(),
          ArchivalDate: z
            .string()
            .meta({ examples: ['20160203'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['pieces company'] })
            .exactOptional(),
          Designation: z
            .string()
            .meta({ examples: ['taxes foncières'] })
            .exactOptional(),
          End: z
            .string()
            .meta({ examples: ['20190101'] })
            .exactOptional(),
          Home: z
            .boolean()
            .meta({ examples: ['yes'] })
            .exactOptional(),
          Keywords: z
            .array(z.string())
            .meta({ examples: [['paris', 'comptabilité']] })
            .exactOptional(),
          Level: z
            .enum(['confidential', 'regular', 'public'])
            .meta({ examples: ['confidential'] })
            .exactOptional(),
          Start: z
            .string()
            .meta({ examples: ['20180630'] })
            .exactOptional(),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdVatDeclarations: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdVatDeclarations: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        body: z.xor([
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
            DocumentId: z
              .string()
              .meta({ examples: ['PBUFBAUBF1531'] })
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
            Author: z
              .string()
              .meta({ examples: ['Antoine Dupond'] })
              .exactOptional(),
            Begin: z
              .string()
              .meta({ examples: ['20160801'] })
              .exactOptional(),
            Code: z
              .string()
              .meta({ examples: ['COD'] })
              .exactOptional(),
            CollectedVAT: z
              .float32()
              .meta({ examples: [1548.63] })
              .exactOptional(),
            Comment: z
              .string()
              .meta({ examples: ['my document'] })
              .exactOptional(),
            CreditVAT: z
              .float32()
              .meta({ examples: [400.5] })
              .exactOptional(),
            Date: z
              .string()
              .meta({ examples: ['20161203'] })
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
            File: z
              .object({
                Content64Encoded: z
                  .string()
                  .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
                  .exactOptional(),
                Name: z
                  .string()
                  .meta({ examples: ['MonDocument.pdf'] })
                  .exactOptional(),
              })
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
            Title: z
              .string()
              .meta({ examples: ['Facture décembre'] })
              .exactOptional(),
          }),
        ]),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdDocumentClass: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['T15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        documentClass: z.string().meta({ examples: ['birthCertificate'] }),
      }),
    )
    .output(z.array(DocumentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdDocumentClass: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        documentClass: z.string().meta({ examples: ['birthCertificate'] }),
        body: z.xor([
          z.object({
            DocumentId: z
              .string()
              .meta({ examples: ['PBUFBAUBF1531'] })
              .exactOptional(),
          }),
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
            File: z
              .object({
                Content64Encoded: z
                  .string()
                  .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
                  .exactOptional(),
                Name: z
                  .string()
                  .meta({ examples: ['MonDocument.pdf'] })
                  .exactOptional(),
              })
              .exactOptional(),
            Title: z
              .string()
              .meta({ examples: ['Facture décembre'] })
              .exactOptional(),
          }),
        ]),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdDocumentClass: t.procedure
    .input(
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        id: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
        documentClass: z.string().meta({ examples: ['birthCertificate'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdBanks: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['T15646476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    )
    .output(z.array(BankSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdLegalEntitiesIdBanks: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['T1987HGFA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        body: z.object({
          About: z
            .string()
            .meta({ examples: ['<b> Mon premier dossier </b>'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['pieces company'] })
            .exactOptional(),
          ContractReference: z
            .string()
            .meta({ examples: ['13587449420F'] })
            .exactOptional(),
          Designation: z
            .string()
            .meta({ examples: ['client pièces détachées'] })
            .exactOptional(),
          End: z
            .string()
            .meta({ examples: ['20190101'] })
            .exactOptional(),
          Home: z
            .boolean()
            .meta({ examples: ['yes'] })
            .exactOptional(),
          Keywords: z
            .array(z.string())
            .meta({ examples: [['paris', 'comptabilité']] })
            .exactOptional(),
          Level: z
            .enum(['confidential', 'regular', 'public'])
            .meta({ examples: ['confidential'] })
            .exactOptional(),
          Start: z
            .string()
            .meta({ examples: ['20180630'] })
            .exactOptional(),
        }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdBanksAll: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['T15646476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    )
    .output(z.array(BankSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdContracts: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['T15646476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    )
    .output(z.array(ContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdContractualRelationships: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['T15646476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    )
    .output(z.array(ContractualRelationshipSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdContractualRelationshipsAll: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['T15646476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    )
    .output(z.array(ContractualRelationshipSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdCustomers: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['T15646476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    )
    .output(z.array(CustomerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdLegalEntitiesIdCustomers: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['T1987HGFA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        body: z.object({
          About: z
            .string()
            .meta({ examples: ['<b> Mon premier dossier </b>'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['pieces company'] })
            .exactOptional(),
          CustomerNumber: z
            .string()
            .meta({ examples: ['13587449420F'] })
            .exactOptional(),
          Designation: z
            .string()
            .meta({ examples: ['client pièces détachées'] })
            .exactOptional(),
          End: z
            .string()
            .meta({ examples: ['20190101'] })
            .exactOptional(),
          Home: z
            .boolean()
            .meta({ examples: ['yes'] })
            .exactOptional(),
          Keywords: z
            .array(z.string())
            .meta({ examples: [['paris', 'comptabilité']] })
            .exactOptional(),
          Level: z
            .enum(['confidential', 'regular', 'public'])
            .meta({ examples: ['confidential'] })
            .exactOptional(),
          PortfolioId: z
            .string()
            .meta({ examples: ['T1OJFOAZ7449420F'] })
            .exactOptional(),
          Start: z
            .string()
            .meta({ examples: ['20180630'] })
            .exactOptional(),
        }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdCustomersAll: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['T15646476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    )
    .output(z.array(CustomerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdInsurances: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['T15646476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    )
    .output(z.array(InsuranceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdLegalEntitiesIdInsurances: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['T1987HGFA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        body: z.object({
          About: z
            .string()
            .meta({ examples: ['<b> Mon premier dossier </b>'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['pieces company'] })
            .exactOptional(),
          CustomerNumber: z
            .string()
            .meta({ examples: ['13587449420F'] })
            .exactOptional(),
          Designation: z
            .string()
            .meta({ examples: ['client pièces détachées'] })
            .exactOptional(),
          End: z
            .string()
            .meta({ examples: ['20190101'] })
            .exactOptional(),
          Home: z
            .boolean()
            .meta({ examples: ['yes'] })
            .exactOptional(),
          Keywords: z
            .array(z.string())
            .meta({ examples: [['paris', 'comptabilité']] })
            .exactOptional(),
          Level: z
            .enum(['confidential', 'regular', 'public'])
            .meta({ examples: ['confidential'] })
            .exactOptional(),
          PolicyNumber: z
            .string()
            .meta({ examples: ['1358'] })
            .exactOptional(),
          Start: z
            .string()
            .meta({ examples: ['20180630'] })
            .exactOptional(),
        }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdInsurancesAll: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['T15646476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    )
    .output(z.array(InsuranceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdLoans: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['T15646476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    )
    .output(z.array(LoanSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdLegalEntitiesIdLoans: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['T1987HGFA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        body: z.object({
          About: z
            .string()
            .meta({ examples: ['<b> Mon premier dossier </b>'] })
            .exactOptional(),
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
          Comment: z
            .string()
            .meta({ examples: ['pieces company'] })
            .exactOptional(),
          Designation: z
            .string()
            .meta({ examples: ['emprunt entreprise'] })
            .exactOptional(),
          DueAmount: z
            .float32()
            .meta({ examples: [1000.6] })
            .exactOptional(),
          End: z
            .string()
            .meta({ examples: ['20190101'] })
            .exactOptional(),
          Home: z
            .boolean()
            .meta({ examples: ['yes'] })
            .exactOptional(),
          Keywords: z
            .array(z.string())
            .meta({ examples: [['paris', 'comptabilité']] })
            .exactOptional(),
          Level: z
            .enum(['confidential', 'regular', 'public'])
            .meta({ examples: ['confidential'] })
            .exactOptional(),
          MonthsNumber: z
            .number()
            .meta({ examples: [12] })
            .exactOptional(),
          Rate: z
            .float32()
            .meta({ examples: [2.5] })
            .exactOptional(),
          Start: z
            .string()
            .meta({ examples: ['20180630'] })
            .exactOptional(),
          TotalCost: z
            .float32()
            .meta({ examples: [10200] })
            .exactOptional(),
        }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdLoansAll: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['T15646476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    )
    .output(z.array(LoanSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdProviders: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P15646476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    )
    .output(z.array(ProviderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdLegalEntitiesIdProviders: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P1987HGFA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        body: z.object({
          About: z
            .string()
            .meta({ examples: ['<b> Mon premier dossier </b>'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['pieces company'] })
            .exactOptional(),
          Designation: z
            .string()
            .meta({ examples: ['client pièces détachées'] })
            .exactOptional(),
          End: z
            .string()
            .meta({ examples: ['20190101'] })
            .exactOptional(),
          Home: z
            .boolean()
            .meta({ examples: ['yes'] })
            .exactOptional(),
          Keywords: z
            .array(z.string())
            .meta({ examples: [['paris', 'comptabilité']] })
            .exactOptional(),
          Level: z
            .enum(['confidential', 'regular', 'public'])
            .meta({ examples: ['confidential'] })
            .exactOptional(),
          ProviderNumber: z
            .string()
            .meta({ examples: ['13587449420F'] })
            .exactOptional(),
          Start: z
            .string()
            .meta({ examples: ['20180630'] })
            .exactOptional(),
        }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdProvidersAll: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P15646476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    )
    .output(z.array(ProviderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdSocialRegimes: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P15646476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    )
    .output(z.array(SocialRegimeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdLegalEntitiesIdSocialRegimes: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P1987HGFA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        body: z.object({
          About: z
            .string()
            .meta({ examples: ['<b> Mon premier dossier </b>'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['pieces company'] })
            .exactOptional(),
          Designation: z
            .string()
            .meta({ examples: ['client pièces détachées'] })
            .exactOptional(),
          End: z
            .string()
            .meta({ examples: ['20190101'] })
            .exactOptional(),
          Home: z
            .boolean()
            .meta({ examples: ['yes'] })
            .exactOptional(),
          Keywords: z
            .array(z.string())
            .meta({ examples: [['paris', 'comptabilité']] })
            .exactOptional(),
          Level: z
            .enum(['confidential', 'regular', 'public'])
            .meta({ examples: ['confidential'] })
            .exactOptional(),
          Periodicity: z
            .enum(['monthly', 'quarterly', 'half-yearly', 'annual', 'null'])
            .meta({ examples: ['monthly'] })
            .exactOptional(),
          Start: z
            .string()
            .meta({ examples: ['20180630'] })
            .exactOptional(),
          Type: z
            .enum(['mandatory', 'optional', 'null'])
            .meta({ examples: ['mandatory'] })
            .exactOptional(),
        }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdSocialRegimesAll: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P15646476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    )
    .output(z.array(SocialRegimeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLoans: t.procedure
    .input(z.object({ spaceId: z.string().meta({ examples: ['P156HUFHA476'] }) }))
    .output(z.array(LoanSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLoansAll: t.procedure
    .input(z.object({ spaceId: z.string().meta({ examples: ['P156HUFHA476'] }) }))
    .output(z.array(LoanSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdPersonsIdCallForDocument: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdPersonsIdCallForDocument: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdPersonsIdEmployees: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P15HBGUFA76'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    )
    .output(z.array(EmployeeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdPersonsIdEmployees: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P198JFUAFA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        body: z.object({
          About: z
            .string()
            .meta({ examples: ['<b> Mon premier dossier </b>'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['pieces company'] })
            .exactOptional(),
          ContractType: z
            .string()
            .meta({ examples: ['01'] })
            .exactOptional(),
          EmployeeNumber: z
            .string()
            .meta({ examples: ['13587FAZCD420F'] })
            .exactOptional(),
          End: z
            .string()
            .meta({ examples: ['20190101'] })
            .exactOptional(),
          Function: z
            .string()
            .meta({ examples: ['commercial'] })
            .exactOptional(),
          Home: z
            .boolean()
            .meta({ examples: ['yes'] })
            .exactOptional(),
          Keywords: z
            .array(z.string())
            .meta({ examples: [['paris', 'comptabilité']] })
            .exactOptional(),
          Level: z
            .enum(['confidential', 'regular', 'public'])
            .meta({ examples: ['confidential'] })
            .exactOptional(),
          PostalMail: z
            .boolean()
            .meta({ examples: [true] })
            .exactOptional(),
          SSNumber: z
            .string()
            .meta({ examples: ['1542012365985215'] })
            .exactOptional(),
          Start: z
            .string()
            .meta({ examples: ['20180630'] })
            .exactOptional(),
        }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdPersonsIdEmployeesAll: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P15HBGUFA76'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    )
    .output(z.array(EmployeeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdPersonsIdExchange: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdPersonsIdFollowUps: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['T15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    )
    .output(FollowUpSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdPersonsIdGuestInSpace: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdPersonsIdGuestInSpace: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P198NFNIAJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdPersonsIdGuestInSpace: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdPersonsIdInvitation: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P198NFNIAJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdPersonsIdInvitation: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdPersonsIdInvitation: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['P198NFNIAJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdPersonsIdInvitation: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdPersonsIdInvitationInvitationIdSend: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdPersonsMemberIdFoldersId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['T15646476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        memberId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    )
    .output(z.intersection(AccessSchema, FolderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdPersonsMemberIdFoldersId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        memberId: z.string().meta({ examples: ['P156HUFHA476'] }),
        body: z.intersection(
          z.object({
            Right: z
              .enum(['write', 'read', 'none'])
              .meta({ examples: ['write'] })
              .exactOptional(),
          }),
          z.object({
            About: z
              .string()
              .meta({ examples: ['<b> Mon premier dossier </b>'] })
              .exactOptional(),
            Home: z
              .boolean()
              .meta({ examples: ['yes'] })
              .exactOptional(),
            Keywords: z
              .array(z.string())
              .meta({ examples: [['paris', 'comptabilité']] })
              .exactOptional(),
            Level: z
              .enum(['confidential', 'regular', 'public'])
              .meta({ examples: ['confidential'] })
              .exactOptional(),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdProviders: t.procedure
    .input(
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        WithContractingPartner: z.string().exactOptional(),
      }),
    )
    .output(z.array(ProviderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdProvidersAll: t.procedure
    .input(
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        WithContractingPartner: z.string().exactOptional(),
      }),
    )
    .output(z.array(ProviderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdSearch: t.procedure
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
                ExcludedFolders: z.array(z.string()).exactOptional(),
                IncludedFolders: z
                  .array(z.string().meta({ examples: [['POJFA9492']] }))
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdSocialRegimes: t.procedure
    .input(
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        WithContractingPartner: z.string().exactOptional(),
      }),
    )
    .output(z.array(SocialRegimeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdSocialRegimesAll: t.procedure
    .input(
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        WithContractingPartner: z.string().exactOptional(),
      }),
    )
    .output(z.array(SocialRegimeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdSpacesInvoicings: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
